// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-/_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9-_=]+.[A-Za-z0-9-_=]+.[A-Za-z0-9-_=]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:[^:]*:[^:]*:[^:]*:[^:]*:.*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-zA-Z0-9-]+:cognito-idp:(([a-zA-Z0-9-]+:\\d{12}:userpool\\/[\\w-]+_[0-9a-zA-Z]+))$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_=+/\\.]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^Action$|^.+::Action$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([_a-zA-Z][_a-zA-Z0-9]*::)*[_a-zA-Z][_a-zA-Z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-fA-F\\.:\\/]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^-?\\d{1,15}\\.\\d{1,4}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\d{4}-\\d{2}-\\d{2}(T\\d{2}:\\d{2}:\\d{2}(\\.\\d{3})?(Z|[+-]\\d{4}))?$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^-?(\\d+d)?(\\d+h)?(\\d+m)?(\\d+s)?(\\d+ms)?$", "u"),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(Schema_String),
    quotaCode: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const InvalidStateException = AccessDeniedException;

export type InvalidStateException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly path: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const PolicyStoreId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "PolicyStoreId" }),
  ),
);

export type PolicyStoreId = typeof Schema_String.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IDENTITY_SOURCE"),
    Schema_Literal("POLICY_STORE"),
    Schema_Literal("POLICY"),
    Schema_Literal("POLICY_TEMPLATE"),
    Schema_Literal("SCHEMA"),
    Schema_Literal("POLICY_STORE_ALIAS"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType =
  | "IDENTITY_SOURCE"
  | "POLICY_STORE"
  | "POLICY"
  | "POLICY_TEMPLATE"
  | "SCHEMA"
  | "POLICY_STORE_ALIAS";

export const Token = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(131072),
    schemaPattern_2.annotate({ identifier: "Token" }),
  ),
);

export type Token = typeof Schema_String.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof Schema_String.Type;

export const PrincipalEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_4.annotate({ identifier: "PrincipalEntityType" }),
  ),
);

export type PrincipalEntityType = typeof Schema_String.Type;

export const IdentitySourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_3.annotate({ identifier: "IdentitySourceId" }),
  ),
);

export type IdentitySourceId = typeof Schema_String.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150),
    schemaPattern.annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof Schema_String.Type;

export const PolicyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "PolicyId" }),
  ),
);

export type PolicyId = typeof Schema_String.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STATIC"),
    Schema_Literal("TEMPLATE_LINKED"),
  ]).annotate({ identifier: "PolicyType" }),
);

export type PolicyType = "STATIC" | "TEMPLATE_LINKED";

export const PolicyEffect = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Permit"), Schema_Literal("Forbid")]).annotate({
    identifier: "PolicyEffect",
  }),
);

export type PolicyEffect = "Permit" | "Forbid";

export const PolicyStoreDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150).annotate({
      identifier: "PolicyStoreDescription",
    }),
  ),
);

export type PolicyStoreDescription = typeof Schema_String.Type;

export const DeletionProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "DeletionProtection" }),
);

export type DeletionProtection = "ENABLED" | "DISABLED";

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2500),
    schemaPattern_5.annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof Schema_String.Type;

export const Alias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150),
    schemaPattern.annotate({ identifier: "Alias" }),
  ),
);

export type Alias = typeof Schema_String.Type;

export const PolicyTemplateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150).annotate({
      identifier: "PolicyTemplateDescription",
    }),
  ),
);

export type PolicyTemplateDescription = typeof Schema_String.Type;

export const PolicyStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1).annotate({ identifier: "PolicyStatement" }),
  ),
);

export type PolicyStatement = typeof Schema_String.Type;

export const PolicyTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150),
    schemaPattern.annotate({ identifier: "PolicyTemplateName" }),
  ),
);

export type PolicyTemplateName = typeof Schema_String.Type;

export const PolicyTemplateId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern.annotate({ identifier: "PolicyTemplateId" }),
  ),
);

export type PolicyTemplateId = typeof Schema_String.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SoftDelete"),
    Schema_Literal("HardDelete"),
  ]).annotate({ identifier: "DeletionMode" }),
);

export type DeletionMode = "SoftDelete" | "HardDelete";

export const CedarVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("CEDAR_2"), Schema_Literal("CEDAR_4")]).annotate(
    { identifier: "CedarVersion" },
  ),
);

export type CedarVersion = "CEDAR_2" | "CEDAR_4";

export const AliasState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Active"),
    Schema_Literal("PendingDeletion"),
  ]).annotate({ identifier: "AliasState" }),
);

export type AliasState = "Active" | "PendingDeletion";

export const SchemaJson = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1).annotate({ identifier: "SchemaJson" }),
  ),
);

export type SchemaJson = typeof Schema_String.Type;

export const Namespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMaxCodePoints(100),
    schemaPattern_4.annotate({ identifier: "Namespace" }),
  ),
);

export type Namespace = typeof Schema_String.Type;

export const Decision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ALLOW"), Schema_Literal("DENY")]).annotate({
    identifier: "Decision",
  }),
);

export type Decision = "ALLOW" | "DENY";

export const EvaluationErrorItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorDescription: Schema_String,
  }).annotate({ identifier: "EvaluationErrorItem", format: "password" }),
);

export type EvaluationErrorItem = {
  readonly errorDescription: typeof Schema_String.Type;
};

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8000),
    schemaPattern_8.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof Schema_String.Type;

export const AmazonResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "AmazonResourceName" }),
  ),
);

export type AmazonResourceName = typeof Schema_String.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof Schema_String.Type;

export const BatchGetPolicyErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("POLICY_STORE_NOT_FOUND"),
    Schema_Literal("POLICY_NOT_FOUND"),
    Schema_Literal("POLICY_STORE_ALIAS_NOT_FOUND"),
  ]).annotate({ identifier: "BatchGetPolicyErrorCode" }),
);

export type BatchGetPolicyErrorCode =
  | "POLICY_STORE_NOT_FOUND"
  | "POLICY_NOT_FOUND"
  | "POLICY_STORE_ALIAS_NOT_FOUND";

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_4.annotate({ identifier: "EntityType" }),
  ),
);

export type EntityType = typeof Schema_String.Type;

export const EntityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(612),
    schemaPattern_4.annotate({ identifier: "EntityId" }),
  ),
);

export type EntityId = typeof Schema_String.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_9.annotate({ identifier: "ActionType" }),
  ),
);

export type ActionType = typeof Schema_String.Type;

export const ActionId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ActionId" }),
  ),
);

export type ActionId = typeof Schema_String.Type;

export const ValidationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("OFF"), Schema_Literal("STRICT")]).annotate({
    identifier: "ValidationMode",
  }),
);

export type ValidationMode = "OFF" | "STRICT";

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Json.Type>
>;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof Schema_String.Type;

export const ClientId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_4.annotate({ identifier: "ClientId" }),
  ),
);

export type ClientId = typeof Schema_String.Type;

export const OpenIdIssuer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("COGNITO").annotate({ identifier: "OpenIdIssuer" }),
);

export type OpenIdIssuer = "COGNITO";

export const UserPoolArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255),
    schemaPattern_6.annotate({ identifier: "UserPoolArn" }),
  ),
);

export type UserPoolArn = typeof Schema_String.Type;

export const Issuer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_7.annotate({ identifier: "Issuer" }),
  ),
);

export type Issuer = typeof Schema_String.Type;

export const EntityIdPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "EntityIdPrefix" }),
  ),
);

export type EntityIdPrefix = typeof Schema_String.Type;

export const StaticPolicyDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(150).annotate({
      identifier: "StaticPolicyDescription",
    }),
  ),
);

export type StaticPolicyDescription = typeof Schema_String.Type;

export const KmsKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_10.annotate({ identifier: "KmsKey" })),
);

export type KmsKey = typeof Schema_String.Type;

export const GroupEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_11.annotate({ identifier: "GroupEntityType" }),
  ),
);

export type GroupEntityType = typeof Schema_String.Type;

export const Claim = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1).annotate({ identifier: "Claim" }),
  ),
);

export type Claim = typeof Schema_String.Type;

export const EncryptionContextValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1).annotate({ identifier: "EncryptionContextValue" }),
  ),
);

export type EncryptionContextValue = typeof Schema_String.Type;

export const RecordAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_suspend((): Schema_Codec<AttributeValue> => AttributeValue),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RecordAttribute",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecordAttribute = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const IpAddr = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(44),
    schemaPattern_12.annotate({ identifier: "IpAddr" }),
  ),
);

