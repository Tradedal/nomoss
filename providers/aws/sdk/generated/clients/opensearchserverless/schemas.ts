// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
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
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{3,40}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpce-[0-9a-z]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-c|aws-iso-d|aws-iso-e):(kms):[a-zA-Z-]+\\d{1}:\\d{12}:(key)\\/.{1,2048}",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9.][a-z0-9._-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-c|aws-iso-d|aws-iso-e):iam::\\d{12}:role\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-z]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^subnet-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+\\-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^index\\/[a-z][a-z0-9-]{3,63}\\/([a-z;0-9&$%][+.~=\\-_a-z;0-9&$%]*)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-c|aws-iso-d|aws-iso-e):aoss:[a-z0-9-]+:\\d{12}:collection\\/[a-z0-9]{3,40}\\/ingestion-job\\/[a-z0-9]{20,64}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-c|aws-iso-d|aws-iso-e):aoss:[a-z0-9-]+:\\d{12}:collection\\/[a-z0-9]{3,40}\\/ingestion-stream\\/[a-z0-9]{20,64}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[\\w+=,.@-]+", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^aws:opensearch:[0-9]{12}:*", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso:::instance\\/(sso)?ins-[a-zA-Z0-9-.]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9\\-]+:s3:::[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]|[a-z0-9][a-z0-9.-]{1,61}[a-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(?:aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b|aws-iso-c|aws-iso-d|aws-iso-e):sqs:[a-z0-9-]+:\\d{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b):sso::\\d{12}:application\\/(sso)?ins-[a-zA-Z0-9-.]{16}\\/apl-[a-zA-Z0-9]{16}$",
      "u",
    ),
  ),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(Schema_String),
      resourceType: Schema_optionalKey(Schema_String),
      serviceCode: Schema_String,
      quotaCode: Schema_optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const OcuLimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type OcuLimitExceededException = typeof OcuLimitExceededException.Type;

export const GetAccountSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type GetAccountSettingsRequest = typeof GetAccountSettingsRequest.Type;

export const GetIndexResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexSchema: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
  }),
);

export type GetIndexResponse = typeof GetIndexResponse.Type;

export const GetPoliciesStatsRequest = GetAccountSettingsRequest;

export type GetPoliciesStatsRequest = typeof GetPoliciesStatsRequest.Type;

export const ListCollectionGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListCollectionGroupsRequest =
  typeof ListCollectionGroupsRequest.Type;

export const CollectionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "CollectionId" }),
  ),
);

export type CollectionId = typeof CollectionId.Type;

export const CollectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "CollectionName" }),
  ),
);

export type CollectionName = typeof CollectionName.Type;

export const CollectionGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(40),
    schemaPattern.annotate({ identifier: "CollectionGroupId" }),
  ),
);

export type CollectionGroupId = typeof CollectionGroupId.Type;

export const CollectionGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "CollectionGroupName" }),
  ),
);

export type CollectionGroupName = typeof CollectionGroupName.Type;

export const VpcEndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "VpcEndpointId" }),
  ),
);

export type VpcEndpointId = typeof VpcEndpointId.Type;

export const IngestionJobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "IngestionJobId" }),
  ),
);

export type IngestionJobId = typeof IngestionJobId.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512).annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const IngestionJobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_6.annotate({ identifier: "IngestionJobName" }),
  ),
);

export type IngestionJobName = typeof IngestionJobName.Type;

export const IngestionJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("CANCELLING"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("CANCEL_FAILED"),
  ]).annotate({ identifier: "IngestionJobStatus" }),
);

export type IngestionJobStatus = typeof IngestionJobStatus.Type;

export const AccessPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("data").annotate({ identifier: "AccessPolicyType" }),
);

export type AccessPolicyType = typeof AccessPolicyType.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof PolicyName.Type;

export const PolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "PolicyDescription" }),
  ),
);

export type PolicyDescription = typeof PolicyDescription.Type;

export const PolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20480),
    schemaPattern_7.annotate({ identifier: "PolicyDocument" }),
  ),
);

export type PolicyDocument = typeof PolicyDocument.Type;

export const CollectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SEARCH"),
    Schema_Literal("TIMESERIES"),
    Schema_Literal("VECTORSEARCH"),
  ]).annotate({ identifier: "CollectionType" }),
);

export type CollectionType = typeof CollectionType.Type;

export const StandbyReplicas = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "StandbyReplicas" }),
);

export type StandbyReplicas = typeof StandbyReplicas.Type;

export const EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aWSOwnedKey: Schema_optionalKey(Schema_Boolean),
    kmsKeyArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(10),
        Schema_isMaxCodePoints(2048),
        schemaPattern_8,
      ),
    ),
  }).annotate({ identifier: "EncryptionConfig" }),
);

export type EncryptionConfig = typeof EncryptionConfig.Type;

export const DeletionProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "DeletionProtection" }),
);

export type DeletionProtection = typeof DeletionProtection.Type;

export const CollectionGroupCapacityLimits = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxIndexingCapacityInOCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      maxSearchCapacityInOCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      minIndexingCapacityInOCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
      minSearchCapacityInOCU: Schema_optionalKey(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    }).annotate({ identifier: "CollectionGroupCapacityLimits" }),
);

export type CollectionGroupCapacityLimits =
  typeof CollectionGroupCapacityLimits.Type;

export const ServerlessGeneration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CLASSIC"), Schema_Literal("NEXTGEN")]).annotate(
    { identifier: "ServerlessGeneration" },
  ),
);

export type ServerlessGeneration = typeof ServerlessGeneration.Type;

export const IngestionIndexName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_9.annotate({ identifier: "IngestionIndexName" }),
  ),
);

export type IngestionIndexName = typeof IngestionIndexName.Type;

export const IngestionStreamName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_6.annotate({ identifier: "IngestionStreamName" }),
  ),
);

export type IngestionStreamName = typeof IngestionStreamName.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const LifecyclePolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("retention").annotate({ identifier: "LifecyclePolicyType" }),
);

export type LifecyclePolicyType = typeof LifecyclePolicyType.Type;

export const SecurityConfigType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("saml"),
    Schema_Literal("iamidentitycenter"),
    Schema_Literal("iamfederation"),
  ]).annotate({ identifier: "SecurityConfigType" }),
);

export type SecurityConfigType = typeof SecurityConfigType.Type;

export const ConfigName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "ConfigName" }),
  ),
);

export type ConfigName = typeof ConfigName.Type;

export const ConfigDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1000).annotate({ identifier: "ConfigDescription" }),
  ),
);

export type ConfigDescription = typeof ConfigDescription.Type;

export const SecurityPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("encryption"),
    Schema_Literal("network"),
  ]).annotate({ identifier: "SecurityPolicyType" }),
);

export type SecurityPolicyType = typeof SecurityPolicyType.Type;

export const VpcEndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(32),
    schemaPattern_3.annotate({ identifier: "VpcEndpointName" }),
  ),
);

export type VpcEndpointName = typeof VpcEndpointName.Type;

export const VpcId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_11.annotate({ identifier: "VpcId" }),
  ),
);

export type VpcId = typeof VpcId.Type;

export const SubnetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern_12.annotate({ identifier: "SubnetId" }),
  ),
);

export type SubnetId = typeof SubnetId.Type;

export const SecurityGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_13.annotate({ identifier: "SecurityGroupId" }),
  ),
);

