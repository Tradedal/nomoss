import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Deferred,
  Effect,
  Fiber,
  FileSystem,
  HashMap,
  Ref,
  Schedule,
  Schema,
  Tracer,
} from "effect";
import { TestClock } from "effect/testing";
import { unzipSync } from "fflate";
import { AWSSubnet } from "../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../providers/aws/generated/resources/ec2/vpc.js";
import {
  AWSFunction,
  type AWSFunctionProps,
  AWSFunctionPropsSchema,
} from "../../providers/aws/generated/resources/lambda/function.js";
import { AWSLayerVersion } from "../../providers/aws/generated/resources/lambda/layerversion.js";
import { AWSLayerVersionPermission } from "../../providers/aws/generated/resources/lambda/layerversionpermission.js";
import { AWSPermission } from "../../providers/aws/generated/resources/lambda/permission.js";
import { Asset } from "../../src/core/asset.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

const networkRoleRejection =
  "The provided execution role does not have permissions to call CreateNetworkInterface on EC2";

const declareVpcReporter = (name: string) =>
  AWSFunction({
    logicalId: "Report",
    props: {
      FunctionName: name,
      Role: "arn:aws:iam::123456789012:role/report-editions",
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Code: { ZipFile: 'exports.handler = async () => "report";' },
      VpcConfig: {
        SubnetIds: ["subnet-0123456789abcdef0"],
        SecurityGroupIds: ["sg-0123456789abcdef0"],
      },
    },
  }).pipe(Effect.map((fn) => () => fn.Arn));

const reportFunction = "arn:aws:lambda:us-east-1:123456789012:function:report";
const reportAccess = Effect.fnUntraced(function* (shareLayer: boolean) {
  const layer = yield* AWSLayerVersion({
    logicalId: "Reports",
    props: {
      LayerName: "reports",
      Content: { S3Bucket: "report-archives", S3Key: "reports.zip" },
    },
  });

  yield* AWSLayerVersionPermission({
    logicalId: "ReadReports",
    props: {
      LayerVersionArn: layer,
      Action: "lambda:GetLayerVersion",
      Principal: "111122223333",
    },
  }).pipe(Effect.when(Effect.succeed(shareLayer)));

  const invoke = yield* AWSPermission({
    logicalId: "InvokeReport",
    props: {
      FunctionName: reportFunction,
      Action: "lambda:InvokeFunction",
      Principal: "events.amazonaws.com",
    },
  });

  return () => ({ version: layer.LayerVersionArn, invoke: invoke.Id });
});

it.effect(
  "Revoking layer access preserves the deployed version and the function grant until teardown",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const name = "report-access";
      const state = yield* ResourceStateStore;
      const initial = yield* stacks.Stack(name, reportAccess(true));
      const { outputs } = yield* stacks.apply(initial);
      const access = lambda.getLayerVersionPolicy({
        LayerName: "arn:aws:lambda:us-east-1:123456789012:layer:reports",
        VersionNumber: 1,
      });
      const invoke = lambda.getPolicy({ FunctionName: reportFunction });
      const version = lambda.getLayerVersionByArn({ Arn: outputs.version });

      assert.include((yield* access).Policy, outputs.version);

      const restricted = yield* stacks.Stack(name, reportAccess(false));
      yield* stacks.apply(restricted);

      const absent = AwsServiceError.hasCode("ResourceNotFoundException");
      assert.isTrue(absent(yield* Effect.flip(access)));
      assert.strictEqual((yield* version).LayerVersionArn, outputs.version);
      assert.include((yield* invoke).Policy, outputs.invoke);

      yield* stacks.destroy(restricted);

      assert.isTrue(absent(yield* Effect.flip(invoke)));
      assert.isTrue(absent(yield* Effect.flip(version)));
      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);

const declareArchiveReporters = (directory: string) =>
  Effect.forEach(["Daily", "Weekly"], (report) =>
    AWSFunction({
      logicalId: report,
      props: {
        FunctionName: `archive-report-${report.toLowerCase()}`,
        Role: "arn:aws:iam::123456789012:role/report-editions",
        Runtime: "nodejs24.x",
        Handler: "index.handler",
        Code: Asset.fromPath(directory),
      },
    }),
  ).pipe(Effect.map((functions) => () => Arr.map(functions, (fn) => fn.Arn)));

