import { makeS3Client } from "@nomoss/aws/s3";
import * as S3 from "@nomoss/aws/s3/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Record,
  Schema,
} from "effect";
import { prepareResourceEntries } from "nomoss/core/resource/resourceEntries";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  bucketMissing,
  defined,
  filterBy,
  invalidBucketWhen,
  present,
} from "./bucketRequests.js";

const isAnalyticsExportFormat = Schema.is(S3.AnalyticsS3ExportFileFormat);

/**
 * S3 identifies analytics, tiering, inventory, and metrics configurations
 * by ID. An application can manage one ID without removing other
 * configurations on the bucket.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class S3BucketNamedConfigurations extends Context.Service<S3BucketNamedConfigurations>()(
  "@nomoss/aws/management/s3/bucketNamedConfigurations/S3BucketNamedConfigurations",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

      /**
       * The prepare service method validates the app's
       * analytics, tiering, inventory and metrics configurations by their S3 IDs.
       * It selects removals from IDs the app declared before and has now dropped.
       *
       * @see ../../../../src/core/resource/resourceEntries.ts (prepareResourceEntries)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (forEach)
       */
      const prepare = Effect.fn("S3BucketNamedConfigurations.prepare")(
        function* (
          target: BucketTarget,
          desired: AWSBucketRequest,
          previous: AWSBucketRequest,
        ) {
          const { Bucket, ExpectedBucketOwner } = target;

          // The Registry Destination type includes formats for S3 Inventory. The
          // pinned S3 model's AnalyticsS3ExportFileFormat accepts only CSV, so a
          // storage class analysis update must reject the other formats before apply.
          // See ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (AnalyticsS3ExportFileFormat).
          yield* invalidBucketWhen(
            Option.fromUndefinedOr(desired.AnalyticsConfigurations).pipe(
              Option.exists((configurations) =>
                Arr.some(
                  configurations,
                  ({ StorageClassAnalysis: { DataExport } }) =>
                    DataExport !== undefined &&
                    !isAnalyticsExportFormat(DataExport.Destination.Format),
                ),
              ),
            ),
            "S3 storage class analysis can export only CSV. Use S3 Inventory for ORC or Parquet.",
          );

          const entries = Effect.fn(
            "S3BucketNamedConfigurations.prepareEntries",
          )(function* <Entry extends { readonly Id: string }, Prepared>(
            key: string,
            next: ReadonlyArray<Entry>,
            before: ReadonlyArray<Entry>,
            prepare: (
              entry: Entry,
            ) => Effect.Effect<Prepared, Schema.SchemaError>,
          ) {
            const desired = yield* prepareResourceEntries(
              key,
              next,
              (entry) => entry.Id,
              Equal.equals,
            );

            const removals = before.filter(
              ({ Id }) => !Record.has(desired, Id),
            );

            const puts = yield* Effect.forEach(Record.values(desired), prepare);

            return { puts, removals };
          });

          return yield* Effect.all({
            AnalyticsConfigurations: entries(
              "AnalyticsConfigurations",
              desired.AnalyticsConfigurations ?? [],
              previous.AnalyticsConfigurations ?? [],
              ({
                Id,
                Prefix,
                TagFilters,
                StorageClassAnalysis: { DataExport },
              }) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(S3.PutBucketAnalyticsConfigurationRequest),
                )({
                  Bucket,
                  ExpectedBucketOwner,
                  Id,
                  AnalyticsConfiguration: defined({
                    Id,
                    Filter: present(filterBy({ Prefix }, TagFilters)),
                    StorageClassAnalysis: defined({
                      DataExport: DataExport && {
                        OutputSchemaVersion: DataExport.OutputSchemaVersion,
                        Destination: {
                          S3BucketDestination: defined({
                            Bucket: DataExport.Destination.BucketArn,
                            Format: DataExport.Destination.Format,
                            BucketAccountId:
                              DataExport.Destination.BucketAccountId,
                            Prefix: DataExport.Destination.Prefix,
                          }),
                        },
                      },
                    }),
                  }),
                }),
            ),

            IntelligentTieringConfigurations: entries(
              "IntelligentTieringConfigurations",
              desired.IntelligentTieringConfigurations ?? [],
              previous.IntelligentTieringConfigurations ?? [],
              ({ Id, Prefix, Status, TagFilters, Tierings }) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(
                    S3.PutBucketIntelligentTieringConfigurationRequest,
                  ),
                )({
                  Bucket,
                  ExpectedBucketOwner,
                  Id,
                  IntelligentTieringConfiguration: defined({
                    Id,
                    Status,
                    Tierings,
                    Filter: present(filterBy({ Prefix }, TagFilters)),
                  }),
                }),
            ),

            InventoryConfigurations: entries(
              "InventoryConfigurations",
              desired.InventoryConfigurations ?? [],
              previous.InventoryConfigurations ?? [],
              ({
                Destination: {
                  BucketArn,
                  BucketAccountId,
                  Format,
                  Prefix: destinationPrefix,
                },
                Enabled,
                Id,
                IncludedObjectVersions,
                OptionalFields,
                Prefix,
                ScheduleFrequency,
              }) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(S3.PutBucketInventoryConfigurationRequest),
                )({
                  Bucket,
                  ExpectedBucketOwner,
                  Id,
                  InventoryConfiguration: defined({
                    Id,
                    IsEnabled: Enabled,
                    IncludedObjectVersions,
                    Schedule: { Frequency: ScheduleFrequency },
                    Destination: {
                      S3BucketDestination: defined({
                        Bucket: BucketArn,
                        Format,
                        AccountId: BucketAccountId,
                        Prefix: destinationPrefix,
                      }),
                    },
                    OptionalFields,
                    Filter: Option.fromUndefinedOr(Prefix).pipe(
                      Option.map((Prefix) => ({ Prefix })),
                      Option.getOrUndefined,
                    ),
                  }),
                }),
            ),

            MetricsConfigurations: entries(
              "MetricsConfigurations",
              desired.MetricsConfigurations ?? [],
              previous.MetricsConfigurations ?? [],
              ({ Id, Prefix, TagFilters, AccessPointArn }) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(S3.PutBucketMetricsConfigurationRequest),
                )({
                  Bucket,
                  ExpectedBucketOwner,
                  Id,
                  MetricsConfiguration: defined({
                    Id,
                    Filter: present(
                      filterBy({ Prefix, AccessPointArn }, TagFilters),
                    ),
                  }),
                }),
            ),
          });
        },
      );

      type NamedBucketConfigurations = Effect.Success<
        ReturnType<typeof prepare>
      >;

      /**
       * The apply service method changes only the IDs in the
       * prepared requests and removals. Configurations created outside the
       * declaration stay in place.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketAnalyticsConfiguration, DeleteBucketAnalyticsConfiguration)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (forEach)
       */
      const apply = Effect.fn("S3BucketNamedConfigurations.apply")(function* (
        target: BucketTarget,
        settings: NamedBucketConfigurations,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        yield* Effect.forEach(
          settings.AnalyticsConfigurations.removals,
          ({ Id }) =>
            s3
              .deleteBucketAnalyticsConfiguration({
                Bucket,
                ExpectedBucketOwner,
                Id,
              })
              .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
          { discard: true },
        );

        yield* Effect.forEach(
          settings.AnalyticsConfigurations.puts,
          s3.putBucketAnalyticsConfiguration,
          { discard: true },
        );

        yield* Effect.forEach(
          settings.IntelligentTieringConfigurations.removals,
          ({ Id }) =>
            s3
              .deleteBucketIntelligentTieringConfiguration({
                Bucket,
                ExpectedBucketOwner,
                Id,
              })
              .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
          { discard: true },
        );

        yield* Effect.forEach(
          settings.IntelligentTieringConfigurations.puts,
          s3.putBucketIntelligentTieringConfiguration,
          { discard: true },
        );

        yield* Effect.forEach(
          settings.InventoryConfigurations.removals,
          ({ Id }) =>
            s3
              .deleteBucketInventoryConfiguration({
                Bucket,
                ExpectedBucketOwner,
                Id,
              })
              .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
          { discard: true },
        );

        yield* Effect.forEach(
          settings.InventoryConfigurations.puts,
          s3.putBucketInventoryConfiguration,
          { discard: true },
        );

        yield* Effect.forEach(
          settings.MetricsConfigurations.removals,
          ({ Id }) =>
            s3
              .deleteBucketMetricsConfiguration({
                Bucket,
                ExpectedBucketOwner,
                Id,
              })
              .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
          { discard: true },
        );

        yield* Effect.forEach(
          settings.MetricsConfigurations.puts,
          s3.putBucketMetricsConfiguration,
          { discard: true },
        );
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketNamedConfigurationsLayer = Layer.effect(
  S3BucketNamedConfigurations,
  S3BucketNamedConfigurations.make,
);
