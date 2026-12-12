// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:[0-9]{12}:data-automation-invocation\\/[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):data-automation-profile\\/[a-zA-Z0-9-_.]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9]){1,256}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws:)[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      '^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/[^\\x00-\\x1F\\x7F\\{^}%`\\]">\\[~<#|]*)?$',
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):data-automation-project\\/[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(|-cn|-iso|-iso-[a-z]|-us-gov):bedrock:[a-zA-Z0-9-]*:(aws|[0-9]{12}):blueprint\\/(bedrock-data-insights-public-[a-zA-Z0-9-_]{1,30}|bedrock-data-automation-public-[a-zA-Z0-9-_]{1,30}|[a-zA-Z0-9-]{12,36})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]+$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

export const InvocationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "InvocationArn" }),
  ),
);

export type InvocationArn = typeof InvocationArn.Type;

export const AutomationJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Created"),
    Schema_Literal("InProgress"),
    Schema_Literal("Success"),
    Schema_Literal("ServiceError"),
    Schema_Literal("ClientError"),
  ]).annotate({ identifier: "AutomationJobStatus" }),
);

export type AutomationJobStatus = typeof AutomationJobStatus.Type;

export const NonBlankString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "NonBlankString" }),
  ),
);

export type NonBlankString = typeof NonBlankString.Type;

export const DataAutomationProfileArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "DataAutomationProfileArn" }),
  ),
);

export type DataAutomationProfileArn = typeof DataAutomationProfileArn.Type;

export const SemanticModality = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOCUMENT"),
    Schema_Literal("IMAGE"),
    Schema_Literal("AUDIO"),
    Schema_Literal("VIDEO"),
  ]).annotate({ identifier: "SemanticModality" }),
);

export type SemanticModality = typeof SemanticModality.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_4.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const TaggableResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(1011),
    schemaPattern.annotate({ identifier: "TaggableResourceArn" }),
  ),
);

export type TaggableResourceArn = typeof TaggableResourceArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const S3Uri = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "S3Uri" }),
  ),
);

export type S3Uri = typeof S3Uri.Type;

export const DataAutomationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "DataAutomationArn" }),
  ),
);

export type DataAutomationArn = typeof DataAutomationArn.Type;

export const DataAutomationStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LIVE"),
    Schema_Literal("DEVELOPMENT"),
  ]).annotate({ identifier: "DataAutomationStage" }),
);

export type DataAutomationStage = typeof DataAutomationStage.Type;

export const BlueprintArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(128),
    schemaPattern_8.annotate({ identifier: "BlueprintArn" }),
  ),
);

export type BlueprintArn = typeof BlueprintArn.Type;

export const BlueprintVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_9.annotate({ identifier: "BlueprintVersion" }),
  ),
);

export type BlueprintVersion = typeof BlueprintVersion.Type;

export const BlueprintStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEVELOPMENT"),
    Schema_Literal("LIVE"),
  ]).annotate({ identifier: "BlueprintStage" }),
);

export type BlueprintStage = typeof BlueprintStage.Type;

export const KMSKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "KMSKeyId" }),
  ),
);

export type KMSKeyId = typeof KMSKeyId.Type;

export const CustomOutputStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("MATCH"), Schema_Literal("NO_MATCH")]).annotate({
    identifier: "CustomOutputStatus",
  }),
);

export type CustomOutputStatus = typeof CustomOutputStatus.Type;

export const EventBridgeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventBridgeEnabled: Schema_Boolean,
  }).annotate({ identifier: "EventBridgeConfiguration" }),
);

export type EventBridgeConfiguration = typeof EventBridgeConfiguration.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const EncryptionContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2000),
    schemaPattern_11.annotate({ identifier: "EncryptionContextValue" }),
  ),
);

export type EncryptionContextValue = typeof EncryptionContextValue.Type;

export const TimestampSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTimeMillis: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    endTimeMillis: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
      Schema_isGreaterThanOrEqualTo(300000).annotate({
        expected: "a value greater than or equal to 300000",
      }),
    ),
  }).annotate({ identifier: "TimestampSegment" }),
);

export type TimestampSegment = typeof TimestampSegment.Type;

export const GetDataAutomationStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      invocationArn: InvocationArn,
    }),
);

export type GetDataAutomationStatusRequest =
  typeof GetDataAutomationStatusRequest.Type;

export const InvokeDataAutomationAsyncResponse = GetDataAutomationStatusRequest;

export type InvokeDataAutomationAsyncResponse =
  typeof InvokeDataAutomationAsyncResponse.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(NonBlankString),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceUnavailableException = ValidationException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: TaggableResourceArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: TaggableResourceArn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const OutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: S3Uri,
  }).annotate({ identifier: "OutputConfiguration" }),
);

