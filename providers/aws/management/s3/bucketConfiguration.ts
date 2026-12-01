import type { makeS3Client } from "@nomoss/aws/s3";
import * as S3 from "@nomoss/aws/s3/schemas";
import type { makeS3ControlClient } from "@nomoss/aws/s3-control";
import {
  Array as Arr,
  Boolean as Bool,
  Data,
  Effect,
  Equal,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  prepareResourceEntries,
  reconcileResourceEntries,
} from "../../../../src/core/resource/resourceEntries.js";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";

export class InvalidBucketConfiguration extends Data.TaggedError(
  "InvalidBucketConfiguration",
)<{
  readonly message: string;
}> {}

export const invalidBucketWhen = (condition: boolean, message: string) =>
  Effect.fail(new InvalidBucketConfiguration({ message })).pipe(
    Effect.when(Effect.succeed(condition)),
  );

export const defined = <A>(fields: Readonly<Record<string, A>>) =>
  Record.filter(fields, Predicate.isNotUndefined);

export const bucketMissing = Schema.is(
  Schema.TaggedStruct("AwsServiceError", { statusCode: Schema.Literal(404) }),
);

const errorCode = (code: string) =>
  Schema.is(
    Schema.TaggedStruct("AwsServiceError", { code: Schema.Literal(code) }),
  );

const present = <A extends object>(value: A) =>
  Option.liftPredicate(value, (fields) => Object.keys(fields).length > 0).pipe(
    Option.getOrUndefined,
  );

const filterBy = (
  selectors: Readonly<Record<string, string | number | undefined>>,
  tags: ReadonlyArray<S3.Tag> = [],
) => {
  const fields = defined(selectors);
  const count = Record.size(fields) + tags.length;

  return Match.value(count).pipe(
    Match.when(0, () => ({})),
    Match.when(1, () =>
      Option.match(Arr.head(tags), {
        onNone: () => fields,
        onSome: (Tag) => ({ Tag }),
      }),
    ),
    Match.orElse(() => ({ And: defined({ ...fields, Tags: present(tags) }) })),
  );
};

const objectSize = Schema.decodeEffect(
  Schema.NumberFromString.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
  ),
);

const transitionStorageClass = (storageClass: string) =>
  Match.value(storageClass).pipe(
    Match.when("Glacier", () => "GLACIER"),
    Match.orElse((value) => value),
  );

const lifecycleRule = Effect.fnUntraced(function* (
  rule: NonNullable<
    AWSBucketRequest["LifecycleConfiguration"]
  >["Rules"][number],
) {
  const {
    Id,
    Status,
    Prefix,
    TagFilters,
    ObjectSizeGreaterThan,
    ObjectSizeLessThan,
    ExpirationDate,
    ExpirationInDays,
    ExpiredObjectDeleteMarker,
    Transition,
    Transitions,
    NoncurrentVersionTransition,
    NoncurrentVersionTransitions,
    NoncurrentVersionExpiration,
    NoncurrentVersionExpirationInDays,
    AbortIncompleteMultipartUpload,
  } = rule;
  const decodeSize = (value: string | undefined) =>
    Option.fromUndefinedOr(value).pipe(
      Option.map(objectSize),
      Effect.transposeOption,
      Effect.map(Option.getOrUndefined),
    );
  const size = yield* Effect.all({
    ObjectSizeGreaterThan: decodeSize(ObjectSizeGreaterThan),
    ObjectSizeLessThan: decodeSize(ObjectSizeLessThan),
  });
  const Filter = filterBy({ Prefix, ...size }, TagFilters);
  const transitions = [
    ...Arr.fromNullishOr(Transition),
    ...(Transitions ?? []),
  ].map(({ StorageClass, TransitionDate, TransitionInDays }) =>
    defined({
      StorageClass: transitionStorageClass(StorageClass),
      Date: TransitionDate,
      Days: TransitionInDays,
    }),
  );
  const noncurrentTransitions = [
    ...Arr.fromNullishOr(NoncurrentVersionTransition),
    ...(NoncurrentVersionTransitions ?? []),
  ].map(({ StorageClass, TransitionInDays, NewerNoncurrentVersions }) =>
    defined({
      StorageClass: transitionStorageClass(StorageClass),
      NoncurrentDays: TransitionInDays,
      NewerNoncurrentVersions,
    }),
  );
  const noncurrentDays =
    NoncurrentVersionExpiration?.NoncurrentDays ??
    NoncurrentVersionExpirationInDays;

  return defined({
    ID: Id,
    Status,
    Filter,
    Expiration: present(
      defined({
        Date: ExpirationDate,
        Days: ExpirationInDays,
        ExpiredObjectDeleteMarker,
      }),
    ),
    AbortIncompleteMultipartUpload,
    Transitions: present(transitions),
    NoncurrentVersionTransitions: present(noncurrentTransitions),
    NoncurrentVersionExpiration: present(
      defined({
        NoncurrentDays: noncurrentDays,
        NewerNoncurrentVersions:
          NoncurrentVersionExpiration?.NewerNoncurrentVersions,
      }),
    ),
  });
});

