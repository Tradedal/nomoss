import { makeS3Client } from "@nomoss/aws-sdk/s3";
import * as S3 from "@nomoss/aws-sdk/s3/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import {
  type BucketTarget,
  bucketMissing,
  defined,
  filterBy,
  invalidBucketWhen,
  present,
} from "./bucketRequests.js";

type NamedConfiguration = Data.TaggedEnum<{
  Analytics: { readonly request: S3.PutBucketAnalyticsConfigurationRequest };
  IntelligentTiering: {
    readonly request: S3.PutBucketIntelligentTieringConfigurationRequest;
  };
  Inventory: { readonly request: S3.PutBucketInventoryConfigurationRequest };
  Metrics: { readonly request: S3.PutBucketMetricsConfigurationRequest };
}>;

const NamedConfiguration = Data.taggedEnum<NamedConfiguration>();
const configurationKey = ({ _tag, request }: NamedConfiguration) =>
  `${_tag}:${request.Id}`;
const namedTarget = ({ request }: NamedConfiguration) =>
  Struct.pick(request, ["Bucket", "ExpectedBucketOwner", "Id"]);
const isAnalyticsExportFormat = Schema.is(S3.AnalyticsS3ExportFileFormat);

/**
 * The S3BucketNamedConfigurations service manages individual configuration
 * IDs. The same ID can name configurations in different collections, and
 * withdrawing one leaves the other collections and unrelated IDs in place.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketAnalyticsConfiguration and PutBucketMetricsConfiguration)
 * @see ../resourceEntries.ts (forEntries and compare)
 */
