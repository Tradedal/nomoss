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
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(0|([1-9]{1}\\d*))$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:\\d{12}:([\\w+=,.@-]+[/:])*[\\w+=,.@-]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role\\/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("[A-Za-z0-9_.-].*\\/[A-Za-z0-9_.-].*", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+=/]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(^$)|(^arn:(aws|aws-cn|aws-us-gov):iam::\\d{12}:role\\/([\\w+=,.@-]{1,512}[/:])*([\\w+=,.@-]{1,64})$)",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("(^$)|^[0-9A-Za-z]+[0-9A-Za-z_\\-]*$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(0|([1-9]{1}\\d*)).(0|([1-9]{1}\\d*))$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]+[a-z0-9-\\.]+[a-z0-9]+$", "u"),
  ),
);

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String.annotate({ format: "password" }),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = ValidationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = ValidationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = ValidationException;

export type ConflictException = typeof ConflictException.Type;

export const ThrottlingException = ValidationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = ValidationException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = ValidationException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const GetAccountSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type GetAccountSettingsInput = typeof GetAccountSettingsInput.Type;

export const GetResourcesSummaryInput = GetAccountSettingsInput;

export type GetResourcesSummaryInput = typeof GetResourcesSummaryInput.Type;

export const UpdateServiceSyncBlockerInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String,
      resolvedReason: Schema_String,
    }),
);

export type UpdateServiceSyncBlockerInput =
  typeof UpdateServiceSyncBlockerInput.Type;

export const EnvironmentAccountConnectionId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      schemaPattern.annotate({ identifier: "EnvironmentAccountConnectionId" }),
    ),
);

export type EnvironmentAccountConnectionId =
  typeof EnvironmentAccountConnectionId.Type;

export const ResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_2.annotate({ identifier: "ResourceName" }),
  ),
);

export type ResourceName = typeof ResourceName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(500).annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const TemplateFileContents = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(51200).annotate({
      identifier: "TemplateFileContents",
    }),
  ),
);

export type TemplateFileContents = typeof TemplateFileContents.Type;

export const TemplateManifestContents = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({
      identifier: "TemplateManifestContents",
    }),
  ),
);

export type TemplateManifestContents = typeof TemplateManifestContents.Type;

export const SpecContents = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(51200).annotate({ identifier: "SpecContents" }),
  ),
);

export type SpecContents = typeof SpecContents.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const TemplateVersionPart = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20),
    schemaPattern_4.annotate({ identifier: "TemplateVersionPart" }),
  ),
);

export type TemplateVersionPart = typeof TemplateVersionPart.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200),
    schemaPattern_5.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const AwsAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_7.annotate({ identifier: "AwsAccountId" })),
);

export type AwsAccountId = typeof AwsAccountId.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const Provisioning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CUSTOMER_MANAGED").annotate({ identifier: "Provisioning" }),
);

export type Provisioning = typeof Provisioning.Type;

export const RepositoryProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GITHUB"),
    Schema_Literal("GITHUB_ENTERPRISE"),
    Schema_Literal("BITBUCKET"),
  ]).annotate({ identifier: "RepositoryProvider" }),
);

export type RepositoryProvider = typeof RepositoryProvider.Type;

export const RepositoryName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100),
    schemaPattern_8.annotate({ identifier: "RepositoryName" }),
  ),
);

export type RepositoryName = typeof RepositoryName.Type;

export const RepositoryId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200).annotate({ identifier: "RepositoryId" }),
  ),
);

export type RepositoryId = typeof RepositoryId.Type;

export const GitBranchName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200).annotate({ identifier: "GitBranchName" }),
  ),
);

export type GitBranchName = typeof GitBranchName.Type;

export const OpsFilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "OpsFilePath" }),
  ),
);

export type OpsFilePath = typeof OpsFilePath.Type;

export const ServiceTemplateSupportedComponentSourceType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("DIRECTLY_DEFINED").annotate({
      identifier: "ServiceTemplateSupportedComponentSourceType",
    }),
  );

export type ServiceTemplateSupportedComponentSourceType =
  typeof ServiceTemplateSupportedComponentSourceType.Type;

export const TemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENVIRONMENT"),
    Schema_Literal("SERVICE"),
  ]).annotate({ identifier: "TemplateType" }),
);

export type TemplateType = typeof TemplateType.Type;

export const Subdirectory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "Subdirectory" }),
  ),
);

export type Subdirectory = typeof Subdirectory.Type;

export const DeploymentId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern.annotate({ identifier: "DeploymentId" })),
);

export type DeploymentId = typeof DeploymentId.Type;

export const SyncType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TEMPLATE_SYNC"),
    Schema_Literal("SERVICE_SYNC"),
  ]).annotate({ identifier: "SyncType" }),
);

export type SyncType = typeof SyncType.Type;

export const EmptyNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(0).annotate({ identifier: "EmptyNextToken" }),
  ),
);

export type EmptyNextToken = typeof EmptyNextToken.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_9.annotate({ identifier: "NextToken" })),
);

export type NextToken = typeof NextToken.Type;

export const EnvironmentAccountConnectionRequesterAccountType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("MANAGEMENT_ACCOUNT"),
      Schema_Literal("ENVIRONMENT_ACCOUNT"),
    ]).annotate({
      identifier: "EnvironmentAccountConnectionRequesterAccountType",
    }),
  );

export type EnvironmentAccountConnectionRequesterAccountType =
  typeof EnvironmentAccountConnectionRequesterAccountType.Type;

export const EnvironmentAccountConnectionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union([
      Schema_Literal("PENDING"),
      Schema_Literal("CONNECTED"),
      Schema_Literal("REJECTED"),
    ]).annotate({ identifier: "EnvironmentAccountConnectionStatus" }),
  );

export type EnvironmentAccountConnectionStatus =
  typeof EnvironmentAccountConnectionStatus.Type;

export const ListServiceInstancesSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("name"),
    Schema_Literal("deploymentStatus"),
    Schema_Literal("templateName"),
    Schema_Literal("serviceName"),
    Schema_Literal("environmentName"),
    Schema_Literal("lastDeploymentAttemptedAt"),
    Schema_Literal("createdAt"),
  ]).annotate({ identifier: "ListServiceInstancesSortBy" }),
);

export type ListServiceInstancesSortBy = typeof ListServiceInstancesSortBy.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ASCENDING"),
    Schema_Literal("DESCENDING"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ResourceDeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
  ]).annotate({ identifier: "ResourceDeploymentStatus" }),
);

export type ResourceDeploymentStatus = typeof ResourceDeploymentStatus.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const RoleArnOrEmptyString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "RoleArnOrEmptyString" }),
  ),
);

export type RoleArnOrEmptyString = typeof RoleArnOrEmptyString.Type;

export const ComponentDeploymentUpdateType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("NONE"),
      Schema_Literal("CURRENT_VERSION"),
    ]).annotate({ identifier: "ComponentDeploymentUpdateType" }),
);

export type ComponentDeploymentUpdateType =
  typeof ComponentDeploymentUpdateType.Type;

export const ResourceNameOrEmpty = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(100),
    schemaPattern_11.annotate({ identifier: "ResourceNameOrEmpty" }),
  ),
);

export type ResourceNameOrEmpty = typeof ResourceNameOrEmpty.Type;

export const DeploymentUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NONE"),
    Schema_Literal("CURRENT_VERSION"),
    Schema_Literal("MINOR_VERSION"),
    Schema_Literal("MAJOR_VERSION"),
  ]).annotate({ identifier: "DeploymentUpdateType" }),
);

export type DeploymentUpdateType = typeof DeploymentUpdateType.Type;

export const TemplateVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REGISTRATION_IN_PROGRESS"),
    Schema_Literal("REGISTRATION_FAILED"),
    Schema_Literal("DRAFT"),
    Schema_Literal("PUBLISHED"),
  ]).annotate({ identifier: "TemplateVersionStatus" }),
);

export type TemplateVersionStatus = typeof TemplateVersionStatus.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("DELETE_IN_PROGRESS"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("DELETE_COMPLETE"),
    Schema_Literal("CANCELLING"),
    Schema_Literal("CANCELLED"),
  ]).annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const FullTemplateVersionNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10),
    schemaPattern_12.annotate({ identifier: "FullTemplateVersionNumber" }),
  ),
);

export type FullTemplateVersionNumber = typeof FullTemplateVersionNumber.Type;

export const TemplateSchema = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(51200).annotate({ identifier: "TemplateSchema" }),
  ),
);

export type TemplateSchema = typeof TemplateSchema.Type;

