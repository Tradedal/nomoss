import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Exit, Layer, Match, Option, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { zipSync } from "fflate";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSAlias } from "../../../../providers/aws/generated/resources/lambda/alias.js";
import {
  AWSFunction,
  type AWSFunctionProps,
} from "../../../../providers/aws/generated/resources/lambda/function.js";
import { AWSVersion } from "../../../../providers/aws/generated/resources/lambda/version.js";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import { NomossTracingLive } from "../../../../src/core/runtime/tracing.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationConfigLayer,
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
  Layer.merge(NomossTracingLive),
);

const publishReport = (revision: "initial" | "revised") => `
exports.handler = async ({ report }) => ({
  report,
  edition: process.env.EDITION ?? "default",
  revision: "${revision}"
});
`;

const reportReply = Schema.fromJsonString(
  Schema.Struct({
    report: Schema.String,
    edition: Schema.String,
    revision: Schema.String,
  }),
);

const reportFunction = Effect.fnUntraced(function* (
  stackName: string,
  Code: AWSFunctionProps["Code"],
  settings: Pick<AWSFunctionProps, "Environment" | "LoggingConfig"> = {},
  FunctionName = stackName,
) {
  const role = yield* AWSRole({
    logicalId: "ReportExecution",
    props: {
      RoleName: `${stackName}-exec`,
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "lambda.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
    },
  });

  return yield* AWSFunction({
    logicalId: "ReportFunction",
    props: {
      FunctionName,
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Role: role,
      Code,
      ...settings,
    },
  });
});

/**
 * Versioned S3 artifacts let the reports stack choose a revision independently
 * of the latest upload at the object key.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (FunctionCode.S3ObjectVersion)
 */
const versionedReportCode = Effect.fnUntraced(function* (stackName: string) {
  const stacks = yield* ResourceStackOperations;
  const s3 = yield* makeS3Client;
  const assetsName = `${stackName}-assets`;
  const empty = yield* stacks.Stack(
    assetsName,
    Effect.succeed(() => undefined),
  );

  const assets = yield* stacks.Stack(
    assetsName,
    AWSBucket({
      logicalId: "ReportArchives",
      props: { VersioningConfiguration: { Status: "Enabled" } },
    }).pipe(Effect.map((bucket) => () => bucket.BucketName)),
  );
  yield* Effect.addFinalizer(() => stacks.destroy(empty).pipe(Effect.orDie));
  const { outputs: Bucket } = yield* stacks.apply(assets);

  const Key = "report.zip";
  const upload = Effect.fnUntraced(function* (revision: "initial" | "revised") {
    const { VersionId } = yield* s3.putObject({
      Bucket,
      Key,
      Body: zipSync({
        "index.js": new TextEncoder().encode(publishReport(revision)),
      }),
    });
    yield* Effect.addFinalizer(() =>
      s3.deleteObject({ Bucket, Key, VersionId }).pipe(Effect.orDie),
    );

    const version = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
      VersionId,
    );
    return { S3Bucket: Bucket, S3Key: Key, S3ObjectVersion: version };
  });

  // Create both versions before apply so the first invocation proves Lambda
  // deployed the selected initial version while a newer one was available.
  const initial = yield* upload("initial");
  const revised = yield* upload("revised");
  return { initial, revised };
});

const deployReports = (source: "inline" | "s3") =>
  Effect.gen(function* () {
    const stacks = yield* ResourceStackOperations;
    const state = yield* ResourceStateStore;
    const lambda = yield* makeLambdaClient;
    const random = yield* SecureRandom.SecureRandom;
    const stackName = `nomoss-lambda-${yield* random.uuidV4()}`;
    const code = yield* Match.value(source).pipe(
      Match.when("s3", () => versionedReportCode(stackName)),
      Match.when("inline", () =>
        Effect.succeed({
          initial: { ZipFile: publishReport("initial") },
          revised: { ZipFile: publishReport("revised") },
        }),
      ),
      Match.exhaustive,
    );
    const empty = yield* stacks.Stack(
      stackName,
      Effect.succeed(() => undefined),
    );
    yield* Effect.addFinalizer((exit) =>
      stacks
        .destroy(empty)
        .pipe(
          Effect.when(Effect.succeed(Exit.isFailure(exit))),
          Effect.orDie,
          Effect.asVoid,
        ),
    );

    const declare = (
      Code: AWSFunctionProps["Code"],
      settings: Pick<AWSFunctionProps, "Environment" | "LoggingConfig">,
      FunctionName = stackName,
    ) =>
      stacks.Stack(
        stackName,
        reportFunction(stackName, Code, settings, FunctionName).pipe(
          Effect.map((fn) => () => ({
            Arn: fn.Arn,
            FunctionName: fn.FunctionName,
          })),
        ),
      );
    const invoke = Effect.fnUntraced(function* (FunctionName: string) {
      const result = yield* lambda.invoke({
        FunctionName,
        Payload: new TextEncoder().encode('{"report":"inventory"}'),
      });
      assert.strictEqual(result.StatusCode, 200);
      assert.isUndefined(result.FunctionError);
      const bytes = yield* Effect.fromOption(
        Option.fromUndefinedOr(result.Payload),
      );

      return yield* Schema.decodeEffect(reportReply)(
        new TextDecoder().decode(bytes),
      );
    });

    const draft = yield* declare(code.initial, {
      Environment: { Variables: { EDITION: "draft" } },
      LoggingConfig: { LogFormat: "JSON", LogGroup: `nomoss/${stackName}` },
    });
    const created = yield* stacks.apply(draft);
    assert.deepStrictEqual(yield* invoke(created.outputs.Arn), {
      report: "inventory",
      edition: "draft",
      revision: "initial",
    });

    const published = yield* declare(code.revised, {
      Environment: { Variables: { EDITION: "published" } },
      LoggingConfig: { LogFormat: "JSON", LogGroup: `nomoss/${stackName}` },
    });
    const updated = yield* stacks.apply(published);
    assert.deepStrictEqual(updated.outputs, created.outputs);
    assert.deepStrictEqual(yield* invoke(created.outputs.Arn), {
      report: "inventory",
      edition: "published",
      revision: "revised",
    });

    const defaults = yield* declare(code.revised, {});
    const restored = yield* stacks.apply(defaults);
    assert.deepStrictEqual(restored.outputs, created.outputs);
    assert.deepStrictEqual(yield* invoke(created.outputs.Arn), {
      report: "inventory",
      edition: "default",
      revision: "revised",
    });

    const { LoggingConfig } = yield* lambda.getFunctionConfiguration({
      FunctionName: created.outputs.Arn,
    });
    assert.strictEqual(LoggingConfig?.LogFormat, "Text");
    assert.strictEqual(LoggingConfig?.LogGroup, `/aws/lambda/${stackName}`);

    const successor = yield* declare(
      code.revised,
      { Environment: { Variables: { EDITION: "replacement" } } },
      `${stackName}-v2`,
    );
    const replaced = yield* stacks.apply(successor);

    assert.notStrictEqual(replaced.outputs.Arn, created.outputs.Arn);
    assert.deepStrictEqual(yield* invoke(replaced.outputs.Arn), {
      report: "inventory",
      edition: "replacement",
      revision: "revised",
    });
    const predecessor = yield* lambda
      .getFunctionConfiguration({ FunctionName: created.outputs.Arn })
      .pipe(Effect.flip);
    assert.isTrue(
      AwsServiceError.hasCode("ResourceNotFoundException")(predecessor),
    );

    yield* stacks.destroy(empty);
    const missing = yield* lambda
      .getFunctionConfiguration({ FunctionName: replaced.outputs.Arn })
      .pipe(Effect.flip);
    assert.isTrue(
      AwsServiceError.hasCode("ResourceNotFoundException")(missing),
    );
    assert.isEmpty(
      state.ownedResources(yield* state.readSavedStates(stackName)),
    );
  }).pipe(
    Effect.scoped,
    Effect.withSpan("LambdaFunctionIntegration.changeReport"),
    Effect.provide(integrationLayer),
  );