it.effect(
  "Two functions deploy the reviewed ZIP after a local edit and share the published archive",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const fs = yield* FileSystem.FileSystem;
      const aws = yield* AwsResponseFixture;
      const lambda = yield* makeLambdaClient;

      yield* fs.makeDirectory(".cache", { recursive: true });
      const directory = yield* fs.makeTempDirectoryScoped({
        directory: ".cache",
      });
      const source = `${directory}/index.js`;
      const reviewed = 'exports.handler = async () => "reviewed report";';
      yield* fs.writeFileString(source, reviewed);
      const stack = yield* stacks.Stack(
        "local-archive-report",
        declareArchiveReporters(directory),
      );
      const plan = yield* stacks.planPrepared(stack);

      const before = yield* Ref.get(aws.bootstrapAssets.stored);
      assert.isTrue(HashMap.isEmpty(before));

      yield* fs.writeFileString(
        source,
        'exports.handler = async () => "later edit";',
      );
      const { outputs: deployed } = yield* stacks
        .applyPrepared(plan)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));
      const running = yield* Effect.forEach(deployed, (FunctionName) =>
        lambda.getFunctionConfiguration({ FunctionName }),
      );

      const archives = yield* Ref.get(aws.bootstrapAssets.stored);
      const upload = yield* Effect.fromOption(
        Arr.head(Arr.fromIterable(HashMap.values(archives))),
      );
      assert.strictEqual(HashMap.size(archives), 1);
      assert.strictEqual(
        new TextDecoder().decode(unzipSync(upload.bytes)["index.js"]),
        reviewed,
      );
      assert.deepEqual(
        Arr.map(running, ({ CodeSha256 }) => CodeSha256),
        [upload.checksum, upload.checksum],
      );
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

it.effect(
  "A successful VPC reporter deploy shows the pending AWS reason once in its trace",
  () => {
    const spans: Array<Tracer.NativeSpan> = [];
    const tracer = Tracer.make({
      span(options) {
        const span = new Tracer.NativeSpan(options);
        spans.push(span);
        return span;
      },
    });

    return Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const name = "report-vpc-readiness";
      const arn = `arn:aws:lambda:us-east-1:123456789012:function:${name}`;
      const pending = {
        State: "Pending",
        StateReasonCode: "Creating",
        LastUpdateStatus: "InProgress",
        LastUpdateStatusReasonCode: "Creating",
      };
      yield* aws.setLambdaReadinessReads(arn, [pending, pending, pending]);

      const prepared = yield* stacks.Stack(name, declareVpcReporter(name));
      const { outputs } = yield* stacks
        .apply(prepared)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));

      assert.strictEqual(outputs, arn);
      const wait = yield* Effect.fromOption(
        Arr.findFirst(
          spans,
          (span) => span.name === "LambdaFunctionPolicy.waitUntilReady",
        ),
      );
      const readiness = wait.events
        .filter(([event]) => event === "lambda.readiness")
        .map(([, , attributes]) => attributes);

      assert.deepEqual(readiness, [
        {
          "aws.lambda.state": "Pending",
          "aws.lambda.state_reason_code": "Creating",
          "aws.lambda.last_update_status": "InProgress",
          "aws.lambda.last_update_status_reason_code": "Creating",
          "nomoss.lambda.ready": false,
        },
        {
          "aws.lambda.state": "Active",
          "aws.lambda.last_update_status": "Successful",
          "nomoss.lambda.ready": true,
        },
      ]);
    }).pipe(
      Effect.withTracer(tracer),
      Effect.provide(awsLambdaResourceTestLayer),
    );
  },
);