export const ServiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATE_IN_PROGRESS"),
    Schema_Literal("CREATE_FAILED_CLEANUP_IN_PROGRESS"),
    Schema_Literal("CREATE_FAILED_CLEANUP_COMPLETE"),
    Schema_Literal("CREATE_FAILED_CLEANUP_FAILED"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETE_IN_PROGRESS"),
    Schema_Literal("DELETE_FAILED"),
    Schema_Literal("UPDATE_IN_PROGRESS"),
    Schema_Literal("UPDATE_FAILED_CLEANUP_IN_PROGRESS"),
    Schema_Literal("UPDATE_FAILED_CLEANUP_COMPLETE"),
    Schema_Literal("UPDATE_FAILED_CLEANUP_FAILED"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("UPDATE_COMPLETE_CLEANUP_FAILED"),
  ]).annotate({ identifier: "ServiceStatus" }),
);

export type ServiceStatus = typeof ServiceStatus.Type;

export const DeploymentTargetResourceType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("ENVIRONMENT"),
      Schema_Literal("SERVICE_PIPELINE"),
      Schema_Literal("SERVICE_INSTANCE"),
      Schema_Literal("COMPONENT"),
    ]).annotate({ identifier: "DeploymentTargetResourceType" }),
);

export type DeploymentTargetResourceType =
  typeof DeploymentTargetResourceType.Type;

export const RepositorySyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INITIATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
    Schema_Literal("QUEUED"),
  ]).annotate({ identifier: "RepositorySyncStatus" }),
);

export type RepositorySyncStatus = typeof RepositorySyncStatus.Type;

export const RepositorySyncEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_String,
    externalId: Schema_optionalKey(Schema_String),
    time: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    event: Schema_String,
  }).annotate({ identifier: "RepositorySyncEvent" }),
);

export type RepositorySyncEvent = typeof RepositorySyncEvent.Type;

export const ResourceCountsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    total: Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    failed: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    upToDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    behindMajor: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    behindMinor: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ResourceCountsSummary" }),
);

export type ResourceCountsSummary = typeof ResourceCountsSummary.Type;

export const ResourceSyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("INITIATED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("SUCCEEDED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ResourceSyncStatus" }),
);

export type ResourceSyncStatus = typeof ResourceSyncStatus.Type;

export const ResourceSyncEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_String,
    externalId: Schema_optionalKey(Schema_String),
    time: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    event: Schema_String,
  }).annotate({ identifier: "ResourceSyncEvent" }),
);

export type ResourceSyncEvent = typeof ResourceSyncEvent.Type;

export const SHA = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "SHA" }),
  ),
);

export type SHA = typeof SHA.Type;

export const OutputKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "OutputKey" }),
  ),
);

export type OutputKey = typeof OutputKey.Type;

export const OutputValueString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "OutputValueString" }),
  ),
);

export type OutputValueString = typeof OutputValueString.Type;

export const ProvisionedResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(200).annotate({
      identifier: "ProvisionedResourceName",
    }),
  ),
);

export type ProvisionedResourceName = typeof ProvisionedResourceName.Type;

export const ProvisionedResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200).annotate({
        identifier: "ProvisionedResourceIdentifier",
      }),
    ),
);

export type ProvisionedResourceIdentifier =
  typeof ProvisionedResourceIdentifier.Type;

export const ProvisionedResourceEngine = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLOUDFORMATION"),
    Schema_Literal("TERRAFORM"),
  ]).annotate({ identifier: "ProvisionedResourceEngine" }),
);

export type ProvisionedResourceEngine = typeof ProvisionedResourceEngine.Type;

export const ListServiceInstancesFilterBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("name"),
      Schema_Literal("deploymentStatus"),
      Schema_Literal("templateName"),
      Schema_Literal("serviceName"),
      Schema_Literal("deployedTemplateVersionStatus"),
      Schema_Literal("environmentName"),
      Schema_Literal("lastDeploymentAttemptedAtBefore"),
      Schema_Literal("lastDeploymentAttemptedAtAfter"),
      Schema_Literal("createdAtBefore"),
      Schema_Literal("createdAtAfter"),
    ]).annotate({ identifier: "ListServiceInstancesFilterBy" }),
);

export type ListServiceInstancesFilterBy =
  typeof ListServiceInstancesFilterBy.Type;

export const BlockerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("AUTOMATED").annotate({ identifier: "BlockerType" }),
);

export type BlockerType = typeof BlockerType.Type;

export const BlockerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("RESOLVED")]).annotate(
    { identifier: "BlockerStatus" },
  ),
);

export type BlockerStatus = typeof BlockerStatus.Type;

export const SyncBlockerContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "SyncBlockerContext" }),
);

export type SyncBlockerContext = typeof SyncBlockerContext.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_13.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const AcceptEnvironmentAccountConnectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: EnvironmentAccountConnectionId,
    }),
  );

export type AcceptEnvironmentAccountConnectionInput =
  typeof AcceptEnvironmentAccountConnectionInput.Type;

export const DeleteEnvironmentAccountConnectionInput =
  AcceptEnvironmentAccountConnectionInput;

export type DeleteEnvironmentAccountConnectionInput =
  typeof DeleteEnvironmentAccountConnectionInput.Type;

export const GetEnvironmentAccountConnectionInput =
  AcceptEnvironmentAccountConnectionInput;

export type GetEnvironmentAccountConnectionInput =
  typeof GetEnvironmentAccountConnectionInput.Type;

export const RejectEnvironmentAccountConnectionInput =
  AcceptEnvironmentAccountConnectionInput;

export type RejectEnvironmentAccountConnectionInput =
  typeof RejectEnvironmentAccountConnectionInput.Type;

export const CancelComponentDeploymentInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      componentName: ResourceName,
    }),
);

export type CancelComponentDeploymentInput =
  typeof CancelComponentDeploymentInput.Type;

export const CancelEnvironmentDeploymentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentName: ResourceName,
    }),
  );

export type CancelEnvironmentDeploymentInput =
  typeof CancelEnvironmentDeploymentInput.Type;

export const CancelServiceInstanceDeploymentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceInstanceName: ResourceName,
      serviceName: ResourceName,
    }),
  );

export type CancelServiceInstanceDeploymentInput =
  typeof CancelServiceInstanceDeploymentInput.Type;

export const CancelServicePipelineDeploymentInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ResourceName,
    }),
  );

export type CancelServicePipelineDeploymentInput =
  typeof CancelServicePipelineDeploymentInput.Type;

export const DeleteComponentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
  }),
);

export type DeleteComponentInput = typeof DeleteComponentInput.Type;

export const DeleteEnvironmentInput = DeleteComponentInput;

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInput.Type;

export const DeleteEnvironmentTemplateInput = DeleteComponentInput;

export type DeleteEnvironmentTemplateInput =
  typeof DeleteEnvironmentTemplateInput.Type;

export const DeleteServiceInput = DeleteComponentInput;

export type DeleteServiceInput = typeof DeleteServiceInput.Type;

export const DeleteServiceSyncConfigInput =
  CancelServicePipelineDeploymentInput;

export type DeleteServiceSyncConfigInput =
  typeof DeleteServiceSyncConfigInput.Type;

export const DeleteServiceTemplateInput = DeleteComponentInput;

export type DeleteServiceTemplateInput = typeof DeleteServiceTemplateInput.Type;

export const GetComponentInput = DeleteComponentInput;

export type GetComponentInput = typeof GetComponentInput.Type;

export const GetEnvironmentInput = DeleteComponentInput;

export type GetEnvironmentInput = typeof GetEnvironmentInput.Type;

export const GetEnvironmentTemplateInput = DeleteComponentInput;

export type GetEnvironmentTemplateInput =
  typeof GetEnvironmentTemplateInput.Type;

export const GetServiceInput = DeleteComponentInput;

export type GetServiceInput = typeof GetServiceInput.Type;

export const GetServiceInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    serviceName: ResourceName,
  }),
);

export type GetServiceInstanceInput = typeof GetServiceInstanceInput.Type;

export const GetServiceInstanceSyncStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ResourceName,
      serviceInstanceName: ResourceName,
    }),
  );

export type GetServiceInstanceSyncStatusInput =
  typeof GetServiceInstanceSyncStatusInput.Type;

export const GetServiceSyncBlockerSummaryInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ResourceName,
      serviceInstanceName: Schema_optionalKey(ResourceName),
    }),
  );

export type GetServiceSyncBlockerSummaryInput =
  typeof GetServiceSyncBlockerSummaryInput.Type;

export const GetServiceSyncConfigInput = CancelServicePipelineDeploymentInput;

export type GetServiceSyncConfigInput = typeof GetServiceSyncConfigInput.Type;

export const GetServiceTemplateInput = DeleteComponentInput;

export type GetServiceTemplateInput = typeof GetServiceTemplateInput.Type;

export const UpdateServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    spec: Schema_optionalKey(SpecContents),
  }),
);

