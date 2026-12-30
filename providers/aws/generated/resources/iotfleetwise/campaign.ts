// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w|*|-]+(\\.[\\w|*|-]+)*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^arn:(aws[a-zA-Z0-9-]*):s3:::.+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_:./!*'()]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):timestream:[a-zA-Z0-9-]+:[0-9]{12}:database\\/[a-zA-Z0-9_.-]+\\/table\\/[a-zA-Z0-9_.-]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z\\d\\-_:]+$", "u"),
);

const UpdateCampaignAction = Schema.Literals([
  "APPROVE",
  "SUSPEND",
  "RESUME",
  "UPDATE",
]).annotate({ identifier: "UpdateCampaignAction" });

const Compression = Schema.Literals(["OFF", "SNAPPY"]).annotate({
  identifier: "Compression",
});

const DataPartitionId = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9]+$",
    identifier: "DataPartitionId",
  }),
);

const SignalInformation = Schema.Struct({
  MaxSampleCount: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4294967295),
    ),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
    resourcePattern_2,
  ),
  MinimumSamplingIntervalMs: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4294967295),
    ),
  ),
  DataPartitionId: Schema.optionalKey(DataPartitionId),
}).annotate({ identifier: "SignalInformation" });

const TimeBasedSignalFetchConfig = Schema.Struct({
  ExecutionFrequencyMs: Schema.Finite.check(Schema.isGreaterThanOrEqualTo(1)),
}).annotate({ identifier: "TimeBasedSignalFetchConfig" });

const TriggerMode = Schema.Literals(["ALWAYS", "RISING_EDGE"]).annotate({
  identifier: "TriggerMode",
});

const ConditionBasedSignalFetchConfig = Schema.Struct({
  ConditionExpression: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
  ),
  TriggerMode: TriggerMode,
}).annotate({ identifier: "ConditionBasedSignalFetchConfig" });

const SignalFetchConfig = Schema.Union(
  [
    Schema.Struct({ TimeBased: TimeBasedSignalFetchConfig }).annotate({
      title: "TimeBased",
    }),
    Schema.Struct({ ConditionBased: ConditionBasedSignalFetchConfig }).annotate(
      { title: "ConditionBased" },
    ),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SignalFetchConfig" });

const SignalFetchInformation = Schema.Struct({
  FullyQualifiedName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(150),
    resourcePattern_3,
  ),
  SignalFetchConfig: SignalFetchConfig,
  ConditionLanguageVersion: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  Actions: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
}).annotate({ identifier: "SignalFetchInformation" });

const DataFormat = Schema.Literals(["JSON", "PARQUET"]).annotate({
  identifier: "DataFormat",
});

const StorageCompressionFormat = Schema.Literals(["NONE", "GZIP"]).annotate({
  identifier: "StorageCompressionFormat",
});

const S3Config = Schema.Struct({
  BucketArn: Schema.String.check(
    Schema.isMinCodePoints(16),
    Schema.isMaxCodePoints(100),
    resourcePattern_4,
  ),
  DataFormat: Schema.optionalKey(DataFormat),
  StorageCompressionFormat: Schema.optionalKey(StorageCompressionFormat),
  Prefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
}).annotate({ identifier: "S3Config" });

const TimestreamConfig = Schema.Struct({
  TimestreamTableArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_6,
  ),
  ExecutionRoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
}).annotate({ identifier: "TimestreamConfig" });

const MqttTopicConfig = Schema.Struct({
  MqttTopicArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_8,
  ),
  ExecutionRoleArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
}).annotate({ identifier: "MqttTopicConfig" });

const DataDestinationConfig = Schema.Union(
  [
    Schema.Struct({ S3Config: S3Config }).annotate({ title: "S3Config" }),
    Schema.Struct({ TimestreamConfig: TimestreamConfig }).annotate({
      title: "TimestreamConfig",
    }),
    Schema.Struct({ MqttTopicConfig: MqttTopicConfig }).annotate({
      title: "MqttTopicConfig",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DataDestinationConfig" });

const SpoolingMode = Schema.Literals(["OFF", "TO_DISK"]).annotate({
  identifier: "SpoolingMode",
});

const DiagnosticsMode = Schema.Literals(["OFF", "SEND_ACTIVE_DTCS"]).annotate({
  identifier: "DiagnosticsMode",
});

const TimeBasedCollectionScheme = Schema.Struct({
  PeriodMs: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(10000),
    Schema.isLessThanOrEqualTo(86400000),
  ),
}).annotate({ identifier: "TimeBasedCollectionScheme" });

const EventExpression = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "EventExpression",
  }),
);

const LanguageVersion = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1).annotate({
    expected: "a value greater than or equal to 1",
    identifier: "LanguageVersion",
  }),
);

const ConditionBasedCollectionScheme = Schema.Struct({
  MinimumTriggerIntervalMs: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4294967295),
    ),
  ),
  Expression: EventExpression,
  TriggerMode: Schema.optionalKey(TriggerMode),
  ConditionLanguageVersion: Schema.optionalKey(LanguageVersion),
}).annotate({ identifier: "ConditionBasedCollectionScheme" });