export type SecurityGroupId = typeof SecurityGroupId.Type;

export const IngestionStreamId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "IngestionStreamId" }),
  ),
);

export type IngestionStreamId = typeof IngestionStreamId.Type;

export const IngestionStreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETED"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "IngestionStreamStatus" }),
);

export type IngestionStreamStatus = typeof IngestionStreamStatus.Type;

export const SecurityConfigId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "SecurityConfigId" }),
  ),
);

export type SecurityConfigId = typeof SecurityConfigId.Type;

export const AccessPolicyStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataPolicyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "AccessPolicyStats" }),
);

export type AccessPolicyStats = typeof AccessPolicyStats.Type;

export const SecurityPolicyStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EncryptionPolicyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    NetworkPolicyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SecurityPolicyStats" }),
);

export type SecurityPolicyStats = typeof SecurityPolicyStats.Type;

export const SecurityConfigStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SamlConfigCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SecurityConfigStats" }),
);

export type SecurityConfigStats = typeof SecurityConfigStats.Type;

export const LifecyclePolicyStats = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionPolicyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "LifecyclePolicyStats" }),
);

export type LifecyclePolicyStats = typeof LifecyclePolicyStats.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const PolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(36),
    schemaPattern_14.annotate({ identifier: "PolicyVersion" }),
  ),
);

export type PolicyVersion = typeof PolicyVersion.Type;

export const CapacityLimits = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxIndexingCapacityInOCU: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
    maxSearchCapacityInOCU: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ),
    ),
  }).annotate({ identifier: "CapacityLimits" }),
);

export type CapacityLimits = typeof CapacityLimits.Type;

export const CollectionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("FAILED"),
    Schema_Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "CollectionStatus" }),
);

export type CollectionStatus = typeof CollectionStatus.Type;

export const FipsEndpoints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionEndpoint: Schema_optionalKey(Schema_String),
    dashboardEndpoint: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "FipsEndpoints" }),
);

export type FipsEndpoints = typeof FipsEndpoints.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_15.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("index").annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const VpcEndpointStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("DELETING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "VpcEndpointStatus" }),
);

export type VpcEndpointStatus = typeof VpcEndpointStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ServerlessVectorAccelerationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("ENABLED"),
      Schema_Literal("DISABLED"),
      Schema_Literal("ALLOWED"),
    ]).annotate({ identifier: "ServerlessVectorAccelerationStatus" }),
  );

export type ServerlessVectorAccelerationStatus =
  typeof ServerlessVectorAccelerationStatus.Type;

export const IngestionJobResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_16.annotate({ identifier: "IngestionJobResourceArn" }),
  ),
);

export type IngestionJobResourceArn = typeof IngestionJobResourceArn.Type;

export const IngestionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("SCANNING"),
    Schema_Literal("INGESTION_IN_PROGRESS"),
    Schema_Literal("INGESTION_COMPLETE"),
    Schema_Literal("STOPPED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "IngestionState" }),
);

export type IngestionState = typeof IngestionState.Type;

export const IngestionStreamResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_17.annotate({ identifier: "IngestionStreamResourceArn" }),
  ),
);

export type IngestionStreamResourceArn = typeof IngestionStreamResourceArn.Type;

export const SamlMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(51200),
    schemaPattern_7.annotate({ identifier: "samlMetadata" }),
  ),
);

export type SamlMetadata = typeof SamlMetadata.Type;

export const SamlUserAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "samlUserAttribute" }),
  ),
);

export type SamlUserAttribute = typeof SamlUserAttribute.Type;

export const SamlGroupAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_18.annotate({ identifier: "samlGroupAttribute" }),
  ),
);

export type SamlGroupAttribute = typeof SamlGroupAttribute.Type;

export const OpenSearchServerlessEntityId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_19.annotate({ identifier: "openSearchServerlessEntityId" }),
    ),
);

export type OpenSearchServerlessEntityId =
  typeof OpenSearchServerlessEntityId.Type;

export const IamIdentityCenterInstanceArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(1224),
      schemaPattern_20.annotate({ identifier: "IamIdentityCenterInstanceArn" }),
    ),
);

export type IamIdentityCenterInstanceArn =
  typeof IamIdentityCenterInstanceArn.Type;

export const IamIdentityCenterUserAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("UserId"),
      Schema_Literal("UserName"),
      Schema_Literal("Email"),
    ]).annotate({ identifier: "IamIdentityCenterUserAttribute" }),
);

export type IamIdentityCenterUserAttribute =
  typeof IamIdentityCenterUserAttribute.Type;

export const IamIdentityCenterGroupAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("GroupId"),
      Schema_Literal("GroupName"),
    ]).annotate({ identifier: "IamIdentityCenterGroupAttribute" }),
);

export type IamIdentityCenterGroupAttribute =
  typeof IamIdentityCenterGroupAttribute.Type;

export const IamFederationGroupAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_21.annotate({ identifier: "iamFederationGroupAttribute" }),
    ),
);

export type IamFederationGroupAttribute =
  typeof IamFederationGroupAttribute.Type;

export const IamFederationUserAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_21.annotate({ identifier: "iamFederationUserAttribute" }),
  ),
);

export type IamFederationUserAttribute = typeof IamFederationUserAttribute.Type;

export const S3BucketNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(2048),
    schemaPattern_22.annotate({ identifier: "S3BucketNameOrArn" }),
  ),
);

export type S3BucketNameOrArn = typeof S3BucketNameOrArn.Type;

export const BucketOwnerAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_23.annotate({ identifier: "BucketOwnerAccountId" }),
  ),
);

export type BucketOwnerAccountId = typeof BucketOwnerAccountId.Type;

export const S3Statistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    objectsDiscovered: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    objectsIngested: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    objectsFailed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "S3Statistics" }),
);

export type S3Statistics = typeof S3Statistics.Type;

export const IngestionFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOURCE_ACCESS_DENIED"),
    Schema_Literal("SOURCE_RESOURCE_NOT_FOUND"),
    Schema_Literal("DESTINATION_ACCESS_DENIED"),
    Schema_Literal("DESTINATION_RESOURCE_NOT_FOUND"),
    Schema_Literal("INTERNAL_SERVER_ERROR"),
  ]).annotate({ identifier: "IngestionFailureCode" }),
);

export type IngestionFailureCode = typeof IngestionFailureCode.Type;

export const IngestionAlertCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOURCE_ACCESS_DENIED"),
    Schema_Literal("SOURCE_RESOURCE_NOT_FOUND"),
    Schema_Literal("DESTINATION_ACCESS_DENIED"),
    Schema_Literal("DESTINATION_RESOURCE_NOT_FOUND"),
    Schema_Literal("INTERNAL_SERVER_ERROR"),
  ]).annotate({ identifier: "IngestionAlertCode" }),
);

export type IngestionAlertCode = typeof IngestionAlertCode.Type;

export const SqsArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_24.annotate({ identifier: "SqsArn" }),
  ),
);

export type SqsArn = typeof SqsArn.Type;

export const IamIdentityCenterApplicationArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(10),
      Schema_isMaxCodePoints(1224),
      schemaPattern_25.annotate({
        identifier: "IamIdentityCenterApplicationArn",
      }),
    ),
);

export type IamIdentityCenterApplicationArn =
  typeof IamIdentityCenterApplicationArn.Type;

