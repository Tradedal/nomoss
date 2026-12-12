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
  Schema,
  Struct,
} from "effect";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  bucketMissing,
  checksumAlgorithm,
  defined,
  invalidBucketWhen,
} from "./bucketRequests.js";

type ManagedMetadata = NonNullable<AWSBucketRequest["MetadataConfiguration"]>;
type CustomDestination = NonNullable<
  AWSBucketRequest["MetadataTableConfiguration"]
>["S3TablesDestination"];

type MetadataChange = Data.TaggedEnum<{
  RemoveManaged: { readonly target: BucketTarget };
  ChangeDestination: {
    readonly target: BucketTarget;
    readonly previous: Option.Option<S3.S3TablesDestination>;
    readonly create: Option.Option<S3.CreateBucketMetadataTableConfigurationRequest>;
  };
  CreateManaged: {
    readonly request: S3.CreateBucketMetadataConfigurationRequest;
  };
  UpdateJournal: {
    readonly request: S3.UpdateBucketMetadataJournalTableConfigurationRequest;
  };
  UpdateInventory: {
    readonly request: S3.UpdateBucketMetadataInventoryTableConfigurationRequest;
  };
  UpdateAnnotation: {
    readonly request: S3.UpdateBucketMetadataAnnotationTableConfigurationRequest;
  };
}>;

const MetadataChange = Data.taggedEnum<MetadataChange>();

type DestinationChange = Extract<
  MetadataChange,
  { readonly _tag: "ChangeDestination" }
>;

const destinationFields = ["TableBucketArn", "TableName"] as const;
const tableOutputFields = ["TableName", "TableArn"] as const;
const versionTwoConfiguration = Schema.is(
  Schema.TaggedStruct("AwsServiceError", { statusCode: Schema.Literal(405) }),
);

/**
 * The bucketMetadataObservation schema retains the provider settings and
 * provisioning status for confirmation. The bucket publishes only the
 * table identifiers and destination exposed by its output schema.
 */
export const bucketMetadataObservation = Schema.Union([
  Schema.TaggedStruct("Custom", {
    configuration: Schema.toType(S3.GetBucketMetadataTableConfigurationResult),
  }),
  Schema.TaggedStruct("Managed", {
    configuration: Schema.toType(S3.MetadataConfigurationResult),
  }),
]);

export type BucketMetadataObservation = typeof bucketMetadataObservation.Type;

class S3MetadataTableFailed extends Data.TaggedError("S3MetadataTableFailed")<{
  readonly bucket: string;
  readonly table: string;
  readonly details: S3.ErrorDetails | undefined;
}> {
  override get message() {
    return `S3 metadata ${this.table} table failed for ${this.bucket}: ${this.details?.ErrorMessage ?? this.details?.ErrorCode ?? "AWS did not return error details"}`;
  }
}

const rejectFailedTable = (
  { Bucket }: BucketTarget,
  table: string,
  status: string | undefined,
  details: S3.ErrorDetails | undefined,
) =>
  Effect.fail(
    new S3MetadataTableFailed({ bucket: Bucket, table, details }),
  ).pipe(Effect.when(Effect.succeed(status === "FAILED")));

/**
 * The S3BucketMetadata service changes the bucket's metadata without
 * replacing a destination that the application never owned.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketMetadataTableConfiguration)
 */