const CollectionScheme = Schema.Union(
  [
    Schema.Struct({
      TimeBasedCollectionScheme: TimeBasedCollectionScheme,
    }).annotate({ title: "TimeBasedCollectionScheme" }),
    Schema.Struct({
      ConditionBasedCollectionScheme: ConditionBasedCollectionScheme,
    }).annotate({ title: "ConditionBasedCollectionScheme" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CollectionScheme" });

const StorageMaximumSizeUnit = Schema.Literals(["MB", "GB", "TB"]).annotate({
  identifier: "StorageMaximumSizeUnit",
});

const StorageMaximumSizeValue = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1073741824).annotate({
    expected: "a value less than or equal to 1073741824",
    identifier: "StorageMaximumSizeValue",
  }),
);

const StorageMaximumSize = Schema.Struct({
  Unit: StorageMaximumSizeUnit,
  Value: StorageMaximumSizeValue,
}).annotate({ identifier: "StorageMaximumSize" });

const StorageMinimumTimeToLiveUnit = Schema.Literals([
  "HOURS",
  "DAYS",
  "WEEKS",
]).annotate({ identifier: "StorageMinimumTimeToLiveUnit" });

const StorageMinimumTimeToLiveValue = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10000).annotate({
    expected: "a value less than or equal to 10000",
    identifier: "StorageMinimumTimeToLiveValue",
  }),
);

const StorageMinimumTimeToLive = Schema.Struct({
  Unit: StorageMinimumTimeToLiveUnit,
  Value: StorageMinimumTimeToLiveValue,
}).annotate({ identifier: "StorageMinimumTimeToLive" });

const StorageLocation = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(4096).annotate({
    expected: "a string with at most 4096 code points",
    identifier: "StorageLocation",
  }),
);

const DataPartitionStorageOptions = Schema.Struct({
  MaximumSize: StorageMaximumSize,
  MinimumTimeToLive: StorageMinimumTimeToLive,
  StorageLocation: StorageLocation,
}).annotate({ identifier: "DataPartitionStorageOptions" });

const DataPartitionUploadOptions = Schema.Struct({
  Expression: EventExpression,
  ConditionLanguageVersion: Schema.optionalKey(LanguageVersion),
}).annotate({ identifier: "DataPartitionUploadOptions" });

const DataPartition = Schema.Struct({
  Id: DataPartitionId,
  StorageOptions: DataPartitionStorageOptions,
  UploadOptions: Schema.optionalKey(DataPartitionUploadOptions),
}).annotate({ identifier: "DataPartition" });

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Action: Schema.optionalKey(UpdateCampaignAction),
  Compression: Schema.optionalKey(Compression),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_9,
    ),
  ),
  Priority: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(0)),
  ),
  SignalsToCollect: Schema.optionalKey(
    Schema.Array(SignalInformation).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(1000),
    ),
  ),
  SignalsToFetch: Schema.optionalKey(
    Schema.Array(SignalFetchInformation).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(10),
    ),
  ),
  DataDestinationConfigs: Schema.optionalKey(
    Schema.Array(DataDestinationConfig).check(
      Schema.isMinLength(1),
      Schema.isMaxLength(1),
    ),
  ),
  StartTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_10,
  ),
  ExpiryTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  SpoolingMode: Schema.optionalKey(SpoolingMode),
  SignalCatalogArn: Schema.String,
  PostTriggerCollectionDuration: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(4294967295),
    ),
  ),
  DataExtraDimensions: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(150),
        resourcePattern_3,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  DiagnosticsMode: Schema.optionalKey(DiagnosticsMode),
  TargetArn: Schema.String,
  CollectionScheme: CollectionScheme,
  DataPartitions: Schema.optionalKey(
    Schema.Array(DataPartition).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
      Schema.isUnique(),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
});

const CampaignStatus = Schema.Literals([
  "CREATING",
  "WAITING_FOR_APPROVAL",
  "RUNNING",
  "SUSPENDED",
]).annotate({ identifier: "CampaignStatus" });

export type AWSCampaignProps = typeof AWSCampaignPropsSchema.Type;

export const AWSCampaignResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotfleetwise",
  resource: "campaign",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["TargetArn"],
      ["SignalCatalogArn"],
      ["PostTriggerCollectionDuration"],
      ["DiagnosticsMode"],
      ["SpoolingMode"],
      ["CollectionScheme"],
      ["Priority"],
      ["Compression"],
      ["StartTime"],
      ["ExpiryTime"],
      ["DataPartitions"],
      ["SignalsToCollect"],
      ["SignalsToFetch"],
      ["DataDestinationConfigs"],
    ],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSCampaignPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCampaignResourceSchema,
);

export type AWSCampaignOutputs = typeof AWSCampaignOutputsSchema.Type;

export const AWSCampaignOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(CampaignStatus),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModificationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_10,
  ),
});

export type AWSCampaignRequest = typeof AWSCampaignRequestSchema.Type;

export const AWSCampaignRequestSchema = ResourceInputProperties;

/**
 * The AWSCampaignResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCampaignResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotfleetwise"),
  resource: Schema.tag("campaign"),
});

/**
 * The AWSCampaignResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCampaignResource<
  Props = AWSCampaignProps,
> extends ResourceDeclaration<
  typeof AWSCampaignResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.CreationTime),
    );
  }
  /**
   * The LastModificationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationTime() {
    return this.readOutput(
      "LastModificationTime",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.LastModificationTime),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSCampaignOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCampaignOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCampaignOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCampaignDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCampaignDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCampaignResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCampaignResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCampaignResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCampaignResource(fields);
}

/**
 * The AWSCampaign function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCampaign = Effect.fn("AWSCampaign")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCampaignProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCampaignPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCampaignResourceTypeSchema,
    {
      propsSchema: AWSCampaignPropsSchema,
      requestSchema: AWSCampaignRequestSchema,
      outputsSchema: AWSCampaignOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCampaignResource = createAWSCampaignDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