export const AutoscalingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTION_SCALING_UP"),
    Schema_Literal("ACTION_SCALING_DOWN"),
    Schema_Literal("NO_ACTION"),
  ]).annotate({ identifier: "AutoscalingStatus" }),
);

export type AutoscalingStatus = typeof AutoscalingStatus.Type;

export const InitialScan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "InitialScan" }),
);

export type InitialScan = typeof InitialScan.Type;

export const CreateIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: CollectionId,
    indexName: Schema_String,
    indexSchema: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
  }),
);

export type CreateIndexRequest = typeof CreateIndexRequest.Type;

export const DeleteIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: CollectionId,
    indexName: Schema_String,
  }),
);

export type DeleteIndexRequest = typeof DeleteIndexRequest.Type;

export const GetIndexRequest = DeleteIndexRequest;

export type GetIndexRequest = typeof GetIndexRequest.Type;

export const ListIngestionJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionId: CollectionId,
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListIngestionJobsRequest = typeof ListIngestionJobsRequest.Type;

export const ListIngestionStreamsRequest = ListIngestionJobsRequest;

export type ListIngestionStreamsRequest =
  typeof ListIngestionStreamsRequest.Type;

export const UpdateIndexRequest = CreateIndexRequest;

export type UpdateIndexRequest = typeof UpdateIndexRequest.Type;

export const BatchGetCollectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ids: Schema_optionalKey(
      Schema_Array(CollectionId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    names: Schema_optionalKey(
      Schema_Array(CollectionName).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
  }),
);

export type BatchGetCollectionRequest = typeof BatchGetCollectionRequest.Type;

export const CollectionErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionId),
    name: Schema_optionalKey(CollectionName),
    errorMessage: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CollectionErrorDetail" }),
);

export type CollectionErrorDetail = typeof CollectionErrorDetail.Type;

export const BatchGetCollectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ids: Schema_optionalKey(
        Schema_Array(CollectionGroupId).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
      names: Schema_optionalKey(
        Schema_Array(CollectionGroupName).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    }),
);

export type BatchGetCollectionGroupRequest =
  typeof BatchGetCollectionGroupRequest.Type;

export const CollectionGroupErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionGroupId),
    name: Schema_optionalKey(CollectionGroupName),
    errorMessage: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "CollectionGroupErrorDetail" }),
);

export type CollectionGroupErrorDetail = typeof CollectionGroupErrorDetail.Type;

export const BatchGetVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ids: Schema_Array(VpcEndpointId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetVpcEndpointRequest = typeof BatchGetVpcEndpointRequest.Type;

export const VpcEndpointErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(VpcEndpointId),
    errorMessage: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "VpcEndpointErrorDetail" }),
);

export type VpcEndpointErrorDetail = typeof VpcEndpointErrorDetail.Type;

export const GetIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionId: CollectionId,
    ingestionJobId: IngestionJobId,
  }),
);

export type GetIngestionJobRequest = typeof GetIngestionJobRequest.Type;

export const CancelIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionId: CollectionId,
    ingestionJobId: IngestionJobId,
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CancelIngestionJobRequest = typeof CancelIngestionJobRequest.Type;

export const DeleteCollectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: CollectionId,
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type DeleteCollectionRequest = typeof DeleteCollectionRequest.Type;

export const DeleteCollectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: CollectionGroupId,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type DeleteCollectionGroupRequest =
  typeof DeleteCollectionGroupRequest.Type;

export const DeleteVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: VpcEndpointId,
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type DeleteVpcEndpointRequest = typeof DeleteVpcEndpointRequest.Type;

export const CancelIngestionJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionJobId: Schema_optionalKey(IngestionJobId),
    collectionId: Schema_optionalKey(CollectionId),
    ingestionJobName: Schema_optionalKey(IngestionJobName),
    status: Schema_optionalKey(IngestionJobStatus),
  }),
);

export type CancelIngestionJobResponse = typeof CancelIngestionJobResponse.Type;

export const ListAccessPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AccessPolicyType,
    resource: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1000),
      ),
    ),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListAccessPoliciesRequest = typeof ListAccessPoliciesRequest.Type;

export const DeleteAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AccessPolicyType,
    name: PolicyName,
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type DeleteAccessPolicyRequest = typeof DeleteAccessPolicyRequest.Type;

export const GetAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AccessPolicyType,
    name: PolicyName,
  }),
);

export type GetAccessPolicyRequest = typeof GetAccessPolicyRequest.Type;

export const CreateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AccessPolicyType,
    name: PolicyName,
    description: Schema_optionalKey(PolicyDescription),
    policy: PolicyDocument,
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateAccessPolicyRequest = typeof CreateAccessPolicyRequest.Type;

export const UpdateCollectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: CollectionGroupId,
      description: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1000)),
      ),
      capacityLimits: Schema_optionalKey(CollectionGroupCapacityLimits),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type UpdateCollectionGroupRequest =
  typeof UpdateCollectionGroupRequest.Type;

export const CollectionGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionGroupId),
    arn: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(CollectionGroupName),
    numberOfCollections: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    capacityLimits: Schema_optionalKey(CollectionGroupCapacityLimits),
    generation: Schema_optionalKey(ServerlessGeneration),
  }).annotate({ identifier: "CollectionGroupSummary" }),
);

export type CollectionGroupSummary = typeof CollectionGroupSummary.Type;

export const UpdateCollectionGroupDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(CollectionGroupId),
      arn: Schema_optionalKey(Schema_String),
      name: Schema_optionalKey(CollectionGroupName),
      description: Schema_optionalKey(Schema_String),
      capacityLimits: Schema_optionalKey(CollectionGroupCapacityLimits),
      createdDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      lastModifiedDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      generation: Schema_optionalKey(ServerlessGeneration),
    }).annotate({ identifier: "UpdateCollectionGroupDetail" }),
);

export type UpdateCollectionGroupDetail =
  typeof UpdateCollectionGroupDetail.Type;

export const CreateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: LifecyclePolicyType,
      name: PolicyName,
      description: Schema_optionalKey(PolicyDescription),
      policy: PolicyDocument,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateLifecyclePolicyRequest =
  typeof CreateLifecyclePolicyRequest.Type;

export const DeleteLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: LifecyclePolicyType,
      name: PolicyName,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type DeleteLifecyclePolicyRequest =
  typeof DeleteLifecyclePolicyRequest.Type;

export const ListLifecyclePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: LifecyclePolicyType,
      resources: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1000),
        ),
      ),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListLifecyclePoliciesRequest =
  typeof ListLifecyclePoliciesRequest.Type;

export const EffectiveLifecyclePolicyErrorDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: Schema_optionalKey(LifecyclePolicyType),
      resource: Schema_optionalKey(Schema_String),
      errorMessage: Schema_optionalKey(Schema_String),
      errorCode: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "EffectiveLifecyclePolicyErrorDetail" }),
  );

export type EffectiveLifecyclePolicyErrorDetail =
  typeof EffectiveLifecyclePolicyErrorDetail.Type;

export const LifecyclePolicyIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: LifecyclePolicyType,
    name: PolicyName,
  }).annotate({ identifier: "LifecyclePolicyIdentifier" }),
);

export type LifecyclePolicyIdentifier = typeof LifecyclePolicyIdentifier.Type;

export const LifecyclePolicyErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(LifecyclePolicyType),
    name: Schema_optionalKey(PolicyName),
    errorMessage: Schema_optionalKey(Schema_String),
    errorCode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LifecyclePolicyErrorDetail" }),
);