export type UpdateServiceInput = typeof UpdateServiceInput.Type;

export const DeleteEnvironmentTemplateVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
      minorVersion: TemplateVersionPart,
    }),
  );

export type DeleteEnvironmentTemplateVersionInput =
  typeof DeleteEnvironmentTemplateVersionInput.Type;

export const DeleteServiceTemplateVersionInput =
  DeleteEnvironmentTemplateVersionInput;

export type DeleteServiceTemplateVersionInput =
  typeof DeleteServiceTemplateVersionInput.Type;

export const GetEnvironmentTemplateVersionInput =
  DeleteEnvironmentTemplateVersionInput;

export type GetEnvironmentTemplateVersionInput =
  typeof GetEnvironmentTemplateVersionInput.Type;

export const GetServiceTemplateVersionInput =
  DeleteEnvironmentTemplateVersionInput;

export type GetServiceTemplateVersionInput =
  typeof GetServiceTemplateVersionInput.Type;

export const CompatibleEnvironmentTemplateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
    }).annotate({ identifier: "CompatibleEnvironmentTemplateInput" }),
  );

export type CompatibleEnvironmentTemplateInput =
  typeof CompatibleEnvironmentTemplateInput.Type;

export const EnvironmentTemplateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateName: ResourceName,
    majorVersion: TemplateVersionPart,
  }).annotate({ identifier: "EnvironmentTemplateFilter" }),
);

export type EnvironmentTemplateFilter = typeof EnvironmentTemplateFilter.Type;

export const CompatibleEnvironmentTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
    }).annotate({ identifier: "CompatibleEnvironmentTemplate" }),
);

export type CompatibleEnvironmentTemplate =
  typeof CompatibleEnvironmentTemplate.Type;

export const EnvironmentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spec: Schema_optionalKey(SpecContents),
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
  }).annotate({ identifier: "EnvironmentState" }),
);

export type EnvironmentState = typeof EnvironmentState.Type;

export const ServicePipelineState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spec: Schema_optionalKey(SpecContents),
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
  }).annotate({ identifier: "ServicePipelineState" }),
);

export type ServicePipelineState = typeof ServicePipelineState.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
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

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UpdateEnvironmentAccountConnectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: EnvironmentAccountConnectionId,
      roleArn: Schema_optionalKey(RoleArn),
      componentRoleArn: Schema_optionalKey(RoleArn),
      codebuildRoleArn: Schema_optionalKey(RoleArn),
    }),
  );

export type UpdateEnvironmentAccountConnectionInput =
  typeof UpdateEnvironmentAccountConnectionInput.Type;

export const UpdateEnvironmentTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      displayName: Schema_optionalKey(DisplayName),
      description: Schema_optionalKey(Description),
    }),
);

export type UpdateEnvironmentTemplateInput =
  typeof UpdateEnvironmentTemplateInput.Type;

export const UpdateServiceTemplateInput = UpdateEnvironmentTemplateInput;

export type UpdateServiceTemplateInput = typeof UpdateServiceTemplateInput.Type;

export const DeleteRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: RepositoryProvider,
    name: RepositoryName,
  }),
);

export type DeleteRepositoryInput = typeof DeleteRepositoryInput.Type;

export const GetRepositoryInput = DeleteRepositoryInput;

export type GetRepositoryInput = typeof GetRepositoryInput.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    provider: RepositoryProvider,
    name: RepositoryName,
    connectionArn: Arn,
    encryptionKey: Schema_optionalKey(Arn),
  }).annotate({ identifier: "Repository" }),
);

export type Repository = typeof Repository.Type;

export const RepositorySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    provider: RepositoryProvider,
    name: RepositoryName,
    connectionArn: Arn,
  }).annotate({ identifier: "RepositorySummary" }),
);

export type RepositorySummary = typeof RepositorySummary.Type;

export const RepositoryBranchInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: RepositoryProvider,
    name: RepositoryName,
    branch: GitBranchName,
  }).annotate({ identifier: "RepositoryBranchInput" }),
);

export type RepositoryBranchInput = typeof RepositoryBranchInput.Type;

export const RepositorySyncDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    target: Schema_String,
    parent: Schema_String,
    branch: GitBranchName,
    directory: Schema_String,
  }).annotate({ identifier: "RepositorySyncDefinition" }),
);

export type RepositorySyncDefinition = typeof RepositorySyncDefinition.Type;

export const RepositoryBranch = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    provider: RepositoryProvider,
    name: RepositoryName,
    branch: GitBranchName,
  }).annotate({ identifier: "RepositoryBranch" }),
);

export type RepositoryBranch = typeof RepositoryBranch.Type;

export const CreateServiceSyncConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ResourceName,
      repositoryProvider: RepositoryProvider,
      repositoryName: RepositoryName,
      branch: GitBranchName,
      filePath: OpsFilePath,
    }),
);

export type CreateServiceSyncConfigInput =
  typeof CreateServiceSyncConfigInput.Type;

export const UpdateServiceSyncConfigInput = CreateServiceSyncConfigInput;

export type UpdateServiceSyncConfigInput =
  typeof UpdateServiceSyncConfigInput.Type;

export const ServiceSyncConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: ResourceName,
    repositoryProvider: RepositoryProvider,
    repositoryName: RepositoryName,
    branch: GitBranchName,
    filePath: OpsFilePath,
  }).annotate({ identifier: "ServiceSyncConfig" }),
);

export type ServiceSyncConfig = typeof ServiceSyncConfig.Type;

export const DeleteTemplateSyncConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateName: ResourceName,
      templateType: TemplateType,
    }),
);

export type DeleteTemplateSyncConfigInput =
  typeof DeleteTemplateSyncConfigInput.Type;

export const GetTemplateSyncConfigInput = DeleteTemplateSyncConfigInput;

export type GetTemplateSyncConfigInput = typeof GetTemplateSyncConfigInput.Type;

export const GetTemplateSyncStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateName: ResourceName,
    templateType: TemplateType,
    templateVersion: TemplateVersionPart,
  }),
);

export type GetTemplateSyncStatusInput = typeof GetTemplateSyncStatusInput.Type;

export const CreateTemplateSyncConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateName: ResourceName,
      templateType: TemplateType,
      repositoryProvider: RepositoryProvider,
      repositoryName: RepositoryName,
      branch: GitBranchName,
      subdirectory: Schema_optionalKey(Subdirectory),
    }),
);

export type CreateTemplateSyncConfigInput =
  typeof CreateTemplateSyncConfigInput.Type;

export const UpdateTemplateSyncConfigInput = CreateTemplateSyncConfigInput;

export type UpdateTemplateSyncConfigInput =
  typeof UpdateTemplateSyncConfigInput.Type;

export const TemplateSyncConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateName: ResourceName,
    templateType: TemplateType,
    repositoryProvider: RepositoryProvider,
    repositoryName: RepositoryName,
    branch: GitBranchName,
    subdirectory: Schema_optionalKey(Subdirectory),
  }).annotate({ identifier: "TemplateSyncConfig" }),
);

export type TemplateSyncConfig = typeof TemplateSyncConfig.Type;

export const DeleteDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DeploymentId,
  }),
);

export type DeleteDeploymentInput = typeof DeleteDeploymentInput.Type;

export const GetDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DeploymentId,
    environmentName: Schema_optionalKey(ResourceName),
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    componentName: Schema_optionalKey(ResourceName),
  }),
);

export type GetDeploymentInput = typeof GetDeploymentInput.Type;

export const ServiceInstanceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spec: SpecContents,
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
    lastSuccessfulComponentDeploymentIds: Schema_optionalKey(
      Schema_Array(DeploymentId).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    ),
    lastSuccessfulEnvironmentDeploymentId: Schema_optionalKey(DeploymentId),
    lastSuccessfulServicePipelineDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "ServiceInstanceState" }),
);

export type ServiceInstanceState = typeof ServiceInstanceState.Type;

export const GetRepositorySyncStatusInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      repositoryName: RepositoryName,
      repositoryProvider: RepositoryProvider,
      branch: GitBranchName,
      syncType: SyncType,
    }),
);

export type GetRepositorySyncStatusInput =
  typeof GetRepositorySyncStatusInput.Type;

export const ListComponentOutputsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentName: ResourceName,
    nextToken: Schema_optionalKey(EmptyNextToken),
    deploymentId: Schema_optionalKey(DeploymentId),
  }),
);

export type ListComponentOutputsInput = typeof ListComponentOutputsInput.Type;

export const ListComponentProvisionedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
    }),
  );

export type ListComponentProvisionedResourcesInput =
  typeof ListComponentProvisionedResourcesInput.Type;

export const ListEnvironmentOutputsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
      deploymentId: Schema_optionalKey(DeploymentId),
    }),
);