export class S3BucketNamedConfigurations extends Context.Service<S3BucketNamedConfigurations>()(
  "@nomoss/aws-provider/management/s3/bucketNamedConfigurations/S3BucketNamedConfigurations",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;
      const collections = yield* AwsResourceEntries;
      const entries = collections.forEntries(
        "S3 bucket configurations",
        configurationKey,
        Equal.equals,
      );

      const prepareRequests = Effect.fn(
        "S3BucketNamedConfigurations.prepareRequests",
      )(
        <
          Entry,
          Request extends Schema.Constraint,
          Configuration extends NamedConfiguration,
        >(
          declared: ReadonlyArray<Entry>,
          schema: Request,
          configuration: (entry: {
            readonly request: Request["Type"];
          }) => Configuration,
          request: (entry: Entry) => unknown,
        ) =>
          Effect.forEach(declared, (entry) =>
            Schema.decodeUnknownEffect(Schema.toType(schema))(
              request(entry),
            ).pipe(Effect.map((request) => configuration({ request }))),
          ),
      );

      const prepareDeclaration = Effect.fn(
        "S3BucketNamedConfigurations.prepareDeclaration",
      )(function* (target: BucketTarget, props: AWSBucketRequest) {
        const { Bucket, ExpectedBucketOwner } = target;

        // Analytics and Inventory share the Registry export type. S3
        // storage class analysis accepts CSV, so reject other formats
        // before sending any bucket settings.
        // See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
        // (AnalyticsS3ExportFileFormat).
        yield* invalidBucketWhen(
          Option.fromUndefinedOr(props.AnalyticsConfigurations).pipe(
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

        const entries = yield* Effect.all({
          AnalyticsConfigurations: prepareRequests(
            props.AnalyticsConfigurations ?? [],
            S3.PutBucketAnalyticsConfigurationRequest,
            NamedConfiguration.Analytics,
            ({
              Id,
              Prefix,
              TagFilters,
              StorageClassAnalysis: { DataExport },
            }) => ({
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
                        BucketAccountId: DataExport.Destination.BucketAccountId,
                        Prefix: DataExport.Destination.Prefix,
                      }),
                    },
                  },
                }),
              }),
            }),
          ),

          IntelligentTieringConfigurations: prepareRequests(
            props.IntelligentTieringConfigurations ?? [],
            S3.PutBucketIntelligentTieringConfigurationRequest,
            NamedConfiguration.IntelligentTiering,
            ({ Id, Prefix, Status, TagFilters, Tierings }) => ({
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

          InventoryConfigurations: prepareRequests(
            props.InventoryConfigurations ?? [],
            S3.PutBucketInventoryConfigurationRequest,
            NamedConfiguration.Inventory,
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
            }) => ({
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

          MetricsConfigurations: prepareRequests(
            props.MetricsConfigurations ?? [],
            S3.PutBucketMetricsConfigurationRequest,
            NamedConfiguration.Metrics,
            ({ Id, Prefix, TagFilters, AccessPointArn }) => ({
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

        return [
          ...entries.AnalyticsConfigurations,
          ...entries.IntelligentTieringConfigurations,
          ...entries.InventoryConfigurations,
          ...entries.MetricsConfigurations,
        ];
      });

      // GET accepts one configuration ID. Read the desired and withdrawn
      // IDs so an unrelated configuration can never enter this write plan.
      // See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
      // (GetBucketAnalyticsConfiguration, GetBucketIntelligentTieringConfiguration,
      // GetBucketInventoryConfiguration and GetBucketMetricsConfiguration).
      const read = Effect.fn("S3BucketNamedConfigurations.read")(
        (configuration: NamedConfiguration) =>
          Match.value(configuration).pipe(
            Match.tagsExhaustive({
              Analytics: ({ request }) =>
                s3
                  .getBucketAnalyticsConfiguration(namedTarget(configuration))
                  .pipe(
                    Effect.map(({ AnalyticsConfiguration }) =>
                      Option.fromUndefinedOr(AnalyticsConfiguration).pipe(
                        Option.map((observed) =>
                          NamedConfiguration.Analytics({
                            request: {
                              ...request,
                              Id: observed.Id,
                              AnalyticsConfiguration: observed,
                            },
                          }),
                        ),
                      ),
                    ),
                  ),
              IntelligentTiering: ({ request }) =>
                s3
                  .getBucketIntelligentTieringConfiguration(
                    namedTarget(configuration),
                  )
                  .pipe(
                    Effect.map(({ IntelligentTieringConfiguration }) =>
                      Option.fromUndefinedOr(
                        IntelligentTieringConfiguration,
                      ).pipe(
                        Option.map((observed) =>
                          NamedConfiguration.IntelligentTiering({
                            request: {
                              ...request,
                              Id: observed.Id,
                              IntelligentTieringConfiguration: observed,
                            },
                          }),
                        ),
                      ),
                    ),
                  ),
              Inventory: ({ request }) =>
                s3
                  .getBucketInventoryConfiguration(namedTarget(configuration))
                  .pipe(
                    Effect.map(({ InventoryConfiguration }) =>
                      Option.fromUndefinedOr(InventoryConfiguration).pipe(
                        Option.map((observed) =>
                          NamedConfiguration.Inventory({
                            request: {
                              ...request,
                              Id: observed.Id,
                              InventoryConfiguration: observed,
                            },
                          }),
                        ),
                      ),
                    ),
                  ),
              Metrics: ({ request }) =>
                s3
                  .getBucketMetricsConfiguration(namedTarget(configuration))
                  .pipe(
                    Effect.map(({ MetricsConfiguration }) =>
                      Option.fromUndefinedOr(MetricsConfiguration).pipe(
                        Option.map((observed) =>
                          NamedConfiguration.Metrics({
                            request: {
                              ...request,
                              Id: observed.Id,
                              MetricsConfiguration: observed,
                            },
                          }),
                        ),
                      ),
                    ),
                  ),
            }),
            Effect.catchIf(bucketMissing, () => Effect.succeedNone),
            entries.verifyKey(configurationKey(configuration)),
          ),
      );

      const remove = Effect.fn("S3BucketNamedConfigurations.remove")(
        (configuration: NamedConfiguration) => {
          const target = namedTarget(configuration);

          return Match.value(configuration).pipe(
            Match.tagsExhaustive({
              Analytics: () => s3.deleteBucketAnalyticsConfiguration(target),
              IntelligentTiering: () =>
                s3.deleteBucketIntelligentTieringConfiguration(target),
              Inventory: () => s3.deleteBucketInventoryConfiguration(target),
              Metrics: () => s3.deleteBucketMetricsConfiguration(target),
            }),
            Effect.catchIf(bucketMissing, () => Effect.void),
          );
        },
      );

      const put = Match.typeTags<NamedConfiguration>()({
        Analytics: ({ request }) => s3.putBucketAnalyticsConfiguration(request),
        IntelligentTiering: ({ request }) =>
          s3.putBucketIntelligentTieringConfiguration(request),
        Inventory: ({ request }) => s3.putBucketInventoryConfiguration(request),
        Metrics: ({ request }) => s3.putBucketMetricsConfiguration(request),
      });

      /**
       * The prepare service method validates the requests before the policy
       * writes settings to S3. The returned plan compares AWS's configuration
       * for each managed ID. A fresh read confirms pending additions and
       * withdrawals while unrelated configurations remain outside the plan.
       *
       * @see ../resourceEntries.ts (planChanges and confirmed)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
       */
      const prepare = Effect.fn("S3BucketNamedConfigurations.prepare")(
        function* (
          target: BucketTarget,
          desired: AWSBucketRequest,
          previous: AWSBucketRequest,
        ) {
          const planned = yield* Effect.all({
            desired: prepareDeclaration(target, desired).pipe(
              Effect.flatMap(entries.prepare),
            ),
            previous: prepareDeclaration(target, previous).pipe(
              Effect.flatMap(entries.prepare),
            ),
          });

          const comparison = entries.compare(planned.desired, planned.previous);
          const tracked = Record.values(
            Record.union(
              planned.desired,
              planned.previous,
              (requested) => requested,
            ),
          );

          const observe = Effect.fn("S3BucketNamedConfigurations.observe")(() =>
            Effect.forEach(tracked, read).pipe(Effect.map(Arr.getSomes)),
          );

          const apply = Effect.fn("S3BucketNamedConfigurations.apply")(() =>
            observe().pipe(
              comparison.planChanges,
              Stream.runForEach(({ changed, removed }) =>
                Effect.forEach(removed, remove, { discard: true }).pipe(
                  Effect.andThen(() =>
                    Effect.forEach(changed, put, { discard: true }),
                  ),
                ),
              ),
            ),
          );

          return {
            apply: apply(),
            confirm: observe().pipe(comparison.confirmed),
          };
        },
      );

      return { prepare };
    }),
  },
) {}

export const s3BucketNamedConfigurationsLayer = Layer.effect(
  S3BucketNamedConfigurations,
  S3BucketNamedConfigurations.make,
);
