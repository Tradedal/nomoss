import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeS3Client } from "@nomoss/aws/s3";
import { Data, Effect, Exit, Layer, Schedule, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import {
  AWSBucket,
  type AWSBucketProps,
} from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import { NomossTracingLive } from "../../../../src/core/runtime/tracing.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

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

const missing = Schema.is(
  Schema.TaggedStruct("AwsServiceError", { statusCode: Schema.Literal(404) }),
);

class BucketStillPresent extends Data.TaggedError("BucketStillPresent")<{
  readonly bucket: string;
}> {}

it.live(
  "A reports stack retains owner control, enables versioning, withdraws browser access, and deletes the bucket",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const s3 = yield* makeS3Client;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-bucket-${yield* random.uuidV4()}`;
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

      const declare = (props: AWSBucketProps) =>
        stacks.Stack(
          stackName,
          AWSBucket({
            logicalId: "ReportStorage",
            props: { ...props, BucketName: stackName },
          }).pipe(
            Effect.map((bucket) => () => ({
              BucketName: bucket.BucketName,
              Arn: bucket.Arn,
            })),
          ),
        );
      const initial = yield* declare({});
      const created = yield* stacks.apply(initial);
      const target = { Bucket: created.outputs.BucketName };

      assert.strictEqual(target.Bucket, stackName);
      yield* s3.headBucket(target);

      const acl = yield* s3.getBucketAcl(target);
      assert.isString(acl.Owner?.ID);
      assert.isTrue(
        acl.Grants?.some(
          ({ Grantee, Permission }) =>
            Permission === "FULL_CONTROL" &&
            Grantee?.Type === "CanonicalUser" &&
            Grantee.ID === acl.Owner?.ID,
        ),
      );

      const updated = yield* declare({
        VersioningConfiguration: { Status: "Enabled" },
        CorsConfiguration: {
          CorsRules: [
            {
              AllowedMethods: ["GET"],
              AllowedOrigins: ["https://reports.example.com"],
            },
          ],
        },
      });
      const applied = yield* stacks.apply(updated);
      const cors = yield* s3.getBucketCors(target);

      assert.deepStrictEqual(applied.outputs, created.outputs);
      assert.strictEqual(
        (yield* s3.getBucketVersioning(target)).Status,
        "Enabled",
      );
      assert.deepStrictEqual(
        cors.CORSRules?.map(({ AllowedOrigins }) => AllowedOrigins),
        [["https://reports.example.com"]],
      );

      const withoutCors = yield* declare({
        VersioningConfiguration: { Status: "Enabled" },
      });
      yield* stacks.apply(withoutCors);

      assert.isTrue(missing(yield* s3.getBucketCors(target).pipe(Effect.flip)));
      assert.strictEqual(
        (yield* s3.getBucketVersioning(target)).Status,
        "Enabled",
      );
      assert.isEmpty((yield* stacks.reconcile(withoutCors)).missing);

      yield* stacks.destroy(empty);

      yield* s3.headBucket(target).pipe(
        Effect.flatMap(() =>
          Effect.fail(new BucketStillPresent({ bucket: target.Bucket })),
        ),
        Effect.catchIf(missing, () => Effect.void),
        Effect.retry({
          schedule: Schedule.spaced("5 seconds"),
          times: 6,
          while: (failure) => failure instanceof BucketStillPresent,
        }),
      );
      assert.isEmpty(
        state.ownedResources(yield* state.readSavedStates(stackName)),
      );
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.updateAndDestroy"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);