it.live(
  "One apply deploys the VPC reporter when its execution role permissions become visible",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const lambda = yield* makeLambdaClient;
      const name = "report-vpc-retry";
      const prepared = yield* stacks.Stack(name, declareVpcReporter(name));
      yield* aws.rejectLambdaCreate(name, networkRoleRejection);

      const { outputs: arn } = yield* stacks.apply(prepared);

      const reporter = yield* lambda.getFunctionConfiguration({
        FunctionName: arn,
      });
      assert.strictEqual(reporter.FunctionName, name);
      assert.strictEqual(reporter.State, "Active");
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

const declareSharedReporters = Effect.fnUntraced(function* (
  stackName: string,
  groupId: string,
) {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.84.0.0/16" },
  });
  const subnet = yield* AWSSubnet({
    logicalId: "Subnet",
    props: { VpcId: vpc, CidrBlock: "10.84.1.0/24" },
  });
  const functions = yield* Effect.forEach(["Read", "Write"], (logicalId) =>
    AWSFunction({
      logicalId,
      props: {
        FunctionName: `${stackName}-${logicalId}`,
        Role: "arn:aws:iam::123456789012:role/report-editions",
        Runtime: "nodejs24.x",
        Handler: "index.handler",
        Code: { ZipFile: 'exports.handler = async () => "report";' },
        VpcConfig: {
          SubnetIds: [subnet],
          SecurityGroupIds: [groupId],
        },
      },
    }),
  );

  return () => ({
    subnetId: subnet.SubnetId,
    arns: Arr.map(functions, (fn) => fn.Arn),
  });
});