export type IpAddr = typeof Schema_String.Type;

export const Decimal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(23),
    schemaPattern_13.annotate({ identifier: "Decimal" }),
  ),
);

export type Decimal = typeof Schema_String.Type;

export const DatetimeAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(10),
    Schema_isMaxCodePoints(28),
    schemaPattern_14.annotate({ identifier: "DatetimeAttribute" }),
  ),
);

export type DatetimeAttribute = typeof Schema_String.Type;

export const Duration = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(100),
    schemaPattern_15.annotate({ identifier: "Duration" }),
  ),
);

export type Duration = typeof Schema_String.Type;

export const CedarTagRecordAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_suspend((): Schema_Codec<CedarTagValue> => CedarTagValue),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CedarTagRecordAttribute",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CedarTagRecordAttribute = Readonly<
  Record<typeof Schema_String.Type, CedarTagValue>
>;

export const Audience = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "Audience" }),
  ),
);

export type Audience = typeof Schema_String.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const DeletePolicyStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
  }),
);

export type DeletePolicyStoreInput = {
  readonly policyStoreId: PolicyStoreId;
};

export const GetPolicyStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    tags: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type GetPolicyStoreInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly tags?: typeof Schema_Boolean.Type;
};

export const GetSchemaInput = DeletePolicyStoreInput;

export type GetSchemaInput = {
  readonly policyStoreId: PolicyStoreId;
};

export const PolicyStoreAliasFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: Schema_optionalKey(PolicyStoreId),
  }).annotate({ identifier: "PolicyStoreAliasFilter" }),
);

export type PolicyStoreAliasFilter = {
  readonly policyStoreId?: PolicyStoreId;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: ResourceType,
  }),
);

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: ResourceType;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(Schema_String),
      resourceType: ResourceType,
      serviceCode: Schema_optionalKey(Schema_String),
      quotaCode: Schema_optionalKey(Schema_String),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType: ResourceType;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const ResourceConflict = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_String,
    resourceType: ResourceType,
  }).annotate({ identifier: "ResourceConflict" }),
);

export type ResourceConflict = {
  readonly resourceId: typeof Schema_String.Type;
  readonly resourceType: ResourceType;
};

export const IdentitySourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principalEntityType: Schema_optionalKey(PrincipalEntityType),
  }).annotate({ identifier: "IdentitySourceFilter" }),
);

export type IdentitySourceFilter = {
  readonly principalEntityType?: PrincipalEntityType;
};

export const CreateIdentitySourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdDate: Schema_String.annotate({ format: "date-time" }),
    identitySourceId: IdentitySourceId,
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    policyStoreId: PolicyStoreId,
  }),
);

export type CreateIdentitySourceOutput = {
  readonly createdDate: typeof Schema_String.Type;
  readonly identitySourceId: IdentitySourceId;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly policyStoreId: PolicyStoreId;
};

export const DeleteIdentitySourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    identitySourceId: IdentitySourceId,
  }),
);

export type DeleteIdentitySourceInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly identitySourceId: IdentitySourceId;
};

export const GetIdentitySourceInput = DeleteIdentitySourceInput;

export type GetIdentitySourceInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly identitySourceId: IdentitySourceId;
};

export const UpdateIdentitySourceOutput = CreateIdentitySourceOutput;

export type UpdateIdentitySourceOutput = {
  readonly createdDate: typeof Schema_String.Type;
  readonly identitySourceId: IdentitySourceId;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly policyStoreId: PolicyStoreId;
};

export const DeletePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
  }),
);

export type DeletePolicyInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
};

export const GetPolicyInput = DeletePolicyInput;

export type GetPolicyInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
};

export const BatchGetPolicyInputItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
  }).annotate({ identifier: "BatchGetPolicyInputItem" }),
);

export type BatchGetPolicyInputItem = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
};

export const DeterminingPolicyItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyId: PolicyId,
  }).annotate({ identifier: "DeterminingPolicyItem" }),
);

export type DeterminingPolicyItem = {
  readonly policyId: PolicyId;
};

export const CreatePolicyStoreOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    arn: ResourceArn,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreatePolicyStoreOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly arn: ResourceArn;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
};

export const UpdatePolicyStoreOutput = CreatePolicyStoreOutput;

export type UpdatePolicyStoreOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly arn: ResourceArn;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
};

export const PolicyStoreItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    arn: ResourceArn,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    description: Schema_optionalKey(PolicyStoreDescription),
  }).annotate({ identifier: "PolicyStoreItem" }),
);

export type PolicyStoreItem = {
  readonly policyStoreId: PolicyStoreId;
  readonly arn: ResourceArn;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate?: typeof Schema_String.Type;
  readonly description?: PolicyStoreDescription;
};

export const CreatePolicyStoreAliasInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      aliasName: Alias,
      policyStoreId: PolicyStoreId,
    }),
);

export type CreatePolicyStoreAliasInput = {
  readonly aliasName: Alias;
  readonly policyStoreId: PolicyStoreId;
};

export const CreatePolicyStoreAliasOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      aliasName: Alias,
      policyStoreId: PolicyStoreId,
      aliasArn: ResourceArn,
      createdAt: Schema_String.annotate({ format: "date-time" }),
    }),
);

export type CreatePolicyStoreAliasOutput = {
  readonly aliasName: Alias;
  readonly policyStoreId: PolicyStoreId;
  readonly aliasArn: ResourceArn;
  readonly createdAt: typeof Schema_String.Type;
};

export const GetPolicyStoreAliasInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aliasName: Alias,
  }),
);

export type GetPolicyStoreAliasInput = {
  readonly aliasName: Alias;
};

export const CreatePolicyTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(IdempotencyToken),
    policyStoreId: PolicyStoreId,
    description: Schema_optionalKey(PolicyTemplateDescription),
    statement: PolicyStatement,
    name: Schema_optionalKey(PolicyTemplateName),
  }),
);

export type CreatePolicyTemplateInput = {
  readonly clientToken?: IdempotencyToken;
  readonly policyStoreId: PolicyStoreId;
  readonly description?: PolicyTemplateDescription;
  readonly statement: PolicyStatement;
  readonly name?: PolicyTemplateName;
};

export const CreatePolicyTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyTemplateId: PolicyTemplateId,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type CreatePolicyTemplateOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
};

export const DeletePolicyTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyTemplateId: PolicyTemplateId,
  }),
);

export type DeletePolicyTemplateInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
};

export const GetPolicyTemplateInput = DeletePolicyTemplateInput;

export type GetPolicyTemplateInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
};

export const GetPolicyTemplateOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyTemplateId: PolicyTemplateId,
    description: Schema_optionalKey(PolicyTemplateDescription),
    statement: PolicyStatement,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    name: Schema_optionalKey(PolicyTemplateName),
  }),
);

export type GetPolicyTemplateOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
  readonly description?: PolicyTemplateDescription;
  readonly statement: PolicyStatement;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly name?: PolicyTemplateName;
};

export const UpdatePolicyTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyTemplateId: PolicyTemplateId,
    description: Schema_optionalKey(PolicyTemplateDescription),
    statement: PolicyStatement,
    name: Schema_optionalKey(PolicyTemplateName),
  }),
);

export type UpdatePolicyTemplateInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
  readonly description?: PolicyTemplateDescription;
  readonly statement: PolicyStatement;
  readonly name?: PolicyTemplateName;
};

export const UpdatePolicyTemplateOutput = CreatePolicyTemplateOutput;

export type UpdatePolicyTemplateOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
};

export const PolicyTemplateItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyTemplateId: PolicyTemplateId,
    description: Schema_optionalKey(PolicyTemplateDescription),
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    name: Schema_optionalKey(PolicyTemplateName),
  }).annotate({ identifier: "PolicyTemplateItem" }),
);

export type PolicyTemplateItem = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyTemplateId: PolicyTemplateId;
  readonly description?: PolicyTemplateDescription;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly name?: PolicyTemplateName;
};

export const DeletePolicyStoreAliasInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      aliasName: Alias,
      deletionMode: Schema_optionalKey(DeletionMode),
    }),
);

export type DeletePolicyStoreAliasInput = {
  readonly aliasName: Alias;
  readonly deletionMode?: DeletionMode;
};

export const GetPolicyStoreAliasOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aliasName: Alias,
    policyStoreId: PolicyStoreId,
    aliasArn: ResourceArn,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    state: AliasState,
  }),
);

