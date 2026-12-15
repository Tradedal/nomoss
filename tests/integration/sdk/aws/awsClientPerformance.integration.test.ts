import {
  GetFunctionConfigurationCommand,
  LambdaClient,
} from "@aws-sdk/client-lambda";
import { HeadObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { GetCallerIdentityCommand, STSClient } from "@aws-sdk/client-sts";
import { NodeServices } from "@effect/platform-node";
import { it } from "@effect/vitest";
import { awsNodeHttpClientLayer } from "@nomoss/aws-http-node";
import { makeGetFunctionConfiguration } from "@nomoss/aws-sdk/lambda";
import { makeHeadObject } from "@nomoss/aws-sdk/s3";
import { makeGetCallerIdentity } from "@nomoss/aws-sdk/sts";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { AwsClientConfig } from "@nomoss/aws-sdk-core/config";
import {
  Array as Arr,
  Boolean as Bool,
  Config,
  Console,
  Data,
  DateTime,
  Duration,
  Effect,
  FileSystem,
  Layer,
  Order,
  Schema,
} from "effect";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const requestCount = 30;

/** Both SDKs keep the same signing identity and retry limit for the whole run. */
const benchmarkLayer = awsClientLayer.pipe(
  Layer.provideMerge([
    Layer.effect(
      AwsClientConfig,
      AwsClientConfig.use(
        Effect.fnUntraced(function* (profile) {
          const { Region } = yield* profile.resolveConfiguration();
          const credentials = yield* profile.resolveCredentials();

          return {
            resolveCredentials: () => Effect.succeed(credentials),
            resolveConfiguration: () =>
              Effect.succeed({
                Region,
                UseFIPS: false,
                UseDualStack: false,
                Endpoint: undefined,
                maxAttempts: 1,
              }),
          };
        }),
      ),
    ).pipe(Layer.provide(awsIntegrationConfigLayer)),
    awsNodeHttpClientLayer,
  ]),
  Layer.provideMerge(NodeServices.layer),
);

class BenchmarkResponseMismatch extends Data.TaggedError(
  "BenchmarkResponseMismatch",
)<{
  readonly operation: string;
}> {}

const latency = (milliseconds: readonly number[]) => {
  const ordered = Arr.sort(milliseconds, Order.Number);

  const middle = (ordered.length - 1) / 2;

  return {
    medianMs: (ordered[Math.floor(middle)] + ordered[Math.ceil(middle)]) / 2,
    p95Ms: ordered[Math.ceil(ordered.length * 0.95) - 1],
  };
};

interface BenchmarkTarget {
  readonly bucket: string;
  readonly key: string;
  readonly functionName: string;
  readonly account: string;
}

interface SdkV3Clients {
  readonly s3: S3Client;
  readonly lambda: LambdaClient;
  readonly sts: STSClient;
}

const measureRequests = Effect.fn("AwsBenchmark.measureRequests")(function* (
  target: BenchmarkTarget,
  v3: SdkV3Clients,
) {
  const { head, configuration, identity } = yield* Effect.all({
    head: makeHeadObject(),
    configuration: makeGetFunctionConfiguration(),
    identity: makeGetCallerIdentity(),
  });

  const object = { Bucket: target.bucket, Key: target.key };
  const fn = { FunctionName: target.functionName };
  const operations = [
    {
      operation: "S3 HeadObject",
      nomoss: head(object).pipe(
        Effect.map(({ ContentLength }) => ContentLength?.toString()),
      ),
      awsSdkV3: Effect.tryPromise((abortSignal) =>
        v3.s3.send(new HeadObjectCommand(object), { abortSignal }),
      ).pipe(Effect.map(({ ContentLength }) => ContentLength?.toString())),
      matches: (a: string | undefined, b: string | undefined) =>
        a !== undefined && a === b,
    },
    {
      operation: "Lambda GetFunctionConfiguration",
      nomoss: configuration(fn).pipe(
        Effect.map(({ FunctionName }) => FunctionName),
      ),
      awsSdkV3: Effect.tryPromise((abortSignal) =>
        v3.lambda.send(new GetFunctionConfigurationCommand(fn), {
          abortSignal,
        }),
      ).pipe(Effect.map(({ FunctionName }) => FunctionName)),
      matches: (a: string | undefined, b: string | undefined) =>
        a === target.functionName && b === target.functionName,
    },
    {
      operation: "STS GetCallerIdentity",
      nomoss: identity({}).pipe(Effect.map(({ Account }) => Account)),
      awsSdkV3: Effect.tryPromise((abortSignal) =>
        v3.sts.send(new GetCallerIdentityCommand({}), { abortSignal }),
      ).pipe(Effect.map(({ Account }) => Account)),
      matches: (a: string | undefined, b: string | undefined) =>
        a === target.account && b === target.account,
    },
  ];

  const requests = yield* Effect.forEach(
    operations,
    ({ operation, nomoss, awsSdkV3, matches }) =>
      Effect.gen(function* () {
        const [a, b] = yield* Effect.all([nomoss, awsSdkV3]);
        yield* Effect.fail(new BenchmarkResponseMismatch({ operation })).pipe(
          Effect.when(Effect.succeed(!matches(a, b))),
        );

        const timed = {
          nomoss: Effect.timed(nomoss),
          awsSdkV3: Effect.timed(awsSdkV3),
        };

        // Alternate the order so any change in network latency affects both
        // clients. Each pair finishes before the next pair starts.
        const timings = yield* Effect.forEach(
          Arr.range(1, requestCount),
          (round) =>
            Bool.match(round % 2 === 0, {
              onTrue: () =>
                Effect.all({ awsSdkV3: timed.awsSdkV3, nomoss: timed.nomoss }),
              onFalse: () => Effect.all(timed),
            }),
        );

        return {
          operation,
          nomoss: latency(
            Arr.map(timings, ({ nomoss: [elapsed] }) =>
              Duration.toMillis(elapsed),
            ),
          ),
          awsSdkV3: latency(
            Arr.map(timings, ({ awsSdkV3: [elapsed] }) =>
              Duration.toMillis(elapsed),
            ),
          ),
        };
      }),
  );

  return requests;
});

const benchmarkRequests = Effect.fn("AwsBenchmark.compareSdkRequests")(
  function* () {
    const fs = yield* FileSystem.FileSystem;
    const config = yield* AwsClientConfig;
    const target = yield* Config.all({
      bucket: Config.NonEmptyString("NOMOSS_AWS_BENCHMARK_BUCKET"),
      key: Config.NonEmptyString("NOMOSS_AWS_BENCHMARK_KEY"),
      functionName: Config.NonEmptyString("NOMOSS_AWS_BENCHMARK_FUNCTION"),
      account: Config.NonEmptyString("NOMOSS_AWS_INTEGRATION_ACCOUNT"),
    });

    const { Region: region } = yield* config.resolveConfiguration();
    const credentials = yield* config.resolveCredentials();

    const v3 = yield* Effect.acquireRelease(
      Effect.sync(() => {
        const options = {
          region,
          credentials,
          maxAttempts: 1,
          useFipsEndpoint: false,
          useDualstackEndpoint: false,
        };

        return {
          s3: new S3Client(options),
          lambda: new LambdaClient(options),
          sts: new STSClient(options),
        };
      }),
      ({ s3, lambda, sts }) =>
        Effect.sync(() => {
          s3.destroy();
          lambda.destroy();
          sts.destroy();
        }),
    );

    const requests = yield* measureRequests(target, v3);

    const generatedAt = yield* DateTime.now.pipe(
      Effect.map(DateTime.formatIso),
    );
    const report = yield* Schema.encodeEffect(
      Schema.fromJsonString(Schema.Json),
    )({
      generatedAt,
      region,
      requestCount,
      requests,
    });

    const reportPath = ".nomoss/aws-client-live-performance.json";
    yield* fs.makeDirectory(".nomoss", { recursive: true });
    yield* fs.writeFileString(reportPath, `${report}\n`);
    yield* Console.log(`Request performance: ${reportPath}`);
  },
);

it.live(
  "measures matching read-only requests against S3, Lambda, and STS",
  () => benchmarkRequests().pipe(Effect.scoped, Effect.provide(benchmarkLayer)),
  120_000,
);
