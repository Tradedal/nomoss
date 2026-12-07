import { Context, Effect, Layer } from "effect";
import type {
  AWSBucketOutputs,
  AWSBucketRequest,
} from "../../generated/resources/s3/bucket.js";
import { S3BucketAccess, s3BucketAccessLayer } from "./bucketAccess.js";
import {
  S3BucketLifecycle,
  s3BucketLifecycleLayer,
} from "./bucketLifecycle.js";
import { S3BucketMetadata, s3BucketMetadataLayer } from "./bucketMetadata.js";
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

/**
 * A bucket policy can validate every configuration request before it creates
 * or updates a bucket. The same prepared requests remain available after
 * creation, when the bucket has an ARN and can accept the settings.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (provide)
 */
export class S3BucketConfiguration extends Context.Service<S3BucketConfiguration>()(
  "@nomoss/aws/management/s3/bucketConfiguration/S3BucketConfiguration",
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
       * The prepare service method validates the desired declaration against
       * the last applied one. A failed request stops the policy before a
       * write. Creation supplies an empty previous declaration.
       *
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (all)
       */
      const prepare = Effect.fn("S3BucketConfiguration.prepare")(
        (
          target: BucketTarget,
          desired: AWSBucketRequest,
          previous: AWSBucketRequest,
        ) =>
          Effect.all({
            access: access.prepare(target, desired, previous),
            versioning: versioning.prepare(target, desired, previous),
            lifecycle: lifecycle.prepare(target, desired, previous),
            settings: settings.prepare(target, desired, previous),
            named: named.prepare(target, desired, previous),
            metadata: metadata.prepare(target, desired, previous),
            tags: tags.prepare(target, desired, previous),
          }),
      );

      /**
       * The apply service method writes validated settings to an existing
       * bucket. It returns a check that the lifecycle can run after AWS
       * accepts the requests, while versioning, tags and metadata become
       * visible to reads.
       *
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (fn and all)
       */
      const apply = Effect.fn("S3BucketConfiguration.apply")(function* (
        target: BucketTarget,
        arn: string,
        prepared: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        yield* access.apply(target, prepared.access);
        yield* versioning.apply(prepared.versioning);

        yield* lifecycle.apply(target, prepared.lifecycle);
        yield* settings.apply(target, prepared.settings);
        yield* named.apply(target, prepared.named);

        yield* metadata.apply(prepared.metadata.changes);

        const confirmTags = yield* tags.apply(target, arn, prepared.tags);

        const confirm = Effect.fn("S3BucketConfiguration.confirm")(function* (
          observed: AWSBucketOutputs,
        ) {
          const [versioningMatches, tagsMatch] = yield* Effect.all([
            versioning.confirm(target, prepared.versioning),
            confirmTags(),
          ]);

          const metadataReady =
            !prepared.metadata.requiresJournalTable ||
            observed.MetadataConfiguration?.JournalTableConfiguration
              .TableArn !== undefined;

          return versioningMatches && tagsMatch && metadataReady;
        });

        return confirm;
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketConfigurationLayer = Layer.effect(
  S3BucketConfiguration,
  S3BucketConfiguration.make,
).pipe(
  Layer.provide([
    s3BucketAccessLayer,
    s3BucketVersioningLayer,
    s3BucketLifecycleLayer,
    s3BucketSettingsLayer,
    s3BucketNamedConfigurationsLayer,
    s3BucketMetadataLayer,
    s3BucketTagsLayer,
  ]),
);