export type GetPolicyStoreAliasOutput = {
  readonly aliasName: Alias;
  readonly policyStoreId: PolicyStoreId;
  readonly aliasArn: ResourceArn;
  readonly createdAt: typeof Schema_String.Type;
  readonly state: AliasState;
};

export const PolicyStoreAliasItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aliasName: Alias,
    policyStoreId: PolicyStoreId,
    aliasArn: ResourceArn,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    state: AliasState,
  }).annotate({ identifier: "PolicyStoreAliasItem" }),
);

export type PolicyStoreAliasItem = {
  readonly aliasName: Alias;
  readonly policyStoreId: PolicyStoreId;
  readonly aliasArn: ResourceArn;
  readonly createdAt: typeof Schema_String.Type;
  readonly state: AliasState;
};

export const SchemaDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cedarJson: SchemaJson,
      }).annotate({ title: "cedarJson" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SchemaDefinition" }),
);

export type SchemaDefinition = {
  readonly cedarJson: SchemaJson;
};

export const GetSchemaOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    schema: SchemaJson,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    namespaces: Schema_optionalKey(Schema_Array(Namespace)),
  }),
);

export type GetSchemaOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly schema: SchemaJson;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly namespaces?: ReadonlyArray<Namespace>;
};

export const PutSchemaOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    namespaces: Schema_Array(Namespace),
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type PutSchemaOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly namespaces: ReadonlyArray<Namespace>;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
};

export const ListPolicyStoresInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListPolicyStoresInput = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListPolicyTemplatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
  }),
);

export type ListPolicyTemplatesInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
};

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
  }),
);

export type ListTagsForResourceInput = {
  readonly resourceArn: AmazonResourceName;
};

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
    resourceName: Schema_optionalKey(AmazonResourceName),
  }),
);

export type TooManyTagsException = {
  readonly message?: typeof Schema_String.Type;
  readonly resourceName?: AmazonResourceName;
};

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type UntagResourceInput = {
  readonly resourceArn: AmazonResourceName;
  readonly tagKeys: ReadonlyArray<TagKey>;
};

export const BatchGetPolicyErrorItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: BatchGetPolicyErrorCode,
    policyStoreId: Schema_String,
    policyId: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetPolicyErrorItem" }),
);

export type BatchGetPolicyErrorItem = {
  readonly code: BatchGetPolicyErrorCode;
  readonly policyStoreId: typeof Schema_String.Type;
  readonly policyId: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const EntityIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityType: EntityType,
    entityId: EntityId,
  }).annotate({ identifier: "EntityIdentifier" }),
);

export type EntityIdentifier = {
  readonly entityType: EntityType;
  readonly entityId: EntityId;
};

export const ActionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionType: ActionType,
    actionId: ActionId,
  }).annotate({ identifier: "ActionIdentifier" }),
);

export type ActionIdentifier = {
  readonly actionType: ActionType;
  readonly actionId: ActionId;
};

export const ValidationSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mode: ValidationMode,
  }).annotate({ identifier: "ValidationSettings" }),
);

export type ValidationSettings = {
  readonly mode: ValidationMode;
};

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<Record<typeof Schema_String.Type, TagValue>>;

export const OpenIdConnectIdentityTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      clientIds: Schema_optionalKey(
        Schema_Array(ClientId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    }).annotate({ identifier: "OpenIdConnectIdentityTokenConfiguration" }),
  );

export type OpenIdConnectIdentityTokenConfiguration = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly clientIds?: ReadonlyArray<ClientId>;
};

export const OpenIdConnectIdentityTokenConfigurationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      clientIds: Schema_optionalKey(
        Schema_Array(ClientId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    }).annotate({
      identifier: "OpenIdConnectIdentityTokenConfigurationDetail",
    }),
  );

export type OpenIdConnectIdentityTokenConfigurationDetail = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly clientIds?: ReadonlyArray<ClientId>;
};

export const UpdateOpenIdConnectIdentityTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      clientIds: Schema_optionalKey(
        Schema_Array(ClientId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    }).annotate({
      identifier: "UpdateOpenIdConnectIdentityTokenConfiguration",
    }),
  );

export type UpdateOpenIdConnectIdentityTokenConfiguration = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly clientIds?: ReadonlyArray<ClientId>;
};

export const OpenIdConnectIdentityTokenConfigurationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      clientIds: Schema_optionalKey(
        Schema_Array(ClientId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
    }).annotate({ identifier: "OpenIdConnectIdentityTokenConfigurationItem" }),
  );

export type OpenIdConnectIdentityTokenConfigurationItem = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly clientIds?: ReadonlyArray<ClientId>;
};

export const IdentitySourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientIds: Schema_optionalKey(
      Schema_Array(ClientId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
    ),
    userPoolArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
    ),
    discoveryUrl: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
    ),
    openIdIssuer: Schema_optionalKey(OpenIdIssuer),
  }).annotate({ identifier: "IdentitySourceDetails" }),
);

export type IdentitySourceDetails = {
  readonly clientIds?: ReadonlyArray<ClientId>;
  readonly userPoolArn?: typeof Schema_String.Type;
  readonly discoveryUrl?: typeof Schema_String.Type;
  readonly openIdIssuer?: OpenIdIssuer;
};

export const IdentitySourceItemDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientIds: Schema_optionalKey(
      Schema_Array(ClientId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
    ),
    userPoolArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_6,
      ),
    ),
    discoveryUrl: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
    ),
    openIdIssuer: Schema_optionalKey(OpenIdIssuer),
  }).annotate({ identifier: "IdentitySourceItemDetails" }),
);

export type IdentitySourceItemDetails = {
  readonly clientIds?: ReadonlyArray<ClientId>;
  readonly userPoolArn?: typeof Schema_String.Type;
  readonly discoveryUrl?: typeof Schema_String.Type;
  readonly openIdIssuer?: OpenIdIssuer;
};

export const StaticPolicyDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(StaticPolicyDescription),
    statement: PolicyStatement,
  }).annotate({ identifier: "StaticPolicyDefinition" }),
);

export type StaticPolicyDefinition = {
  readonly description?: StaticPolicyDescription;
  readonly statement: PolicyStatement;
};

export const StaticPolicyDefinitionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      description: Schema_optionalKey(StaticPolicyDescription),
      statement: PolicyStatement,
    }).annotate({ identifier: "StaticPolicyDefinitionDetail" }),
);

export type StaticPolicyDefinitionDetail = {
  readonly description?: StaticPolicyDescription;
  readonly statement: PolicyStatement;
};

export const UpdateStaticPolicyDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      description: Schema_optionalKey(StaticPolicyDescription),
      statement: PolicyStatement,
    }).annotate({ identifier: "UpdateStaticPolicyDefinition" }),
);

export type UpdateStaticPolicyDefinition = {
  readonly description?: StaticPolicyDescription;
  readonly statement: PolicyStatement;
};

export const StaticPolicyDefinitionItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(StaticPolicyDescription),
  }).annotate({ identifier: "StaticPolicyDefinitionItem" }),
);

export type StaticPolicyDefinitionItem = {
  readonly description?: StaticPolicyDescription;
};

export const CognitoGroupConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupEntityType: GroupEntityType,
  }).annotate({ identifier: "CognitoGroupConfiguration" }),
);

export type CognitoGroupConfiguration = {
  readonly groupEntityType: GroupEntityType;
};

export const CognitoGroupConfigurationDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupEntityType: Schema_optionalKey(GroupEntityType),
    }).annotate({ identifier: "CognitoGroupConfigurationDetail" }),
);

export type CognitoGroupConfigurationDetail = {
  readonly groupEntityType?: GroupEntityType;
};

export const UpdateCognitoGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupEntityType: GroupEntityType,
    }).annotate({ identifier: "UpdateCognitoGroupConfiguration" }),
);

export type UpdateCognitoGroupConfiguration = {
  readonly groupEntityType: GroupEntityType;
};

export const CognitoGroupConfigurationItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupEntityType: Schema_optionalKey(GroupEntityType),
    }).annotate({ identifier: "CognitoGroupConfigurationItem" }),
);

export type CognitoGroupConfigurationItem = {
  readonly groupEntityType?: GroupEntityType;
};

export const OpenIdConnectGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      groupClaim: Claim,
      groupEntityType: GroupEntityType,
    }).annotate({ identifier: "OpenIdConnectGroupConfiguration" }),
);