it.live(
  "A reports stack can update, reset, and replace its Lambda function with an inline ZIP",
  () => deployReports("inline"),
  300_000,
);

it.live(
  "A reports stack deploys an older S3 ZIP version and updates the same Lambda ARN to the newer version",
  () => deployReports("s3"),
  300_000,
);

/**
 * A Lambda alias keeps the same invocation ARN when its target changes.
 * The caller can use ExecutedVersion to confirm which snapshot handled each
 * request.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateAlias and InvocationResponse.ExecutedVersion)
 */
it.live(
  "A Lambda alias serves the first release, the second release, and the first release again at the same ARN",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("release");
      const lambda = yield* makeLambdaClient;
      const state = yield* ResourceStateStore;
      const code = yield* versionedReportCode(name);
      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      const declare = (release: "initial" | "revised" | "rollback") =>
        stacks.Stack(
          name,
          Effect.gen(function* () {
            const archive = Match.value(release).pipe(
              Match.when("initial", () => code.initial),
              Match.orElse(() => code.revised),
            );
            const fn = yield* reportFunction(name, archive);
            const first = yield* AWSVersion({
              logicalId: "FirstRelease",
              props: { FunctionName: fn },
            });
            const second = yield* AWSVersion({
              logicalId: "SecondRelease",
              props: { FunctionName: fn },
            }).pipe(Effect.when(Effect.succeed(release !== "initial")));
            const active = Option.getOrElse(
              Option.filter(second, () => release === "revised"),
              () => first,
            );
            const alias = yield* AWSAlias({
              logicalId: "Live",
              props: {
                Name: "live",
                FunctionName: fn,
                FunctionVersion: active,
              },
            });

            return () => ({
              aliasArn: alias.AliasArn,
              version: active.Version,
            });
          }),
        );

      const { outputs: first } = yield* stacks.apply(yield* declare("initial"));
      const invoke = lambda.invoke({
        FunctionName: first.aliasArn,
        Payload: new TextEncoder().encode('{"report":"inventory"}'),
      });
      const verify = Effect.fnUntraced(function* (
        version: string,
        revision: "initial" | "revised",
      ) {
        const result = yield* invoke;
        assert.strictEqual(result.StatusCode, 200);
        assert.isUndefined(result.FunctionError);
        assert.strictEqual(result.ExecutedVersion, version);
        const bytes = yield* Effect.fromNullishOr(result.Payload);
        const response = yield* Schema.decodeEffect(reportReply)(
          new TextDecoder().decode(bytes),
        );
        assert.deepStrictEqual(response, {
          report: "inventory",
          edition: "default",
          revision,
        });
      });

      yield* verify(first.version, "initial");

      const { outputs: second } = yield* stacks.apply(
        yield* declare("revised"),
      );
      assert.strictEqual(second.aliasArn, first.aliasArn);
      assert.notStrictEqual(second.version, first.version);
      yield* verify(second.version, "revised");

      const { outputs: restored } = yield* stacks.apply(
        yield* declare("rollback"),
      );
      assert.deepStrictEqual(restored, first);
      yield* verify(first.version, "initial");

      yield* stacks.destroy(empty);
      const failure = yield* invoke.pipe(Effect.flip);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(failure),
      );
      assert.isEmpty(state.ownedResources(yield* state.readSavedStates(name)));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