const notification = (Filter?: {
  readonly S3Key: {
    readonly Rules: ReadonlyArray<{
      readonly Name: string;
      readonly Value: string;
    }>;
  };
}) => Filter && { Key: { FilterRules: Filter.S3Key.Rules } };

const checksummed = { ChecksumAlgorithm: "SHA256" } as const;
const isAnalyticsExportFormat = Schema.is(S3.AnalyticsS3ExportFileFormat);

const acl = {
  Private: "private",
  PublicRead: "public-read",
  PublicReadWrite: "public-read-write",
  AuthenticatedRead: "authenticated-read",
} as const satisfies Readonly<Record<string, S3.BucketCannedACL>>;

export const bucketOwnership = (props: AWSBucketRequest) =>
  props.OwnershipControls?.Rules[0]?.ObjectOwnership ??
  Option.fromUndefinedOr(props.AccessControl).pipe(
    Option.filter((access) => access !== "Private"),
    Option.map(() => "BucketOwnerPreferred" as const),
    Option.getOrUndefined,
  );

export const objectLockEnabled = (props: AWSBucketRequest) =>
  props.ObjectLockEnabled === true ||
  props.ObjectLockConfiguration?.ObjectLockEnabled === "Enabled" ||
  props.ObjectLockConfiguration?.Rule !== undefined;

type BucketTarget = S3.HeadBucketRequest & {
  readonly ExpectedBucketOwner: string;
};

const putLogDeliveryAcl = Effect.fnUntraced(function* (
  s3: Effect.Success<typeof makeS3Client>,
  target: BucketTarget,
) {
  const { Owner } = yield* s3.getBucketAcl(target);
  const ID = yield* Effect.fromOption(Option.fromUndefinedOr(Owner?.ID));
  const logDelivery = {
    Type: "Group",
    URI: "http://acs.amazonaws.com/groups/s3/LogDelivery",
  } as const;

  yield* s3.putBucketAcl({
    ...target,
    ...checksummed,
    AccessControlPolicy: {
      Owner: { ID },
      Grants: [
        { Grantee: { Type: "CanonicalUser", ID }, Permission: "FULL_CONTROL" },
        { Grantee: logDelivery, Permission: "WRITE" },
        { Grantee: logDelivery, Permission: "READ_ACP" },
      ],
    },
  });
});

const reconcileBucketTags = Effect.fnUntraced(function* (
  s3: Effect.Success<typeof makeS3Client>,
  control: Effect.Success<typeof makeS3ControlClient>,
  target: BucketTarget,
  ResourceArn: string,
  desired: Readonly<Record<string, S3.Tag>>,
  previous: Readonly<Record<string, S3.Tag>>,
) {
  const { AbacStatus } = yield* s3.getBucketAbac(target);
  const enabled = AbacStatus?.Status === "Enabled";
  const tagged = { AccountId: target.ExpectedBucketOwner, ResourceArn };
  const read = Bool.match(enabled, {
    onTrue: () =>
      control
        .listTagsForResource(tagged)
        .pipe(Effect.map(({ Tags }) => Tags ?? [])),
    onFalse: () =>
      s3.getBucketTagging(target).pipe(
        Effect.map(({ TagSet }) => TagSet),
        Effect.catchIf(errorCode("NoSuchTagSet"), () => Effect.succeed([])),
      ),
  });

  return yield* reconcileResourceEntries(desired, previous, {
    key: (tag) => tag.Key,
    equivalent: Equal.equals,
    read,
    write: (changed, removed) =>
      Bool.match(enabled, {
        onTrue: () =>
          Effect.all(
            [
              control
                .tagResource({ ...tagged, Tags: changed })
                .pipe(Effect.when(Effect.succeed(changed.length > 0))),
              control
                .untagResource({
                  ...tagged,
                  TagKeys: removed.map(({ Key }) => Key),
                })
                .pipe(Effect.when(Effect.succeed(removed.length > 0))),
            ],
            { discard: true },
          ),
        onFalse: () =>
          read.pipe(
            Effect.flatMap((existing) => {
              const dropped = Record.fromIterableBy(removed, ({ Key }) => Key);
              const updated = Record.fromIterableBy(
                [
                  ...existing.filter(({ Key }) => !Record.has(dropped, Key)),
                  ...changed,
                ],
                ({ Key }) => Key,
              );
              const TagSet = Record.values(updated);

              return Bool.match(Arr.isReadonlyArrayEmpty(TagSet), {
                onTrue: () => s3.deleteBucketTagging(target),
                onFalse: () =>
                  s3.putBucketTagging({
                    ...target,
                    ...checksummed,
                    Tagging: { TagSet },
                  }),
              });
            }),
          ),
      }),
  });
});