export type OpenIdConnectGroupConfiguration = {
  readonly groupClaim: Claim;
  readonly groupEntityType: GroupEntityType;
};

export const OpenIdConnectGroupConfigurationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupClaim: Claim,
      groupEntityType: GroupEntityType,
    }).annotate({ identifier: "OpenIdConnectGroupConfigurationDetail" }),
  );

export type OpenIdConnectGroupConfigurationDetail = {
  readonly groupClaim: Claim;
  readonly groupEntityType: GroupEntityType;
};

export const UpdateOpenIdConnectGroupConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupClaim: Claim,
      groupEntityType: GroupEntityType,
    }).annotate({ identifier: "UpdateOpenIdConnectGroupConfiguration" }),
  );

export type UpdateOpenIdConnectGroupConfiguration = {
  readonly groupClaim: Claim;
  readonly groupEntityType: GroupEntityType;
};

export const OpenIdConnectGroupConfigurationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupClaim: Claim,
      groupEntityType: GroupEntityType,
    }).annotate({ identifier: "OpenIdConnectGroupConfigurationItem" }),
  );

export type OpenIdConnectGroupConfigurationItem = {
  readonly groupClaim: Claim;
  readonly groupEntityType: GroupEntityType;
};

export const EncryptionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EncryptionContextValue).check(
    Schema_isMaxProperties(8192).annotate({
      expected: "a value with at most 8192 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(Schema_isMinLength(1))).annotate(
      {
        identifier: "EncryptionContext",
        expected: "an object with property names matching the schema",
      },
    ),
  ),
);

export type EncryptionContext = Readonly<
  Record<typeof Schema_String.Type, EncryptionContextValue>
>;

export const OpenIdConnectAccessTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      audiences: Schema_optionalKey(
        Schema_Array(Audience).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(255),
        ),
      ),
    }).annotate({ identifier: "OpenIdConnectAccessTokenConfiguration" }),
  );

export type OpenIdConnectAccessTokenConfiguration = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly audiences?: ReadonlyArray<Audience>;
};

export const OpenIdConnectAccessTokenConfigurationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      audiences: Schema_optionalKey(
        Schema_Array(Audience).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(255),
        ),
      ),
    }).annotate({ identifier: "OpenIdConnectAccessTokenConfigurationDetail" }),
  );

export type OpenIdConnectAccessTokenConfigurationDetail = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly audiences?: ReadonlyArray<Audience>;
};

export const UpdateOpenIdConnectAccessTokenConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      audiences: Schema_optionalKey(
        Schema_Array(Audience).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(255),
        ),
      ),
    }).annotate({ identifier: "UpdateOpenIdConnectAccessTokenConfiguration" }),
  );

export type UpdateOpenIdConnectAccessTokenConfiguration = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly audiences?: ReadonlyArray<Audience>;
};

export const OpenIdConnectAccessTokenConfigurationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalIdClaim: Schema_optionalKey(
        Schema_String.annotate({ format: "password", default: "sub" }).check(
          Schema_isMinLength(1),
        ),
      ),
      audiences: Schema_optionalKey(
        Schema_Array(Audience).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(255),
        ),
      ),
    }).annotate({ identifier: "OpenIdConnectAccessTokenConfigurationItem" }),
  );

export type OpenIdConnectAccessTokenConfigurationItem = {
  readonly principalIdClaim?: typeof Schema_String.Type;
  readonly audiences?: ReadonlyArray<Audience>;
};

export const ListPolicyStoreAliasesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 5 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      filter: Schema_optionalKey(PolicyStoreAliasFilter),
    }),
);

export type ListPolicyStoreAliasesInput = {
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: PolicyStoreAliasFilter;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resources: Schema_Array(ResourceConflict),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resources: ReadonlyArray<ResourceConflict>;
};

export const ListIdentitySourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    filters: Schema_optionalKey(
      Schema_Array(IdentitySourceFilter).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
  }),
);

export type ListIdentitySourcesInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filters?: ReadonlyArray<IdentitySourceFilter>;
};

export const BatchGetPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    requests: Schema_Array(BatchGetPolicyInputItem).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type BatchGetPolicyInput = {
  readonly requests: ReadonlyArray<BatchGetPolicyInputItem>;
};

export const IsAuthorizedOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    decision: Decision,
    determiningPolicies: Schema_Array(DeterminingPolicyItem).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    errors: Schema_Array(EvaluationErrorItem).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type IsAuthorizedOutput = {
  readonly decision: Decision;
  readonly determiningPolicies: ReadonlyArray<DeterminingPolicyItem>;
  readonly errors: ReadonlyArray<EvaluationErrorItem>;
};

export const ListPolicyStoresOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    policyStores: Schema_Array(PolicyStoreItem),
  }),
);

export type ListPolicyStoresOutput = {
  readonly nextToken?: NextToken;
  readonly policyStores: ReadonlyArray<PolicyStoreItem>;
};

export const ListPolicyTemplatesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    policyTemplates: Schema_Array(PolicyTemplateItem),
  }),
);

export type ListPolicyTemplatesOutput = {
  readonly nextToken?: NextToken;
  readonly policyTemplates: ReadonlyArray<PolicyTemplateItem>;
};

export const ListPolicyStoreAliasesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      policyStoreAliases: Schema_Array(PolicyStoreAliasItem),
    }),
);

export type ListPolicyStoreAliasesOutput = {
  readonly nextToken?: NextToken;
  readonly policyStoreAliases: ReadonlyArray<PolicyStoreAliasItem>;
};

export const PutSchemaInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    definition: SchemaDefinition,
  }),
);

export type PutSchemaInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly definition: SchemaDefinition;
};

export const IsAuthorizedWithTokenOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      decision: Decision,
      determiningPolicies: Schema_Array(DeterminingPolicyItem).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      errors: Schema_Array(EvaluationErrorItem).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      principal: Schema_optionalKey(EntityIdentifier),
    }),
);

export type IsAuthorizedWithTokenOutput = {
  readonly decision: Decision;
  readonly determiningPolicies: ReadonlyArray<DeterminingPolicyItem>;
  readonly errors: ReadonlyArray<EvaluationErrorItem>;
  readonly principal?: EntityIdentifier;
};

export const TemplateLinkedPolicyDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyTemplateId: PolicyTemplateId,
      principal: Schema_optionalKey(EntityIdentifier),
      resource: Schema_optionalKey(EntityIdentifier),
    }).annotate({ identifier: "TemplateLinkedPolicyDefinition" }),
);

export type TemplateLinkedPolicyDefinition = {
  readonly policyTemplateId: PolicyTemplateId;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
};

export const TemplateLinkedPolicyDefinitionDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyTemplateId: PolicyTemplateId,
      principal: Schema_optionalKey(EntityIdentifier),
      resource: Schema_optionalKey(EntityIdentifier),
    }).annotate({ identifier: "TemplateLinkedPolicyDefinitionDetail" }),
  );

export type TemplateLinkedPolicyDefinitionDetail = {
  readonly policyTemplateId: PolicyTemplateId;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
};

export const EntityReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        unspecified: Schema_Boolean,
      }).annotate({ title: "unspecified" }),
      Schema_Struct({
        identifier: EntityIdentifier,
      }).annotate({ title: "identifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntityReference" }),
);

export type EntityReference =
  | {
      readonly unspecified: typeof Schema_Boolean.Type;
    }
  | {
      readonly identifier: EntityIdentifier;
    };

export const AttributeValue: Schema_Codec<AttributeValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          boolean: Schema_Boolean.annotate({ format: "password" }),
        }).annotate({ title: "boolean" }),
        Schema_Struct({
          entityIdentifier: EntityIdentifier,
        }).annotate({ title: "entityIdentifier" }),
        Schema_Struct({
          long: Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
          ),
        }).annotate({ title: "long" }),
        Schema_Struct({
          string: Schema_String.annotate({ format: "password" }),
        }).annotate({ title: "string" }),
        Schema_Struct({
          set: Schema_Array(
            Schema_suspend((): Schema_Codec<AttributeValue> => AttributeValue),
          ),
        }).annotate({ title: "set" }),
        Schema_Struct({
          record: RecordAttribute,
        }).annotate({ title: "record" }),
        Schema_Struct({
          ipaddr: IpAddr,
        }).annotate({ title: "ipaddr" }),
        Schema_Struct({
          decimal: Decimal,
        }).annotate({ title: "decimal" }),
        Schema_Struct({
          datetime: DatetimeAttribute,
        }).annotate({ title: "datetime" }),
        Schema_Struct({
          duration: Duration,
        }).annotate({ title: "duration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AttributeValue" }),
  );