export type LifecyclePolicyErrorDetail = typeof LifecyclePolicyErrorDetail.Type;

export const ListSecurityConfigsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SecurityConfigType,
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListSecurityConfigsRequest = typeof ListSecurityConfigsRequest.Type;

export const CreateSecurityPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: SecurityPolicyType,
      name: PolicyName,
      description: Schema_optionalKey(PolicyDescription),
      policy: PolicyDocument,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateSecurityPolicyRequest =
  typeof CreateSecurityPolicyRequest.Type;

export const DeleteSecurityPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: SecurityPolicyType,
      name: PolicyName,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type DeleteSecurityPolicyRequest =
  typeof DeleteSecurityPolicyRequest.Type;

export const GetSecurityPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SecurityPolicyType,
    name: PolicyName,
  }),
);

export type GetSecurityPolicyRequest = typeof GetSecurityPolicyRequest.Type;

export const ListSecurityPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: SecurityPolicyType,
      resource: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1000),
        ),
      ),
      nextToken: Schema_optionalKey(Schema_String),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListSecurityPoliciesRequest =
  typeof ListSecurityPoliciesRequest.Type;

export const CreateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: VpcEndpointName,
    vpcId: VpcId,
    subnetIds: Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    securityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateVpcEndpointRequest = typeof CreateVpcEndpointRequest.Type;

export const UpdateVpcEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: VpcEndpointId,
    addSubnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    ),
    removeSubnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    ),
    addSecurityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    removeSecurityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UpdateVpcEndpointRequest = typeof UpdateVpcEndpointRequest.Type;

export const DeleteIngestionStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectionId: CollectionId,
      ingestionStreamId: IngestionStreamId,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type DeleteIngestionStreamRequest =
  typeof DeleteIngestionStreamRequest.Type;

export const GetIngestionStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionId: CollectionId,
    ingestionStreamId: IngestionStreamId,
  }),
);

export type GetIngestionStreamRequest = typeof GetIngestionStreamRequest.Type;

export const DeleteIngestionStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ingestionStreamId: Schema_optionalKey(IngestionStreamId),
      collectionId: Schema_optionalKey(CollectionId),
      ingestionStreamName: Schema_optionalKey(IngestionStreamName),
      status: Schema_optionalKey(IngestionStreamStatus),
    }),
);

export type DeleteIngestionStreamResponse =
  typeof DeleteIngestionStreamResponse.Type;

export const DeleteSecurityConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: SecurityConfigId,
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type DeleteSecurityConfigRequest =
  typeof DeleteSecurityConfigRequest.Type;

export const GetSecurityConfigRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: SecurityConfigId,
  }),
);

export type GetSecurityConfigRequest = typeof GetSecurityConfigRequest.Type;

export const GetPoliciesStatsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessPolicyStats: Schema_optionalKey(AccessPolicyStats),
    SecurityPolicyStats: Schema_optionalKey(SecurityPolicyStats),
    SecurityConfigStats: Schema_optionalKey(SecurityConfigStats),
    LifecyclePolicyStats: Schema_optionalKey(LifecyclePolicyStats),
    TotalPolicyCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }),
);

export type GetPoliciesStatsResponse = typeof GetPoliciesStatsResponse.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAccessPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: AccessPolicyType,
    name: PolicyName,
    policyVersion: PolicyVersion,
    description: Schema_optionalKey(PolicyDescription),
    policy: Schema_optionalKey(PolicyDocument),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UpdateAccessPolicyRequest = typeof UpdateAccessPolicyRequest.Type;

export const UpdateLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: LifecyclePolicyType,
      name: PolicyName,
      policyVersion: PolicyVersion,
      description: Schema_optionalKey(PolicyDescription),
      policy: Schema_optionalKey(PolicyDocument),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type UpdateLifecyclePolicyRequest =
  typeof UpdateLifecyclePolicyRequest.Type;

export const UpdateSecurityPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: SecurityPolicyType,
      name: PolicyName,
      policyVersion: PolicyVersion,
      description: Schema_optionalKey(PolicyDescription),
      policy: Schema_optionalKey(PolicyDocument),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type UpdateSecurityPolicyRequest =
  typeof UpdateSecurityPolicyRequest.Type;

export const LifecyclePolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(LifecyclePolicyType),
    name: Schema_optionalKey(PolicyName),
    policyVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(PolicyDescription),
    policy: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "LifecyclePolicyDetail" }),
);

export type LifecyclePolicyDetail = typeof LifecyclePolicyDetail.Type;

export const AccessPolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(AccessPolicyType),
    name: Schema_optionalKey(PolicyName),
    policyVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(PolicyDescription),
    policy: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "AccessPolicyDetail" }),
);

export type AccessPolicyDetail = typeof AccessPolicyDetail.Type;

export const SecurityPolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(SecurityPolicyType),
    name: Schema_optionalKey(PolicyName),
    policyVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(PolicyDescription),
    policy: Schema_optionalKey(
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SecurityPolicyDetail" }),
);

export type SecurityPolicyDetail = typeof SecurityPolicyDetail.Type;

export const AccessPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(AccessPolicyType),
    name: Schema_optionalKey(PolicyName),
    policyVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(PolicyDescription),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "AccessPolicySummary" }),
);

export type AccessPolicySummary = typeof AccessPolicySummary.Type;

export const LifecyclePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(LifecyclePolicyType),
    name: Schema_optionalKey(PolicyName),
    policyVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(PolicyDescription),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "LifecyclePolicySummary" }),
);

export type LifecyclePolicySummary = typeof LifecyclePolicySummary.Type;

export const SecurityConfigSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(SecurityConfigId),
    type: Schema_optionalKey(SecurityConfigType),
    configVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(ConfigDescription),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SecurityConfigSummary" }),
);

export type SecurityConfigSummary = typeof SecurityConfigSummary.Type;

export const SecurityPolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(SecurityPolicyType),
    name: Schema_optionalKey(PolicyName),
    policyVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(PolicyDescription),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SecurityPolicySummary" }),
);

export type SecurityPolicySummary = typeof SecurityPolicySummary.Type;

export const UpdateAccountSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityLimits: Schema_optionalKey(CapacityLimits),
    }),
);

export type UpdateAccountSettingsRequest =
  typeof UpdateAccountSettingsRequest.Type;

export const AccountSettingsDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityLimits: Schema_optionalKey(CapacityLimits),
  }).annotate({ identifier: "AccountSettingsDetail" }),
);

export type AccountSettingsDetail = typeof AccountSettingsDetail.Type;

export const DeleteCollectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionId),
    name: Schema_optionalKey(CollectionName),
    status: Schema_optionalKey(CollectionStatus),
    deletionProtection: Schema_optionalKey(DeletionProtection),
  }).annotate({ identifier: "DeleteCollectionDetail" }),
);

export type DeleteCollectionDetail = typeof DeleteCollectionDetail.Type;

export const CollectionFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(CollectionName),
    status: Schema_optionalKey(CollectionStatus),
    collectionGroupName: Schema_optionalKey(CollectionGroupName),
  }).annotate({ identifier: "CollectionFilters" }),
);

export type CollectionFilters = typeof CollectionFilters.Type;