export type OutputConfiguration = typeof OutputConfiguration.Type;

export const SyncInputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bytes: Schema_optionalKey(Schema_String),
    s3Uri: Schema_optionalKey(S3Uri),
  }).annotate({ identifier: "SyncInputConfiguration" }),
);

export type SyncInputConfiguration = typeof SyncInputConfiguration.Type;

export const DataAutomationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataAutomationProjectArn: DataAutomationArn,
      stage: Schema_optionalKey(DataAutomationStage),
    }).annotate({ identifier: "DataAutomationConfiguration" }),
);

export type DataAutomationConfiguration =
  typeof DataAutomationConfiguration.Type;

export const Blueprint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blueprintArn: BlueprintArn,
    version: Schema_optionalKey(BlueprintVersion),
    stage: Schema_optionalKey(BlueprintStage),
  }).annotate({ identifier: "Blueprint" }),
);

export type Blueprint = typeof Blueprint.Type;

export const OutputSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customOutputStatus: Schema_optionalKey(CustomOutputStatus),
    customOutput: Schema_optionalKey(Schema_String),
    standardOutput: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "OutputSegment" }),
);

export type OutputSegment = typeof OutputSegment.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventBridgeConfiguration: EventBridgeConfiguration,
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EncryptionContextValue).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2000),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "EncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextMap = typeof EncryptionContextMap.Type;

export const VideoSegmentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        timestampSegment: TimestampSegment,
      }).annotate({ title: "timestampSegment" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "VideoSegmentConfiguration" }),
);

export type VideoSegmentConfiguration = typeof VideoSegmentConfiguration.Type;

export const GetDataAutomationStatusResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: Schema_optionalKey(AutomationJobStatus),
      errorType: Schema_optionalKey(Schema_String),
      errorMessage: Schema_optionalKey(Schema_String),
      outputConfiguration: Schema_optionalKey(OutputConfiguration),
      jobSubmissionTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      jobCompletionTime: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      jobDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type GetDataAutomationStatusResponse =
  typeof GetDataAutomationStatusResponse.Type;

export const InvokeDataAutomationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      outputConfiguration: Schema_optionalKey(OutputConfiguration),
      semanticModality: SemanticModality,
      outputSegments: Schema_optionalKey(
        Schema_Array(OutputSegment).annotate({ default: [] }),
      ),
    }),
);

export type InvokeDataAutomationResponse =
  typeof InvokeDataAutomationResponse.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceARN: TaggableResourceArn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    kmsKeyId: KMSKeyId,
    kmsEncryptionContext: Schema_optionalKey(EncryptionContextMap),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const VideoAssetProcessingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      segmentConfiguration: Schema_optionalKey(VideoSegmentConfiguration),
    }).annotate({ identifier: "VideoAssetProcessingConfiguration" }),
  );

export type VideoAssetProcessingConfiguration =
  typeof VideoAssetProcessingConfiguration.Type;

export const InvokeDataAutomationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inputConfiguration: SyncInputConfiguration,
      dataAutomationConfiguration: Schema_optionalKey(
        DataAutomationConfiguration,
      ),
      blueprints: Schema_optionalKey(
        Schema_Array(Blueprint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(40),
        ),
      ),
      dataAutomationProfileArn: DataAutomationProfileArn,
      encryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      outputConfiguration: Schema_optionalKey(OutputConfiguration),
    }),
);

export type InvokeDataAutomationRequest =
  typeof InvokeDataAutomationRequest.Type;

export const AssetProcessingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      video: Schema_optionalKey(VideoAssetProcessingConfiguration),
    }).annotate({ identifier: "AssetProcessingConfiguration" }),
);

export type AssetProcessingConfiguration =
  typeof AssetProcessingConfiguration.Type;

export const InputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Uri: S3Uri,
    assetProcessingConfiguration: Schema_optionalKey(
      AssetProcessingConfiguration,
    ),
  }).annotate({ identifier: "InputConfiguration" }),
);

export type InputConfiguration = typeof InputConfiguration.Type;

export const InvokeDataAutomationAsyncRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(IdempotencyToken),
      inputConfiguration: InputConfiguration,
      outputConfiguration: OutputConfiguration,
      dataAutomationConfiguration: Schema_optionalKey(
        DataAutomationConfiguration,
      ),
      encryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
      notificationConfiguration: Schema_optionalKey(NotificationConfiguration),
      blueprints: Schema_optionalKey(
        Schema_Array(Blueprint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(40),
        ),
      ),
      dataAutomationProfileArn: DataAutomationProfileArn,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type InvokeDataAutomationAsyncRequest =
  typeof InvokeDataAutomationAsyncRequest.Type;
