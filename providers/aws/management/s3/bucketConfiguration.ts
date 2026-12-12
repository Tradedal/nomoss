import { Context, Effect, Layer, Option, Schema } from "effect";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import { S3BucketAccess, s3BucketAccessLayer } from "./bucketAccess.js";
import {
  S3BucketLifecycle,
  s3BucketLifecycleLayer,
} from "./bucketLifecycle.js";
import {
  type BucketMetadataObservation,
  S3BucketMetadata,
  s3BucketMetadataLayer,
} from "./bucketMetadata.js";
import {
  S3BucketNamedConfigurations,
  s3BucketNamedConfigurationsLayer,
} from "./bucketNamedConfigurations.js";
import type { BucketTarget } from "./bucketRequests.js";
import { S3BucketSettings, s3BucketSettingsLayer } from "./bucketSettings.js";
import { S3BucketTags, s3BucketTagsLayer } from "./bucketTags.js";
import {
  S3BucketVersioning,
  s3BucketVersioningLayer,
} from "./bucketVersioning.js";

const rejectedReplication = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    operation: Schema.Literal("PutBucketReplication"),
    code: Schema.Literal("InvalidRequest"),
    statusCode: Schema.Literal(400),
    message: Schema.String,
  }),
);

/**
 * The S3BucketConfiguration service prepares settings that can fail
 * validation before S3 changes a bucket. The caller can then use the same
 * requests after creation, when the bucket has an ARN.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export class S3BucketConfiguration extends Context.Service<S3BucketConfiguration>()(
  "@nomoss/aws-provider/management/s3/bucketConfiguration/S3BucketConfiguration",
  {
    make: Effect.gen(function* () {
      const access = yield* S3BucketAccess;
      const versioning = yield* S3BucketVersioning;
      const lifecycle = yield* S3BucketLifecycle;
      const settings = yield* S3BucketSettings;
      const named = yield* S3BucketNamedConfigurations;
      const metadata = yield* S3BucketMetadata;
      const tags = yield* S3BucketTags;

      /**
       * The prepare service method validates every request before the caller
       * creates or changes the bucket. Supply an empty previous declaration
       * for creation. The returned configuration can confirm settings that S3
       * reports after the writes finish.
       *
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (all and fn)
       */
      const prepare = Effect.fn("S3BucketConfiguration.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
        action: "Create" | "Update",
      ) {
        const prepared = yield* Effect.all({
          access: access.prepare(target, desired, previous),
          versioning: versioning.prepare(target, desired, previous),
          lifecycle: lifecycle.prepare(target, desired, previous),
          settings: settings.prepare(target, desired, previous),
          named: named.prepare(target, desired, previous),
          metadata: metadata.prepare(target, desired, previous),
          tags: tags.prepare(target, desired, previous, action),
        });

        /**
         * The apply operation can release an update after S3 rejects its first
         * replication request with InvalidRequest. If the source first needs
         * a versioning write, a later failure leaves the update available for retry.
         *
         * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketReplication)
         * @see ../../../../src/core/resource/resourceCommandPolicy.ts (ResourceUpdateRejected)
         */
        const apply = Effect.fn("S3BucketConfiguration.apply")(function* (
          arn: string,
        ) {
          const writesVersioning =
            Option.isSome(prepared.versioning.versioningRequest) ||
            Option.isSome(prepared.versioning.objectLockRequest);
          const replicationFirst = action === "Update" && !writesVersioning;

          yield* prepared.settings.putReplication.pipe(
            Effect.catchIf(rejectedReplication, (cause) =>
              Effect.fail(new ResourceUpdateRejected({ cause })),
            ),
            Effect.when(Effect.succeed(replicationFirst)),
          );

          yield* prepared.settings.clearReplication;
          yield* access.apply(target, prepared.access);
          yield* versioning.apply(prepared.versioning);

          yield* prepared.settings.putReplication.pipe(
            Effect.when(Effect.succeed(!replicationFirst)),
          );

          yield* lifecycle.apply(target, prepared.lifecycle);
          yield* prepared.settings.apply;
          yield* prepared.named.apply;

          yield* metadata.apply(prepared.metadata.changes);

          const { confirm: confirmTags } = yield* tags.apply(
            target,
            arn,
            prepared.tags,
          );

          return Effect.fn("S3BucketConfiguration.confirm")(
            function* (observed: {
              readonly metadata?: BucketMetadataObservation;
            }) {
              const confirmation = yield* Effect.all({
                versioning: versioning.confirm(target, prepared.versioning),
                tags: confirmTags,
                named: prepared.named.confirm,
                metadata: metadata.confirm(
                  target,
                  prepared.metadata,
                  observed.metadata,
                ),
              });

              return (
                confirmation.versioning &&
                confirmation.tags &&
                confirmation.named &&
                confirmation.metadata
              );
            },
          );
        });

        return { ownership: prepared.access.ownership, apply };
      });

      return { prepare };
    }),
  },
) {}

export const s3BucketConfigurationLayer = Layer.effect(
  S3BucketConfiguration,
  S3BucketConfiguration.make,
).pipe(
  Layer.provideMerge(s3BucketMetadataLayer),
  Layer.provide([
    s3BucketAccessLayer,
    s3BucketVersioningLayer,
    s3BucketLifecycleLayer,
    s3BucketSettingsLayer,
    s3BucketNamedConfigurationsLayer,
    s3BucketTagsLayer,
  ]),
);