export type ListEnvironmentOutputsInput =
  typeof ListEnvironmentOutputsInput.Type;

export const ListEnvironmentProvisionedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
    }),
  );

export type ListEnvironmentProvisionedResourcesInput =
  typeof ListEnvironmentProvisionedResourcesInput.Type;

export const ListRepositorySyncDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      repositoryName: RepositoryName,
      repositoryProvider: RepositoryProvider,
      syncType: SyncType,
      nextToken: Schema_optionalKey(EmptyNextToken),
    }),
  );

export type ListRepositorySyncDefinitionsInput =
  typeof ListRepositorySyncDefinitionsInput.Type;

export const ListServiceInstanceOutputsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceInstanceName: ResourceName,
      serviceName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
      deploymentId: Schema_optionalKey(DeploymentId),
    }),
);

export type ListServiceInstanceOutputsInput =
  typeof ListServiceInstanceOutputsInput.Type;

export const ListServiceInstanceProvisionedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ResourceName,
      serviceInstanceName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
    }),
  );

export type ListServiceInstanceProvisionedResourcesInput =
  typeof ListServiceInstanceProvisionedResourcesInput.Type;

export const ListServicePipelineOutputsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
      deploymentId: Schema_optionalKey(DeploymentId),
    }),
);

export type ListServicePipelineOutputsInput =
  typeof ListServicePipelineOutputsInput.Type;

export const ListServicePipelineProvisionedResourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: ResourceName,
      nextToken: Schema_optionalKey(EmptyNextToken),
    }),
  );

export type ListServicePipelineProvisionedResourcesInput =
  typeof ListServicePipelineProvisionedResourcesInput.Type;

export const ListComponentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    environmentName: Schema_optionalKey(ResourceName),
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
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

export type ListComponentsInput = typeof ListComponentsInput.Type;

export const ListDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    environmentName: Schema_optionalKey(ResourceName),
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    componentName: Schema_optionalKey(ResourceName),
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

export type ListDeploymentsInput = typeof ListDeploymentsInput.Type;

export const ListEnvironmentTemplateVersionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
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
      templateName: ResourceName,
      majorVersion: Schema_optionalKey(TemplateVersionPart),
    }),
  );

export type ListEnvironmentTemplateVersionsInput =
  typeof ListEnvironmentTemplateVersionsInput.Type;

export const ListEnvironmentTemplatesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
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

export type ListEnvironmentTemplatesInput =
  typeof ListEnvironmentTemplatesInput.Type;

export const ListRepositoriesInput = ListEnvironmentTemplatesInput;

export type ListRepositoriesInput = typeof ListRepositoriesInput.Type;

export const ListServiceTemplateVersionsInput =
  ListEnvironmentTemplateVersionsInput;

export type ListServiceTemplateVersionsInput =
  typeof ListServiceTemplateVersionsInput.Type;

export const ListServiceTemplatesInput = ListEnvironmentTemplatesInput;

export type ListServiceTemplatesInput = typeof ListServiceTemplatesInput.Type;

export const ListServicesInput = ListEnvironmentTemplatesInput;

export type ListServicesInput = typeof ListServicesInput.Type;

export const ListEnvironmentAccountConnectionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      requestedBy: EnvironmentAccountConnectionRequesterAccountType,
      environmentName: Schema_optionalKey(ResourceName),
      statuses: Schema_optionalKey(
        Schema_Array(EnvironmentAccountConnectionStatus),
      ),
      nextToken: Schema_optionalKey(NextToken),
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

export type ListEnvironmentAccountConnectionsInput =
  typeof ListEnvironmentAccountConnectionsInput.Type;

export const EnvironmentAccountConnection = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: EnvironmentAccountConnectionId,
      arn: Schema_String,
      managementAccountId: AwsAccountId,
      environmentAccountId: AwsAccountId,
      roleArn: Arn,
      environmentName: ResourceName,
      requestedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: EnvironmentAccountConnectionStatus,
      componentRoleArn: Schema_optionalKey(RoleArn),
      codebuildRoleArn: Schema_optionalKey(RoleArn),
    }).annotate({ identifier: "EnvironmentAccountConnection" }),
);

export type EnvironmentAccountConnection =
  typeof EnvironmentAccountConnection.Type;

export const EnvironmentAccountConnectionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: EnvironmentAccountConnectionId,
      arn: Schema_String,
      managementAccountId: AwsAccountId,
      environmentAccountId: AwsAccountId,
      roleArn: Arn,
      environmentName: ResourceName,
      requestedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: EnvironmentAccountConnectionStatus,
      componentRoleArn: Schema_optionalKey(Arn),
    }).annotate({ identifier: "EnvironmentAccountConnectionSummary" }),
  );

export type EnvironmentAccountConnectionSummary =
  typeof EnvironmentAccountConnectionSummary.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tagKeys: Schema_Array(TagKey).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateComponentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    deploymentType: ComponentDeploymentUpdateType,
    description: Schema_optionalKey(Description),
    serviceName: Schema_optionalKey(ResourceNameOrEmpty),
    serviceInstanceName: Schema_optionalKey(ResourceNameOrEmpty),
    serviceSpec: Schema_optionalKey(SpecContents),
    templateFile: Schema_optionalKey(TemplateFileContents),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UpdateComponentInput = typeof UpdateComponentInput.Type;

export const ComponentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: Schema_optionalKey(ResourceNameOrEmpty),
    serviceInstanceName: Schema_optionalKey(ResourceNameOrEmpty),
    serviceSpec: Schema_optionalKey(SpecContents),
    templateFile: Schema_optionalKey(TemplateFileContents),
  }).annotate({ identifier: "ComponentState" }),
);

export type ComponentState = typeof ComponentState.Type;

export const UpdateServiceInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    serviceName: ResourceName,
    deploymentType: DeploymentUpdateType,
    spec: Schema_optionalKey(SpecContents),
    templateMajorVersion: Schema_optionalKey(TemplateVersionPart),
    templateMinorVersion: Schema_optionalKey(TemplateVersionPart),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type UpdateServiceInstanceInput = typeof UpdateServiceInstanceInput.Type;

export const UpdateServicePipelineInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: ResourceName,
    spec: SpecContents,
    deploymentType: DeploymentUpdateType,
    templateMajorVersion: Schema_optionalKey(TemplateVersionPart),
    templateMinorVersion: Schema_optionalKey(TemplateVersionPart),
  }),
);

export type UpdateServicePipelineInput = typeof UpdateServicePipelineInput.Type;

export const UpdateEnvironmentTemplateVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
      minorVersion: TemplateVersionPart,
      description: Schema_optionalKey(Description),
      status: Schema_optionalKey(TemplateVersionStatus),
    }),
  );

export type UpdateEnvironmentTemplateVersionInput =
  typeof UpdateEnvironmentTemplateVersionInput.Type;

export const EnvironmentTemplateVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
      minorVersion: TemplateVersionPart,
      recommendedMinorVersion: Schema_optionalKey(TemplateVersionPart),
      status: TemplateVersionStatus,
      statusMessage: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      description: Schema_optionalKey(Description),
      arn: Schema_String,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "EnvironmentTemplateVersionSummary" }),
  );

export type EnvironmentTemplateVersionSummary =
  typeof EnvironmentTemplateVersionSummary.Type;

export const ServiceTemplateVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
      minorVersion: TemplateVersionPart,
      recommendedMinorVersion: Schema_optionalKey(TemplateVersionPart),
      status: TemplateVersionStatus,
      statusMessage: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }),
      ),
      description: Schema_optionalKey(Description),
      arn: Schema_String,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ServiceTemplateVersionSummary" }),
);

export type ServiceTemplateVersionSummary =
  typeof ServiceTemplateVersionSummary.Type;

export const Component = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    arn: Schema_String,
    environmentName: ResourceName,
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastDeploymentSucceededAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    serviceSpec: Schema_optionalKey(SpecContents),
    lastClientRequestToken: Schema_optionalKey(Schema_String),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "Component" }),
);

export type Component = typeof Component.Type;

export const ServiceInstance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    lastDeploymentSucceededAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    serviceName: ResourceName,
    environmentName: ResourceName,
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    spec: Schema_optionalKey(SpecContents),
    lastClientRequestToken: Schema_optionalKey(Schema_String),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "ServiceInstance" }),
);

export type ServiceInstance = typeof ServiceInstance.Type;

export const ServicePipeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Arn,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    lastDeploymentSucceededAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    spec: Schema_optionalKey(SpecContents),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "ServicePipeline" }),
);

export type ServicePipeline = typeof ServicePipeline.Type;

export const ComponentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    environmentName: ResourceName,
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastDeploymentSucceededAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "ComponentSummary" }),
);

export type ComponentSummary = typeof ComponentSummary.Type;