export type AttributeValue =
  | {
      readonly boolean: typeof Schema_Boolean.Type;
    }
  | {
      readonly entityIdentifier: EntityIdentifier;
    }
  | {
      readonly long: typeof Schema_Number.Type;
    }
  | {
      readonly string: typeof Schema_String.Type;
    }
  | {
      readonly set: ReadonlyArray<AttributeValue>;
    }
  | {
      readonly record: RecordAttribute;
    }
  | {
      readonly ipaddr: IpAddr;
    }
  | {
      readonly decimal: Decimal;
    }
  | {
      readonly datetime: DatetimeAttribute;
    }
  | {
      readonly duration: Duration;
    };

export const TemplateLinkedPolicyDefinitionItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyTemplateId: PolicyTemplateId,
      principal: Schema_optionalKey(EntityIdentifier),
      resource: Schema_optionalKey(EntityIdentifier),
    }).annotate({ identifier: "TemplateLinkedPolicyDefinitionItem" }),
  );

export type TemplateLinkedPolicyDefinitionItem = {
  readonly policyTemplateId: PolicyTemplateId;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
};

export const CedarTagValue: Schema_Codec<CedarTagValue> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          boolean: Schema_Boolean.annotate({ format: "password" }),
        }).annotate({ title: "boolean" }),
        Schema_Struct({
          entityIdentifier: EntityIdentifier,
        }).annotate({ title: "entityIdentifier" }),
        Schema_Struct({
          long: Schema_Number.annotate({ format: "int64" }).check(
            Schema_isInt(),
          ),
        }).annotate({ title: "long" }),
        Schema_Struct({
          string: Schema_String.annotate({ format: "password" }),
        }).annotate({ title: "string" }),
        Schema_Struct({
          set: Schema_Array(
            Schema_suspend((): Schema_Codec<CedarTagValue> => CedarTagValue),
          ),
        }).annotate({ title: "set" }),
        Schema_Struct({
          record: CedarTagRecordAttribute,
        }).annotate({ title: "record" }),
        Schema_Struct({
          ipaddr: IpAddr,
        }).annotate({ title: "ipaddr" }),
        Schema_Struct({
          decimal: Decimal,
        }).annotate({ title: "decimal" }),
        Schema_Struct({
          datetime: DatetimeAttribute,
        }).annotate({ title: "datetime" }),
        Schema_Struct({
          duration: Duration,
        }).annotate({ title: "duration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CedarTagValue" }),
  );

export type CedarTagValue =
  | {
      readonly boolean: typeof Schema_Boolean.Type;
    }
  | {
      readonly entityIdentifier: EntityIdentifier;
    }
  | {
      readonly long: typeof Schema_Number.Type;
    }
  | {
      readonly string: typeof Schema_String.Type;
    }
  | {
      readonly set: ReadonlyArray<CedarTagValue>;
    }
  | {
      readonly record: CedarTagRecordAttribute;
    }
  | {
      readonly ipaddr: IpAddr;
    }
  | {
      readonly decimal: Decimal;
    }
  | {
      readonly datetime: DatetimeAttribute;
    }
  | {
      readonly duration: Duration;
    };

export const CreatePolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
    policyType: PolicyType,
    principal: Schema_optionalKey(EntityIdentifier),
    resource: Schema_optionalKey(EntityIdentifier),
    actions: Schema_optionalKey(Schema_Array(ActionIdentifier)),
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    effect: Schema_optionalKey(PolicyEffect),
  }),
);

export type CreatePolicyOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
  readonly policyType: PolicyType;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
  readonly actions?: ReadonlyArray<ActionIdentifier>;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly effect?: PolicyEffect;
};

export const UpdatePolicyOutput = CreatePolicyOutput;

export type UpdatePolicyOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
  readonly policyType: PolicyType;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
  readonly actions?: ReadonlyArray<ActionIdentifier>;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly effect?: PolicyEffect;
};

export const UpdatePolicyStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    validationSettings: ValidationSettings,
    deletionProtection: Schema_optionalKey(DeletionProtection),
    description: Schema_optionalKey(PolicyStoreDescription),
  }),
);

export type UpdatePolicyStoreInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly validationSettings: ValidationSettings;
  readonly deletionProtection?: DeletionProtection;
  readonly description?: PolicyStoreDescription;
};

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_optionalKey(TagMap),
  }),
);

export type ListTagsForResourceOutput = {
  readonly tags?: TagMap;
};

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: AmazonResourceName,
    tags: TagMap,
  }),
);

export type TagResourceInput = {
  readonly resourceArn: AmazonResourceName;
  readonly tags: TagMap;
};

export const UpdatePolicyDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        static: UpdateStaticPolicyDefinition,
      }).annotate({ title: "static" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdatePolicyDefinition" }),
);

export type UpdatePolicyDefinition = {
  readonly static: UpdateStaticPolicyDefinition;
};

export const CognitoUserPoolConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userPoolArn: UserPoolArn,
      clientIds: Schema_optionalKey(
        Schema_Array(ClientId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      groupConfiguration: Schema_optionalKey(CognitoGroupConfiguration),
    }).annotate({ identifier: "CognitoUserPoolConfiguration" }),
);

export type CognitoUserPoolConfiguration = {
  readonly userPoolArn: UserPoolArn;
  readonly clientIds?: ReadonlyArray<ClientId>;
  readonly groupConfiguration?: CognitoGroupConfiguration;
};

export const CognitoUserPoolConfigurationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userPoolArn: UserPoolArn,
      clientIds: Schema_Array(ClientId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
      issuer: Issuer,
      groupConfiguration: Schema_optionalKey(CognitoGroupConfigurationDetail),
    }).annotate({ identifier: "CognitoUserPoolConfigurationDetail" }),
  );

export type CognitoUserPoolConfigurationDetail = {
  readonly userPoolArn: UserPoolArn;
  readonly clientIds: ReadonlyArray<ClientId>;
  readonly issuer: Issuer;
  readonly groupConfiguration?: CognitoGroupConfigurationDetail;
};

export const UpdateCognitoUserPoolConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userPoolArn: UserPoolArn,
      clientIds: Schema_optionalKey(
        Schema_Array(ClientId).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1000),
        ),
      ),
      groupConfiguration: Schema_optionalKey(UpdateCognitoGroupConfiguration),
    }).annotate({ identifier: "UpdateCognitoUserPoolConfiguration" }),
  );

export type UpdateCognitoUserPoolConfiguration = {
  readonly userPoolArn: UserPoolArn;
  readonly clientIds?: ReadonlyArray<ClientId>;
  readonly groupConfiguration?: UpdateCognitoGroupConfiguration;
};

export const CognitoUserPoolConfigurationItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userPoolArn: UserPoolArn,
      clientIds: Schema_Array(ClientId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1000),
      ),
      issuer: Issuer,
      groupConfiguration: Schema_optionalKey(CognitoGroupConfigurationItem),
    }).annotate({ identifier: "CognitoUserPoolConfigurationItem" }),
  );

export type CognitoUserPoolConfigurationItem = {
  readonly userPoolArn: UserPoolArn;
  readonly clientIds: ReadonlyArray<ClientId>;
  readonly issuer: Issuer;
  readonly groupConfiguration?: CognitoGroupConfigurationItem;
};

export const KmsEncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: KmsKey,
    encryptionContext: Schema_optionalKey(EncryptionContext),
  }).annotate({ identifier: "KmsEncryptionSettings" }),
);

export type KmsEncryptionSettings = {
  readonly key: KmsKey;
  readonly encryptionContext?: EncryptionContext;
};

export const KmsEncryptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: KmsKey,
    encryptionContext: EncryptionContext,
  }).annotate({ identifier: "KmsEncryptionState" }),
);

export type KmsEncryptionState = {
  readonly key: KmsKey;
  readonly encryptionContext: EncryptionContext;
};

