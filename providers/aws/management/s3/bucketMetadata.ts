import { makeS3Client } from "@nomoss/aws/s3";
import * as S3 from "@nomoss/aws/s3/schemas";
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

/**
 * The S3BucketMetadata service changes the bucket's metadata without
 * replacing a destination that the application never owned.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketMetadataTableConfiguration)
 */
export class S3BucketMetadata extends Context.Service<S3BucketMetadata>()(
  "@nomoss/aws/management/s3/bucketMetadata/S3BucketMetadata",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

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
       * creation through the other API. The policy also learns whether to
       * wait for a managed journal table.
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

        yield* invalidBucketWhen(
          customDestination !== undefined && Option.isSome(managedMetadata),
          "S3 allows one metadata configuration per bucket",
        );

        const destination = yield* prepareDestinationChange(
          target,
          customDestination,
          previous.MetadataTableConfiguration?.S3TablesDestination,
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
          requiresJournalTable: Option.isSome(managedMetadata),
        };
      });

      /**
       * The changeDestination method refuses to delete a destination the
       * application did not declare. After an interrupted replacement, a
       * destination that already matches the create request needs no write.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (GetBucketMetadataTableConfiguration and DeleteBucketMetadataTableConfiguration)
       */
      const changeDestination = Effect.fn("S3BucketMetadata.changeDestination")(
        function* (change: DestinationChange) {
          const live = yield* s3
            .getBucketMetadataTableConfiguration(change.target)
            .pipe(
              Effect.map(({ GetBucketMetadataTableConfigurationResult }) =>
                Option.fromUndefinedOr(
                  GetBucketMetadataTableConfigurationResult,
                ).pipe(
                  Option.map(({ MetadataTableConfigurationResult }) =>
                    Struct.pick(
                      MetadataTableConfigurationResult.S3TablesDestinationResult,
                      destinationFields,
                    ),
                  ),
                ),
              ),
              Effect.catchIf(bucketMissing, () => Effect.succeedNone),
            );

          const requested = change.create.pipe(
            Option.map(
              ({ MetadataTableConfiguration }) =>
                MetadataTableConfiguration.S3TablesDestination,
            ),
          );
          const unchanged = Equal.equals(live, requested);

          yield* invalidBucketWhen(
            Option.isSome(live) &&
              !unchanged &&
              !Equal.equals(live, change.previous),
            "S3 bucket already has a different metadata table configuration",
          );

          yield* s3.deleteBucketMetadataTableConfiguration(change.target).pipe(
            Effect.catchIf(bucketMissing, () => Effect.void),
            Effect.when(Effect.succeed(Option.isSome(live) && !unchanged)),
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
      )((request: S3.CreateBucketMetadataConfigurationRequest) =>
        s3.createBucketMetadataConfiguration(request).pipe(
          Effect.when(
            s3
              .getBucketMetadataConfiguration({
                Bucket: request.Bucket,
                ExpectedBucketOwner: request.ExpectedBucketOwner,
              })
              .pipe(
                Effect.map(
                  ({ GetBucketMetadataConfigurationResult }) =>
                    GetBucketMetadataConfigurationResult === undefined,
                ),
                Effect.catchIf(bucketMissing, () => Effect.succeed(true)),
              ),
          ),
        ),
      );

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
              RemoveManaged: ({ target }) =>
                s3
                  .deleteBucketMetadataConfiguration(target)
                  .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),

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

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketMetadataLayer = Layer.effect(
  S3BucketMetadata,
  S3BucketMetadata.make,
);