export class S3BucketMetadata extends Context.Service<S3BucketMetadata>()(
  "@nomoss/aws-provider/management/s3/bucketMetadata/S3BucketMetadata",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

      const readMetadata = Effect.fn("S3BucketMetadata.readMetadata")(
        (target: S3.GetBucketMetadataConfigurationRequest) =>
          s3.getBucketMetadataConfiguration(target).pipe(
            Effect.map(
              ({ GetBucketMetadataConfigurationResult: result }) =>
                result?.MetadataConfigurationResult,
            ),
            Effect.catchIf(bucketMissing, () => Effect.undefined),
            Effect.map(Option.fromUndefinedOr),
          ),
      );

      const readDestination = Effect.fn("S3BucketMetadata.readDestination")(
        (target: BucketTarget) =>
          s3.getBucketMetadataTableConfiguration(target).pipe(
            Effect.map(
              ({ GetBucketMetadataTableConfigurationResult }) =>
                GetBucketMetadataTableConfigurationResult,
            ),
            Effect.catchIf(bucketMissing, () => Effect.undefined),
            Effect.catchIf(versionTwoConfiguration, () => Effect.undefined),
            Effect.map(Option.fromUndefinedOr),
          ),
      );

      const observeManaged = Effect.fn("S3BucketMetadata.observeManaged")(
        (target: BucketTarget) =>
          readMetadata(target).pipe(
            Effect.map(
              Option.map(
                (configuration): BucketMetadataObservation => ({
                  _tag: "Managed",
                  configuration,
                }),
              ),
            ),
          ),
      );

      const observeCustom = Effect.fn("S3BucketMetadata.observeCustom")(
        (target: BucketTarget) =>
          readDestination(target).pipe(
            Effect.map(
              Option.map(
                (configuration): BucketMetadataObservation => ({
                  _tag: "Custom",
                  configuration,
                }),
              ),
            ),
          ),
      );

      /**
       * The observe service method reads the metadata version selected by
       * the declaration. A bucket whose declaration leaves metadata unmanaged
       * does not need this provider read to publish its outputs.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketMetadataConfiguration and GetBucketMetadataTableConfiguration)
       */
      const observe = Effect.fn("S3BucketMetadata.observe")(
        (target: BucketTarget, props: AWSBucketRequest) =>
          Match.value(props).pipe(
            Match.when({ MetadataConfiguration: Match.defined }, () =>
              observeManaged(target),
            ),
            Match.when({ MetadataTableConfiguration: Match.defined }, () =>
              observeCustom(target),
            ),
            Match.orElse(() =>
              Effect.succeed(Option.none<BucketMetadataObservation>()),
            ),
          ),
      );

      /**
       * The outputs service method projects the table identifiers and
       * destination from the same observation the policy confirms. V1 uses
       * the table in the requested destination that S3 reports.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (MetadataConfigurationResult and S3TablesDestinationResult)
       */
      const outputs = (observation: Option.Option<BucketMetadataObservation>) =>
        observation.pipe(
          Option.map(
            Match.typeTags<BucketMetadataObservation>()({
              Custom: ({ configuration }) => {
                const destination =
                  configuration.MetadataTableConfigurationResult
                    .S3TablesDestinationResult;

                return {
                  Destination: {
                    TableBucketType: "customer" as const,
                    TableBucketArn: destination.TableBucketArn,
                    TableNamespace: destination.TableNamespace,
                  },
                  JournalTableConfiguration: Struct.pick(
                    destination,
                    tableOutputFields,
                  ),
                };
              },
              Managed: ({ configuration }) => {
                const {
                  DestinationResult,
                  JournalTableConfigurationResult,
                  InventoryTableConfigurationResult,
                  AnnotationTableConfigurationResult,
                } = configuration;
                const destination = Option.fromUndefinedOr(
                  DestinationResult.TableBucketType,
                ).pipe(
                  Option.map((TableBucketType) => ({
                    ...DestinationResult,
                    TableBucketType,
                  })),
                  Option.getOrUndefined,
                );

                return defined({
                  Destination: destination,
                  InventoryTableConfiguration:
                    InventoryTableConfigurationResult &&
                    Struct.pick(
                      InventoryTableConfigurationResult,
                      tableOutputFields,
                    ),
                  AnnotationTableConfiguration:
                    AnnotationTableConfigurationResult &&
                    Struct.pick(
                      AnnotationTableConfigurationResult,
                      tableOutputFields,
                    ),
                  JournalTableConfiguration: Option.fromUndefinedOr(
                    JournalTableConfigurationResult,
                  ).pipe(
                    Option.map(Struct.pick(tableOutputFields)),
                    Option.getOrElse(() => ({})),
                  ),
                });
              },
            }),
          ),
          Option.getOrUndefined,
        );

      /**
       * The prepareManagedUpdates method rejects a change to journal
       * encryption because S3 accepts it at creation. Dropping a declared
       * inventory or annotation table submits the API request to disable it.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (CreateBucketMetadataConfiguration and UpdateBucketMetadataInventoryTableConfiguration)
       */
      const prepareManagedUpdates = Effect.fn(
        "S3BucketMetadata.prepareManagedUpdates",
      )(function* (
        { Bucket, ExpectedBucketOwner }: BucketTarget,
        desired: ManagedMetadata,
        previous: ManagedMetadata,
      ) {
        const nextJournal = desired.JournalTableConfiguration;
        const oldJournal = previous.JournalTableConfiguration;

        yield* invalidBucketWhen(
          !Equal.equals(
            nextJournal.EncryptionConfiguration,
            oldJournal.EncryptionConfiguration,
          ),
          "S3 only accepts journal table encryption when the metadata configuration is created",
        );

        const inventory = Option.fromUndefinedOr(
          desired.InventoryTableConfiguration,
        ).pipe(
          Option.getOrElse(() => ({ ConfigurationState: "DISABLED" as const })),
        );

        const annotation = Option.fromUndefinedOr(
          desired.AnnotationTableConfiguration,
        ).pipe(
          Option.getOrElse(() => ({ ConfigurationState: "DISABLED" as const })),
        );

        const requests = yield* Effect.all([
          Option.fromUndefinedOr(nextJournal.RecordExpiration).pipe(
            Option.filter(
              (value) => !Equal.equals(value, oldJournal.RecordExpiration),
            ),
            Option.map((RecordExpiration) =>
              Schema.decodeEffect(
                Schema.toType(
                  S3.UpdateBucketMetadataJournalTableConfigurationRequest,
                ),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                JournalTableConfiguration: { RecordExpiration },
              }).pipe(
                Effect.map((request) =>
                  MetadataChange.UpdateJournal({ request }),
                ),
              ),
            ),
            Effect.transposeOption,
          ),

          Option.liftPredicate(
            inventory,
            () =>
              !Equal.equals(
                desired.InventoryTableConfiguration,
                previous.InventoryTableConfiguration,
              ),
          ).pipe(
            Option.map((InventoryTableConfiguration) =>
              Schema.decodeEffect(
                Schema.toType(
                  S3.UpdateBucketMetadataInventoryTableConfigurationRequest,
                ),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                InventoryTableConfiguration,
              }).pipe(
                Effect.map((request) =>
                  MetadataChange.UpdateInventory({ request }),
                ),
              ),
            ),
            Effect.transposeOption,
          ),

          Option.liftPredicate(
            annotation,
            () =>
              !Equal.equals(
                desired.AnnotationTableConfiguration,
                previous.AnnotationTableConfiguration,
              ),
          ).pipe(
            Option.map((AnnotationTableConfiguration) =>
              Schema.decodeEffect(
                Schema.toType(
                  S3.UpdateBucketMetadataAnnotationTableConfigurationRequest,
                ),
              )({
                Bucket,
                ExpectedBucketOwner,
                ChecksumAlgorithm: checksumAlgorithm,
                AnnotationTableConfiguration,
              }).pipe(
                Effect.map((request) =>
                  MetadataChange.UpdateAnnotation({ request }),
                ),
              ),
            ),
            Effect.transposeOption,
          ),
        ]);

        return Arr.getSomes(requests);
      });

      /**
       * The prepareDestinationChange method selects a custom destination
       * change only when the table name or table bucket changed. It retains the
       * former destination so apply can check ownership before deleting it.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (S3TablesDestination and GetBucketMetadataTableConfiguration)
       */
      const prepareDestinationChange = Effect.fn(
        "S3BucketMetadata.prepareDestinationChange",
      )(function* (
        target: BucketTarget,
        desired: CustomDestination | undefined,
        previous: CustomDestination | undefined,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        const wanted = Option.fromUndefinedOr(desired).pipe(
          Option.map((value) => Struct.pick(value, destinationFields)),
        );
        const owned = Option.fromUndefinedOr(previous).pipe(
          Option.map((value) => Struct.pick(value, destinationFields)),
        );

        const changed = !Equal.equals(wanted, owned);

        const create = yield* wanted.pipe(
          Option.filter(() => changed),
          Option.map((S3TablesDestination) =>
            Schema.decodeEffect(
              Schema.toType(S3.CreateBucketMetadataTableConfigurationRequest),
            )({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              MetadataTableConfiguration: { S3TablesDestination },
            }),
          ),
          Effect.transposeOption,
        );

        return Option.liftPredicate(
          MetadataChange.ChangeDestination({ target, previous: owned, create }),
          () => changed,
        );
      });

      /**
       * The prepare method rejects a declaration that selects both metadata
       * APIs. Its result orders removal of the old configuration before
       * creation through the other API, and retains the expected settings
       * for confirmation.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (CreateBucketMetadataConfiguration and CreateBucketMetadataTableConfiguration)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (transposeOption)
       */
      const prepare = Effect.fn("S3BucketMetadata.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        const customDestination =
          desired.MetadataTableConfiguration?.S3TablesDestination;
        const managedMetadata = Option.fromUndefinedOr(
          desired.MetadataConfiguration,
        );
        const previousManaged = Option.fromUndefinedOr(
          previous.MetadataConfiguration,
        );
        const previousDestination =
          previous.MetadataTableConfiguration?.S3TablesDestination;

        yield* invalidBucketWhen(
          customDestination !== undefined && Option.isSome(managedMetadata),
          "S3 allows one metadata configuration per bucket",
        );

        const destination = yield* prepareDestinationChange(
          target,
          customDestination,
          previousDestination,
        );

        const createManaged = yield* managedMetadata.pipe(
          Option.filter(() => Option.isNone(previousManaged)),
          Option.map((MetadataConfiguration) =>
            Schema.decodeEffect(
              Schema.toType(S3.CreateBucketMetadataConfigurationRequest),
            )({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              MetadataConfiguration,
            }).pipe(
              Effect.map((request) =>
                MetadataChange.CreateManaged({ request }),
              ),
            ),
          ),
          Effect.transposeOption,
        );

        const updates = yield* Option.product(
          managedMetadata,
          previousManaged,
        ).pipe(
          Option.map(([desired, previous]) =>
            prepareManagedUpdates(target, desired, previous),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrElse(() => [])),
        );

        return {
          changes: Arr.appendAll(
            Arr.getSomes([
              Option.liftPredicate(
                MetadataChange.RemoveManaged({ target }),
                () =>
                  Option.isSome(previousManaged) &&
                  Option.isNone(managedMetadata),
              ),
              destination,
              createManaged,
            ]),
            updates,
          ),
          managedMetadata,
          previousManaged,
          customDestination,
          previousDestination,
        };
      });

      const confirmOptionalTable = Effect.fn(
        "S3BucketMetadata.confirmOptionalTable",
      )(function* (
        target: BucketTarget,
        table: "inventory" | "annotation",
        expected: S3.InventoryConfigurationState | undefined,
        observed: S3.InventoryTableConfigurationResult | undefined,
      ) {
        yield* rejectFailedTable(
          target,
          table,
          observed?.TableStatus,
          observed?.Error,
        ).pipe(Effect.when(Effect.succeed(expected === "ENABLED")));

        return Match.value(expected).pipe(
          Match.when(undefined, () => true),
          Match.when(
            "DISABLED",
            () =>
              observed === undefined ||
              observed.ConfigurationState === "DISABLED",
          ),
          Match.when(
            "ENABLED",
            () =>
              observed?.ConfigurationState === "ENABLED" &&
              (observed.TableStatus === "BACKFILLING" ||
                observed.TableStatus === "ACTIVE"),
          ),
          Match.exhaustive,
        );
      });

      const confirmManagedMetadata = Effect.fn(
        "S3BucketMetadata.confirmManagedMetadata",
      )(function* (
        target: BucketTarget,
        desired: ManagedMetadata,
        previous: Option.Option<ManagedMetadata>,
        observed: S3.MetadataConfigurationResult,
      ) {
        const {
          DestinationResult,
          JournalTableConfigurationResult: journal,
          InventoryTableConfigurationResult: inventory,
          AnnotationTableConfigurationResult: annotation,
        } = observed;

        yield* invalidBucketWhen(
          DestinationResult.TableBucketType === "customer",
          "S3 bucket has a custom destination instead of managed metadata",
        );
        yield* rejectFailedTable(
          target,
          "journal",
          journal?.TableStatus,
          journal?.Error,
        );

        const expectedInventory =
          desired.InventoryTableConfiguration?.ConfigurationState ??
          previous.pipe(
            Option.filter(
              ({ InventoryTableConfiguration }) =>
                InventoryTableConfiguration !== undefined,
            ),
            Option.map(() => "DISABLED" as const),
            Option.getOrUndefined,
          );
        const expectedAnnotation =
          desired.AnnotationTableConfiguration?.ConfigurationState ??
          previous.pipe(
            Option.filter(
              ({ AnnotationTableConfiguration }) =>
                AnnotationTableConfiguration !== undefined,
            ),
            Option.map(() => "DISABLED" as const),
            Option.getOrUndefined,
          );

        // A journal can publish identifiers once active. Enabled optional
        // tables can be confirmed during backfill, which can take hours.
        // See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
        // (JournalTableConfigurationResult and InventoryTableConfigurationResult).
        const inventoryReady = yield* confirmOptionalTable(
          target,
          "inventory",
          expectedInventory,
          inventory,
        );
        const annotationReady = yield* confirmOptionalTable(
          target,
          "annotation",
          expectedAnnotation,
          annotation,
        );

        const { RecordExpiration: expectedExpiration } =
          desired.JournalTableConfiguration;
        const expectedRole = desired.AnnotationTableConfiguration?.Role;

        return (
          journal?.TableStatus === "ACTIVE" &&
          journal.TableArn !== undefined &&
          journal.TableArn.length > 0 &&
          journal.RecordExpiration.Expiration ===
            expectedExpiration.Expiration &&
          (expectedExpiration.Expiration === "DISABLED" ||
            expectedExpiration.Days === undefined ||
            journal.RecordExpiration.Days === expectedExpiration.Days) &&
          inventoryReady &&
          annotationReady &&
          (expectedAnnotation !== "ENABLED" ||
            expectedRole === undefined ||
            annotation?.Role === expectedRole)
        );
      });

      const confirmCustomMetadata = Effect.fn(
        "S3BucketMetadata.confirmCustomMetadata",
      )(function* (
        target: BucketTarget,
        expected: S3.S3TablesDestination,
        configuration: S3.GetBucketMetadataTableConfigurationResult,
      ) {
        const actual =
          configuration.MetadataTableConfigurationResult
            .S3TablesDestinationResult;

        yield* rejectFailedTable(
          target,
          "custom",
          configuration.Status,
          configuration.Error,
        );

        return (
          configuration.Status === "ACTIVE" &&
          Equal.equals(
            Struct.pick(actual, destinationFields),
            Struct.pick(expected, destinationFields),
          )
        );
      });

      const confirmManagedWithdrawal = Effect.fn(
        "S3BucketMetadata.confirmManagedWithdrawal",
      )(function* (target: BucketTarget) {
        const live = yield* readMetadata(target);

        return (
          Option.isNone(live) ||
          live.value.DestinationResult.TableBucketType === "customer"
        );
      });

      const confirmCustomWithdrawal = Effect.fn(
        "S3BucketMetadata.confirmCustomWithdrawal",
      )(function* (
        target: BucketTarget,
        previousDestination: S3.S3TablesDestination,
      ) {
        const live = yield* readDestination(target);

        return !Option.exists(live, ({ MetadataTableConfigurationResult }) =>
          Equal.equals(
            Struct.pick(
              MetadataTableConfigurationResult.S3TablesDestinationResult,
              destinationFields,
            ),
            Struct.pick(previousDestination, destinationFields),
          ),
        );
      });

      /**
       * A successful result confirms the requested settings or the removal of
       * the previously declared metadata. A different destination can remain
       * attached after withdrawal when it belongs to another owner.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (MetadataConfigurationResult and GetBucketMetadataTableConfiguration)
       */
      const confirm = Effect.fn("S3BucketMetadata.confirm")(
        (
          target: BucketTarget,
          plan: Effect.Success<ReturnType<typeof prepare>>,
          observed: BucketMetadataObservation | undefined,
        ) =>
          Match.value({ plan, observed }).pipe(
            Match.when(
              {
                plan: { customDestination: Match.defined },
                observed: { _tag: "Custom" },
              },
              ({ plan, observed }) =>
                confirmCustomMetadata(
                  target,
                  plan.customDestination,
                  observed.configuration,
                ),
            ),
            Match.when(
              {
                plan: { managedMetadata: { _tag: "Some" } },
                observed: { _tag: "Managed" },
              },
              ({ plan, observed }) =>
                confirmManagedMetadata(
                  target,
                  plan.managedMetadata.value,
                  plan.previousManaged,
                  observed.configuration,
                ),
            ),
            Match.when({ plan: { customDestination: Match.defined } }, () =>
              Effect.succeed(false),
            ),
            Match.when({ plan: { managedMetadata: { _tag: "Some" } } }, () =>
              Effect.succeed(false),
            ),
            Match.when({ plan: { previousManaged: { _tag: "Some" } } }, () =>
              confirmManagedWithdrawal(target),
            ),
            Match.when(
              { plan: { previousDestination: Match.defined } },
              ({ plan }) =>
                confirmCustomWithdrawal(target, plan.previousDestination),
            ),
            Match.orElse(() => Effect.succeed(true)),
          ),
      );

      /**
       * The changeDestination method refuses to delete a destination the
       * application did not declare. After an interrupted replacement, a
       * destination that already matches the create request needs no write.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketMetadataTableConfiguration and DeleteBucketMetadataTableConfiguration)
       */
      const changeDestination = Effect.fn("S3BucketMetadata.changeDestination")(
        function* (change: DestinationChange) {
          const live = yield* readDestination(change.target).pipe(
            Effect.map(
              Option.map(({ MetadataTableConfigurationResult }) =>
                Struct.pick(
                  MetadataTableConfigurationResult.S3TablesDestinationResult,
                  destinationFields,
                ),
              ),
            ),
          );

          const requested = change.create.pipe(
            Option.map(
              ({ MetadataTableConfiguration }) =>
                MetadataTableConfiguration.S3TablesDestination,
            ),
          );
          const unchanged = Equal.equals(live, requested);
          const owned =
            Option.isSome(live) && Equal.equals(live, change.previous);

          yield* invalidBucketWhen(
            Option.isSome(requested) &&
              Option.isSome(live) &&
              !unchanged &&
              !owned,
            "S3 bucket already has a different metadata table configuration",
          );

          yield* s3.deleteBucketMetadataTableConfiguration(change.target).pipe(
            Effect.catchIf(bucketMissing, () => Effect.void),
            Effect.when(Effect.succeed(owned && !unchanged)),
          );

          yield* change.create.pipe(
            Option.filter(() => !unchanged),
            Option.map(s3.createBucketMetadataTableConfiguration),
            Effect.transposeOption,
          );
        },
      );

      /**
       * The createManagedMetadata method checks for an existing configuration
       * so a retry can continue after S3 has accepted the create request.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketMetadataConfiguration)
       */
      const createManagedMetadata = Effect.fn(
        "S3BucketMetadata.createManagedMetadata",
      )(function* (request: S3.CreateBucketMetadataConfigurationRequest) {
        const existing = yield* readMetadata(request);

        yield* invalidBucketWhen(
          Option.exists(
            existing,
            ({ DestinationResult }) =>
              DestinationResult.TableBucketType === "customer",
          ),
          "S3 bucket already has a custom metadata destination",
        );

        yield* s3
          .createBucketMetadataConfiguration(request)
          .pipe(Effect.when(Effect.succeed(Option.isNone(existing))));
      });

      // The V2 delete API can remove either version. Check the destination
      // first so an unrelated customer destination remains in place.
      // See refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json
      // (GetBucketMetadataConfiguration and DeleteBucketMetadataConfiguration).
      const removeManagedMetadata = Effect.fn(
        "S3BucketMetadata.removeManagedMetadata",
      )(function* (target: BucketTarget) {
        const existing = yield* readMetadata(target);

        yield* invalidBucketWhen(
          Option.exists(
            existing,
            ({ DestinationResult }) =>
              DestinationResult.TableBucketType === undefined,
          ),
          "S3 did not report the type of metadata destination",
        );

        yield* s3.deleteBucketMetadataConfiguration(target).pipe(
          Effect.catchIf(bucketMissing, () => Effect.void),
          Effect.when(
            Effect.succeed(
              Option.exists(
                existing,
                ({ DestinationResult }) =>
                  DestinationResult.TableBucketType === "aws",
              ),
            ),
          ),
        );
      });

      /**
       * The apply method executes the prepared changes in order. A failed
       * ownership check or AWS request prevents the remaining writes.
       *
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (forEach)
       */
      const apply = Effect.fn("S3BucketMetadata.apply")(
        (changes: ReadonlyArray<MetadataChange>) =>
          Effect.forEach(
            changes,
            Match.typeTags<MetadataChange>()({
              RemoveManaged: ({ target }) => removeManagedMetadata(target),

              ChangeDestination: changeDestination,
              CreateManaged: ({ request }) => createManagedMetadata(request),

              UpdateJournal: ({ request }) =>
                s3.updateBucketMetadataJournalTableConfiguration(request),
              UpdateInventory: ({ request }) =>
                s3.updateBucketMetadataInventoryTableConfiguration(request),
              UpdateAnnotation: ({ request }) =>
                s3.updateBucketMetadataAnnotationTableConfiguration(request),
            }),
            { discard: true },
          ),
      );

      return { observe, outputs, prepare, apply, confirm };
    }),
  },
) {}

export const s3BucketMetadataLayer = Layer.effect(
  S3BucketMetadata,
  S3BucketMetadata.make,
);