export const OpenIdConnectTokenSelection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          accessTokenOnly: OpenIdConnectAccessTokenConfiguration,
        }).annotate({ title: "accessTokenOnly" }),
        Schema_Struct({
          identityTokenOnly: OpenIdConnectIdentityTokenConfiguration,
        }).annotate({ title: "identityTokenOnly" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OpenIdConnectTokenSelection" }),
);

export type OpenIdConnectTokenSelection =
  | {
      readonly accessTokenOnly: OpenIdConnectAccessTokenConfiguration;
    }
  | {
      readonly identityTokenOnly: OpenIdConnectIdentityTokenConfiguration;
    };

export const OpenIdConnectTokenSelectionDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          accessTokenOnly: OpenIdConnectAccessTokenConfigurationDetail,
        }).annotate({ title: "accessTokenOnly" }),
        Schema_Struct({
          identityTokenOnly: OpenIdConnectIdentityTokenConfigurationDetail,
        }).annotate({ title: "identityTokenOnly" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OpenIdConnectTokenSelectionDetail" }),
  );

export type OpenIdConnectTokenSelectionDetail =
  | {
      readonly accessTokenOnly: OpenIdConnectAccessTokenConfigurationDetail;
    }
  | {
      readonly identityTokenOnly: OpenIdConnectIdentityTokenConfigurationDetail;
    };

export const UpdateOpenIdConnectTokenSelection =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          accessTokenOnly: UpdateOpenIdConnectAccessTokenConfiguration,
        }).annotate({ title: "accessTokenOnly" }),
        Schema_Struct({
          identityTokenOnly: UpdateOpenIdConnectIdentityTokenConfiguration,
        }).annotate({ title: "identityTokenOnly" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "UpdateOpenIdConnectTokenSelection" }),
  );

export type UpdateOpenIdConnectTokenSelection =
  | {
      readonly accessTokenOnly: UpdateOpenIdConnectAccessTokenConfiguration;
    }
  | {
      readonly identityTokenOnly: UpdateOpenIdConnectIdentityTokenConfiguration;
    };

export const OpenIdConnectTokenSelectionItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          accessTokenOnly: OpenIdConnectAccessTokenConfigurationItem,
        }).annotate({ title: "accessTokenOnly" }),
        Schema_Struct({
          identityTokenOnly: OpenIdConnectIdentityTokenConfigurationItem,
        }).annotate({ title: "identityTokenOnly" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OpenIdConnectTokenSelectionItem" }),
);

export type OpenIdConnectTokenSelectionItem =
  | {
      readonly accessTokenOnly: OpenIdConnectAccessTokenConfigurationItem;
    }
  | {
      readonly identityTokenOnly: OpenIdConnectIdentityTokenConfigurationItem;
    };

export const PolicyDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        static: StaticPolicyDefinition,
      }).annotate({ title: "static" }),
      Schema_Struct({
        templateLinked: TemplateLinkedPolicyDefinition,
      }).annotate({ title: "templateLinked" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyDefinition" }),
);

export type PolicyDefinition =
  | {
      readonly static: StaticPolicyDefinition;
    }
  | {
      readonly templateLinked: TemplateLinkedPolicyDefinition;
    };

export const PolicyDefinitionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        static: StaticPolicyDefinitionDetail,
      }).annotate({ title: "static" }),
      Schema_Struct({
        templateLinked: TemplateLinkedPolicyDefinitionDetail,
      }).annotate({ title: "templateLinked" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyDefinitionDetail" }),
);

export type PolicyDefinitionDetail =
  | {
      readonly static: StaticPolicyDefinitionDetail;
    }
  | {
      readonly templateLinked: TemplateLinkedPolicyDefinitionDetail;
    };

export const PolicyFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principal: Schema_optionalKey(EntityReference),
    resource: Schema_optionalKey(EntityReference),
    policyType: Schema_optionalKey(PolicyType),
    policyTemplateId: Schema_optionalKey(PolicyTemplateId),
  }).annotate({ identifier: "PolicyFilter" }),
);

export type PolicyFilter = {
  readonly principal?: EntityReference;
  readonly resource?: EntityReference;
  readonly policyType?: PolicyType;
  readonly policyTemplateId?: PolicyTemplateId;
};

export const ContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue)
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ContextMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ContextMap = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const EntityAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AttributeValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EntityAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityAttributes = Readonly<
  Record<typeof Schema_String.Type, AttributeValue>
>;

export const PolicyDefinitionItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        static: StaticPolicyDefinitionItem,
      }).annotate({ title: "static" }),
      Schema_Struct({
        templateLinked: TemplateLinkedPolicyDefinitionItem,
      }).annotate({ title: "templateLinked" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyDefinitionItem" }),
);

export type PolicyDefinitionItem =
  | {
      readonly static: StaticPolicyDefinitionItem;
    }
  | {
      readonly templateLinked: TemplateLinkedPolicyDefinitionItem;
    };

export const EntityCedarTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CedarTagValue).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EntityCedarTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityCedarTags = Readonly<
  Record<typeof Schema_String.Type, CedarTagValue>
>;

export const UpdatePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
    definition: Schema_optionalKey(UpdatePolicyDefinition),
    name: Schema_optionalKey(PolicyName),
  }),
);

export type UpdatePolicyInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
  readonly definition?: UpdatePolicyDefinition;
  readonly name?: PolicyName;
};

export const EncryptionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kmsEncryptionSettings: KmsEncryptionSettings,
      }).annotate({ title: "kmsEncryptionSettings" }),
      Schema_Struct({
        default: Unit,
      }).annotate({ title: "default" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EncryptionSettings" }),
);

export type EncryptionSettings =
  | {
      readonly kmsEncryptionSettings: KmsEncryptionSettings;
    }
  | {
      readonly default: Unit;
    };

export const EncryptionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kmsEncryptionState: KmsEncryptionState,
      }).annotate({ title: "kmsEncryptionState" }),
      Schema_Struct({
        default: Unit,
      }).annotate({ title: "default" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EncryptionState" }),
);

export type EncryptionState =
  | {
      readonly kmsEncryptionState: KmsEncryptionState;
    }
  | {
      readonly default: Unit;
    };

export const OpenIdConnectConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    issuer: Issuer,
    entityIdPrefix: Schema_optionalKey(EntityIdPrefix),
    groupConfiguration: Schema_optionalKey(OpenIdConnectGroupConfiguration),
    tokenSelection: OpenIdConnectTokenSelection,
  }).annotate({ identifier: "OpenIdConnectConfiguration" }),
);

export type OpenIdConnectConfiguration = {
  readonly issuer: Issuer;
  readonly entityIdPrefix?: EntityIdPrefix;
  readonly groupConfiguration?: OpenIdConnectGroupConfiguration;
  readonly tokenSelection: OpenIdConnectTokenSelection;
};

export const OpenIdConnectConfigurationDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      issuer: Issuer,
      entityIdPrefix: Schema_optionalKey(EntityIdPrefix),
      groupConfiguration: Schema_optionalKey(
        OpenIdConnectGroupConfigurationDetail,
      ),
      tokenSelection: OpenIdConnectTokenSelectionDetail,
    }).annotate({ identifier: "OpenIdConnectConfigurationDetail" }),
  );

export type OpenIdConnectConfigurationDetail = {
  readonly issuer: Issuer;
  readonly entityIdPrefix?: EntityIdPrefix;
  readonly groupConfiguration?: OpenIdConnectGroupConfigurationDetail;
  readonly tokenSelection: OpenIdConnectTokenSelectionDetail;
};

export const UpdateOpenIdConnectConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      issuer: Issuer,
      entityIdPrefix: Schema_optionalKey(EntityIdPrefix),
      groupConfiguration: Schema_optionalKey(
        UpdateOpenIdConnectGroupConfiguration,
      ),
      tokenSelection: UpdateOpenIdConnectTokenSelection,
    }).annotate({ identifier: "UpdateOpenIdConnectConfiguration" }),
  );

export type UpdateOpenIdConnectConfiguration = {
  readonly issuer: Issuer;
  readonly entityIdPrefix?: EntityIdPrefix;
  readonly groupConfiguration?: UpdateOpenIdConnectGroupConfiguration;
  readonly tokenSelection: UpdateOpenIdConnectTokenSelection;
};

export const OpenIdConnectConfigurationItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      issuer: Issuer,
      entityIdPrefix: Schema_optionalKey(EntityIdPrefix),
      groupConfiguration: Schema_optionalKey(
        OpenIdConnectGroupConfigurationItem,
      ),
      tokenSelection: OpenIdConnectTokenSelectionItem,
    }).annotate({ identifier: "OpenIdConnectConfigurationItem" }),
);

export type OpenIdConnectConfigurationItem = {
  readonly issuer: Issuer;
  readonly entityIdPrefix?: EntityIdPrefix;
  readonly groupConfiguration?: OpenIdConnectGroupConfigurationItem;
  readonly tokenSelection: OpenIdConnectTokenSelectionItem;
};