export const prepareBucketConfiguration = Effect.fnUntraced(function* (
  s3: Effect.Success<typeof makeS3Client>,
  control: Effect.Success<typeof makeS3ControlClient>,
  target: BucketTarget,
  Arn: string,
  desired: AWSBucketRequest,
  previous: AWSBucketRequest = {},
) {
  const write = <A, E>(
    schema: Schema.Schema<A>,
    operation: (input: A) => Effect.Effect<unknown, E>,
    input: object,
  ) =>
    Schema.decodeUnknownEffect(Schema.toType(schema))({
      ...target,
      ...input,
    }).pipe(Effect.map((request) => operation(request).pipe(Effect.asVoid)));

  const change = <K extends keyof AWSBucketRequest, A, E, R>(
    key: K,
    put: (
      value: NonNullable<AWSBucketRequest[K]>,
    ) => Effect.Effect<Effect.Effect<A, E, R>, Schema.SchemaError>,
    remove: Effect.Effect<unknown, E, R> = Effect.void,
  ) =>
    Bool.match(Equal.equals(desired[key], previous[key]), {
      onTrue: () => Effect.succeed(Effect.void),
      onFalse: () =>
        Option.match(Option.fromUndefinedOr(desired[key]), {
          onNone: () => Effect.succeed(remove),
          onSome: put,
        }),
    });

  const entries = Effect.fnUntraced(function* <
    A extends { readonly Id: string },
    E,
  >(
    key: string,
    next: ReadonlyArray<A>,
    before: ReadonlyArray<A>,
    put: (
      value: A,
    ) => Effect.Effect<Effect.Effect<void, E>, Schema.SchemaError>,
    remove: (
      request: BucketTarget & { readonly Id: string },
    ) => Effect.Effect<unknown, E>,
  ) {
    const current = yield* prepareResourceEntries(
      key,
      next,
      (entry) => entry.Id,
      Equal.equals,
    );
    const dropped = before.filter(({ Id }) => !Record.has(current, Id));
    const writes = yield* Effect.forEach(Record.values(current), put);

    const apply = Effect.all(
      [
        Effect.forEach(
          dropped,
          ({ Id }) =>
            remove({ ...target, Id }).pipe(
              Effect.catchIf(bucketMissing, () => Effect.void),
            ),
          { discard: true },
        ),
        ...writes,
      ],
      { discard: true },
    );

    return { apply };
  });

  const lockEnabled = objectLockEnabled(desired);
  const wasLocked = objectLockEnabled(previous);
  const version =
    desired.VersioningConfiguration?.Status ??
    Bool.match(lockEnabled || wasLocked, {
      onTrue: () => "Enabled" as const,
      onFalse: () => previous.VersioningConfiguration && ("Suspended" as const),
    });
  const ownership = bucketOwnership(desired);
  const previousOwnership = bucketOwnership(previous);
  const access = desired.AccessControl;

  yield* Effect.all([
    invalidBucketWhen(
      lockEnabled && desired.ObjectLockEnabled === false,
      "S3 Object Lock retention requires ObjectLockEnabled",
    ),
    invalidBucketWhen(
      wasLocked && desired.ObjectLockEnabled === false,
      "S3 cannot disable Object Lock after it is enabled",
    ),
    invalidBucketWhen(
      (lockEnabled || wasLocked) && version === "Suspended",
      "S3 Object Lock requires bucket versioning to stay enabled",
    ),
    invalidBucketWhen(
      access !== undefined &&
        access !== "Private" &&
        ownership === "BucketOwnerEnforced",
      "S3 BucketOwnerEnforced ownership does not allow bucket ACLs",
    ),
    // The Registry Destination type includes formats for S3 Inventory. The
    // pinned S3 model's AnalyticsS3ExportFileFormat accepts only CSV, so a
    // storage class analysis update must reject the other formats before apply.
    // See ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (AnalyticsS3ExportFileFormat).
    invalidBucketWhen(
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
    ),
  ]);

  const abac =
    desired.AbacStatus ?? (previous.AbacStatus && ("Disabled" as const));
  const putAbac = yield* Option.match(Option.fromUndefinedOr(abac), {
    onNone: () => Effect.succeed(Effect.void),
    onSome: (Status) =>
      write(S3.PutBucketAbacRequest, s3.putBucketAbac, {
        ...checksummed,
        AbacStatus: { Status },
      }),
  });
  const putVersioning = yield* Option.match(Option.fromUndefinedOr(version), {
    onNone: () => Effect.succeed(Effect.void),
    onSome: (Status) =>
      write(S3.PutBucketVersioningRequest, s3.putBucketVersioning, {
        ...checksummed,
        VersioningConfiguration: { Status },
      }),
  });
  const setOwnership = yield* Match.value({
    changed:
      ownership !== previousOwnership ||
      !Equal.equals(desired.OwnershipControls, previous.OwnershipControls),
    controls:
      desired.OwnershipControls ??
      (ownership && { Rules: [{ ObjectOwnership: ownership }] }),
  }).pipe(
    Match.when({ changed: false }, () => Effect.succeed(Effect.void)),
    Match.when({ controls: Match.undefined }, () =>
      Effect.succeed(
        s3
          .deleteBucketOwnershipControls(target)
          .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
      ),
    ),
    Match.orElse(({ controls: OwnershipControls }) =>
      write(
        S3.PutBucketOwnershipControlsRequest,
        s3.putBucketOwnershipControls,
        {
          ...checksummed,
          OwnershipControls,
        },
      ),
    ),
  );

  const putAccess = yield* Match.value(access).pipe(
    Match.when(
      Match.is("AwsExecRead", "BucketOwnerFullControl", "BucketOwnerRead"),
      (value) =>
        Effect.fail(
          new InvalidBucketConfiguration({
            message: `S3 applies ${value} to objects; PutBucketAcl does not accept it for buckets`,
          }),
        ),
    ),
    Match.when("LogDeliveryWrite", () =>
      Effect.succeed(putLogDeliveryAcl(s3, target)),
    ),
    Match.orElse((value) =>
      Bool.match(
        ((value === undefined || value === "Private") &&
          ownership === undefined &&
          previous.AccessControl === undefined) ||
          ownership === "BucketOwnerEnforced",
        {
          onTrue: () => Effect.succeed(Effect.void),
          onFalse: () =>
            write(S3.PutBucketAclRequest, s3.putBucketAcl, {
              ACL: acl[value ?? "Private"],
            }),
        },
      ),
    ),
  );
  const lockConfiguration = Bool.match(
    lockEnabled ||
      (wasLocked && previous.ObjectLockConfiguration?.Rule !== undefined),
    {
      onTrue: () => ({
        ...desired.ObjectLockConfiguration,
        ObjectLockEnabled: "Enabled",
      }),
      onFalse: () => desired.ObjectLockConfiguration,
    },
  );
  const putObjectLock = yield* Option.match(
    Option.fromUndefinedOr(lockConfiguration),
    {
      onNone: () => Effect.succeed(Effect.void),
      onSome: (ObjectLockConfiguration) =>
        write(
          S3.PutObjectLockConfigurationRequest,
          s3.putObjectLockConfiguration,
          {
            ...checksummed,
            ObjectLockConfiguration,
          },
        ),
    },
  );

  const putPublicAccess = yield* change(
    "PublicAccessBlockConfiguration",
    (PublicAccessBlockConfiguration) =>
      write(S3.PutPublicAccessBlockRequest, s3.putPublicAccessBlock, {
        ...checksummed,
        PublicAccessBlockConfiguration,
      }),
    s3
      .deletePublicAccessBlock(target)
      .pipe(Effect.catchIf(bucketMissing, () => Effect.void)),
  );

  const operations = yield* Effect.all({
    AccelerateConfiguration: change(
      "AccelerateConfiguration",
      ({ AccelerationStatus: Status }) =>
        write(
          S3.PutBucketAccelerateConfigurationRequest,
          s3.putBucketAccelerateConfiguration,
          { AccelerateConfiguration: { Status } },
        ),
      s3.putBucketAccelerateConfiguration({
        ...target,
        AccelerateConfiguration: { Status: "Suspended" },
      }),
    ),
    BucketEncryption: change(
      "BucketEncryption",
      ({ ServerSideEncryptionConfiguration }) =>
        write(S3.PutBucketEncryptionRequest, s3.putBucketEncryption, {
          ...checksummed,
          ServerSideEncryptionConfiguration: {
            Rules: ServerSideEncryptionConfiguration.map(
              ({
                ServerSideEncryptionByDefault,
                BlockedEncryptionTypes,
                ...rule
              }) => ({
                ...rule,
                ...defined({
                  ApplyServerSideEncryptionByDefault:
                    ServerSideEncryptionByDefault,
                  BlockedEncryptionTypes,
                }),
              }),
            ),
          },
        }),
      s3.deleteBucketEncryption(target),
    ),
    CorsConfiguration: change(
      "CorsConfiguration",
      ({ CorsRules }) =>
        write(S3.PutBucketCorsRequest, s3.putBucketCors, {
          ...checksummed,
          CORSConfiguration: {
            CORSRules: CorsRules.map(({ Id, MaxAge, ...rule }) => ({
              ...rule,
              ...defined({ ID: Id, MaxAgeSeconds: MaxAge }),
            })),
          },
        }),
      s3.deleteBucketCors(target),
    ),
    LifecycleConfiguration: change(
      "LifecycleConfiguration",
      ({ Rules, TransitionDefaultMinimumObjectSize }) =>
        Effect.forEach(Rules, lifecycleRule).pipe(
          Effect.flatMap((Rules) =>
            write(
              S3.PutBucketLifecycleConfigurationRequest,
              s3.putBucketLifecycleConfiguration,
              {
                ...checksummed,
                ...defined({ TransitionDefaultMinimumObjectSize }),
                LifecycleConfiguration: { Rules },
              },
            ),
          ),
        ),
      s3.deleteBucketLifecycle(target),
    ),
    LoggingConfiguration: change(
      "LoggingConfiguration",
      ({ DestinationBucketName, LogFilePrefix, TargetObjectKeyFormat }) =>
        write(S3.PutBucketLoggingRequest, s3.putBucketLogging, {
          ...checksummed,
          BucketLoggingStatus: {
            LoggingEnabled: defined({
              TargetBucket: DestinationBucketName ?? target.Bucket,
              TargetPrefix: LogFilePrefix ?? "",
              TargetObjectKeyFormat,
            }),
          },
        }),
      s3.putBucketLogging({
        ...target,
        ...checksummed,
        BucketLoggingStatus: {},
      }),
    ),
    NotificationConfiguration: change(
      "NotificationConfiguration",
      ({
        EventBridgeConfiguration,
        LambdaConfigurations,
        QueueConfigurations,
        TopicConfigurations,
      }) =>
        write(
          S3.PutBucketNotificationConfigurationRequest,
          s3.putBucketNotificationConfiguration,
          {
            NotificationConfiguration: defined({
              EventBridgeConfiguration: Option.liftPredicate(
                EventBridgeConfiguration?.EventBridgeEnabled,
                (enabled) => enabled === true,
              ).pipe(
                Option.map(() => ({})),
                Option.getOrUndefined,
              ),
              LambdaFunctionConfigurations: LambdaConfigurations?.map(
                ({ Function: LambdaFunctionArn, Event, Filter }) =>
                  defined({
                    LambdaFunctionArn,
                    Events: [Event],
                    Filter: notification(Filter),
                  }),
              ),
              QueueConfigurations: QueueConfigurations?.map(
                ({ Queue: QueueArn, Event, Filter }) =>
                  defined({
                    QueueArn,
                    Events: [Event],
                    Filter: notification(Filter),
                  }),
              ),
              TopicConfigurations: TopicConfigurations?.map(
                ({ Topic: TopicArn, Event, Filter }) =>
                  defined({
                    TopicArn,
                    Events: [Event],
                    Filter: notification(Filter),
                  }),
              ),
            }),
          },
        ),
      s3.putBucketNotificationConfiguration({
        ...target,
        NotificationConfiguration: {},
      }),
    ),
    ReplicationConfiguration: change(
      "ReplicationConfiguration",
      ({ Role, Rules }) =>
        write(S3.PutBucketReplicationRequest, s3.putBucketReplication, {
          ...checksummed,
          ReplicationConfiguration: {
            Role,
            Rules: Rules.map(({ Id, Filter, ...rule }) => ({
              ...rule,
              ...defined({
                ID: Id,
                Filter:
                  Filter &&
                  defined({
                    Prefix: Filter.Prefix,
                    Tag: Filter.TagFilter,
                    And:
                      Filter.And &&
                      defined({
                        Prefix: Filter.And.Prefix,
                        Tags: Filter.And.TagFilters,
                      }),
                  }),
              }),
            })),
          },
        }),
      s3.deleteBucketReplication(target),
    ),
    WebsiteConfiguration: change(
      "WebsiteConfiguration",
      ({ ErrorDocument, IndexDocument, RedirectAllRequestsTo, RoutingRules }) =>
        write(S3.PutBucketWebsiteRequest, s3.putBucketWebsite, {
          ...checksummed,
          WebsiteConfiguration: defined({
            ErrorDocument: Option.fromUndefinedOr(ErrorDocument).pipe(
              Option.map((Key) => ({ Key })),
              Option.getOrUndefined,
            ),
            IndexDocument: Option.fromUndefinedOr(IndexDocument).pipe(
              Option.map((Suffix) => ({ Suffix })),
              Option.getOrUndefined,
            ),
            RedirectAllRequestsTo,
            RoutingRules: RoutingRules?.map(
              ({ RedirectRule: Redirect, RoutingRuleCondition: Condition }) =>
                defined({ Redirect, Condition }),
            ),
          }),
        }),
      s3.deleteBucketWebsite(target),
    ),
    AnalyticsConfigurations: entries(
      "AnalyticsConfigurations",
      desired.AnalyticsConfigurations ?? [],
      previous.AnalyticsConfigurations ?? [],
      ({ Id, Prefix, TagFilters, StorageClassAnalysis: { DataExport } }) =>
        write(
          S3.PutBucketAnalyticsConfigurationRequest,
          s3.putBucketAnalyticsConfiguration,
          {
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
          },
        ),
      s3.deleteBucketAnalyticsConfiguration,
    ),
    IntelligentTieringConfigurations: entries(
      "IntelligentTieringConfigurations",
      desired.IntelligentTieringConfigurations ?? [],
      previous.IntelligentTieringConfigurations ?? [],
      ({ Id, Prefix, TagFilters, ...configuration }) =>
        write(
          S3.PutBucketIntelligentTieringConfigurationRequest,
          s3.putBucketIntelligentTieringConfiguration,
          {
            Id,
            IntelligentTieringConfiguration: defined({
              ...configuration,
              Id,
              Filter: present(filterBy({ Prefix }, TagFilters)),
            }),
          },
        ),
      s3.deleteBucketIntelligentTieringConfiguration,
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
        write(
          S3.PutBucketInventoryConfigurationRequest,
          s3.putBucketInventoryConfiguration,
          {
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
          },
        ),
      s3.deleteBucketInventoryConfiguration,
    ),
    MetricsConfigurations: entries(
      "MetricsConfigurations",
      desired.MetricsConfigurations ?? [],
      previous.MetricsConfigurations ?? [],
      ({ Id, Prefix, TagFilters, AccessPointArn }) =>
        write(
          S3.PutBucketMetricsConfigurationRequest,
          s3.putBucketMetricsConfiguration,
          {
            Id,
            MetricsConfiguration: defined({
              Id,
              Filter: present(filterBy({ Prefix, AccessPointArn }, TagFilters)),
            }),
          },
        ),
      s3.deleteBucketMetricsConfiguration,
    ),
  });

  const { apply: metadata } = yield* prepareBucketMetadata(
    s3,
    target,
    desired,
    previous,
  );
  const tags = yield* prepareResourceEntries(
    "Tags",
    desired.Tags ?? [],
    (tag) => tag.Key,
    Equal.equals,
  );
  const oldTags = yield* prepareResourceEntries(
    "Tags",
    previous.Tags ?? [],
    (tag) => tag.Key,
    Equal.equals,
  );
  const apply = Effect.gen(function* () {
    yield* putPublicAccess;
    yield* putVersioning;

    // S3 rejects BucketOwnerEnforced while a bucket ACL grants access to a
    // different principal. Withdraw the ACL only when the stack configured it.
    // Read the current controls so a retry after enforcement skips the ACL write.
    // See ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketOwnershipControls and PutBucketAcl).
    yield* s3.getBucketOwnershipControls(target).pipe(
      Effect.map(({ OwnershipControls }) =>
        Option.fromUndefinedOr(OwnershipControls).pipe(
          Option.exists(({ Rules }) =>
            Arr.some(
              Rules,
              ({ ObjectOwnership }) =>
                ObjectOwnership === "BucketOwnerEnforced",
            ),
          ),
        ),
      ),
      Effect.catchIf(errorCode("OwnershipControlsNotFoundError"), () =>
        Effect.succeed(false),
      ),
      Effect.flatMap((enforced) =>
        s3
          .putBucketAcl({ ...target, ACL: acl.Private })
          .pipe(Effect.when(Effect.succeed(!enforced))),
      ),
      Effect.when(
        Effect.succeed(
          ownership === "BucketOwnerEnforced" &&
            previousOwnership !== "BucketOwnerEnforced" &&
            previous.AccessControl !== undefined &&
            previous.AccessControl !== "Private",
        ),
      ),
      Effect.andThen(setOwnership),
    );

    yield* putAccess;
    yield* putAbac;
    yield* putObjectLock;
    const {
      AnalyticsConfigurations,
      IntelligentTieringConfigurations,
      InventoryConfigurations,
      MetricsConfigurations,
      ...settings
    } = operations;
    yield* Effect.all(settings, { discard: true });
    yield* Effect.all(
      [
        AnalyticsConfigurations.apply,
        IntelligentTieringConfigurations.apply,
        InventoryConfigurations.apply,
        MetricsConfigurations.apply,
      ],
      { discard: true },
    );
    yield* metadata;

    const tagsManaged =
      !Record.isEmptyRecord(tags) || !Record.isEmptyRecord(oldTags);
    const tagsMatch = yield* reconcileBucketTags(
      s3,
      control,
      target,
      Arn,
      tags,
      oldTags,
    ).pipe(Effect.when(Effect.succeed(tagsManaged)));

    return () =>
      Effect.all([
        s3.getBucketVersioning(target).pipe(
          Effect.map(({ Status }) => Status === version),
          Effect.when(Effect.succeed(version !== undefined)),
          Effect.map(Option.getOrElse(() => true)),
        ),
        s3.getBucketAbac(target).pipe(
          Effect.map(({ AbacStatus }) => AbacStatus?.Status === abac),
          Effect.when(Effect.succeed(abac !== undefined)),
          Effect.map(Option.getOrElse(() => true)),
        ),
        Option.match(tagsMatch, {
          onNone: () => Effect.succeed(true),
          onSome: (confirm) => confirm(),
        }),
      ]).pipe(
        Effect.map((results) => Arr.every(results, (matches) => matches)),
      );
  });

  return { apply };
});