export const CollectionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionId),
    name: Schema_optionalKey(CollectionName),
    status: Schema_optionalKey(CollectionStatus),
    arn: Schema_optionalKey(Schema_String),
    kmsKeyArn: Schema_optionalKey(Schema_String),
    collectionGroupName: Schema_optionalKey(CollectionGroupName),
  }).annotate({ identifier: "CollectionSummary" }),
);

export type CollectionSummary = typeof CollectionSummary.Type;

export const LifecyclePolicyResourceIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      type: LifecyclePolicyType,
      resource: ResourceName,
    }).annotate({ identifier: "LifecyclePolicyResourceIdentifier" }),
  );

export type LifecyclePolicyResourceIdentifier =
  typeof LifecyclePolicyResourceIdentifier.Type;

export const EffectiveLifecyclePolicyDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: Schema_optionalKey(LifecyclePolicyType),
      resource: Schema_optionalKey(Schema_String),
      policyName: Schema_optionalKey(PolicyName),
      resourceType: Schema_optionalKey(ResourceType),
      retentionPeriod: Schema_optionalKey(Schema_String),
      noMinRetentionPeriod: Schema_optionalKey(Schema_Boolean),
    }).annotate({ identifier: "EffectiveLifecyclePolicyDetail" }),
);

export type EffectiveLifecyclePolicyDetail =
  typeof EffectiveLifecyclePolicyDetail.Type;

export const VpcEndpointDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(VpcEndpointId),
    name: Schema_optionalKey(VpcEndpointName),
    vpcId: Schema_optionalKey(VpcId),
    subnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    ),
    securityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    status: Schema_optionalKey(VpcEndpointStatus),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    failureCode: Schema_optionalKey(Schema_String),
    failureMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "VpcEndpointDetail" }),
);

export type VpcEndpointDetail = typeof VpcEndpointDetail.Type;

export const CreateVpcEndpointDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(VpcEndpointId),
    name: Schema_optionalKey(VpcEndpointName),
    status: Schema_optionalKey(VpcEndpointStatus),
  }).annotate({ identifier: "CreateVpcEndpointDetail" }),
);

export type CreateVpcEndpointDetail = typeof CreateVpcEndpointDetail.Type;

export const DeleteVpcEndpointDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(VpcEndpointId),
    name: Schema_optionalKey(VpcEndpointName),
    status: Schema_optionalKey(VpcEndpointStatus),
  }).annotate({ identifier: "DeleteVpcEndpointDetail" }),
);

export type DeleteVpcEndpointDetail = typeof DeleteVpcEndpointDetail.Type;

export const VpcEndpointFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(VpcEndpointStatus),
  }).annotate({ identifier: "VpcEndpointFilters" }),
);

export type VpcEndpointFilters = typeof VpcEndpointFilters.Type;

export const VpcEndpointSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(VpcEndpointId),
    name: Schema_optionalKey(VpcEndpointName),
    status: Schema_optionalKey(VpcEndpointStatus),
  }).annotate({ identifier: "VpcEndpointSummary" }),
);

export type VpcEndpointSummary = typeof VpcEndpointSummary.Type;

export const UpdateVpcEndpointDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(VpcEndpointId),
    name: Schema_optionalKey(VpcEndpointName),
    status: Schema_optionalKey(VpcEndpointStatus),
    subnetIds: Schema_optionalKey(
      Schema_Array(SubnetId).check(Schema_isMinLength(1)),
    ),
    securityGroupIds: Schema_optionalKey(
      Schema_Array(SecurityGroupId).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "UpdateVpcEndpointDetail" }),
);

export type UpdateVpcEndpointDetail = typeof UpdateVpcEndpointDetail.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const VectorOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerlessVectorAcceleration: ServerlessVectorAccelerationStatus,
  }).annotate({ identifier: "VectorOptions" }),
);

export type VectorOptions = typeof VectorOptions.Type;

export const IngestionJobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionJobId: Schema_optionalKey(IngestionJobId),
    arn: Schema_optionalKey(IngestionJobResourceArn),
    ingestionJobName: Schema_optionalKey(IngestionJobName),
    indexName: Schema_optionalKey(IngestionIndexName),
    status: Schema_optionalKey(IngestionJobStatus),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "IngestionJobSummary" }),
);

export type IngestionJobSummary = typeof IngestionJobSummary.Type;

export const IngestionStreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionStreamId: Schema_optionalKey(IngestionStreamId),
    arn: Schema_optionalKey(IngestionStreamResourceArn),
    ingestionStreamName: Schema_optionalKey(IngestionStreamName),
    indexName: Schema_optionalKey(IngestionIndexName),
    status: Schema_optionalKey(IngestionStreamStatus),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "IngestionStreamSummary" }),
);

export type IngestionStreamSummary = typeof IngestionStreamSummary.Type;

export const SamlConfigOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metadata: SamlMetadata,
    userAttribute: Schema_optionalKey(SamlUserAttribute),
    groupAttribute: Schema_optionalKey(SamlGroupAttribute),
    openSearchServerlessEntityId: Schema_optionalKey(
      OpenSearchServerlessEntityId,
    ),
    sessionTimeout: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
        Schema_isLessThanOrEqualTo(720).annotate({
          expected: "a value less than or equal to 720",
        }),
      ),
    ),
  }).annotate({ identifier: "SamlConfigOptions" }),
);

export type SamlConfigOptions = typeof SamlConfigOptions.Type;

export const CreateIamIdentityCenterConfigOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceArn: IamIdentityCenterInstanceArn,
      userAttribute: Schema_optionalKey(IamIdentityCenterUserAttribute),
      groupAttribute: Schema_optionalKey(IamIdentityCenterGroupAttribute),
    }).annotate({ identifier: "CreateIamIdentityCenterConfigOptions" }),
  );

export type CreateIamIdentityCenterConfigOptions =
  typeof CreateIamIdentityCenterConfigOptions.Type;

export const UpdateIamIdentityCenterConfigOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAttribute: Schema_optionalKey(IamIdentityCenterUserAttribute),
      groupAttribute: Schema_optionalKey(IamIdentityCenterGroupAttribute),
    }).annotate({ identifier: "UpdateIamIdentityCenterConfigOptions" }),
  );

export type UpdateIamIdentityCenterConfigOptions =
  typeof UpdateIamIdentityCenterConfigOptions.Type;

export const IamFederationConfigOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupAttribute: Schema_optionalKey(IamFederationGroupAttribute),
    userAttribute: Schema_optionalKey(IamFederationUserAttribute),
  }).annotate({ identifier: "IamFederationConfigOptions" }),
);

export type IamFederationConfigOptions = typeof IamFederationConfigOptions.Type;

export const IngestionJobS3Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(S3BucketNameOrArn),
    bucketOwnerAccountId: Schema_optionalKey(BucketOwnerAccountId),
    keyPrefix: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1024)),
    ),
  }).annotate({ identifier: "IngestionJobS3Source" }),
);

export type IngestionJobS3Source = typeof IngestionJobS3Source.Type;

export const IngestionStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(S3Statistics),
  }).annotate({ identifier: "IngestionStatistics" }),
);

export type IngestionStatistics = typeof IngestionStatistics.Type;

export const IngestionFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(IngestionFailureCode),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "IngestionFailureReason" }),
);

export type IngestionFailureReason = typeof IngestionFailureReason.Type;

export const IngestionAlert = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(IngestionAlertCode),
    message: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "IngestionAlert" }),
);