export const EnvironmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    lastDeploymentSucceededAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    arn: Schema_String,
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    protonServiceRoleArn: Schema_optionalKey(Arn),
    environmentAccountConnectionId: Schema_optionalKey(
      EnvironmentAccountConnectionId,
    ),
    environmentAccountId: Schema_optionalKey(AwsAccountId),
    provisioning: Schema_optionalKey(Provisioning),
    componentRoleArn: Schema_optionalKey(Arn),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "EnvironmentSummary" }),
);

export type EnvironmentSummary = typeof EnvironmentSummary.Type;

export const ServiceInstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    lastDeploymentSucceededAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    serviceName: ResourceName,
    environmentName: ResourceName,
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "ServiceInstanceSummary" }),
);

export type ServiceInstanceSummary = typeof ServiceInstanceSummary.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EnvironmentTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    displayName: Schema_optionalKey(DisplayName),
    description: Schema_optionalKey(Description),
    recommendedVersion: Schema_optionalKey(FullTemplateVersionNumber),
    encryptionKey: Schema_optionalKey(Arn),
    provisioning: Schema_optionalKey(Provisioning),
  }).annotate({ identifier: "EnvironmentTemplate" }),
);

export type EnvironmentTemplate = typeof EnvironmentTemplate.Type;

export const ServiceTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    displayName: Schema_optionalKey(DisplayName),
    description: Schema_optionalKey(Description),
    recommendedVersion: Schema_optionalKey(FullTemplateVersionNumber),
    encryptionKey: Schema_optionalKey(Arn),
    pipelineProvisioning: Schema_optionalKey(Provisioning),
  }).annotate({ identifier: "ServiceTemplate" }),
);

export type ServiceTemplate = typeof ServiceTemplate.Type;

export const EnvironmentTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    displayName: Schema_optionalKey(DisplayName),
    description: Schema_optionalKey(Description),
    recommendedVersion: Schema_optionalKey(FullTemplateVersionNumber),
    provisioning: Schema_optionalKey(Provisioning),
  }).annotate({ identifier: "EnvironmentTemplateSummary" }),
);

export type EnvironmentTemplateSummary = typeof EnvironmentTemplateSummary.Type;

export const ServiceTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    displayName: Schema_optionalKey(DisplayName),
    description: Schema_optionalKey(Description),
    recommendedVersion: Schema_optionalKey(FullTemplateVersionNumber),
    pipelineProvisioning: Schema_optionalKey(Provisioning),
  }).annotate({ identifier: "ServiceTemplateSummary" }),
);

export type ServiceTemplateSummary = typeof ServiceTemplateSummary.Type;

export const EnvironmentTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateName: ResourceName,
    majorVersion: TemplateVersionPart,
    minorVersion: TemplateVersionPart,
    recommendedMinorVersion: Schema_optionalKey(TemplateVersionPart),
    status: TemplateVersionStatus,
    statusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    description: Schema_optionalKey(Description),
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    schema: Schema_optionalKey(TemplateSchema),
  }).annotate({ identifier: "EnvironmentTemplateVersion" }),
);

export type EnvironmentTemplateVersion = typeof EnvironmentTemplateVersion.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    arn: Schema_String,
    templateName: ResourceName,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ServiceStatus,
    statusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const DeploymentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DeploymentId,
    arn: Schema_String,
    targetArn: Arn,
    targetResourceCreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    targetResourceType: DeploymentTargetResourceType,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    completedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    environmentName: ResourceName,
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    componentName: Schema_optionalKey(ResourceName),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
    deploymentStatus: DeploymentStatus,
  }).annotate({ identifier: "DeploymentSummary" }),
);

export type DeploymentSummary = typeof DeploymentSummary.Type;

export const RepositorySyncAttempt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: RepositorySyncStatus,
    events: Schema_Array(RepositorySyncEvent),
  }).annotate({ identifier: "RepositorySyncAttempt" }),
);

export type RepositorySyncAttempt = typeof RepositorySyncAttempt.Type;

export const CountsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    components: Schema_optionalKey(ResourceCountsSummary),
    environments: Schema_optionalKey(ResourceCountsSummary),
    environmentTemplates: Schema_optionalKey(ResourceCountsSummary),
    serviceInstances: Schema_optionalKey(ResourceCountsSummary),
    services: Schema_optionalKey(ResourceCountsSummary),
    serviceTemplates: Schema_optionalKey(ResourceCountsSummary),
    pipelines: Schema_optionalKey(ResourceCountsSummary),
  }).annotate({ identifier: "CountsSummary" }),
);

export type CountsSummary = typeof CountsSummary.Type;

export const Revision = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repositoryName: RepositoryName,
    repositoryProvider: RepositoryProvider,
    sha: SHA,
    directory: Schema_String,
    branch: GitBranchName,
  }).annotate({ identifier: "Revision" }),
);

export type Revision = typeof Revision.Type;

export const Output = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(OutputKey),
    valueString: Schema_optionalKey(OutputValueString),
  }).annotate({ identifier: "Output", format: "password" }),
);

export type Output = typeof Output.Type;

export const ProvisionedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(ProvisionedResourceName),
    identifier: Schema_optionalKey(ProvisionedResourceIdentifier),
    provisioningEngine: Schema_optionalKey(ProvisionedResourceEngine),
  }).annotate({ identifier: "ProvisionedResource" }),
);

export type ProvisionedResource = typeof ProvisionedResource.Type;

export const ListServiceInstancesFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(ListServiceInstancesFilterBy),
    value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ListServiceInstancesFilter" }),
);

export type ListServiceInstancesFilter = typeof ListServiceInstancesFilter.Type;

export const SyncBlocker = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    type: BlockerType,
    status: BlockerStatus,
    createdReason: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    contexts: Schema_optionalKey(Schema_Array(SyncBlockerContext)),
    resolvedReason: Schema_optionalKey(Schema_String),
    resolvedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SyncBlocker" }),
);

export type SyncBlocker = typeof SyncBlocker.Type;

export const S3ObjectSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: S3Bucket,
    key: S3Key,
  }).annotate({ identifier: "S3ObjectSource" }),
);

export type S3ObjectSource = typeof S3ObjectSource.Type;

export const UpdateServiceTemplateVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: ResourceName,
      majorVersion: TemplateVersionPart,
      minorVersion: TemplateVersionPart,
      description: Schema_optionalKey(Description),
      status: Schema_optionalKey(TemplateVersionStatus),
      compatibleEnvironmentTemplates: Schema_optionalKey(
        Schema_Array(CompatibleEnvironmentTemplateInput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
      supportedComponentSources: Schema_optionalKey(
        Schema_Array(ServiceTemplateSupportedComponentSourceType),
      ),
    }),
  );

export type UpdateServiceTemplateVersionInput =
  typeof UpdateServiceTemplateVersionInput.Type;

export const ListEnvironmentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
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
    environmentTemplates: Schema_optionalKey(
      Schema_Array(EnvironmentTemplateFilter),
    ),
  }),
);

export type ListEnvironmentsInput = typeof ListEnvironmentsInput.Type;

export const ServiceTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateName: ResourceName,
    majorVersion: TemplateVersionPart,
    minorVersion: TemplateVersionPart,
    recommendedMinorVersion: Schema_optionalKey(TemplateVersionPart),
    status: TemplateVersionStatus,
    statusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    description: Schema_optionalKey(Description),
    arn: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    compatibleEnvironmentTemplates: Schema_Array(CompatibleEnvironmentTemplate),
    schema: Schema_optionalKey(TemplateSchema),
    supportedComponentSources: Schema_optionalKey(
      Schema_Array(ServiceTemplateSupportedComponentSourceType),
    ),
  }).annotate({ identifier: "ServiceTemplateVersion" }),
);

export type ServiceTemplateVersion = typeof ServiceTemplateVersion.Type;

export const CreateRepositoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repository: Repository,
  }),
);

export type CreateRepositoryOutput = typeof CreateRepositoryOutput.Type;

export const DeleteRepositoryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    repository: Schema_optionalKey(Repository),
  }),
);

export type DeleteRepositoryOutput = typeof DeleteRepositoryOutput.Type;

export const GetRepositoryOutput = CreateRepositoryOutput;

export type GetRepositoryOutput = typeof GetRepositoryOutput.Type;

export const ListRepositoriesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    repositories: Schema_Array(RepositorySummary),
  }),
);

export type ListRepositoriesOutput = typeof ListRepositoriesOutput.Type;

export const UpdateAccountSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineServiceRoleArn: Schema_optionalKey(RoleArnOrEmptyString),
    pipelineProvisioningRepository: Schema_optionalKey(RepositoryBranchInput),
    deletePipelineProvisioningRepository: Schema_optionalKey(Schema_Boolean),
    pipelineCodebuildRoleArn: Schema_optionalKey(RoleArnOrEmptyString),
  }),
);