export const CreatePolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(IdempotencyToken),
    policyStoreId: PolicyStoreId,
    definition: PolicyDefinition,
    name: Schema_optionalKey(PolicyName),
  }),
);

export type CreatePolicyInput = {
  readonly clientToken?: IdempotencyToken;
  readonly policyStoreId: PolicyStoreId;
  readonly definition: PolicyDefinition;
  readonly name?: PolicyName;
};

export const GetPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
    policyType: PolicyType,
    principal: Schema_optionalKey(EntityIdentifier),
    resource: Schema_optionalKey(EntityIdentifier),
    actions: Schema_optionalKey(Schema_Array(ActionIdentifier)),
    definition: PolicyDefinitionDetail,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    effect: Schema_optionalKey(PolicyEffect),
    name: Schema_optionalKey(PolicyName),
  }),
);

export type GetPolicyOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
  readonly policyType: PolicyType;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
  readonly actions?: ReadonlyArray<ActionIdentifier>;
  readonly definition: PolicyDefinitionDetail;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly effect?: PolicyEffect;
  readonly name?: PolicyName;
};

export const BatchGetPolicyOutputItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
    policyType: PolicyType,
    definition: PolicyDefinitionDetail,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    name: Schema_optionalKey(PolicyName),
  }).annotate({ identifier: "BatchGetPolicyOutputItem" }),
);

export type BatchGetPolicyOutputItem = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
  readonly policyType: PolicyType;
  readonly definition: PolicyDefinitionDetail;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly name?: PolicyName;
};

export const ListPoliciesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    nextToken: Schema_optionalKey(NextToken),
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    filter: Schema_optionalKey(PolicyFilter),
  }),
);

export type ListPoliciesInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly nextToken?: NextToken;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly filter?: PolicyFilter;
};

export const ContextDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        contextMap: ContextMap,
      }).annotate({ title: "contextMap" }),
      Schema_Struct({
        cedarJson: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "cedarJson" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContextDefinition" }),
);

export type ContextDefinition =
  | {
      readonly contextMap: ContextMap;
    }
  | {
      readonly cedarJson: typeof Schema_String.Type;
    };

export const PolicyItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    policyId: PolicyId,
    policyType: PolicyType,
    principal: Schema_optionalKey(EntityIdentifier),
    resource: Schema_optionalKey(EntityIdentifier),
    actions: Schema_optionalKey(Schema_Array(ActionIdentifier)),
    definition: PolicyDefinitionItem,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    effect: Schema_optionalKey(PolicyEffect),
    name: Schema_optionalKey(PolicyName),
  }).annotate({ identifier: "PolicyItem" }),
);

export type PolicyItem = {
  readonly policyStoreId: PolicyStoreId;
  readonly policyId: PolicyId;
  readonly policyType: PolicyType;
  readonly principal?: EntityIdentifier;
  readonly resource?: EntityIdentifier;
  readonly actions?: ReadonlyArray<ActionIdentifier>;
  readonly definition: PolicyDefinitionItem;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly effect?: PolicyEffect;
  readonly name?: PolicyName;
};

export const EntityItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: EntityIdentifier,
    attributes: Schema_optionalKey(EntityAttributes),
    parents: Schema_optionalKey(
      Schema_Array(EntityIdentifier).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    tags: Schema_optionalKey(EntityCedarTags),
  }).annotate({ identifier: "EntityItem" }),
);

export type EntityItem = {
  readonly identifier: EntityIdentifier;
  readonly attributes?: EntityAttributes;
  readonly parents?: ReadonlyArray<EntityIdentifier>;
  readonly tags?: EntityCedarTags;
};

export const CreatePolicyStoreInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(IdempotencyToken),
    validationSettings: ValidationSettings,
    description: Schema_optionalKey(PolicyStoreDescription),
    deletionProtection: Schema_optionalKey(DeletionProtection),
    encryptionSettings: Schema_optionalKey(EncryptionSettings),
    tags: Schema_optionalKey(TagMap),
  }),
);

export type CreatePolicyStoreInput = {
  readonly clientToken?: IdempotencyToken;
  readonly validationSettings: ValidationSettings;
  readonly description?: PolicyStoreDescription;
  readonly deletionProtection?: DeletionProtection;
  readonly encryptionSettings?: EncryptionSettings;
  readonly tags?: TagMap;
};

export const GetPolicyStoreOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    arn: ResourceArn,
    validationSettings: ValidationSettings,
    createdDate: Schema_String.annotate({ format: "date-time" }),
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    description: Schema_optionalKey(PolicyStoreDescription),
    deletionProtection: Schema_optionalKey(DeletionProtection),
    encryptionState: Schema_optionalKey(EncryptionState),
    cedarVersion: Schema_optionalKey(CedarVersion),
    tags: Schema_optionalKey(TagMap),
  }),
);

export type GetPolicyStoreOutput = {
  readonly policyStoreId: PolicyStoreId;
  readonly arn: ResourceArn;
  readonly validationSettings: ValidationSettings;
  readonly createdDate: typeof Schema_String.Type;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly description?: PolicyStoreDescription;
  readonly deletionProtection?: DeletionProtection;
  readonly encryptionState?: EncryptionState;
  readonly cedarVersion?: CedarVersion;
  readonly tags?: TagMap;
};

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cognitoUserPoolConfiguration: CognitoUserPoolConfiguration,
      }).annotate({ title: "cognitoUserPoolConfiguration" }),
      Schema_Struct({
        openIdConnectConfiguration: OpenIdConnectConfiguration,
      }).annotate({ title: "openIdConnectConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Configuration" }),
);

export type Configuration =
  | {
      readonly cognitoUserPoolConfiguration: CognitoUserPoolConfiguration;
    }
  | {
      readonly openIdConnectConfiguration: OpenIdConnectConfiguration;
    };

export const ConfigurationDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cognitoUserPoolConfiguration: CognitoUserPoolConfigurationDetail,
      }).annotate({ title: "cognitoUserPoolConfiguration" }),
      Schema_Struct({
        openIdConnectConfiguration: OpenIdConnectConfigurationDetail,
      }).annotate({ title: "openIdConnectConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigurationDetail" }),
);

export type ConfigurationDetail =
  | {
      readonly cognitoUserPoolConfiguration: CognitoUserPoolConfigurationDetail;
    }
  | {
      readonly openIdConnectConfiguration: OpenIdConnectConfigurationDetail;
    };

export const UpdateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cognitoUserPoolConfiguration: UpdateCognitoUserPoolConfiguration,
      }).annotate({ title: "cognitoUserPoolConfiguration" }),
      Schema_Struct({
        openIdConnectConfiguration: UpdateOpenIdConnectConfiguration,
      }).annotate({ title: "openIdConnectConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdateConfiguration" }),
);

export type UpdateConfiguration =
  | {
      readonly cognitoUserPoolConfiguration: UpdateCognitoUserPoolConfiguration;
    }
  | {
      readonly openIdConnectConfiguration: UpdateOpenIdConnectConfiguration;
    };

export const ConfigurationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cognitoUserPoolConfiguration: CognitoUserPoolConfigurationItem,
      }).annotate({ title: "cognitoUserPoolConfiguration" }),
      Schema_Struct({
        openIdConnectConfiguration: OpenIdConnectConfigurationItem,
      }).annotate({ title: "openIdConnectConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ConfigurationItem" }),
);

export type ConfigurationItem =
  | {
      readonly cognitoUserPoolConfiguration: CognitoUserPoolConfigurationItem;
    }
  | {
      readonly openIdConnectConfiguration: OpenIdConnectConfigurationItem;
    };

export const BatchGetPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    results: Schema_Array(BatchGetPolicyOutputItem),
    errors: Schema_Array(BatchGetPolicyErrorItem),
  }),
);

export type BatchGetPolicyOutput = {
  readonly results: ReadonlyArray<BatchGetPolicyOutputItem>;
  readonly errors: ReadonlyArray<BatchGetPolicyErrorItem>;
};

export const BatchIsAuthorizedInputItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principal: Schema_optionalKey(EntityIdentifier),
    action: Schema_optionalKey(ActionIdentifier),
    resource: Schema_optionalKey(EntityIdentifier),
    context: Schema_optionalKey(ContextDefinition),
  }).annotate({ identifier: "BatchIsAuthorizedInputItem" }),
);

export type BatchIsAuthorizedInputItem = {
  readonly principal?: EntityIdentifier;
  readonly action?: ActionIdentifier;
  readonly resource?: EntityIdentifier;
  readonly context?: ContextDefinition;
};

export const BatchIsAuthorizedWithTokenInputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      action: Schema_optionalKey(ActionIdentifier),
      resource: Schema_optionalKey(EntityIdentifier),
      context: Schema_optionalKey(ContextDefinition),
    }).annotate({ identifier: "BatchIsAuthorizedWithTokenInputItem" }),
  );

export type BatchIsAuthorizedWithTokenInputItem = {
  readonly action?: ActionIdentifier;
  readonly resource?: EntityIdentifier;
  readonly context?: ContextDefinition;
};

export const ListPoliciesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    policies: Schema_Array(PolicyItem),
  }),
);

export type ListPoliciesOutput = {
  readonly nextToken?: NextToken;
  readonly policies: ReadonlyArray<PolicyItem>;
};

export const EntitiesDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        entityList: Schema_Array(EntityItem),
      }).annotate({ title: "entityList" }),
      Schema_Struct({
        cedarJson: Schema_String.annotate({ format: "password" }),
      }).annotate({ title: "cedarJson" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntitiesDefinition" }),
);

export type EntitiesDefinition =
  | {
      readonly entityList: ReadonlyArray<EntityItem>;
    }
  | {
      readonly cedarJson: typeof Schema_String.Type;
    };

export const CreateIdentitySourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(IdempotencyToken),
    policyStoreId: PolicyStoreId,
    configuration: Configuration,
    principalEntityType: Schema_optionalKey(PrincipalEntityType),
  }),
);

export type CreateIdentitySourceInput = {
  readonly clientToken?: IdempotencyToken;
  readonly policyStoreId: PolicyStoreId;
  readonly configuration: Configuration;
  readonly principalEntityType?: PrincipalEntityType;
};

export const GetIdentitySourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdDate: Schema_String.annotate({ format: "date-time" }),
    details: Schema_optionalKey(IdentitySourceDetails),
    identitySourceId: IdentitySourceId,
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    policyStoreId: PolicyStoreId,
    principalEntityType: PrincipalEntityType,
    configuration: Schema_optionalKey(ConfigurationDetail),
  }),
);

export type GetIdentitySourceOutput = {
  readonly createdDate: typeof Schema_String.Type;
  readonly details?: IdentitySourceDetails;
  readonly identitySourceId: IdentitySourceId;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly policyStoreId: PolicyStoreId;
  readonly principalEntityType: PrincipalEntityType;
  readonly configuration?: ConfigurationDetail;
};

export const UpdateIdentitySourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    identitySourceId: IdentitySourceId,
    updateConfiguration: UpdateConfiguration,
    principalEntityType: Schema_optionalKey(PrincipalEntityType),
  }),
);

export type UpdateIdentitySourceInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly identitySourceId: IdentitySourceId;
  readonly updateConfiguration: UpdateConfiguration;
  readonly principalEntityType?: PrincipalEntityType;
};

export const IdentitySourceItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    createdDate: Schema_String.annotate({ format: "date-time" }),
    details: Schema_optionalKey(IdentitySourceItemDetails),
    identitySourceId: IdentitySourceId,
    lastUpdatedDate: Schema_String.annotate({ format: "date-time" }),
    policyStoreId: PolicyStoreId,
    principalEntityType: PrincipalEntityType,
    configuration: Schema_optionalKey(ConfigurationItem),
  }).annotate({ identifier: "IdentitySourceItem" }),
);

export type IdentitySourceItem = {
  readonly createdDate: typeof Schema_String.Type;
  readonly details?: IdentitySourceItemDetails;
  readonly identitySourceId: IdentitySourceId;
  readonly lastUpdatedDate: typeof Schema_String.Type;
  readonly policyStoreId: PolicyStoreId;
  readonly principalEntityType: PrincipalEntityType;
  readonly configuration?: ConfigurationItem;
};

export const BatchIsAuthorizedOutputItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      request: BatchIsAuthorizedInputItem,
      decision: Decision,
      determiningPolicies: Schema_Array(DeterminingPolicyItem).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      errors: Schema_Array(EvaluationErrorItem).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "BatchIsAuthorizedOutputItem" }),
);

export type BatchIsAuthorizedOutputItem = {
  readonly request: BatchIsAuthorizedInputItem;
  readonly decision: Decision;
  readonly determiningPolicies: ReadonlyArray<DeterminingPolicyItem>;
  readonly errors: ReadonlyArray<EvaluationErrorItem>;
};

export const BatchIsAuthorizedWithTokenOutputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      request: BatchIsAuthorizedWithTokenInputItem,
      decision: Decision,
      determiningPolicies: Schema_Array(DeterminingPolicyItem).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      errors: Schema_Array(EvaluationErrorItem).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "BatchIsAuthorizedWithTokenOutputItem" }),
  );

export type BatchIsAuthorizedWithTokenOutputItem = {
  readonly request: BatchIsAuthorizedWithTokenInputItem;
  readonly decision: Decision;
  readonly determiningPolicies: ReadonlyArray<DeterminingPolicyItem>;
  readonly errors: ReadonlyArray<EvaluationErrorItem>;
};

export const BatchIsAuthorizedInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    entities: Schema_optionalKey(EntitiesDefinition),
    requests: Schema_Array(BatchIsAuthorizedInputItem).check(
      Schema_isMinLength(1),
    ),
  }),
);

export type BatchIsAuthorizedInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly entities?: EntitiesDefinition;
  readonly requests: ReadonlyArray<BatchIsAuthorizedInputItem>;
};

export const BatchIsAuthorizedWithTokenInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyStoreId: PolicyStoreId,
      identityToken: Schema_optionalKey(Token),
      accessToken: Schema_optionalKey(Token),
      entities: Schema_optionalKey(EntitiesDefinition),
      requests: Schema_Array(BatchIsAuthorizedWithTokenInputItem).check(
        Schema_isMinLength(1),
      ),
    }),
);

export type BatchIsAuthorizedWithTokenInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly identityToken?: Token;
  readonly accessToken?: Token;
  readonly entities?: EntitiesDefinition;
  readonly requests: ReadonlyArray<BatchIsAuthorizedWithTokenInputItem>;
};

export const IsAuthorizedInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    principal: Schema_optionalKey(EntityIdentifier),
    action: Schema_optionalKey(ActionIdentifier),
    resource: Schema_optionalKey(EntityIdentifier),
    context: Schema_optionalKey(ContextDefinition),
    entities: Schema_optionalKey(EntitiesDefinition),
  }),
);

export type IsAuthorizedInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly principal?: EntityIdentifier;
  readonly action?: ActionIdentifier;
  readonly resource?: EntityIdentifier;
  readonly context?: ContextDefinition;
  readonly entities?: EntitiesDefinition;
};

export const IsAuthorizedWithTokenInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyStoreId: PolicyStoreId,
    identityToken: Schema_optionalKey(Token),
    accessToken: Schema_optionalKey(Token),
    action: Schema_optionalKey(ActionIdentifier),
    resource: Schema_optionalKey(EntityIdentifier),
    context: Schema_optionalKey(ContextDefinition),
    entities: Schema_optionalKey(EntitiesDefinition),
  }),
);

export type IsAuthorizedWithTokenInput = {
  readonly policyStoreId: PolicyStoreId;
  readonly identityToken?: Token;
  readonly accessToken?: Token;
  readonly action?: ActionIdentifier;
  readonly resource?: EntityIdentifier;
  readonly context?: ContextDefinition;
  readonly entities?: EntitiesDefinition;
};

export const ListIdentitySourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    identitySources: Schema_Array(IdentitySourceItem),
  }),
);

export type ListIdentitySourcesOutput = {
  readonly nextToken?: NextToken;
  readonly identitySources: ReadonlyArray<IdentitySourceItem>;
};

export const BatchIsAuthorizedOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    results: Schema_Array(BatchIsAuthorizedOutputItem),
  }),
);

export type BatchIsAuthorizedOutput = {
  readonly results: ReadonlyArray<BatchIsAuthorizedOutputItem>;
};

export const BatchIsAuthorizedWithTokenOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principal: Schema_optionalKey(EntityIdentifier),
      results: Schema_Array(BatchIsAuthorizedWithTokenOutputItem),
    }),
  );

export type BatchIsAuthorizedWithTokenOutput = {
  readonly principal?: EntityIdentifier;
  readonly results: ReadonlyArray<BatchIsAuthorizedWithTokenOutputItem>;
};