export type IngestionAlert = typeof IngestionAlert.Type;

export const IamIdentityCenterConfigOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceArn: Schema_optionalKey(IamIdentityCenterInstanceArn),
      applicationArn: Schema_optionalKey(IamIdentityCenterApplicationArn),
      applicationName: Schema_optionalKey(Schema_String),
      applicationDescription: Schema_optionalKey(Schema_String),
      userAttribute: Schema_optionalKey(IamIdentityCenterUserAttribute),
      groupAttribute: Schema_optionalKey(IamIdentityCenterGroupAttribute),
    }).annotate({ identifier: "IamIdentityCenterConfigOptions" }),
);

export type IamIdentityCenterConfigOptions =
  typeof IamIdentityCenterConfigOptions.Type;

export const CapacityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    capacityInOcu: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    autoscalingStatus: Schema_optionalKey(AutoscalingStatus),
  }).annotate({ identifier: "CapacityDetails" }),
);

export type CapacityDetails = typeof CapacityDetails.Type;

export const StreamBucketConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: S3BucketNameOrArn,
    bucketOwnerAccountId: Schema_optionalKey(BucketOwnerAccountId),
    initialScan: Schema_optionalKey(InitialScan),
  }).annotate({ identifier: "StreamBucketConfig" }),
);

export type StreamBucketConfig = typeof StreamBucketConfig.Type;

export const ListCollectionGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectionGroupSummaries: Schema_optionalKey(
        Schema_Array(CollectionGroupSummary),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListCollectionGroupsResponse =
  typeof ListCollectionGroupsResponse.Type;

export const UpdateCollectionGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      updateCollectionGroupDetail: Schema_optionalKey(
        UpdateCollectionGroupDetail,
      ),
    }),
);

export type UpdateCollectionGroupResponse =
  typeof UpdateCollectionGroupResponse.Type;

export const BatchGetLifecyclePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifiers: Schema_Array(LifecyclePolicyIdentifier).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(40),
      ),
    }),
);

export type BatchGetLifecyclePolicyRequest =
  typeof BatchGetLifecyclePolicyRequest.Type;

export const BatchGetLifecyclePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecyclePolicyDetails: Schema_optionalKey(
        Schema_Array(LifecyclePolicyDetail),
      ),
      lifecyclePolicyErrorDetails: Schema_optionalKey(
        Schema_Array(LifecyclePolicyErrorDetail),
      ),
    }),
);

export type BatchGetLifecyclePolicyResponse =
  typeof BatchGetLifecyclePolicyResponse.Type;

export const CreateLifecyclePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecyclePolicyDetail: Schema_optionalKey(LifecyclePolicyDetail),
    }),
);

export type CreateLifecyclePolicyResponse =
  typeof CreateLifecyclePolicyResponse.Type;

export const UpdateLifecyclePolicyResponse = CreateLifecyclePolicyResponse;

export type UpdateLifecyclePolicyResponse =
  typeof UpdateLifecyclePolicyResponse.Type;

export const CreateAccessPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPolicyDetail: Schema_optionalKey(AccessPolicyDetail),
  }),
);

export type CreateAccessPolicyResponse = typeof CreateAccessPolicyResponse.Type;

export const GetAccessPolicyResponse = CreateAccessPolicyResponse;

export type GetAccessPolicyResponse = typeof GetAccessPolicyResponse.Type;

export const UpdateAccessPolicyResponse = CreateAccessPolicyResponse;

export type UpdateAccessPolicyResponse = typeof UpdateAccessPolicyResponse.Type;

export const CreateSecurityPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityPolicyDetail: Schema_optionalKey(SecurityPolicyDetail),
    }),
);

export type CreateSecurityPolicyResponse =
  typeof CreateSecurityPolicyResponse.Type;

export const GetSecurityPolicyResponse = CreateSecurityPolicyResponse;

export type GetSecurityPolicyResponse = typeof GetSecurityPolicyResponse.Type;

export const UpdateSecurityPolicyResponse = CreateSecurityPolicyResponse;

export type UpdateSecurityPolicyResponse =
  typeof UpdateSecurityPolicyResponse.Type;

export const ListAccessPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessPolicySummaries: Schema_optionalKey(
      Schema_Array(AccessPolicySummary),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListAccessPoliciesResponse = typeof ListAccessPoliciesResponse.Type;

export const ListLifecyclePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lifecyclePolicySummaries: Schema_optionalKey(
        Schema_Array(LifecyclePolicySummary),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListLifecyclePoliciesResponse =
  typeof ListLifecyclePoliciesResponse.Type;

export const ListSecurityConfigsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityConfigSummaries: Schema_optionalKey(
        Schema_Array(SecurityConfigSummary),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListSecurityConfigsResponse =
  typeof ListSecurityConfigsResponse.Type;

export const ListSecurityPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityPolicySummaries: Schema_optionalKey(
        Schema_Array(SecurityPolicySummary),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListSecurityPoliciesResponse =
  typeof ListSecurityPoliciesResponse.Type;

export const GetAccountSettingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountSettingsDetail: Schema_optionalKey(AccountSettingsDetail),
  }),
);

export type GetAccountSettingsResponse = typeof GetAccountSettingsResponse.Type;

export const UpdateAccountSettingsResponse = GetAccountSettingsResponse;

export type UpdateAccountSettingsResponse =
  typeof UpdateAccountSettingsResponse.Type;

export const DeleteCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deleteCollectionDetail: Schema_optionalKey(DeleteCollectionDetail),
  }),
);

export type DeleteCollectionResponse = typeof DeleteCollectionResponse.Type;

export const ListCollectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionFilters: Schema_optionalKey(CollectionFilters),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListCollectionsRequest = typeof ListCollectionsRequest.Type;

export const ListCollectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionSummaries: Schema_optionalKey(Schema_Array(CollectionSummary)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListCollectionsResponse = typeof ListCollectionsResponse.Type;

export const BatchGetEffectiveLifecyclePolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceIdentifiers: Schema_Array(
        LifecyclePolicyResourceIdentifier,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    }),
  );

export type BatchGetEffectiveLifecyclePolicyRequest =
  typeof BatchGetEffectiveLifecyclePolicyRequest.Type;

export const BatchGetEffectiveLifecyclePolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      effectiveLifecyclePolicyDetails: Schema_optionalKey(
        Schema_Array(EffectiveLifecyclePolicyDetail),
      ),
      effectiveLifecyclePolicyErrorDetails: Schema_optionalKey(
        Schema_Array(EffectiveLifecyclePolicyErrorDetail),
      ),
    }),
  );

export type BatchGetEffectiveLifecyclePolicyResponse =
  typeof BatchGetEffectiveLifecyclePolicyResponse.Type;

export const BatchGetVpcEndpointResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpcEndpointDetails: Schema_optionalKey(Schema_Array(VpcEndpointDetail)),
      vpcEndpointErrorDetails: Schema_optionalKey(
        Schema_Array(VpcEndpointErrorDetail),
      ),
    }),
);

export type BatchGetVpcEndpointResponse =
  typeof BatchGetVpcEndpointResponse.Type;

export const CreateVpcEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createVpcEndpointDetail: Schema_optionalKey(CreateVpcEndpointDetail),
  }),
);

export type CreateVpcEndpointResponse = typeof CreateVpcEndpointResponse.Type;