export type UpdateAccountSettingsInput = typeof UpdateAccountSettingsInput.Type;

export const UpdateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    spec: Schema_optionalKey(SpecContents),
    templateMajorVersion: Schema_optionalKey(TemplateVersionPart),
    templateMinorVersion: Schema_optionalKey(TemplateVersionPart),
    protonServiceRoleArn: Schema_optionalKey(Arn),
    deploymentType: DeploymentUpdateType,
    environmentAccountConnectionId: Schema_optionalKey(
      EnvironmentAccountConnectionId,
    ),
    provisioningRepository: Schema_optionalKey(RepositoryBranchInput),
    componentRoleArn: Schema_optionalKey(RoleArn),
    codebuildRoleArn: Schema_optionalKey(RoleArn),
  }),
);

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInput.Type;

export const ListRepositorySyncDefinitionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(EmptyNextToken),
      syncDefinitions: Schema_Array(RepositorySyncDefinition),
    }),
  );

export type ListRepositorySyncDefinitionsOutput =
  typeof ListRepositorySyncDefinitionsOutput.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastDeploymentAttemptedAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    lastDeploymentSucceededAt: Schema_Number.annotate({
      format: "double",
    }).check(Schema_isFinite()),
    arn: Schema_String,
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: TemplateVersionPart,
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    protonServiceRoleArn: Schema_optionalKey(Arn),
    environmentAccountConnectionId: Schema_optionalKey(
      EnvironmentAccountConnectionId,
    ),
    environmentAccountId: Schema_optionalKey(AwsAccountId),
    spec: Schema_optionalKey(SpecContents),
    provisioning: Schema_optionalKey(Provisioning),
    provisioningRepository: Schema_optionalKey(RepositoryBranch),
    componentRoleArn: Schema_optionalKey(RoleArn),
    codebuildRoleArn: Schema_optionalKey(RoleArn),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const AccountSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pipelineServiceRoleArn: Schema_optionalKey(RoleArnOrEmptyString),
    pipelineProvisioningRepository: Schema_optionalKey(RepositoryBranch),
    pipelineCodebuildRoleArn: Schema_optionalKey(RoleArnOrEmptyString),
  }).annotate({ identifier: "AccountSettings" }),
);

export type AccountSettings = typeof AccountSettings.Type;

export const CreateServiceSyncConfigOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceSyncConfig: Schema_optionalKey(ServiceSyncConfig),
    }),
);

export type CreateServiceSyncConfigOutput =
  typeof CreateServiceSyncConfigOutput.Type;

export const DeleteServiceSyncConfigOutput = CreateServiceSyncConfigOutput;

export type DeleteServiceSyncConfigOutput =
  typeof DeleteServiceSyncConfigOutput.Type;

export const GetServiceSyncConfigOutput = CreateServiceSyncConfigOutput;

export type GetServiceSyncConfigOutput = typeof GetServiceSyncConfigOutput.Type;

export const UpdateServiceSyncConfigOutput = CreateServiceSyncConfigOutput;

export type UpdateServiceSyncConfigOutput =
  typeof UpdateServiceSyncConfigOutput.Type;

export const CreateTemplateSyncConfigOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateSyncConfig: Schema_optionalKey(TemplateSyncConfig),
    }),
);

export type CreateTemplateSyncConfigOutput =
  typeof CreateTemplateSyncConfigOutput.Type;

export const DeleteTemplateSyncConfigOutput = CreateTemplateSyncConfigOutput;

export type DeleteTemplateSyncConfigOutput =
  typeof DeleteTemplateSyncConfigOutput.Type;

export const GetTemplateSyncConfigOutput = CreateTemplateSyncConfigOutput;

export type GetTemplateSyncConfigOutput =
  typeof GetTemplateSyncConfigOutput.Type;

export const UpdateTemplateSyncConfigOutput = CreateTemplateSyncConfigOutput;

export type UpdateTemplateSyncConfigOutput =
  typeof UpdateTemplateSyncConfigOutput.Type;

export const AcceptEnvironmentAccountConnectionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentAccountConnection: EnvironmentAccountConnection,
    }),
  );

export type AcceptEnvironmentAccountConnectionOutput =
  typeof AcceptEnvironmentAccountConnectionOutput.Type;

export const CreateEnvironmentAccountConnectionOutput =
  AcceptEnvironmentAccountConnectionOutput;

export type CreateEnvironmentAccountConnectionOutput =
  typeof CreateEnvironmentAccountConnectionOutput.Type;

export const DeleteEnvironmentAccountConnectionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentAccountConnection: Schema_optionalKey(
        EnvironmentAccountConnection,
      ),
    }),
  );

export type DeleteEnvironmentAccountConnectionOutput =
  typeof DeleteEnvironmentAccountConnectionOutput.Type;

export const GetEnvironmentAccountConnectionOutput =
  AcceptEnvironmentAccountConnectionOutput;

export type GetEnvironmentAccountConnectionOutput =
  typeof GetEnvironmentAccountConnectionOutput.Type;

export const RejectEnvironmentAccountConnectionOutput =
  AcceptEnvironmentAccountConnectionOutput;

export type RejectEnvironmentAccountConnectionOutput =
  typeof RejectEnvironmentAccountConnectionOutput.Type;

export const UpdateEnvironmentAccountConnectionOutput =
  AcceptEnvironmentAccountConnectionOutput;

export type UpdateEnvironmentAccountConnectionOutput =
  typeof UpdateEnvironmentAccountConnectionOutput.Type;

export const ListEnvironmentAccountConnectionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentAccountConnections: Schema_Array(
        EnvironmentAccountConnectionSummary,
      ),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListEnvironmentAccountConnectionsOutput =
  typeof ListEnvironmentAccountConnectionsOutput.Type;

export const DeploymentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        serviceInstance: ServiceInstanceState,
      }).annotate({ title: "serviceInstance" }),
      Schema_Struct({
        environment: EnvironmentState,
      }).annotate({ title: "environment" }),
      Schema_Struct({
        servicePipeline: ServicePipelineState,
      }).annotate({ title: "servicePipeline" }),
      Schema_Struct({
        component: ComponentState,
      }).annotate({ title: "component" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DeploymentState" }),
);

export type DeploymentState = typeof DeploymentState.Type;

export const ListEnvironmentTemplateVersionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      templateVersions: Schema_Array(EnvironmentTemplateVersionSummary),
    }),
  );

export type ListEnvironmentTemplateVersionsOutput =
  typeof ListEnvironmentTemplateVersionsOutput.Type;

export const ListServiceTemplateVersionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      templateVersions: Schema_Array(ServiceTemplateVersionSummary),
    }),
  );

export type ListServiceTemplateVersionsOutput =
  typeof ListServiceTemplateVersionsOutput.Type;

export const CancelComponentDeploymentOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      component: Component,
    }),
);

export type CancelComponentDeploymentOutput =
  typeof CancelComponentDeploymentOutput.Type;

export const CreateComponentOutput = CancelComponentDeploymentOutput;

export type CreateComponentOutput = typeof CreateComponentOutput.Type;

export const DeleteComponentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    component: Schema_optionalKey(Component),
  }),
);

export type DeleteComponentOutput = typeof DeleteComponentOutput.Type;

export const GetComponentOutput = DeleteComponentOutput;

export type GetComponentOutput = typeof GetComponentOutput.Type;

export const UpdateComponentOutput = CancelComponentDeploymentOutput;

export type UpdateComponentOutput = typeof UpdateComponentOutput.Type;

export const CancelServiceInstanceDeploymentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceInstance: ServiceInstance,
    }),
  );

export type CancelServiceInstanceDeploymentOutput =
  typeof CancelServiceInstanceDeploymentOutput.Type;

export const CreateServiceInstanceOutput =
  CancelServiceInstanceDeploymentOutput;

export type CreateServiceInstanceOutput =
  typeof CreateServiceInstanceOutput.Type;

export const GetServiceInstanceOutput = CancelServiceInstanceDeploymentOutput;

export type GetServiceInstanceOutput = typeof GetServiceInstanceOutput.Type;

export const UpdateServiceInstanceOutput =
  CancelServiceInstanceDeploymentOutput;

export type UpdateServiceInstanceOutput =
  typeof UpdateServiceInstanceOutput.Type;

export const CancelServicePipelineDeploymentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      pipeline: ServicePipeline,
    }),
  );

export type CancelServicePipelineDeploymentOutput =
  typeof CancelServicePipelineDeploymentOutput.Type;

export const UpdateServicePipelineOutput =
  CancelServicePipelineDeploymentOutput;