const prepareBucketMetadata = Effect.fnUntraced(function* (
  s3: Effect.Success<typeof makeS3Client>,
  target: BucketTarget,
  desired: AWSBucketRequest,
  previous: AWSBucketRequest,
) {
  const v1 = desired.MetadataTableConfiguration?.S3TablesDestination;
  const v2 = desired.MetadataConfiguration;
  const oldV1 = previous.MetadataTableConfiguration?.S3TablesDestination;
  const oldV2 = previous.MetadataConfiguration;
  const destination = (value: NonNullable<typeof v1>) =>
    Struct.pick(value, ["TableBucketArn", "TableName"]);
  const journal = (value: NonNullable<typeof v2>) =>
    Struct.pick(value.JournalTableConfiguration, [
      "RecordExpiration",
      "EncryptionConfiguration",
    ]);
  const inventory = (value: NonNullable<typeof v2>) =>
    value.InventoryTableConfiguration &&
    Struct.pick(value.InventoryTableConfiguration, [
      "ConfigurationState",
      "EncryptionConfiguration",
    ]);
  const annotation = (value: NonNullable<typeof v2>) =>
    value.AnnotationTableConfiguration &&
    Struct.pick(value.AnnotationTableConfiguration, [
      "ConfigurationState",
      "EncryptionConfiguration",
      "Role",
    ]);

  yield* invalidBucketWhen(
    v1 !== undefined && v2 !== undefined,
    "S3 allows one metadata configuration per bucket",
  );
  yield* invalidBucketWhen(
    v2 !== undefined &&
      oldV2 !== undefined &&
      !Equal.equals(
        journal(v2).EncryptionConfiguration,
        journal(oldV2).EncryptionConfiguration,
      ),
    "S3 only accepts journal table encryption when the metadata configuration is created",
  );

  const wanted = v1 && destination(v1);
  const owned = oldV1 && destination(oldV1);
  const changedV1 = !Equal.equals(wanted, owned);
  const newV1 = yield* Option.fromUndefinedOr(wanted).pipe(
    Option.filter(() => changedV1),
    Option.map((S3TablesDestination) =>
      Schema.decodeEffect(
        Schema.toType(S3.CreateBucketMetadataTableConfigurationRequest),
      )({
        ...target,
        ...checksummed,
        MetadataTableConfiguration: { S3TablesDestination },
      }),
    ),
    Effect.transposeOption,
  );
  const newV2 = yield* Option.fromUndefinedOr(v2).pipe(
    Option.filter(() => oldV2 === undefined),
    Option.map((value) =>
      Schema.decodeUnknownEffect(
        Schema.toType(S3.CreateBucketMetadataConfigurationRequest),
      )({
        ...target,
        ...checksummed,
        MetadataConfiguration: defined({
          JournalTableConfiguration: journal(value),
          InventoryTableConfiguration: inventory(value),
          AnnotationTableConfiguration: annotation(value),
        }),
      }),
    ),
    Effect.transposeOption,
  );

  const expiration = v2 && journal(v2).RecordExpiration;
  const oldExpiration = oldV2 && journal(oldV2).RecordExpiration;
  const nextInventory = v2 && inventory(v2);
  const nextAnnotation = v2 && annotation(v2);
  const oldInventory = oldV2 && inventory(oldV2);
  const oldAnnotation = oldV2 && annotation(oldV2);
  const apply = Effect.all(
    [
      s3.deleteBucketMetadataConfiguration(target).pipe(
        Effect.catchIf(bucketMissing, () => Effect.void),
        Effect.when(Effect.succeed(oldV2 !== undefined && v2 === undefined)),
      ),
      s3.getBucketMetadataTableConfiguration(target).pipe(
        Effect.map(
          ({ GetBucketMetadataTableConfigurationResult }) =>
            GetBucketMetadataTableConfigurationResult
              ?.MetadataTableConfigurationResult.S3TablesDestinationResult,
        ),
        Effect.catchIf(bucketMissing, () => Effect.undefined),
        Effect.flatMap((existing) => {
          const actual = existing && destination(existing);

          return invalidBucketWhen(
            actual !== undefined &&
              !Equal.equals(actual, wanted) &&
              !Equal.equals(actual, owned),
            "S3 bucket already has a different metadata table configuration",
          ).pipe(
            Effect.andThen(
              s3.deleteBucketMetadataTableConfiguration(target).pipe(
                Effect.catchIf(bucketMissing, () => Effect.void),
                Effect.when(
                  Effect.succeed(
                    actual !== undefined && !Equal.equals(actual, wanted),
                  ),
                ),
              ),
            ),
            Effect.andThen(
              newV1.pipe(
                Option.filter(() => !Equal.equals(actual, wanted)),
                Option.map(s3.createBucketMetadataTableConfiguration),
                Effect.transposeOption,
              ),
            ),
          );
        }),
        Effect.when(Effect.succeed(changedV1)),
      ),
      newV2.pipe(
        Option.map((request) =>
          s3.createBucketMetadataConfiguration(request).pipe(
            Effect.when(
              s3.getBucketMetadataConfiguration(target).pipe(
                Effect.map(
                  ({ GetBucketMetadataConfigurationResult }) =>
                    GetBucketMetadataConfigurationResult === undefined,
                ),
                Effect.catchIf(bucketMissing, () => Effect.succeed(true)),
              ),
            ),
          ),
        ),
        Effect.transposeOption,
      ),
      Option.fromUndefinedOr(expiration).pipe(
        Option.filter(
          (value) => oldV2 !== undefined && !Equal.equals(value, oldExpiration),
        ),
        Option.map((RecordExpiration) =>
          s3.updateBucketMetadataJournalTableConfiguration({
            ...target,
            ...checksummed,
            JournalTableConfiguration: { RecordExpiration },
          }),
        ),
        Effect.transposeOption,
      ),
      s3
        .updateBucketMetadataInventoryTableConfiguration({
          ...target,
          ...checksummed,
          InventoryTableConfiguration: nextInventory ?? {
            ConfigurationState: "DISABLED",
          },
        })
        .pipe(
          Effect.when(
            Effect.succeed(
              v2 !== undefined &&
                oldV2 !== undefined &&
                !Equal.equals(nextInventory, oldInventory),
            ),
          ),
        ),
      s3
        .updateBucketMetadataAnnotationTableConfiguration({
          ...target,
          ...checksummed,
          AnnotationTableConfiguration: nextAnnotation ?? {
            ConfigurationState: "DISABLED",
          },
        })
        .pipe(
          Effect.when(
            Effect.succeed(
              v2 !== undefined &&
                oldV2 !== undefined &&
                !Equal.equals(nextAnnotation, oldAnnotation),
            ),
          ),
        ),
    ],
    { discard: true },
  );

  return { apply };
});