export const DeleteVpcEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deleteVpcEndpointDetail: Schema_optionalKey(DeleteVpcEndpointDetail),
  }),
);

export type DeleteVpcEndpointResponse = typeof DeleteVpcEndpointResponse.Type;

export const ListVpcEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcEndpointFilters: Schema_optionalKey(VpcEndpointFilters),
    nextToken: Schema_optionalKey(Schema_String),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListVpcEndpointsRequest = typeof ListVpcEndpointsRequest.Type;

export const ListVpcEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    vpcEndpointSummaries: Schema_optionalKey(Schema_Array(VpcEndpointSummary)),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListVpcEndpointsResponse = typeof ListVpcEndpointsResponse.Type;

export const UpdateVpcEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UpdateVpcEndpointDetail: Schema_optionalKey(UpdateVpcEndpointDetail),
  }),
);

export type UpdateVpcEndpointResponse = typeof UpdateVpcEndpointResponse.Type;

export const CreateCollectionGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: CollectionGroupName,
      standbyReplicas: StandbyReplicas,
      description: Schema_optionalKey(
        Schema_String.check(Schema_isMaxCodePoints(1000)),
      ),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      capacityLimits: Schema_optionalKey(CollectionGroupCapacityLimits),
      generation: Schema_optionalKey(ServerlessGeneration),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateCollectionGroupRequest =
  typeof CreateCollectionGroupRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateCollectionGroupDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(CollectionGroupId),
      arn: Schema_optionalKey(Schema_String),
      name: Schema_optionalKey(CollectionGroupName),
      standbyReplicas: Schema_optionalKey(StandbyReplicas),
      description: Schema_optionalKey(Schema_String),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      createdDate: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      capacityLimits: Schema_optionalKey(CollectionGroupCapacityLimits),
      generation: Schema_optionalKey(ServerlessGeneration),
    }).annotate({ identifier: "CreateCollectionGroupDetail" }),
);

export type CreateCollectionGroupDetail =
  typeof CreateCollectionGroupDetail.Type;

export const CreateCollectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: CollectionName,
    type: Schema_optionalKey(CollectionType),
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1000)),
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    standbyReplicas: Schema_optionalKey(StandbyReplicas),
    vectorOptions: Schema_optionalKey(VectorOptions),
    collectionGroupName: Schema_optionalKey(CollectionGroupName),
    encryptionConfig: Schema_optionalKey(EncryptionConfig),
    deletionProtection: Schema_optionalKey(DeletionProtection),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateCollectionRequest = typeof CreateCollectionRequest.Type;

export const UpdateCollectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: CollectionId,
    description: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(1000)),
    ),
    vectorOptions: Schema_optionalKey(VectorOptions),
    deletionProtection: Schema_optionalKey(DeletionProtection),
    encryptionConfig: Schema_optionalKey(EncryptionConfig),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UpdateCollectionRequest = typeof UpdateCollectionRequest.Type;

export const CollectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionId),
    name: Schema_optionalKey(CollectionName),
    status: Schema_optionalKey(CollectionStatus),
    type: Schema_optionalKey(CollectionType),
    description: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    kmsKeyArn: Schema_optionalKey(Schema_String),
    standbyReplicas: Schema_optionalKey(StandbyReplicas),
    deletionProtection: Schema_optionalKey(DeletionProtection),
    vectorOptions: Schema_optionalKey(VectorOptions),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    collectionEndpoint: Schema_optionalKey(Schema_String),
    dashboardEndpoint: Schema_optionalKey(Schema_String),
    fipsEndpoints: Schema_optionalKey(FipsEndpoints),
    failureCode: Schema_optionalKey(Schema_String),
    failureMessage: Schema_optionalKey(Schema_String),
    collectionGroupName: Schema_optionalKey(CollectionGroupName),
  }).annotate({ identifier: "CollectionDetail" }),
);

export type CollectionDetail = typeof CollectionDetail.Type;

export const CreateCollectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionId),
    name: Schema_optionalKey(CollectionName),
    status: Schema_optionalKey(CollectionStatus),
    type: Schema_optionalKey(CollectionType),
    description: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    kmsKeyArn: Schema_optionalKey(Schema_String),
    standbyReplicas: Schema_optionalKey(StandbyReplicas),
    deletionProtection: Schema_optionalKey(DeletionProtection),
    vectorOptions: Schema_optionalKey(VectorOptions),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    collectionGroupName: Schema_optionalKey(CollectionGroupName),
  }).annotate({ identifier: "CreateCollectionDetail" }),
);

export type CreateCollectionDetail = typeof CreateCollectionDetail.Type;

export const UpdateCollectionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionId),
    name: Schema_optionalKey(CollectionName),
    status: Schema_optionalKey(CollectionStatus),
    type: Schema_optionalKey(CollectionType),
    description: Schema_optionalKey(Schema_String),
    vectorOptions: Schema_optionalKey(VectorOptions),
    kmsKeyArn: Schema_optionalKey(Schema_String),
    arn: Schema_optionalKey(Schema_String),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    deletionProtection: Schema_optionalKey(DeletionProtection),
  }).annotate({ identifier: "UpdateCollectionDetail" }),
);

export type UpdateCollectionDetail = typeof UpdateCollectionDetail.Type;

export const ListIngestionJobsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionJobSummaries: Schema_optionalKey(
      Schema_Array(IngestionJobSummary),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListIngestionJobsResponse = typeof ListIngestionJobsResponse.Type;

export const ListIngestionStreamsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ingestionStreamSummaries: Schema_optionalKey(
        Schema_Array(IngestionStreamSummary),
      ),
      nextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListIngestionStreamsResponse =
  typeof ListIngestionStreamsResponse.Type;

export const CreateSecurityConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      type: SecurityConfigType,
      name: ConfigName,
      description: Schema_optionalKey(ConfigDescription),
      samlOptions: Schema_optionalKey(SamlConfigOptions),
      iamIdentityCenterOptions: Schema_optionalKey(
        CreateIamIdentityCenterConfigOptions,
      ),
      iamFederationOptions: Schema_optionalKey(IamFederationConfigOptions),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateSecurityConfigRequest =
  typeof CreateSecurityConfigRequest.Type;

export const UpdateSecurityConfigRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: SecurityConfigId,
      configVersion: PolicyVersion,
      description: Schema_optionalKey(ConfigDescription),
      samlOptions: Schema_optionalKey(SamlConfigOptions),
      iamIdentityCenterOptionsUpdates: Schema_optionalKey(
        UpdateIamIdentityCenterConfigOptions,
      ),
      iamFederationOptions: Schema_optionalKey(IamFederationConfigOptions),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type UpdateSecurityConfigRequest =
  typeof UpdateSecurityConfigRequest.Type;

export const IngestionJobSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: IngestionJobS3Source,
  }).annotate({ identifier: "IngestionJobSource" }),
);

export type IngestionJobSource = typeof IngestionJobSource.Type;

export const SecurityConfigDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(SecurityConfigId),
    type: Schema_optionalKey(SecurityConfigType),
    configVersion: Schema_optionalKey(PolicyVersion),
    description: Schema_optionalKey(ConfigDescription),
    samlOptions: Schema_optionalKey(SamlConfigOptions),
    iamIdentityCenterOptions: Schema_optionalKey(
      IamIdentityCenterConfigOptions,
    ),
    iamFederationOptions: Schema_optionalKey(IamFederationConfigOptions),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    lastModifiedDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "SecurityConfigDetail" }),
);