export type UpdateServicePipelineOutput =
  typeof UpdateServicePipelineOutput.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    arn: Schema_String,
    templateName: ResourceName,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ServiceStatus,
    statusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    spec: SpecContents,
    pipeline: Schema_optionalKey(ServicePipeline),
    repositoryConnectionArn: Schema_optionalKey(Arn),
    repositoryId: Schema_optionalKey(RepositoryId),
    branchName: Schema_optionalKey(GitBranchName),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const ListComponentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    components: Schema_Array(ComponentSummary),
  }),
);

export type ListComponentsOutput = typeof ListComponentsOutput.Type;

export const ListEnvironmentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    environments: Schema_Array(EnvironmentSummary),
  }),
);

export type ListEnvironmentsOutput = typeof ListEnvironmentsOutput.Type;

export const ListServiceInstancesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    serviceInstances: Schema_Array(ServiceInstanceSummary),
  }),
);

export type ListServiceInstancesOutput = typeof ListServiceInstancesOutput.Type;

export const CreateComponentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    environmentName: Schema_optionalKey(ResourceName),
    templateFile: TemplateFileContents,
    manifest: TemplateManifestContents,
    serviceSpec: Schema_optionalKey(SpecContents),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateComponentInput = typeof CreateComponentInput.Type;

export const CreateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: Schema_optionalKey(TemplateVersionPart),
    description: Schema_optionalKey(Description),
    spec: SpecContents,
    protonServiceRoleArn: Schema_optionalKey(Arn),
    environmentAccountConnectionId: Schema_optionalKey(
      EnvironmentAccountConnectionId,
    ),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    provisioningRepository: Schema_optionalKey(RepositoryBranchInput),
    componentRoleArn: Schema_optionalKey(RoleArn),
    codebuildRoleArn: Schema_optionalKey(RoleArn),
  }),
);

export type CreateEnvironmentInput = typeof CreateEnvironmentInput.Type;

export const CreateEnvironmentAccountConnectionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(ClientToken),
      managementAccountId: AwsAccountId,
      roleArn: Schema_optionalKey(RoleArn),
      environmentName: ResourceName,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      componentRoleArn: Schema_optionalKey(RoleArn),
      codebuildRoleArn: Schema_optionalKey(RoleArn),
    }),
  );

export type CreateEnvironmentAccountConnectionInput =
  typeof CreateEnvironmentAccountConnectionInput.Type;

export const CreateEnvironmentTemplateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: ResourceName,
      displayName: Schema_optionalKey(DisplayName),
      description: Schema_optionalKey(Description),
      encryptionKey: Schema_optionalKey(Arn),
      provisioning: Schema_optionalKey(Provisioning),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
);

export type CreateEnvironmentTemplateInput =
  typeof CreateEnvironmentTemplateInput.Type;

export const CreateRepositoryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    provider: RepositoryProvider,
    name: RepositoryName,
    connectionArn: Arn,
    encryptionKey: Schema_optionalKey(Arn),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateRepositoryInput = typeof CreateRepositoryInput.Type;

export const CreateServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    description: Schema_optionalKey(Description),
    templateName: ResourceName,
    templateMajorVersion: TemplateVersionPart,
    templateMinorVersion: Schema_optionalKey(TemplateVersionPart),
    spec: SpecContents,
    repositoryConnectionArn: Schema_optionalKey(Arn),
    repositoryId: Schema_optionalKey(RepositoryId),
    branchName: Schema_optionalKey(GitBranchName),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateServiceInput = typeof CreateServiceInput.Type;

export const CreateServiceInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    serviceName: ResourceName,
    spec: SpecContents,
    templateMajorVersion: Schema_optionalKey(TemplateVersionPart),
    templateMinorVersion: Schema_optionalKey(TemplateVersionPart),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type CreateServiceInstanceInput = typeof CreateServiceInstanceInput.Type;

export const CreateServiceTemplateInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: ResourceName,
    displayName: Schema_optionalKey(DisplayName),
    description: Schema_optionalKey(Description),
    encryptionKey: Schema_optionalKey(Arn),
    pipelineProvisioning: Schema_optionalKey(Provisioning),
    tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    ),
  }),
);

export type CreateServiceTemplateInput = typeof CreateServiceTemplateInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
    nextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Arn,
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateEnvironmentTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentTemplate: EnvironmentTemplate,
    }),
);

export type CreateEnvironmentTemplateOutput =
  typeof CreateEnvironmentTemplateOutput.Type;

export const DeleteEnvironmentTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      environmentTemplate: Schema_optionalKey(EnvironmentTemplate),
    }),
);

export type DeleteEnvironmentTemplateOutput =
  typeof DeleteEnvironmentTemplateOutput.Type;

export const GetEnvironmentTemplateOutput = CreateEnvironmentTemplateOutput;

export type GetEnvironmentTemplateOutput =
  typeof GetEnvironmentTemplateOutput.Type;

export const UpdateEnvironmentTemplateOutput = CreateEnvironmentTemplateOutput;

export type UpdateEnvironmentTemplateOutput =
  typeof UpdateEnvironmentTemplateOutput.Type;

export const CreateServiceTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceTemplate: ServiceTemplate,
    }),
);

export type CreateServiceTemplateOutput =
  typeof CreateServiceTemplateOutput.Type;

export const DeleteServiceTemplateOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceTemplate: Schema_optionalKey(ServiceTemplate),
    }),
);

export type DeleteServiceTemplateOutput =
  typeof DeleteServiceTemplateOutput.Type;

export const GetServiceTemplateOutput = CreateServiceTemplateOutput;

export type GetServiceTemplateOutput = typeof GetServiceTemplateOutput.Type;

export const UpdateServiceTemplateOutput = CreateServiceTemplateOutput;

export type UpdateServiceTemplateOutput =
  typeof UpdateServiceTemplateOutput.Type;

export const ListEnvironmentTemplatesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(NextToken),
      templates: Schema_Array(EnvironmentTemplateSummary),
    }),
);

export type ListEnvironmentTemplatesOutput =
  typeof ListEnvironmentTemplatesOutput.Type;

export const ListServiceTemplatesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    templates: Schema_Array(ServiceTemplateSummary),
  }),
);

export type ListServiceTemplatesOutput = typeof ListServiceTemplatesOutput.Type;

export const CreateEnvironmentTemplateVersionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentTemplateVersion: EnvironmentTemplateVersion,
    }),
  );

export type CreateEnvironmentTemplateVersionOutput =
  typeof CreateEnvironmentTemplateVersionOutput.Type;

export const DeleteEnvironmentTemplateVersionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environmentTemplateVersion: Schema_optionalKey(
        EnvironmentTemplateVersion,
      ),
    }),
  );

export type DeleteEnvironmentTemplateVersionOutput =
  typeof DeleteEnvironmentTemplateVersionOutput.Type;

export const GetEnvironmentTemplateVersionOutput =
  CreateEnvironmentTemplateVersionOutput;

export type GetEnvironmentTemplateVersionOutput =
  typeof GetEnvironmentTemplateVersionOutput.Type;

export const UpdateEnvironmentTemplateVersionOutput =
  CreateEnvironmentTemplateVersionOutput;

export type UpdateEnvironmentTemplateVersionOutput =
  typeof UpdateEnvironmentTemplateVersionOutput.Type;

export const ListServicesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    services: Schema_Array(ServiceSummary),
  }),
);

export type ListServicesOutput = typeof ListServicesOutput.Type;

export const ListDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(NextToken),
    deployments: Schema_Array(DeploymentSummary),
  }),
);

export type ListDeploymentsOutput = typeof ListDeploymentsOutput.Type;

export const GetRepositorySyncStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      latestSync: Schema_optionalKey(RepositorySyncAttempt),
    }),
);

export type GetRepositorySyncStatusOutput =
  typeof GetRepositorySyncStatusOutput.Type;

export const GetResourcesSummaryOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    counts: CountsSummary,
  }),
);

export type GetResourcesSummaryOutput = typeof GetResourcesSummaryOutput.Type;

export const ResourceSyncAttempt = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    initialRevision: Revision,
    targetRevision: Revision,
    target: Schema_String,
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ResourceSyncStatus,
    events: Schema_Array(ResourceSyncEvent),
  }).annotate({ identifier: "ResourceSyncAttempt" }),
);

export type ResourceSyncAttempt = typeof ResourceSyncAttempt.Type;

export const ListComponentOutputsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(EmptyNextToken),
    outputs: Schema_Array(Output),
  }),
);

export type ListComponentOutputsOutput = typeof ListComponentOutputsOutput.Type;

export const ListEnvironmentOutputsOutput = ListComponentOutputsOutput;

export type ListEnvironmentOutputsOutput =
  typeof ListEnvironmentOutputsOutput.Type;

export const ListServiceInstanceOutputsOutput = ListComponentOutputsOutput;

export type ListServiceInstanceOutputsOutput =
  typeof ListServiceInstanceOutputsOutput.Type;

