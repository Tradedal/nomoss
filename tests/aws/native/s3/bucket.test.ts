import { NodeServices } from "@effect/platform-node";
import { expect, it } from "@effect/vitest";
import { AwsClientConfig } from "@nomoss/aws/config";
import { Effect, Layer } from "effect";
import { HttpClient } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";

it.effect("A report stack can declare a bucket but cannot deploy it", () =>
  Effect.gen(function* () {
    const stacks = yield* ResourceStackOperations;
    const state = yield* ResourceStateStore;
    const prepared = yield* stacks.Stack(
      "reports",
      AWSBucket({
        logicalId: "ReportStorage",
        props: {
          BucketName: "nomoss-reports",
          Tags: [{ Key: "App", Value: "reports" }],
        },
      }).pipe(Effect.map((bucket) => () => bucket.BucketName)),
    );

    const failure = yield* stacks.apply(prepared).pipe(Effect.flip);
    const saved = yield* state.readSavedStates("reports");

    expect(failure).toMatchObject({
      _tag: "ResourceCommandExecutionFailed",
      cause: { _tag: "ResourceCommandUnsupported" },
    });
    expect(state.ownedResources(saved)).toEqual([]);
  }).pipe(
    Effect.provide(
      resourceStackOperationsLayer.pipe(
        Layer.provideMerge(awsNativeStackLayer),
        Layer.provide([
          Layer.succeed(AwsClientConfig, {
            resolveConfiguration: () =>
              Effect.die("Unexpected AWS configuration"),
            resolveCredentials: () => Effect.die("Unexpected AWS credentials"),
          }),
          Layer.succeed(
            HttpClient.HttpClient,
            HttpClient.make(() => Effect.die("Unexpected AWS request")),
          ),
          KeyValueStore.layerMemory,
          StateSecretServiceDefaultLayer,
          NodeServices.layer,
        ]),
      ),
    ),
  ),
);