it.effect(
  "An interrupted teardown keeps the subnet until AWS releases the interface shared by its deleted functions",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const ec2 = yield* makeEC2Client;
      const lambda = yield* makeLambdaClient;
      const state = yield* ResourceStateStore;
      const stackName = "shared-reporter-network";
      const groupId = "sg-0123456789abcdef0";
      const prepared = yield* stacks.Stack(
        stackName,
        declareSharedReporters(stackName, groupId),
      );

      const { outputs } = yield* stacks.apply(prepared);
      yield* aws.setLambdaInterface({
        id: "eni-0123456789abcdef0",
        subnetId: outputs.subnetId,
        groupId,
      });

      const destroy = stacks.destroy(prepared);
      const firstDone = yield* Deferred.make<void>();
      const first = yield* destroy.pipe(
        Effect.ensuring(Deferred.succeed(firstDone, undefined)),
        Effect.forkChild,
      );

      yield* Effect.forEach(outputs.arns, (FunctionName) =>
        lambda.getFunctionConfiguration({ FunctionName }).pipe(
          Effect.map(() => false),
          Effect.catchIf(
            AwsServiceError.hasCode("ResourceNotFoundException"),
            () => Effect.succeed(true),
          ),
        ),
      ).pipe(
        Effect.map(Arr.every((gone) => gone)),
        Effect.repeat({
          until: (gone) => gone,
          schedule: Schedule.spaced("1 second"),
        }),
        Effect.timeout("1 minute"),
        Effect.raceFirst(Fiber.join(first)),
        Effect.raceFirst(advanceAwsFixtureClock),
      );
      yield* TestClock.adjust("21 minutes");
      assert.isFalse(yield* Deferred.isDone(firstDone));
      const subnet = yield* ec2.describeSubnets({
        SubnetIds: [outputs.subnetId],
      });
      assert.strictEqual(subnet.Subnets?.[0]?.SubnetId, outputs.subnetId);
      yield* Fiber.interrupt(first);

      const retryDone = yield* Deferred.make<void>();
      const retry = yield* destroy.pipe(
        Effect.ensuring(Deferred.succeed(retryDone, undefined)),
        Effect.forkChild,
      );
      yield* TestClock.adjust("2 minutes");
      assert.isFalse(yield* Deferred.isDone(retryDone));

      yield* aws.setLambdaInterface(undefined);
      yield* TestClock.adjust("30 seconds");
      const result = yield* Fiber.join(retry);

      assert.isTrue(result.destroyed);
      assert.isEmpty(yield* state.readSavedStates(stackName));
      const missingSubnet = yield* ec2
        .describeSubnets({
          SubnetIds: [outputs.subnetId],
        })
        .pipe(Effect.flip);
      assert.propertyVal(missingSubnet, "code", "InvalidSubnetID.NotFound");
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

it.effect(
  "A rejected VPC reporter leaves no pending creation when the role never gains network permissions",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const state = yield* ResourceStateStore;
      const name = "report-vpc-denied";
      const prepared = yield* stacks.Stack(name, declareVpcReporter(name));
      yield* aws.rejectLambdaCreate(name, networkRoleRejection, true);

      const rejected = yield* stacks
        .apply(prepared)
        .pipe(Effect.flip, Effect.raceFirst(advanceAwsFixtureClock));

      assert.nestedPropertyVal(
        rejected,
        "cause.code",
        "InvalidParameterValueException",
      );
      assert.nestedPropertyVal(rejected, "cause.message", networkRoleRejection);
      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

it.effect(
  "Replacing the report worker updates the existing dispatcher's worker ARN",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const stack = "report-dispatcher";
      const handler = {
        Role: "arn:aws:iam::123456789012:role/report-editions",
        Runtime: "nodejs24.x",
        Handler: "index.handler",
        Code: { ZipFile: 'exports.handler = async () => "report";' },
      };

      const declare = (workerName: string) =>
        stacks.Stack(
          stack,
          Effect.gen(function* () {
            const worker = yield* AWSFunction({
              logicalId: "Worker",
              props: { ...handler, FunctionName: workerName },
            });
            const dispatcher = yield* AWSFunction({
              logicalId: "Dispatcher",
              props: {
                ...handler,
                FunctionName: stack,
                Environment: {
                  Variables: { WORKER_ARN: worker.output("Arn") },
                },
              },
            });

            return () => ({ worker: worker.Arn, dispatcher: dispatcher.Arn });
          }),
        );

      const initial = yield* declare("report-worker-v1");
      const { outputs: before } = yield* stacks.apply(initial);
      const deployed = yield* lambda.getFunctionConfiguration({
        FunctionName: before.dispatcher,
      });
      assert.strictEqual(
        deployed.Environment?.Variables?.WORKER_ARN,
        before.worker,
      );

      const replacement = yield* declare("report-worker-v2");
      const { outputs: after } = yield* stacks.apply(replacement);
      const revised = yield* lambda.getFunctionConfiguration({
        FunctionName: before.dispatcher,
      });

      assert.notStrictEqual(after.worker, before.worker);
      assert.strictEqual(after.dispatcher, before.dispatcher);
      assert.strictEqual(
        revised.Environment?.Variables?.WORKER_ARN,
        after.worker,
      );
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

Arr.forEach(
  [
    {
      name: "missing",
      condition: "A missing worker output",
      snapStart: undefined,
      error: "ResourceOutputResolutionMissing",
    },
    {
      name: "incompatible",
      condition: "An incompatible worker output",
      snapStart: { ApplyOn: "PublishedVersions" as const },
      error: "SchemaError",
    },
  ],
  (scenario) => {
    it.effect(`${scenario.condition} leaves the dispatcher undeployed`, () =>
      Effect.gen(function* () {
        const stacks = yield* ResourceStackOperations;
        const lambda = yield* makeLambdaClient;
        const stack = `report-dispatcher-${scenario.name}`;

        const declare = Effect.fnUntraced(function* () {
          const common = {
            Role: "arn:aws:iam::123456789012:role/report-editions",
            Handler: "index.handler",
            Code: { ZipFile: 'exports.handler = async () => "report";' },
          };
          const worker = yield* AWSFunction({
            logicalId: "Worker",
            props: {
              ...common,
              Runtime: "python3.12",
              Code: {
                ZipFile: "def handler(event, context):\n    return 'report'\n",
              },
              FunctionName: `${stack}-worker`,
              ...(scenario.snapStart && { SnapStart: scenario.snapStart }),
            },
          });

          const props = yield* Schema.decodeUnknownEffect(
            AWSFunctionPropsSchema,
          )({
            ...common,
            Runtime: "nodejs24.x",
            FunctionName: stack,
            Environment: {
              Variables: {
                WORKER_SNAPSHOT: worker.output("SnapStartResponse"),
              },
            },
          });
          yield* AWSFunction({ logicalId: "Dispatcher", props });

          return () => undefined;
        });

        const prepared = yield* stacks.Stack(stack, declare());

        const failure = yield* stacks.apply(prepared).pipe(Effect.flip);
        const missing = yield* lambda
          .getFunctionConfiguration({
            FunctionName: `arn:aws:lambda:us-east-1:123456789012:function:${stack}`,
          })
          .pipe(Effect.flip);

        assert.strictEqual(failure._tag, scenario.error);
        assert.isTrue(
          AwsServiceError.hasCode("ResourceNotFoundException")(missing),
        );
      }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
    );
  },
);

it.effect(
  "The function keeps its ARN when the stack changes its code and clears an environment variable. The stack removes its own tag and keeps the tag added outside the stack.",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const lambda = yield* makeLambdaClient;
      const stackName = "report-editions";

      const declare = (
        source: string,
        settings: Pick<AWSFunctionProps, "Environment" | "Tags">,
      ) =>
        stacks.Stack(
          stackName,
          Effect.gen(function* () {
            const fn = yield* AWSFunction({
              logicalId: "Report",
              props: {
                FunctionName: stackName,
                Role: "arn:aws:iam::123456789012:role/report-editions",
                Runtime: "nodejs24.x",
                Handler: "index.handler",
                Code: { ZipFile: source },
                ...settings,
              },
            });

            return () => fn.Arn;
          }),
        );

      const initial = yield* declare('exports.handler = async () => "draft";', {
        Environment: { Variables: { EDITION: "draft" } },
        Tags: [{ Key: "stage", Value: "draft" }],
      });

      const { outputs: Arn } = yield* stacks.apply(initial);

      const before = yield* lambda.getFunctionConfiguration({
        FunctionName: Arn,
      });

      yield* lambda.tagResource({
        Resource: Arn,
        Tags: { inventory: "reports" },
      });

      const revised = yield* declare(
        'exports.handler = async () => "published";',
        {},
      );

      const applied = yield* stacks.apply(revised);

      const updated = yield* lambda.getFunctionConfiguration({
        FunctionName: Arn,
      });

      const { Tags } = yield* lambda.listTags({ Resource: Arn });

      const saved = state.ownedResources(
        yield* state.readSavedStates(stackName),
      );

      assert.strictEqual(applied.outputs, Arn);

      assert.isString(updated.CodeSha256);
      assert.notStrictEqual(updated.CodeSha256, before.CodeSha256);

      assert.deepEqual(updated.Environment?.Variables, {});

      assert.deepEqual(Tags, { inventory: "reports" });

      assert.lengthOf(saved, 1);
      assert.deepInclude(saved[0]?.outputs, { Arn });
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

/**
 * A stack can finish changing tag ownership after AWS accepts a withdrawal
 * and rejects the new tag. The retry must preserve unrelated tags.
 *
 * @see ../../docs/application/resource-operations.md (Update a resource)
 */
it.effect(
  "Retrying a Lambda tag update adds the new tag and preserves unrelated tags after a partial failure",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const aws = yield* AwsResponseFixture;
      const stackName = "report-tag-retry";

      const declare = (key: string) =>
        stacks.Stack(
          stackName,
          AWSFunction({
            logicalId: "Report",
            props: {
              FunctionName: stackName,
              Role: "arn:aws:iam::123456789012:role/report-editions",
              Runtime: "nodejs24.x",
              Handler: "index.handler",
              Code: { ZipFile: 'exports.handler = async () => "report";' },
              Tags: [{ Key: key }],
            },
          }).pipe(Effect.map((fn) => () => fn.Arn)),
        );

      const initial = yield* declare("draft");
      const { outputs: arn } = yield* stacks.apply(initial);
      yield* lambda.tagResource({
        Resource: arn,
        Tags: { inventory: "reports" },
      });

      const revised = yield* declare("published");
      yield* aws.rejectNextLambdaTagWrite(arn);
      const rejected = yield* stacks.apply(revised).pipe(Effect.flip);

      const afterFailure = yield* lambda.listTags({ Resource: arn });

      assert.nestedPropertyVal(
        rejected,
        "cause.code",
        "ResourceConflictException",
      );
      assert.deepEqual(afterFailure.Tags, { inventory: "reports" });

      const retried = yield* stacks.apply(revised);
      const afterRetry = yield* lambda.listTags({ Resource: arn });

      assert.strictEqual(retried.outputs, arn);
      assert.deepEqual(afterRetry.Tags, {
        inventory: "reports",
        published: "",
      });
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);