export type SecurityConfigDetail = typeof SecurityConfigDetail.Type;

export const CurrentCapacity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    search: Schema_optionalKey(CapacityDetails),
    indexing: Schema_optionalKey(CapacityDetails),
  }).annotate({ identifier: "CurrentCapacity" }),
);

export type CurrentCapacity = typeof CurrentCapacity.Type;

export const IngestionStreamS3Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sqsArn: SqsArn,
    buckets: Schema_optionalKey(
      Schema_Array(StreamBucketConfig).check(Schema_isMaxLength(5)),
    ),
  }).annotate({ identifier: "IngestionStreamS3Source" }),
);

export type IngestionStreamS3Source = typeof IngestionStreamS3Source.Type;

export const CreateCollectionGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      createCollectionGroupDetail: Schema_optionalKey(
        CreateCollectionGroupDetail,
      ),
    }),
);

export type CreateCollectionGroupResponse =
  typeof CreateCollectionGroupResponse.Type;

export const BatchGetCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionDetails: Schema_optionalKey(Schema_Array(CollectionDetail)),
    collectionErrorDetails: Schema_optionalKey(
      Schema_Array(CollectionErrorDetail),
    ),
  }),
);

export type BatchGetCollectionResponse = typeof BatchGetCollectionResponse.Type;

export const CreateCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createCollectionDetail: Schema_optionalKey(CreateCollectionDetail),
  }),
);

export type CreateCollectionResponse = typeof CreateCollectionResponse.Type;

export const UpdateCollectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updateCollectionDetail: Schema_optionalKey(UpdateCollectionDetail),
  }),
);

export type UpdateCollectionResponse = typeof UpdateCollectionResponse.Type;

export const CreateIngestionJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    collectionId: CollectionId,
    ingestionJobName: IngestionJobName,
    indexName: IngestionIndexName,
    failureIndexName: Schema_optionalKey(IngestionIndexName),
    source: IngestionJobSource,
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateIngestionJobRequest = typeof CreateIngestionJobRequest.Type;

export const IngestionJobDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionJobId: Schema_optionalKey(IngestionJobId),
    arn: Schema_optionalKey(IngestionJobResourceArn),
    collectionId: Schema_optionalKey(CollectionId),
    ingestionJobName: Schema_optionalKey(IngestionJobName),
    indexName: Schema_optionalKey(IngestionIndexName),
    failureIndexName: Schema_optionalKey(IngestionIndexName),
    source: Schema_optionalKey(IngestionJobSource),
    status: Schema_optionalKey(IngestionJobStatus),
    state: Schema_optionalKey(IngestionState),
    statistics: Schema_optionalKey(IngestionStatistics),
    revision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReasons: Schema_optionalKey(
      Schema_Array(IngestionFailureReason).check(Schema_isMaxLength(10)),
    ),
    activeAlerts: Schema_optionalKey(
      Schema_Array(IngestionAlert).check(Schema_isMaxLength(10)),
    ),
  }).annotate({ identifier: "IngestionJobDetail" }),
);

export type IngestionJobDetail = typeof IngestionJobDetail.Type;

export const CreateSecurityConfigResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityConfigDetail: Schema_optionalKey(SecurityConfigDetail),
    }),
);

export type CreateSecurityConfigResponse =
  typeof CreateSecurityConfigResponse.Type;

export const GetSecurityConfigResponse = CreateSecurityConfigResponse;

export type GetSecurityConfigResponse = typeof GetSecurityConfigResponse.Type;

export const UpdateSecurityConfigResponse = CreateSecurityConfigResponse;

export type UpdateSecurityConfigResponse =
  typeof UpdateSecurityConfigResponse.Type;

export const CollectionGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(CollectionGroupId),
    arn: Schema_optionalKey(Schema_String),
    name: Schema_optionalKey(CollectionGroupName),
    standbyReplicas: Schema_optionalKey(StandbyReplicas),
    description: Schema_optionalKey(Schema_String),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    createdDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    capacityLimits: Schema_optionalKey(CollectionGroupCapacityLimits),
    currentCapacity: Schema_optionalKey(CurrentCapacity),
    numberOfCollections: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    generation: Schema_optionalKey(ServerlessGeneration),
  }).annotate({ identifier: "CollectionGroupDetail" }),
);

export type CollectionGroupDetail = typeof CollectionGroupDetail.Type;

export const IngestionStreamSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: IngestionStreamS3Source,
  }).annotate({ identifier: "IngestionStreamSource" }),
);

export type IngestionStreamSource = typeof IngestionStreamSource.Type;

export const CreateIngestionJobResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionJobDetail: Schema_optionalKey(IngestionJobDetail),
  }),
);

export type CreateIngestionJobResponse = typeof CreateIngestionJobResponse.Type;

export const GetIngestionJobResponse = CreateIngestionJobResponse;

export type GetIngestionJobResponse = typeof GetIngestionJobResponse.Type;

export const BatchGetCollectionGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectionGroupDetails: Schema_optionalKey(
        Schema_Array(CollectionGroupDetail),
      ),
      collectionGroupErrorDetails: Schema_optionalKey(
        Schema_Array(CollectionGroupErrorDetail),
      ),
    }),
);

export type BatchGetCollectionGroupResponse =
  typeof BatchGetCollectionGroupResponse.Type;

export const CreateIngestionStreamRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      collectionId: CollectionId,
      ingestionStreamName: IngestionStreamName,
      indexName: IngestionIndexName,
      failureIndexName: Schema_optionalKey(IngestionIndexName),
      source: IngestionStreamSource,
      roleArn: RoleArn,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      clientToken: Schema_optionalKey(ClientToken),
    }),
);

export type CreateIngestionStreamRequest =
  typeof CreateIngestionStreamRequest.Type;

export const IngestionStreamDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestionStreamId: Schema_optionalKey(IngestionStreamId),
    arn: Schema_optionalKey(IngestionStreamResourceArn),
    collectionId: Schema_optionalKey(CollectionId),
    ingestionStreamName: Schema_optionalKey(IngestionStreamName),
    indexName: Schema_optionalKey(IngestionIndexName),
    failureIndexName: Schema_optionalKey(IngestionIndexName),
    source: Schema_optionalKey(IngestionStreamSource),
    roleArn: Schema_optionalKey(RoleArn),
    status: Schema_optionalKey(IngestionStreamStatus),
    state: Schema_optionalKey(IngestionState),
    statistics: Schema_optionalKey(IngestionStatistics),
    revision: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    createdAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    updatedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    failureReasons: Schema_optionalKey(
      Schema_Array(IngestionFailureReason).check(Schema_isMaxLength(10)),
    ),
    activeAlerts: Schema_optionalKey(
      Schema_Array(IngestionAlert).check(Schema_isMaxLength(10)),
    ),
  }).annotate({ identifier: "IngestionStreamDetail" }),
);

export type IngestionStreamDetail = typeof IngestionStreamDetail.Type;

export const CreateIngestionStreamResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ingestionStreamDetail: Schema_optionalKey(IngestionStreamDetail),
    }),
);

export type CreateIngestionStreamResponse =
  typeof CreateIngestionStreamResponse.Type;

export const GetIngestionStreamResponse = CreateIngestionStreamResponse;

export type GetIngestionStreamResponse = typeof GetIngestionStreamResponse.Type;
