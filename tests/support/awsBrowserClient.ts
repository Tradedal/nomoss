import { makeHeadObject } from "@nomoss/aws-sdk/s3";
import {
  AwsClientConfig,
  AwsClientConfiguration,
  AwsCredentials,
} from "@nomoss/aws-sdk-core";
import { awsClientFetchLayer } from "@nomoss/aws-sdk-core/fetch";
import { Effect, Layer, Schema } from "effect";
import { FetchHttpClient } from "effect/http";

export const readObjectMetadata = (fetch: typeof globalThis.fetch) =>
  Effect.gen(function* () {
    const headObject = yield* makeHeadObject();

    return yield* headObject({ Bucket: "documents", Key: "report.pdf" });
  }).pipe(
    Effect.provide(
      awsClientFetchLayer.pipe(
        Layer.provide(Layer.succeed(FetchHttpClient.Fetch, fetch)),
        Layer.provide(
          Layer.succeed(AwsClientConfig, {
            resolveConfiguration: () =>
              Effect.succeed(
                Schema.decodeSync(AwsClientConfiguration)({
                  Region: "us-east-1",
                  UseFIPS: false,
                  UseDualStack: false,
                  Endpoint: "https://s3.example.test",
                  maxAttempts: 1,
                }),
              ),
            resolveCredentials: () =>
              Effect.succeed(
                Schema.decodeSync(AwsCredentials)({
                  accessKeyId: "browser-session",
                  secretAccessKey: "fixture-secret",
                  sessionToken: "fixture-session-token",
                }),
              ),
          }),
        ),
      ),
    ),
    Effect.runPromise,
  );