export const ListServicePipelineOutputsOutput = ListComponentOutputsOutput;

export type ListServicePipelineOutputsOutput =
  typeof ListServicePipelineOutputsOutput.Type;

export const NotifyResourceDeploymentStatusChangeInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceArn: Arn,
      status: Schema_optionalKey(ResourceDeploymentStatus),
      outputs: Schema_optionalKey(
        Schema_Array(Output).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
      deploymentId: Schema_optionalKey(DeploymentId),
      statusMessage: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    }),
  );

export type NotifyResourceDeploymentStatusChangeInput =
  typeof NotifyResourceDeploymentStatusChangeInput.Type;

export const ListComponentProvisionedResourcesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(EmptyNextToken),
      provisionedResources: Schema_Array(ProvisionedResource),
    }),
  );

export type ListComponentProvisionedResourcesOutput =
  typeof ListComponentProvisionedResourcesOutput.Type;

export const ListEnvironmentProvisionedResourcesOutput =
  ListComponentProvisionedResourcesOutput;

export type ListEnvironmentProvisionedResourcesOutput =
  typeof ListEnvironmentProvisionedResourcesOutput.Type;

export const ListServiceInstanceProvisionedResourcesOutput =
  ListComponentProvisionedResourcesOutput;

export type ListServiceInstanceProvisionedResourcesOutput =
  typeof ListServiceInstanceProvisionedResourcesOutput.Type;

export const ListServicePipelineProvisionedResourcesOutput =
  ListComponentProvisionedResourcesOutput;

export type ListServicePipelineProvisionedResourcesOutput =
  typeof ListServicePipelineProvisionedResourcesOutput.Type;

export const ListServiceInstancesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: Schema_optionalKey(ResourceName),
    nextToken: Schema_optionalKey(NextToken),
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
    filters: Schema_optionalKey(Schema_Array(ListServiceInstancesFilter)),
    sortBy: Schema_optionalKey(ListServiceInstancesSortBy),
    sortOrder: Schema_optionalKey(SortOrder),
  }),
);

export type ListServiceInstancesInput = typeof ListServiceInstancesInput.Type;

export const UpdateServiceSyncBlockerOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: ResourceName,
      serviceInstanceName: Schema_optionalKey(ResourceName),
      serviceSyncBlocker: SyncBlocker,
    }),
);

export type UpdateServiceSyncBlockerOutput =
  typeof UpdateServiceSyncBlockerOutput.Type;

export const ServiceSyncBlockerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceName: Schema_String,
    serviceInstanceName: Schema_optionalKey(Schema_String),
    latestBlockers: Schema_optionalKey(Schema_Array(SyncBlocker)),
  }).annotate({ identifier: "ServiceSyncBlockerSummary" }),
);

export type ServiceSyncBlockerSummary = typeof ServiceSyncBlockerSummary.Type;

export const TemplateVersionSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        s3: S3ObjectSource,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TemplateVersionSourceInput" }),
);

export type TemplateVersionSourceInput = typeof TemplateVersionSourceInput.Type;

export const CreateServiceTemplateVersionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceTemplateVersion: ServiceTemplateVersion,
    }),
  );

export type CreateServiceTemplateVersionOutput =
  typeof CreateServiceTemplateVersionOutput.Type;

export const DeleteServiceTemplateVersionOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceTemplateVersion: Schema_optionalKey(ServiceTemplateVersion),
    }),
  );

export type DeleteServiceTemplateVersionOutput =
  typeof DeleteServiceTemplateVersionOutput.Type;

export const GetServiceTemplateVersionOutput =
  CreateServiceTemplateVersionOutput;

export type GetServiceTemplateVersionOutput =
  typeof GetServiceTemplateVersionOutput.Type;

export const UpdateServiceTemplateVersionOutput =
  CreateServiceTemplateVersionOutput;

export type UpdateServiceTemplateVersionOutput =
  typeof UpdateServiceTemplateVersionOutput.Type;

export const CancelEnvironmentDeploymentOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      environment: Environment,
    }),
  );

export type CancelEnvironmentDeploymentOutput =
  typeof CancelEnvironmentDeploymentOutput.Type;

export const CreateEnvironmentOutput = CancelEnvironmentDeploymentOutput;

export type CreateEnvironmentOutput = typeof CreateEnvironmentOutput.Type;

export const DeleteEnvironmentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    environment: Schema_optionalKey(Environment),
  }),
);

export type DeleteEnvironmentOutput = typeof DeleteEnvironmentOutput.Type;

export const GetEnvironmentOutput = CancelEnvironmentDeploymentOutput;

export type GetEnvironmentOutput = typeof GetEnvironmentOutput.Type;

export const UpdateEnvironmentOutput = CancelEnvironmentDeploymentOutput;

export type UpdateEnvironmentOutput = typeof UpdateEnvironmentOutput.Type;

export const GetAccountSettingsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountSettings: Schema_optionalKey(AccountSettings),
  }),
);

export type GetAccountSettingsOutput = typeof GetAccountSettingsOutput.Type;

export const UpdateAccountSettingsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountSettings: AccountSettings,
    }),
);

export type UpdateAccountSettingsOutput =
  typeof UpdateAccountSettingsOutput.Type;

export const Deployment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: DeploymentId,
    arn: Schema_String,
    targetArn: Arn,
    targetResourceCreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    targetResourceType: DeploymentTargetResourceType,
    environmentName: ResourceName,
    serviceName: Schema_optionalKey(ResourceName),
    serviceInstanceName: Schema_optionalKey(ResourceName),
    componentName: Schema_optionalKey(ResourceName),
    deploymentStatus: DeploymentStatus,
    deploymentStatusMessage: Schema_optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    completedAt: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    lastAttemptedDeploymentId: Schema_optionalKey(DeploymentId),
    lastSucceededDeploymentId: Schema_optionalKey(DeploymentId),
    initialState: Schema_optionalKey(DeploymentState),
    targetState: Schema_optionalKey(DeploymentState),
  }).annotate({ identifier: "Deployment" }),
);

export type Deployment = typeof Deployment.Type;

export const CreateServiceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Service,
  }),
);

export type CreateServiceOutput = typeof CreateServiceOutput.Type;

export const DeleteServiceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    service: Schema_optionalKey(Service),
  }),
);

export type DeleteServiceOutput = typeof DeleteServiceOutput.Type;

export const GetServiceOutput = DeleteServiceOutput;

export type GetServiceOutput = typeof GetServiceOutput.Type;

export const UpdateServiceOutput = CreateServiceOutput;

export type UpdateServiceOutput = typeof UpdateServiceOutput.Type;

export const GetServiceInstanceSyncStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      latestSync: Schema_optionalKey(ResourceSyncAttempt),
      latestSuccessfulSync: Schema_optionalKey(ResourceSyncAttempt),
      desiredState: Schema_optionalKey(Revision),
    }),
  );

export type GetServiceInstanceSyncStatusOutput =
  typeof GetServiceInstanceSyncStatusOutput.Type;

export const GetTemplateSyncStatusOutput = GetServiceInstanceSyncStatusOutput;

export type GetTemplateSyncStatusOutput =
  typeof GetTemplateSyncStatusOutput.Type;

export const GetServiceSyncBlockerSummaryOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceSyncBlockerSummary: Schema_optionalKey(ServiceSyncBlockerSummary),
    }),
  );

export type GetServiceSyncBlockerSummaryOutput =
  typeof GetServiceSyncBlockerSummaryOutput.Type;

export const CreateEnvironmentTemplateVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(ClientToken),
      templateName: ResourceName,
      description: Schema_optionalKey(Description),
      majorVersion: Schema_optionalKey(TemplateVersionPart),
      source: TemplateVersionSourceInput,
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    }),
  );

export type CreateEnvironmentTemplateVersionInput =
  typeof CreateEnvironmentTemplateVersionInput.Type;

export const CreateServiceTemplateVersionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(ClientToken),
      templateName: ResourceName,
      description: Schema_optionalKey(Description),
      majorVersion: Schema_optionalKey(TemplateVersionPart),
      source: TemplateVersionSourceInput,
      compatibleEnvironmentTemplates: Schema_Array(
        CompatibleEnvironmentTemplateInput,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
      supportedComponentSources: Schema_optionalKey(
        Schema_Array(ServiceTemplateSupportedComponentSourceType),
      ),
    }),
  );

export type CreateServiceTemplateVersionInput =
  typeof CreateServiceTemplateVersionInput.Type;

export const DeleteDeploymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deployment: Schema_optionalKey(Deployment),
  }),
);

export type DeleteDeploymentOutput = typeof DeleteDeploymentOutput.Type;

export const GetDeploymentOutput = DeleteDeploymentOutput;

export type GetDeploymentOutput = typeof GetDeploymentOutput.Type;
