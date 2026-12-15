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
} from "effect";
import { TestClock } from "effect/testing";
import { unzipSync } from "fflate";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import {
  AWSFunction,
  AWSFunctionPropsSchema,
} from "../../../../providers/aws/generated/resources/lambda/function.js";
import { AWSLayerVersion } from "../../../../providers/aws/generated/resources/lambda/layerversion.js";
import { AWSLayerVersionPermission } from "../../../../providers/aws/generated/resources/lambda/layerversionpermission.js";
import { AWSPermission } from "../../../../providers/aws/generated/resources/lambda/permission.js";
import { Asset } from "../../../../src/core/asset.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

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
      Principal: "210987654321",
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

/**
 * REVIEW_Q: Use the native Lambda function suite with a second integration account.
 * Publish a real layer, grant access, and invoke a function in that account
 * that imports it. Withdraw the grant and check a fresh layer attach is denied
 * while the version and unrelated function grant survive until teardown.
 */
it.effect(
  "Revoking a Lambda layer version grant preserves the layer version and the function invocation grant",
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

/**
 * REVIEW_Q: Extend the native Lambda function suite's S3 ZIP workflow with a version 2
 * bootstrap. Plan both functions, edit the source, and apply that plan. Invoke
 * both functions for the reviewed payload and read the same published ZIP
 * checksum in S3 and both functions. Verify one published object version.
 */
it.effect(
  "Applying a prepared Lambda plan after a source edit gives both functions the same reviewed ZIP",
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

/**
 * REVIEW_Q: Use the native Lambda function suite with a VPC and scoped execution role.
 * Check that one apply reaches Active and the function responds. Count the
 * retry as covered only when AWS first rejects the role and the same apply
 * recovers. Keep the injected one-time rejection for deterministic coverage.
 */
it.live(
  "Retrying Lambda VPC creation after an execution role permission rejection reaches Active in the same apply",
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

/**
 * REVIEW_Q: Use the native Lambda function and EC2 VPC suite patterns. Apply two
 * functions to the same subnet and security group and identify their shared
 * Lambda interface. Interrupt destroy during its release, then resume from
 * saved state and check that AWS removes the subnet after releasing it.
 */
it.effect(
  "Resuming an interrupted Lambda VPC teardown deletes the subnet after the shared network interface is released",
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

/**
 * REVIEW_Q: Use the native Lambda function suite with a VPC and an assumable execution
 * role that lacks EC2 network interface permissions. Apply must return
 * Lambda's rejection, leave no saved creation record, and leave the function
 * absent in GetFunctionConfiguration.
 */
it.effect(
  "A Lambda VPC creation rejected for missing network permissions leaves no saved creation record",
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

/**
 * REVIEW_Q: Extend the native Lambda function replacement case with a dependent
 * dispatcher that returns or uses the worker ARN. Apply the replacement and
 * invoke the same dispatcher ARN to prove it receives the new worker ARN.
 */
it.effect(
  "Replacing a Lambda function updates its dependent function's environment variable and preserves the dependent ARN",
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

/**
 * REVIEW_Q: Use the native Lambda function suite to apply a worker and dependent
 * function. Bind a genuinely absent output in one case and a real SnapStart
 * object in the other. Check the distinct apply errors and confirm with
 * GetFunctionConfiguration that neither dependent function was created.
 */
Arr.forEach(
  [
    {
      name: "missing",
      label:
        "A missing Lambda SnapStart output prevents deployment of the dependent function",
      snapStart: undefined,
      error: "ResourceOutputResolutionMissing",
    },
    {
      name: "incompatible",
      label:
        "A Lambda SnapStart object used as an environment variable prevents deployment of the dependent function",
      snapStart: { ApplyOn: "PublishedVersions" as const },
      error: "SchemaError",
    },
  ],
  (scenario) => {
    it.effect(scenario.label, () =>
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
  "Removing the last stack-managed Lambda tag preserves the external tag and function ARN",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const lambda = yield* makeLambdaClient;
      const stackName = "report-editions";

      const declare = (tagged: boolean) =>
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
              ...(tagged && { Tags: [{ Key: "stage", Value: "draft" }] }),
            },
          }).pipe(Effect.map((fn) => () => fn.Arn)),
        );

      const initial = yield* declare(true);
      const { outputs: Arn } = yield* stacks.apply(initial);
      const readTags = lambda.listTags({ Resource: Arn });

      assert.deepEqual((yield* readTags).Tags, { stage: "draft" });

      yield* lambda.tagResource({
        Resource: Arn,
        Tags: { inventory: "reports" },
      });

      const revised = yield* declare(false);
      const applied = yield* stacks.apply(revised);
      const { Tags } = yield* readTags;

      assert.strictEqual(applied.outputs, Arn);
      assert.deepEqual(Tags, { inventory: "reports" });
      assert.deepInclude(
        state.ownedResources(yield* state.readSavedStates(stackName))[0]
          ?.outputs,
        { Arn },
      );
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

/**
 * A stack can finish changing tag ownership after AWS accepts a withdrawal
 * and rejects the new tag. The retry must preserve unrelated tags.
 *
 * REVIEW_Q: Keep the fixture for recovery from ResourceConflictException.
 * A separate native Lambda case can use scoped IAM permissions to deny
 * TagResource after UntagResource succeeds. Read the tags at the original
 * ARN after apply fails and again after retry with permission to write.
 *
 * @see ../../../../docs/application/resource-operations.md (Update a resource)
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
