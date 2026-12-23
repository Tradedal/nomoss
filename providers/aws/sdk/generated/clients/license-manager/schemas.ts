// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Literal,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^lct-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9]{1,25}$", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: optionalKey(Schema_String),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const ResourceLimitExceededException = InvalidParameterValueException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const ValidationException = InvalidParameterValueException;

export type ValidationException = typeof ValidationException.Type;

export const AccessDeniedException = InvalidParameterValueException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const AuthorizationException = InvalidParameterValueException;

export type AuthorizationException = typeof AuthorizationException.Type;

export const RateLimitExceededException = InvalidParameterValueException;

export type RateLimitExceededException = typeof RateLimitExceededException.Type;

export const ServerInternalException = InvalidParameterValueException;

export type ServerInternalException = typeof ServerInternalException.Type;

export const CheckInLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseConsumptionToken: Schema_String,
    Beneficiary: optionalKey(Schema_String),
  }),
);

export type CheckInLicenseRequest = typeof CheckInLicenseRequest.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const RedirectException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Location: optionalKey(Schema_String),
    Message: optionalKey(Schema_String),
  }),
);

export type RedirectException = typeof RedirectException.Type;

export const EntitlementNotAllowedException = InvalidParameterValueException;

export type EntitlementNotAllowedException =
  typeof EntitlementNotAllowedException.Type;

export const NoEntitlementsAllowedException = InvalidParameterValueException;

export type NoEntitlementsAllowedException =
  typeof NoEntitlementsAllowedException.Type;

export const UnsupportedDigitalSignatureMethodException =
  InvalidParameterValueException;

export type UnsupportedDigitalSignatureMethodException =
  typeof UnsupportedDigitalSignatureMethodException.Type;

export const CreateLicenseAssetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseAssetGroupArn: Schema_String,
      Status: Schema_String,
    }),
);

export type CreateLicenseAssetGroupResponse =
  typeof CreateLicenseAssetGroupResponse.Type;

export const CreateLicenseAssetRulesetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseAssetRulesetArn: Schema_String,
    }),
  );

export type CreateLicenseAssetRulesetResponse =
  typeof CreateLicenseAssetRulesetResponse.Type;

export const CreateLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: optionalKey(Schema_String),
    }),
  );

export type CreateLicenseConfigurationResponse =
  typeof CreateLicenseConfigurationResponse.Type;

export const CreateLicenseManagerReportGeneratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseManagerReportGeneratorArn: optionalKey(Schema_String),
    }),
  );

export type CreateLicenseManagerReportGeneratorResponse =
  typeof CreateLicenseManagerReportGeneratorResponse.Type;

export const DeleteLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: Schema_String,
    }),
  );

export type DeleteLicenseConfigurationRequest =
  typeof DeleteLicenseConfigurationRequest.Type;

export const DeleteLicenseManagerReportGeneratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseManagerReportGeneratorArn: Schema_String,
    }),
  );

export type DeleteLicenseManagerReportGeneratorRequest =
  typeof DeleteLicenseManagerReportGeneratorRequest.Type;

export const DeleteTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenId: Schema_String,
  }),
);

export type DeleteTokenRequest = typeof DeleteTokenRequest.Type;

export const ExtendLicenseConsumptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseConsumptionToken: Schema_String,
      DryRun: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type ExtendLicenseConsumptionRequest =
  typeof ExtendLicenseConsumptionRequest.Type;

export const GetLicenseConfigurationRequest = DeleteLicenseConfigurationRequest;

export type GetLicenseConfigurationRequest =
  typeof GetLicenseConfigurationRequest.Type;

export const GetLicenseManagerReportGeneratorRequest =
  DeleteLicenseManagerReportGeneratorRequest;

export type GetLicenseManagerReportGeneratorRequest =
  typeof GetLicenseManagerReportGeneratorRequest.Type;

export const GetServiceSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetServiceSettingsRequest = typeof GetServiceSettingsRequest.Type;

export const ListAssetsForLicenseAssetGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseAssetGroupArn: Schema_String,
      AssetType: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAssetsForLicenseAssetGroupRequest =
  typeof ListAssetsForLicenseAssetGroupRequest.Type;

export const ListAssociationsForLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAssociationsForLicenseConfigurationRequest =
  typeof ListAssociationsForLicenseConfigurationRequest.Type;

export const FilterLimitExceededException = InvalidParameterValueException;

export type FilterLimitExceededException =
  typeof FilterLimitExceededException.Type;

export const ListFailuresForLicenseConfigurationOperationsRequest =
  ListAssociationsForLicenseConfigurationRequest;

export type ListFailuresForLicenseConfigurationOperationsRequest =
  typeof ListFailuresForLicenseConfigurationOperationsRequest.Type;

export const ListLicenseSpecificationsForResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListLicenseSpecificationsForResourceRequest =
  typeof ListLicenseSpecificationsForResourceRequest.Type;

export const FailedDependencyException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
    ErrorCode: optionalKey(Schema_String),
  }),
);

export type FailedDependencyException = typeof FailedDependencyException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateLicenseAssetGroupResponse = CreateLicenseAssetGroupResponse;

export type UpdateLicenseAssetGroupResponse =
  typeof UpdateLicenseAssetGroupResponse.Type;

export const UpdateLicenseAssetRulesetResponse =
  CreateLicenseAssetRulesetResponse;

export type UpdateLicenseAssetRulesetResponse =
  typeof UpdateLicenseAssetRulesetResponse.Type;

export const InvalidResourceStateException = InvalidParameterValueException;

export type InvalidResourceStateException =
  typeof InvalidResourceStateException.Type;

export const LicenseUsageException = InvalidParameterValueException;

export type LicenseUsageException = typeof LicenseUsageException.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const GrantStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_WORKFLOW"),
    Literal("PENDING_ACCEPT"),
    Literal("REJECTED"),
    Literal("ACTIVE"),
    Literal("FAILED_WORKFLOW"),
    Literal("DELETED"),
    Literal("PENDING_DELETE"),
    Literal("DISABLED"),
    Literal("WORKFLOW_COMPLETED"),
  ]).annotate({ identifier: "GrantStatus" }),
);

export type GrantStatus = typeof GrantStatus.Type;

export const DigitalSignatureMethod = /* @__PURE__ */ initializeSchema(() =>
  Literal("JWT_PS384").annotate({ identifier: "DigitalSignatureMethod" }),
);

export type DigitalSignatureMethod = typeof DigitalSignatureMethod.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = typeof Metadata.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const SignedToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(4096).annotate({ identifier: "SignedToken" }),
  ),
);

export type SignedToken = typeof SignedToken.Type;

export const ISO8601DateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50),
    schemaPattern_3.annotate({ identifier: "ISO8601DateTime" }),
  ),
);

export type ISO8601DateTime = typeof ISO8601DateTime.Type;

export const CheckoutType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PROVISIONAL"), Literal("PERPETUAL")]).annotate({
    identifier: "CheckoutType",
  }),
);

export type CheckoutType = typeof CheckoutType.Type;

export const AllowedOperation = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CreateGrant"),
    Literal("CheckoutLicense"),
    Literal("CheckoutBorrowLicense"),
    Literal("CheckInLicense"),
    Literal("ExtendConsumptionLicense"),
    Literal("ListPurchasedLicenses"),
    Literal("CreateToken"),
    Literal("ListReceivedLicenses"),
  ]).annotate({ identifier: "AllowedOperation" }),
);

export type AllowedOperation = typeof AllowedOperation.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const GrantType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("BuyerGrant"), Literal("DelegateGrant")]).annotate({
    identifier: "GrantType",
  }),
);

export type GrantType = typeof GrantType.Type;

export const StatusReasonMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(400),
    schemaPattern_4.annotate({ identifier: "StatusReasonMessage" }),
  ),
);

export type StatusReasonMessage = typeof StatusReasonMessage.Type;

export const Issuer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    SignKey: optionalKey(Schema_String),
  }).annotate({ identifier: "Issuer" }),
);

export type Issuer = typeof Issuer.Type;

export const LicenseStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("PENDING_AVAILABLE"),
    Literal("DEACTIVATED"),
    Literal("SUSPENDED"),
    Literal("EXPIRED"),
    Literal("PENDING_DELETE"),
    Literal("DELETED"),
  ]).annotate({ identifier: "LicenseStatus" }),
);

export type LicenseStatus = typeof LicenseStatus.Type;

export const LicenseAssetResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "LicenseAssetResourceName" }),
  ),
);

export type LicenseAssetResourceName = typeof LicenseAssetResourceName.Type;

export const LicenseAssetResourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024).annotate({
        identifier: "LicenseAssetResourceDescription",
      }),
    ),
);

export type LicenseAssetResourceDescription =
  typeof LicenseAssetResourceDescription.Type;

export const LicenseAssetGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UsageDimension: optionalKey(Schema_String),
    }).annotate({ identifier: "LicenseAssetGroupConfiguration" }),
);

export type LicenseAssetGroupConfiguration =
  typeof LicenseAssetGroupConfiguration.Type;

export const LicenseAssetGroupProperty = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "LicenseAssetGroupProperty" }),
);

export type LicenseAssetGroupProperty = typeof LicenseAssetGroupProperty.Type;

export const LicenseCountingType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("vCPU"),
    Literal("Instance"),
    Literal("Core"),
    Literal("Socket"),
  ]).annotate({ identifier: "LicenseCountingType" }),
);

export type LicenseCountingType = typeof LicenseCountingType.Type;

export const LicenseConversionTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50),
    schemaPattern_5.annotate({ identifier: "LicenseConversionTaskId" }),
  ),
);

export type LicenseConversionTaskId = typeof LicenseConversionTaskId.Type;

export const ReportGeneratorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "ReportGeneratorName" }),
  ),
);

export type ReportGeneratorName = typeof ReportGeneratorName.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("LicenseConfigurationSummaryReport"),
    Literal("LicenseConfigurationUsageReport"),
    Literal("LicenseAssetGroupUsageReport"),
  ]).annotate({ identifier: "ReportType" }),
);

export type ReportType = typeof ReportType.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(36).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const TokenType = /* @__PURE__ */ initializeSchema(() =>
  Literal("REFRESH_TOKEN").annotate({ identifier: "TokenType" }),
);

export type TokenType = typeof TokenType.Type;

export const TokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(4096),
    schemaPattern_2.annotate({ identifier: "TokenString" }),
  ),
);

export type TokenString = typeof TokenString.Type;

export const LicenseDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PENDING_DELETE"), Literal("DELETED")]).annotate({
    identifier: "LicenseDeletionStatus",
  }),
);

export type LicenseDeletionStatus = typeof LicenseDeletionStatus.Type;

export const LicenseAssetGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ACTIVE"), Literal("DISABLED"), Literal("DELETED")]).annotate({
    identifier: "LicenseAssetGroupStatus",
  }),
);

export type LicenseAssetGroupStatus = typeof LicenseAssetGroupStatus.Type;

export const AutomatedDiscoveryInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LastRunTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "AutomatedDiscoveryInformation" }),
);

export type AutomatedDiscoveryInformation =
  typeof AutomatedDiscoveryInformation.Type;

export const LicenseConversionTaskStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("IN_PROGRESS"),
      Literal("SUCCEEDED"),
      Literal("FAILED"),
    ]).annotate({ identifier: "LicenseConversionTaskStatus" }),
);

export type LicenseConversionTaskStatus =
  typeof LicenseConversionTaskStatus.Type;

export const OrganizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnableIntegration: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "OrganizationConfiguration" }),
);

export type OrganizationConfiguration = typeof OrganizationConfiguration.Type;

export const Asset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssetArn: optionalKey(Schema_String),
    LatestAssetDiscoveryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Asset" }),
);

export type Asset = typeof Asset.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Values: optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const LicenseSpecification = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseConfigurationArn: Schema_String,
    AmiAssociationScope: optionalKey(Schema_String),
  }).annotate({ identifier: "LicenseSpecification" }),
);

export type LicenseSpecification = typeof LicenseSpecification.Type;

export const LicenseConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("AVAILABLE"), Literal("DISABLED")]).annotate({
    identifier: "LicenseConfigurationStatus",
  }),
);

export type LicenseConfigurationStatus = typeof LicenseConfigurationStatus.Type;

export const EntitlementDataUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Count"),
    Literal("None"),
    Literal("Seconds"),
    Literal("Microseconds"),
    Literal("Milliseconds"),
    Literal("Bytes"),
    Literal("Kilobytes"),
    Literal("Megabytes"),
    Literal("Gigabytes"),
    Literal("Terabytes"),
    Literal("Bits"),
    Literal("Kilobits"),
    Literal("Megabits"),
    Literal("Gigabits"),
    Literal("Terabits"),
    Literal("Percent"),
    Literal("Bytes/Second"),
    Literal("Kilobytes/Second"),
    Literal("Megabytes/Second"),
    Literal("Gigabytes/Second"),
    Literal("Terabytes/Second"),
    Literal("Bits/Second"),
    Literal("Kilobits/Second"),
    Literal("Megabits/Second"),
    Literal("Gigabits/Second"),
    Literal("Terabits/Second"),
    Literal("Count/Second"),
  ]).annotate({ identifier: "EntitlementDataUnit" }),
);

export type EntitlementDataUnit = typeof EntitlementDataUnit.Type;

export const ActivationOverrideBehavior = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISTRIBUTED_GRANTS_ONLY"),
    Literal("ALL_GRANTS_PERMITTED_BY_ISSUER"),
  ]).annotate({ identifier: "ActivationOverrideBehavior" }),
);

export type ActivationOverrideBehavior = typeof ActivationOverrideBehavior.Type;

export const EntitlementUnit = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("Count"),
    Literal("None"),
    Literal("Seconds"),
    Literal("Microseconds"),
    Literal("Milliseconds"),
    Literal("Bytes"),
    Literal("Kilobytes"),
    Literal("Megabytes"),
    Literal("Gigabytes"),
    Literal("Terabytes"),
    Literal("Bits"),
    Literal("Kilobits"),
    Literal("Megabits"),
    Literal("Gigabits"),
    Literal("Terabits"),
    Literal("Percent"),
    Literal("Bytes/Second"),
    Literal("Kilobytes/Second"),
    Literal("Megabytes/Second"),
    Literal("Gigabytes/Second"),
    Literal("Terabytes/Second"),
    Literal("Bits/Second"),
    Literal("Kilobits/Second"),
    Literal("Megabits/Second"),
    Literal("Gigabits/Second"),
    Literal("Terabits/Second"),
    Literal("Count/Second"),
  ]).annotate({ identifier: "EntitlementUnit" }),
);

export type EntitlementUnit = typeof EntitlementUnit.Type;

export const RenewType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("None"), Literal("Weekly"), Literal("Monthly")]).annotate({
    identifier: "RenewType",
  }),
);

export type RenewType = typeof RenewType.Type;

export const ProvisionalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxTimeToLiveInMinutes: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
  }).annotate({ identifier: "ProvisionalConfiguration" }),
);

export type ProvisionalConfiguration = typeof ProvisionalConfiguration.Type;

export const BorrowConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AllowEarlyCheckIn: Schema_Boolean,
    MaxTimeToLiveInMinutes: Schema_Number.annotate({ format: "int32" }).check(
      isInt(),
    ),
  }).annotate({ identifier: "BorrowConfiguration" }),
);

export type BorrowConfiguration = typeof BorrowConfiguration.Type;

export const ProductInformationFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductInformationFilterName: Schema_String,
    ProductInformationFilterValue: optionalKey(Schema_Array(Schema_String)),
    ProductInformationFilterComparator: Schema_String,
  }).annotate({ identifier: "ProductInformationFilter" }),
);

export type ProductInformationFilter = typeof ProductInformationFilter.Type;

export const UsageOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(50).annotate({ identifier: "UsageOperation" }),
  ),
);

export type UsageOperation = typeof UsageOperation.Type;

export const ReportFrequencyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DAY"),
    Literal("WEEK"),
    Literal("MONTH"),
    Literal("ONE_TIME"),
  ]).annotate({ identifier: "ReportFrequencyType" }),
);

export type ReportFrequencyType = typeof ReportFrequencyType.Type;

export const IssuerDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    SignKey: optionalKey(Schema_String),
    KeyFingerprint: optionalKey(Schema_String),
  }).annotate({ identifier: "IssuerDetails" }),
);

export type IssuerDetails = typeof IssuerDetails.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EC2_INSTANCE"),
    Literal("EC2_HOST"),
    Literal("EC2_AMI"),
    Literal("RDS"),
    Literal("SYSTEMS_MANAGER_MANAGED_INSTANCE"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    bucket: optionalKey(Schema_String),
    keyPrefix: optionalKey(Schema_String),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const CrossAccountDiscoveryServiceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Message: optionalKey(Schema_String),
    }).annotate({ identifier: "CrossAccountDiscoveryServiceStatus" }),
  );

export type CrossAccountDiscoveryServiceStatus =
  typeof CrossAccountDiscoveryServiceStatus.Type;

export const InventoryFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("EQUALS"),
    Literal("NOT_EQUALS"),
    Literal("BEGINS_WITH"),
    Literal("CONTAINS"),
  ]).annotate({ identifier: "InventoryFilterCondition" }),
);

export type InventoryFilterCondition = typeof InventoryFilterCondition.Type;

export const ProductCodeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_6.annotate({ identifier: "ProductCodeId" }),
  ),
);

export type ProductCodeId = typeof ProductCodeId.Type;

export const ProductCodeType = /* @__PURE__ */ initializeSchema(() =>
  Literal("marketplace").annotate({ identifier: "ProductCodeType" }),
);

export type ProductCodeType = typeof ProductCodeType.Type;

export const ReceivedStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_WORKFLOW"),
    Literal("PENDING_ACCEPT"),
    Literal("REJECTED"),
    Literal("ACTIVE"),
    Literal("FAILED_WORKFLOW"),
    Literal("DELETED"),
    Literal("DISABLED"),
    Literal("WORKFLOW_COMPLETED"),
  ]).annotate({ identifier: "ReceivedStatus" }),
);

export type ReceivedStatus = typeof ReceivedStatus.Type;

export const MatchingRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyToMatch: Schema_String,
    Constraint: Schema_String,
    ValueToMatch: Schema_Array(Schema_String),
  }).annotate({ identifier: "MatchingRuleStatement" }),
);

export type MatchingRuleStatement = typeof MatchingRuleStatement.Type;

export const ScriptRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyToMatch: Schema_String,
    Script: Schema_String,
  }).annotate({ identifier: "ScriptRuleStatement" }),
);

export type ScriptRuleStatement = typeof ScriptRuleStatement.Type;

export const RegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(Schema_String),
  }).annotate({ identifier: "RegionStatus" }),
);

export type RegionStatus = typeof RegionStatus.Type;

export const AcceptGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantArn: Arn,
  }),
);

export type AcceptGrantRequest = typeof AcceptGrantRequest.Type;

export const DeleteLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: Arn,
    SourceVersion: Schema_String,
  }),
);

export type DeleteLicenseRequest = typeof DeleteLicenseRequest.Type;

export const DeleteLicenseAssetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseAssetGroupArn: Arn,
    }),
);

export type DeleteLicenseAssetGroupRequest =
  typeof DeleteLicenseAssetGroupRequest.Type;

export const DeleteLicenseAssetRulesetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseAssetRulesetArn: Arn,
    }),
  );

export type DeleteLicenseAssetRulesetRequest =
  typeof DeleteLicenseAssetRulesetRequest.Type;

export const GetGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantArn: Arn,
    Version: optionalKey(Schema_String),
  }),
);

export type GetGrantRequest = typeof GetGrantRequest.Type;

export const GetLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: Arn,
    Version: optionalKey(Schema_String),
  }),
);

export type GetLicenseRequest = typeof GetLicenseRequest.Type;

export const GetLicenseAssetGroupRequest = DeleteLicenseAssetGroupRequest;

export type GetLicenseAssetGroupRequest =
  typeof GetLicenseAssetGroupRequest.Type;

export const GetLicenseAssetRulesetRequest = DeleteLicenseAssetRulesetRequest;

export type GetLicenseAssetRulesetRequest =
  typeof GetLicenseAssetRulesetRequest.Type;

export const GetLicenseUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: Arn,
  }),
);

export type GetLicenseUsageRequest = typeof GetLicenseUsageRequest.Type;

export const ListLicenseVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: Arn,
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListLicenseVersionsRequest = typeof ListLicenseVersionsRequest.Type;

export const RejectGrantRequest = AcceptGrantRequest;

export type RejectGrantRequest = typeof RejectGrantRequest.Type;

export const ReportContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    licenseConfigurationArns: optionalKey(
      Schema_Array(Arn).annotate({ default: [] }),
    ),
    licenseAssetGroupArns: optionalKey(Schema_Array(Arn)),
    reportStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    reportEndDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReportContext" }),
);

export type ReportContext = typeof ReportContext.Type;

export const AcceptGrantResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantArn: optionalKey(Arn),
    Status: optionalKey(GrantStatus),
    Version: optionalKey(Schema_String),
  }),
);

export type AcceptGrantResponse = typeof AcceptGrantResponse.Type;

export const CreateGrantResponse = AcceptGrantResponse;

export type CreateGrantResponse = typeof CreateGrantResponse.Type;

export const CreateGrantVersionResponse = AcceptGrantResponse;

export type CreateGrantVersionResponse = typeof CreateGrantVersionResponse.Type;

export const DeleteGrantResponse = AcceptGrantResponse;

export type DeleteGrantResponse = typeof DeleteGrantResponse.Type;

export const RejectGrantResponse = AcceptGrantResponse;

export type RejectGrantResponse = typeof RejectGrantResponse.Type;

export const CreateTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: Arn,
    RoleArns: optionalKey(Schema_Array(Arn)),
    ExpirationInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    TokenProperties: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(3)),
    ),
    ClientToken: ClientToken,
  }),
);

export type CreateTokenRequest = typeof CreateTokenRequest.Type;

export const ExtendLicenseConsumptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConsumptionToken: optionalKey(Schema_String),
      Expiration: optionalKey(ISO8601DateTime),
    }),
  );

export type ExtendLicenseConsumptionResponse =
  typeof ExtendLicenseConsumptionResponse.Type;

export const DatetimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Begin: ISO8601DateTime,
    End: optionalKey(ISO8601DateTime),
  }).annotate({ identifier: "DatetimeRange" }),
);

export type DatetimeRange = typeof DatetimeRange.Type;

export const TokenData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenId: optionalKey(Schema_String),
    TokenType: optionalKey(Schema_String),
    LicenseArn: optionalKey(Schema_String),
    ExpirationTime: optionalKey(ISO8601DateTime),
    TokenProperties: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(3)),
    ),
    RoleArns: optionalKey(Schema_Array(Arn)),
    Status: optionalKey(Schema_String),
  }).annotate({ identifier: "TokenData" }),
);

export type TokenData = typeof TokenData.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantArn: Arn,
    StatusReason: optionalKey(StatusReasonMessage),
    Version: Schema_String,
  }),
);

export type DeleteGrantRequest = typeof DeleteGrantRequest.Type;

export const CreateLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: optionalKey(Arn),
    Status: optionalKey(LicenseStatus),
    Version: optionalKey(Schema_String),
  }),
);

export type CreateLicenseResponse = typeof CreateLicenseResponse.Type;

export const CreateLicenseVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseArn: optionalKey(Arn),
      Version: optionalKey(Schema_String),
      Status: optionalKey(LicenseStatus),
    }),
);

export type CreateLicenseVersionResponse =
  typeof CreateLicenseVersionResponse.Type;

export const CreateLicenseAssetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: LicenseAssetResourceName,
      Description: optionalKey(LicenseAssetResourceDescription),
      LicenseAssetGroupConfigurations: Schema_Array(
        LicenseAssetGroupConfiguration,
      ),
      AssociatedLicenseAssetRulesetARNs: Schema_Array(Arn),
      Properties: optionalKey(Schema_Array(LicenseAssetGroupProperty)),
      Tags: optionalKey(Schema_Array(Tag)),
      ClientToken: Schema_String,
    }),
);

export type CreateLicenseAssetGroupRequest =
  typeof CreateLicenseAssetGroupRequest.Type;

export const CreateLicenseConversionTaskForResourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConversionTaskId: optionalKey(LicenseConversionTaskId),
    }),
  );

export type CreateLicenseConversionTaskForResourceResponse =
  typeof CreateLicenseConversionTaskForResourceResponse.Type;

export const GetLicenseConversionTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseConversionTaskId: LicenseConversionTaskId,
    }),
);

export type GetLicenseConversionTaskRequest =
  typeof GetLicenseConversionTaskRequest.Type;

export const CreateTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenId: optionalKey(Schema_String),
    TokenType: optionalKey(TokenType),
    Token: optionalKey(TokenString),
  }),
);

export type CreateTokenResponse = typeof CreateTokenResponse.Type;

export const GetAccessTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Token: TokenString,
    TokenProperties: optionalKey(
      Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(3)),
    ),
  }),
);

export type GetAccessTokenRequest = typeof GetAccessTokenRequest.Type;

export const GetAccessTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessToken: optionalKey(TokenString),
  }),
);

export type GetAccessTokenResponse = typeof GetAccessTokenResponse.Type;

export const DeleteLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(LicenseDeletionStatus),
    DeletionDate: optionalKey(ISO8601DateTime),
  }),
);

export type DeleteLicenseResponse = typeof DeleteLicenseResponse.Type;

export const DeleteLicenseAssetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Status: LicenseAssetGroupStatus,
    }),
);

export type DeleteLicenseAssetGroupResponse =
  typeof DeleteLicenseAssetGroupResponse.Type;

export const UpdateLicenseAssetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: optionalKey(LicenseAssetResourceName),
      Description: optionalKey(LicenseAssetResourceDescription),
      LicenseAssetGroupConfigurations: optionalKey(
        Schema_Array(LicenseAssetGroupConfiguration),
      ),
      AssociatedLicenseAssetRulesetARNs: Schema_Array(Arn),
      Properties: optionalKey(Schema_Array(LicenseAssetGroupProperty)),
      LicenseAssetGroupArn: Arn,
      Status: optionalKey(LicenseAssetGroupStatus),
      ClientToken: Schema_String,
    }),
);

export type UpdateLicenseAssetGroupRequest =
  typeof UpdateLicenseAssetGroupRequest.Type;

export const LicenseAssetGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Description: optionalKey(Schema_String),
    LicenseAssetGroupConfigurations: optionalKey(
      Schema_Array(LicenseAssetGroupConfiguration),
    ),
    AssociatedLicenseAssetRulesetARNs: Schema_Array(Arn),
    Properties: optionalKey(Schema_Array(LicenseAssetGroupProperty)),
    LicenseAssetGroupArn: Arn,
    Status: LicenseAssetGroupStatus,
    StatusMessage: optionalKey(Schema_String),
    LatestUsageAnalysisTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestResourceDiscoveryTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LicenseAssetGroup" }),
);

export type LicenseAssetGroup = typeof LicenseAssetGroup.Type;

export const UpdateServiceSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3BucketArn: optionalKey(Schema_String),
      SnsTopicArn: optionalKey(Schema_String),
      OrganizationConfiguration: optionalKey(OrganizationConfiguration),
      EnableCrossAccountsDiscovery: optionalKey(Schema_Boolean),
      EnabledDiscoverySourceRegions: optionalKey(Schema_Array(Schema_String)),
    }),
);

export type UpdateServiceSettingsRequest =
  typeof UpdateServiceSettingsRequest.Type;

export const ListAssetsForLicenseAssetGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Assets: optionalKey(Schema_Array(Asset)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAssetsForLicenseAssetGroupResponse =
  typeof ListAssetsForLicenseAssetGroupResponse.Type;

export const ListDistributedGrantsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      GrantArns: optionalKey(Schema_Array(Arn)),
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListDistributedGrantsRequest =
  typeof ListDistributedGrantsRequest.Type;

export const ListLicenseAssetGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListLicenseAssetGroupsRequest =
  typeof ListLicenseAssetGroupsRequest.Type;

export const ListLicenseAssetRulesetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      ShowAWSManagedLicenseAssetRulesets: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListLicenseAssetRulesetsRequest =
  typeof ListLicenseAssetRulesetsRequest.Type;

export const ListLicenseConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArns: optionalKey(Schema_Array(Schema_String)),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }),
  );

export type ListLicenseConfigurationsRequest =
  typeof ListLicenseConfigurationsRequest.Type;

export const ListLicenseConfigurationsForOrganizationRequest =
  ListLicenseConfigurationsRequest;

export type ListLicenseConfigurationsForOrganizationRequest =
  typeof ListLicenseConfigurationsForOrganizationRequest.Type;

export const ListLicenseConversionTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Filters: optionalKey(Schema_Array(Filter)),
    }),
  );

export type ListLicenseConversionTasksRequest =
  typeof ListLicenseConversionTasksRequest.Type;

export const ListLicenseManagerReportGeneratorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListLicenseManagerReportGeneratorsRequest =
  typeof ListLicenseManagerReportGeneratorsRequest.Type;

export const ListLicensesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArns: optionalKey(Schema_Array(Arn)),
    Filters: optionalKey(Schema_Array(Filter)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListLicensesRequest = typeof ListLicensesRequest.Type;

export const ListReceivedGrantsRequest = ListDistributedGrantsRequest;

export type ListReceivedGrantsRequest = typeof ListReceivedGrantsRequest.Type;

export const ListReceivedGrantsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseArn: Arn,
      Filters: optionalKey(Schema_Array(Filter)),
      NextToken: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListReceivedGrantsForOrganizationRequest =
  typeof ListReceivedGrantsForOrganizationRequest.Type;

export const ListReceivedLicensesRequest = ListLicensesRequest;

export type ListReceivedLicensesRequest =
  typeof ListReceivedLicensesRequest.Type;

export const ListReceivedLicensesForOrganizationRequest =
  ListLicenseManagerReportGeneratorsRequest;

export type ListReceivedLicensesForOrganizationRequest =
  typeof ListReceivedLicensesForOrganizationRequest.Type;

export const ListTokensRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TokenIds: optionalKey(Schema_Array(Schema_String)),
    Filters: optionalKey(Schema_Array(Filter)),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTokensRequest = typeof ListTokensRequest.Type;

export const ListUsageForLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: Schema_String,
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(Filter)),
    }),
  );

export type ListUsageForLicenseConfigurationRequest =
  typeof ListUsageForLicenseConfigurationRequest.Type;

export const ListLicenseSpecificationsForResourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseSpecifications: optionalKey(Schema_Array(LicenseSpecification)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListLicenseSpecificationsForResourceResponse =
  typeof ListLicenseSpecificationsForResourceResponse.Type;

export const UpdateLicenseSpecificationsForResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: Schema_String,
      AddLicenseSpecifications: optionalKey(Schema_Array(LicenseSpecification)),
      RemoveLicenseSpecifications: optionalKey(
        Schema_Array(LicenseSpecification),
      ),
    }),
  );

export type UpdateLicenseSpecificationsForResourceRequest =
  typeof UpdateLicenseSpecificationsForResourceRequest.Type;

export const EntitlementData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Value: optionalKey(Schema_String),
    Unit: EntitlementDataUnit,
  }).annotate({ identifier: "EntitlementData" }),
);

export type EntitlementData = typeof EntitlementData.Type;

export const EntitlementUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    ConsumedValue: Schema_String,
    MaxCount: optionalKey(Schema_String),
    Unit: EntitlementDataUnit,
  }).annotate({ identifier: "EntitlementUsage" }),
);

export type EntitlementUsage = typeof EntitlementUsage.Type;

export const Options = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ActivationOverrideBehavior: optionalKey(ActivationOverrideBehavior),
    DesiredStatus: optionalKey(GrantStatus),
  }).annotate({ identifier: "Options" }),
);

export type Options = typeof Options.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Value: optionalKey(Schema_String),
    MaxCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    Overage: optionalKey(Schema_Boolean),
    Unit: EntitlementUnit,
    AllowCheckIn: optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const ConsumptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RenewType: optionalKey(RenewType),
    ProvisionalConfiguration: optionalKey(ProvisionalConfiguration),
    BorrowConfiguration: optionalKey(BorrowConfiguration),
  }).annotate({ identifier: "ConsumptionConfiguration" }),
);

export type ConsumptionConfiguration = typeof ConsumptionConfiguration.Type;

export const ProductInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: Schema_String,
    ProductInformationFilterList: Schema_Array(ProductInformationFilter),
  }).annotate({ identifier: "ProductInformation" }),
);

export type ProductInformation = typeof ProductInformation.Type;

export const ReportFrequency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    period: optionalKey(ReportFrequencyType),
  }).annotate({ identifier: "ReportFrequency" }),
);

export type ReportFrequency = typeof ReportFrequency.Type;

export const ConsumedLicenseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ResourceType),
    ConsumedLicenses: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "ConsumedLicenseSummary" }),
);

export type ConsumedLicenseSummary = typeof ConsumedLicenseSummary.Type;

export const ManagedResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceType: optionalKey(ResourceType),
    AssociationCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "ManagedResourceSummary" }),
);

export type ManagedResourceSummary = typeof ManagedResourceSummary.Type;

export const LicenseConfigurationAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: optionalKey(Schema_String),
      ResourceType: optionalKey(ResourceType),
      ResourceOwnerId: optionalKey(Schema_String),
      AssociationTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AmiAssociationScope: optionalKey(Schema_String),
    }).annotate({ identifier: "LicenseConfigurationAssociation" }),
);

export type LicenseConfigurationAssociation =
  typeof LicenseConfigurationAssociation.Type;

export const LicenseOperationFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(Schema_String),
    ResourceType: optionalKey(ResourceType),
    ErrorMessage: optionalKey(Schema_String),
    FailureTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperationName: optionalKey(Schema_String),
    ResourceOwnerId: optionalKey(Schema_String),
    OperationRequestedBy: optionalKey(Schema_String),
    MetadataList: optionalKey(Schema_Array(Metadata)),
  }).annotate({ identifier: "LicenseOperationFailure" }),
);

export type LicenseOperationFailure = typeof LicenseOperationFailure.Type;

export const ResourceInventory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceId: optionalKey(Schema_String),
    ResourceType: optionalKey(ResourceType),
    ResourceArn: optionalKey(Schema_String),
    Platform: optionalKey(Schema_String),
    PlatformVersion: optionalKey(Schema_String),
    ResourceOwningAccountId: optionalKey(Schema_String),
    MarketplaceProductCodes: optionalKey(Schema_Array(Schema_String)),
    UsageOperation: optionalKey(Schema_String),
    AmiId: optionalKey(Schema_String),
    HostId: optionalKey(Schema_String),
    Region: optionalKey(Schema_String),
    InstanceType: optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceInventory" }),
);

export type ResourceInventory = typeof ResourceInventory.Type;

export const LicenseConfigurationUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: optionalKey(Schema_String),
    ResourceType: optionalKey(ResourceType),
    ResourceStatus: optionalKey(Schema_String),
    ResourceOwnerId: optionalKey(Schema_String),
    AssociationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ConsumedLicenses: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "LicenseConfigurationUsage" }),
);

export type LicenseConfigurationUsage = typeof LicenseConfigurationUsage.Type;

export const InventoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Condition: InventoryFilterCondition,
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "InventoryFilter" }),
);

export type InventoryFilter = typeof InventoryFilter.Type;

export const ProductCodeListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductCodeId: ProductCodeId,
    ProductCodeType: ProductCodeType,
  }).annotate({ identifier: "ProductCodeListItem" }),
);

export type ProductCodeListItem = typeof ProductCodeListItem.Type;

export const ReceivedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReceivedStatus: optionalKey(ReceivedStatus),
    ReceivedStatusReason: optionalKey(StatusReasonMessage),
    AllowedOperations: optionalKey(
      Schema_Array(AllowedOperation).check(isMinLength(1), isMaxLength(8)),
    ),
    GrantType: optionalKey(GrantType),
  }).annotate({ identifier: "ReceivedMetadata" }),
);

export type ReceivedMetadata = typeof ReceivedMetadata.Type;

export const AndRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchingRuleStatements: optionalKey(Schema_Array(MatchingRuleStatement)),
    ScriptRuleStatements: optionalKey(Schema_Array(ScriptRuleStatement)),
  }).annotate({ identifier: "AndRuleStatement" }),
);

export type AndRuleStatement = typeof AndRuleStatement.Type;

export const OrRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MatchingRuleStatements: optionalKey(Schema_Array(MatchingRuleStatement)),
    ScriptRuleStatements: optionalKey(Schema_Array(ScriptRuleStatement)),
  }).annotate({ identifier: "OrRuleStatement" }),
);

export type OrRuleStatement = typeof OrRuleStatement.Type;

export const RegionStatusMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionStatus).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "RegionStatusMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionStatusMap = typeof RegionStatusMap.Type;

export const ListTokensResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tokens: optionalKey(Schema_Array(TokenData)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type ListTokensResponse = typeof ListTokensResponse.Type;

export const GetLicenseAssetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseAssetGroup: LicenseAssetGroup,
    }),
);

export type GetLicenseAssetGroupResponse =
  typeof GetLicenseAssetGroupResponse.Type;

export const ListLicenseAssetGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseAssetGroups: optionalKey(Schema_Array(LicenseAssetGroup)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListLicenseAssetGroupsResponse =
  typeof ListLicenseAssetGroupsResponse.Type;

export const CheckoutBorrowLicenseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseArn: Arn,
      Entitlements: Schema_Array(EntitlementData),
      DigitalSignatureMethod: DigitalSignatureMethod,
      NodeId: optionalKey(Schema_String),
      CheckoutMetadata: optionalKey(Schema_Array(Metadata)),
      ClientToken: ClientToken,
    }),
);

export type CheckoutBorrowLicenseRequest =
  typeof CheckoutBorrowLicenseRequest.Type;

export const CheckoutBorrowLicenseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseArn: optionalKey(Arn),
      LicenseConsumptionToken: optionalKey(Schema_String),
      EntitlementsAllowed: optionalKey(Schema_Array(EntitlementData)),
      NodeId: optionalKey(Schema_String),
      SignedToken: optionalKey(SignedToken),
      IssuedAt: optionalKey(ISO8601DateTime),
      Expiration: optionalKey(ISO8601DateTime),
      CheckoutMetadata: optionalKey(Schema_Array(Metadata)),
    }),
);

export type CheckoutBorrowLicenseResponse =
  typeof CheckoutBorrowLicenseResponse.Type;

export const CheckoutLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductSKU: Schema_String,
    CheckoutType: CheckoutType,
    KeyFingerprint: Schema_String,
    Entitlements: Schema_Array(EntitlementData),
    ClientToken: ClientToken,
    Beneficiary: optionalKey(Schema_String),
    NodeId: optionalKey(Schema_String),
  }),
);

export type CheckoutLicenseRequest = typeof CheckoutLicenseRequest.Type;

export const CheckoutLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CheckoutType: optionalKey(CheckoutType),
    LicenseConsumptionToken: optionalKey(Schema_String),
    EntitlementsAllowed: optionalKey(Schema_Array(EntitlementData)),
    SignedToken: optionalKey(SignedToken),
    NodeId: optionalKey(Schema_String),
    IssuedAt: optionalKey(ISO8601DateTime),
    Expiration: optionalKey(ISO8601DateTime),
    LicenseArn: optionalKey(Schema_String),
  }),
);

export type CheckoutLicenseResponse = typeof CheckoutLicenseResponse.Type;

export const LicenseUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntitlementUsages: optionalKey(Schema_Array(EntitlementUsage)),
  }).annotate({ identifier: "LicenseUsage" }),
);

export type LicenseUsage = typeof LicenseUsage.Type;

export const CreateGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: ClientToken,
    GrantName: Schema_String,
    LicenseArn: Arn,
    Principals: Schema_Array(Arn).check(isMinLength(1), isMaxLength(1)),
    HomeRegion: Schema_String,
    AllowedOperations: Schema_Array(AllowedOperation).check(
      isMinLength(1),
      isMaxLength(8),
    ),
    Tags: optionalKey(Schema_Array(Tag)),
    GrantType: optionalKey(GrantType),
    Options: optionalKey(Options),
  }),
);

export type CreateGrantRequest = typeof CreateGrantRequest.Type;

export const CreateGrantVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: ClientToken,
    GrantArn: Arn,
    GrantName: optionalKey(Schema_String),
    AllowedOperations: optionalKey(
      Schema_Array(AllowedOperation).check(isMinLength(1), isMaxLength(8)),
    ),
    Status: optionalKey(GrantStatus),
    StatusReason: optionalKey(StatusReasonMessage),
    SourceVersion: optionalKey(Schema_String),
    Options: optionalKey(Options),
  }),
);

export type CreateGrantVersionRequest = typeof CreateGrantVersionRequest.Type;

export const Grant = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GrantArn: Arn,
    GrantName: Schema_String,
    ParentArn: Arn,
    LicenseArn: Arn,
    GranteePrincipalArn: Arn,
    HomeRegion: Schema_String,
    GrantStatus: GrantStatus,
    StatusReason: optionalKey(StatusReasonMessage),
    Version: Schema_String,
    GrantedOperations: Schema_Array(AllowedOperation).check(
      isMinLength(1),
      isMaxLength(8),
    ),
    Options: optionalKey(Options),
    GrantType: optionalKey(GrantType),
  }).annotate({ identifier: "Grant" }),
);

export type Grant = typeof Grant.Type;

export const CreateLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseName: Schema_String,
    ProductName: Schema_String,
    ProductSKU: Schema_String,
    Issuer: Issuer,
    HomeRegion: Schema_String,
    Validity: DatetimeRange,
    Entitlements: Schema_Array(Entitlement),
    Beneficiary: Schema_String,
    ConsumptionConfiguration: ConsumptionConfiguration,
    LicenseMetadata: optionalKey(Schema_Array(Metadata)),
    ClientToken: ClientToken,
    Tags: optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateLicenseRequest = typeof CreateLicenseRequest.Type;

export const CreateLicenseVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseArn: Arn,
      LicenseName: Schema_String,
      ProductName: Schema_String,
      Issuer: Issuer,
      HomeRegion: Schema_String,
      Validity: DatetimeRange,
      LicenseMetadata: optionalKey(Schema_Array(Metadata)),
      Entitlements: Schema_Array(Entitlement),
      ConsumptionConfiguration: ConsumptionConfiguration,
      Status: LicenseStatus,
      ClientToken: ClientToken,
      SourceVersion: optionalKey(Schema_String),
      ResetUsage: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type CreateLicenseVersionRequest =
  typeof CreateLicenseVersionRequest.Type;

export const License = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: optionalKey(Arn),
    LicenseName: optionalKey(Schema_String),
    ProductName: optionalKey(Schema_String),
    ProductSKU: optionalKey(Schema_String),
    Issuer: optionalKey(IssuerDetails),
    HomeRegion: optionalKey(Schema_String),
    Status: optionalKey(LicenseStatus),
    Validity: optionalKey(DatetimeRange),
    Beneficiary: optionalKey(Schema_String),
    Entitlements: optionalKey(Schema_Array(Entitlement)),
    ConsumptionConfiguration: optionalKey(ConsumptionConfiguration),
    LicenseMetadata: optionalKey(Schema_Array(Metadata)),
    CreateTime: optionalKey(ISO8601DateTime),
    Version: optionalKey(Schema_String),
  }).annotate({ identifier: "License" }),
);

export type License = typeof License.Type;

export const CreateLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: Schema_String,
      Description: optionalKey(Schema_String),
      LicenseCountingType: LicenseCountingType,
      LicenseCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      LicenseCountHardLimit: optionalKey(Schema_Boolean),
      LicenseRules: optionalKey(Schema_Array(Schema_String)),
      Tags: optionalKey(Schema_Array(Tag)),
      DisassociateWhenNotFound: optionalKey(Schema_Boolean),
      ProductInformationList: optionalKey(Schema_Array(ProductInformation)),
      LicenseExpiry: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
  );

export type CreateLicenseConfigurationRequest =
  typeof CreateLicenseConfigurationRequest.Type;

export const UpdateLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationArn: Schema_String,
      LicenseConfigurationStatus: optionalKey(LicenseConfigurationStatus),
      LicenseRules: optionalKey(Schema_Array(Schema_String)),
      LicenseCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      LicenseCountHardLimit: optionalKey(Schema_Boolean),
      Name: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      ProductInformationList: optionalKey(Schema_Array(ProductInformation)),
      DisassociateWhenNotFound: optionalKey(Schema_Boolean),
      LicenseExpiry: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
  );

export type UpdateLicenseConfigurationRequest =
  typeof UpdateLicenseConfigurationRequest.Type;

export const CreateLicenseManagerReportGeneratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportGeneratorName: ReportGeneratorName,
      Type: Schema_Array(ReportType),
      ReportContext: ReportContext,
      ReportFrequency: ReportFrequency,
      ClientToken: ClientRequestToken,
      Description: optionalKey(Schema_String),
      Tags: optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateLicenseManagerReportGeneratorRequest =
  typeof CreateLicenseManagerReportGeneratorRequest.Type;

export const UpdateLicenseManagerReportGeneratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseManagerReportGeneratorArn: Schema_String,
      ReportGeneratorName: ReportGeneratorName,
      Type: Schema_Array(ReportType),
      ReportContext: ReportContext,
      ReportFrequency: ReportFrequency,
      ClientToken: ClientRequestToken,
      Description: optionalKey(Schema_String),
    }),
  );

export type UpdateLicenseManagerReportGeneratorRequest =
  typeof UpdateLicenseManagerReportGeneratorRequest.Type;

export const ReportGenerator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportGeneratorName: optionalKey(Schema_String),
    ReportType: optionalKey(Schema_Array(ReportType)),
    ReportContext: optionalKey(ReportContext),
    ReportFrequency: optionalKey(ReportFrequency),
    LicenseManagerReportGeneratorArn: optionalKey(Schema_String),
    LastRunStatus: optionalKey(Schema_String),
    LastRunFailureReason: optionalKey(Schema_String),
    LastReportGenerationTime: optionalKey(Schema_String),
    ReportCreatorAccount: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    S3Location: optionalKey(S3Location),
    CreateTime: optionalKey(Schema_String),
    Tags: optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ReportGenerator" }),
);

export type ReportGenerator = typeof ReportGenerator.Type;

export const GetLicenseConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseConfigurationId: optionalKey(Schema_String),
      LicenseConfigurationArn: optionalKey(Schema_String),
      Name: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      LicenseCountingType: optionalKey(LicenseCountingType),
      LicenseRules: optionalKey(Schema_Array(Schema_String)),
      LicenseCount: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      LicenseCountHardLimit: optionalKey(Schema_Boolean),
      ConsumedLicenses: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
      Status: optionalKey(Schema_String),
      OwnerAccountId: optionalKey(Schema_String),
      ConsumedLicenseSummaryList: optionalKey(
        Schema_Array(ConsumedLicenseSummary),
      ),
      ManagedResourceSummaryList: optionalKey(
        Schema_Array(ManagedResourceSummary),
      ),
      Tags: optionalKey(Schema_Array(Tag)),
      ProductInformationList: optionalKey(Schema_Array(ProductInformation)),
      AutomatedDiscoveryInformation: optionalKey(AutomatedDiscoveryInformation),
      DisassociateWhenNotFound: optionalKey(Schema_Boolean),
      LicenseExpiry: optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(isInt()),
      ),
    }),
);

export type GetLicenseConfigurationResponse =
  typeof GetLicenseConfigurationResponse.Type;

export const LicenseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseConfigurationId: optionalKey(Schema_String),
    LicenseConfigurationArn: optionalKey(Schema_String),
    Name: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    LicenseCountingType: optionalKey(LicenseCountingType),
    LicenseRules: optionalKey(Schema_Array(Schema_String)),
    LicenseCount: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    LicenseCountHardLimit: optionalKey(Schema_Boolean),
    DisassociateWhenNotFound: optionalKey(Schema_Boolean),
    ConsumedLicenses: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
    Status: optionalKey(Schema_String),
    OwnerAccountId: optionalKey(Schema_String),
    ConsumedLicenseSummaryList: optionalKey(
      Schema_Array(ConsumedLicenseSummary),
    ),
    ManagedResourceSummaryList: optionalKey(
      Schema_Array(ManagedResourceSummary),
    ),
    ProductInformationList: optionalKey(Schema_Array(ProductInformation)),
    AutomatedDiscoveryInformation: optionalKey(AutomatedDiscoveryInformation),
    LicenseExpiry: optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(isInt()),
    ),
  }).annotate({ identifier: "LicenseConfiguration" }),
);

export type LicenseConfiguration = typeof LicenseConfiguration.Type;

export const ListAssociationsForLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationAssociations: optionalKey(
        Schema_Array(LicenseConfigurationAssociation),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListAssociationsForLicenseConfigurationResponse =
  typeof ListAssociationsForLicenseConfigurationResponse.Type;

export const ListFailuresForLicenseConfigurationOperationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseOperationFailureList: optionalKey(
        Schema_Array(LicenseOperationFailure),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListFailuresForLicenseConfigurationOperationsResponse =
  typeof ListFailuresForLicenseConfigurationOperationsResponse.Type;

export const ListResourceInventoryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceInventoryList: optionalKey(Schema_Array(ResourceInventory)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListResourceInventoryResponse =
  typeof ListResourceInventoryResponse.Type;

export const ListUsageForLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurationUsageList: optionalKey(
        Schema_Array(LicenseConfigurationUsage),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListUsageForLicenseConfigurationResponse =
  typeof ListUsageForLicenseConfigurationResponse.Type;

export const ListResourceInventoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
      Filters: optionalKey(Schema_Array(InventoryFilter)),
    }),
);

export type ListResourceInventoryRequest =
  typeof ListResourceInventoryRequest.Type;

export const LicenseConversionContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UsageOperation: optionalKey(UsageOperation),
    ProductCodes: optionalKey(Schema_Array(ProductCodeListItem)),
  }).annotate({ identifier: "LicenseConversionContext" }),
);

export type LicenseConversionContext = typeof LicenseConversionContext.Type;

export const GrantedLicense = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseArn: optionalKey(Arn),
    LicenseName: optionalKey(Schema_String),
    ProductName: optionalKey(Schema_String),
    ProductSKU: optionalKey(Schema_String),
    Issuer: optionalKey(IssuerDetails),
    HomeRegion: optionalKey(Schema_String),
    Status: optionalKey(LicenseStatus),
    Validity: optionalKey(DatetimeRange),
    Beneficiary: optionalKey(Schema_String),
    Entitlements: optionalKey(Schema_Array(Entitlement)),
    ConsumptionConfiguration: optionalKey(ConsumptionConfiguration),
    LicenseMetadata: optionalKey(Schema_Array(Metadata)),
    CreateTime: optionalKey(ISO8601DateTime),
    Version: optionalKey(Schema_String),
    ReceivedMetadata: optionalKey(ReceivedMetadata),
  }).annotate({ identifier: "GrantedLicense" }),
);

export type GrantedLicense = typeof GrantedLicense.Type;

export const LicenseConfigurationRuleStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AndRuleStatement: optionalKey(AndRuleStatement),
      OrRuleStatement: optionalKey(OrRuleStatement),
      MatchingRuleStatement: optionalKey(MatchingRuleStatement),
    }).annotate({ identifier: "LicenseConfigurationRuleStatement" }),
  );

export type LicenseConfigurationRuleStatement =
  typeof LicenseConfigurationRuleStatement.Type;

export const LicenseRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AndRuleStatement: optionalKey(AndRuleStatement),
    OrRuleStatement: optionalKey(OrRuleStatement),
    MatchingRuleStatement: optionalKey(MatchingRuleStatement),
  }).annotate({ identifier: "LicenseRuleStatement" }),
);

export type LicenseRuleStatement = typeof LicenseRuleStatement.Type;

export const InstanceRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AndRuleStatement: optionalKey(AndRuleStatement),
    OrRuleStatement: optionalKey(OrRuleStatement),
    MatchingRuleStatement: optionalKey(MatchingRuleStatement),
    ScriptRuleStatement: optionalKey(ScriptRuleStatement),
  }).annotate({ identifier: "InstanceRuleStatement" }),
);

export type InstanceRuleStatement = typeof InstanceRuleStatement.Type;

export const CrossRegionDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(RegionStatusMap),
  }).annotate({ identifier: "CrossRegionDiscoveryStatus" }),
);

export type CrossRegionDiscoveryStatus = typeof CrossRegionDiscoveryStatus.Type;

export const GetLicenseUsageResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseUsage: optionalKey(LicenseUsage),
  }),
);

export type GetLicenseUsageResponse = typeof GetLicenseUsageResponse.Type;

export const GetGrantResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Grant: optionalKey(Grant),
  }),
);

export type GetGrantResponse = typeof GetGrantResponse.Type;

export const ListDistributedGrantsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Grants: optionalKey(Schema_Array(Grant)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListDistributedGrantsResponse =
  typeof ListDistributedGrantsResponse.Type;

export const ListReceivedGrantsResponse = ListDistributedGrantsResponse;

export type ListReceivedGrantsResponse = typeof ListReceivedGrantsResponse.Type;

export const ListReceivedGrantsForOrganizationResponse =
  ListDistributedGrantsResponse;

export type ListReceivedGrantsForOrganizationResponse =
  typeof ListReceivedGrantsForOrganizationResponse.Type;

export const GetLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    License: optionalKey(License),
  }),
);

export type GetLicenseResponse = typeof GetLicenseResponse.Type;

export const ListLicenseVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Licenses: optionalKey(Schema_Array(License)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListLicenseVersionsResponse =
  typeof ListLicenseVersionsResponse.Type;

export const ListLicensesResponse = ListLicenseVersionsResponse;

export type ListLicensesResponse = typeof ListLicensesResponse.Type;

export const GetLicenseManagerReportGeneratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportGenerator: optionalKey(ReportGenerator),
    }),
  );

export type GetLicenseManagerReportGeneratorResponse =
  typeof GetLicenseManagerReportGeneratorResponse.Type;

export const ListLicenseManagerReportGeneratorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReportGenerators: optionalKey(Schema_Array(ReportGenerator)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListLicenseManagerReportGeneratorsResponse =
  typeof ListLicenseManagerReportGeneratorsResponse.Type;

export const ListLicenseConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConfigurations: optionalKey(Schema_Array(LicenseConfiguration)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListLicenseConfigurationsResponse =
  typeof ListLicenseConfigurationsResponse.Type;

export const ListLicenseConfigurationsForOrganizationResponse =
  ListLicenseConfigurationsResponse;

export type ListLicenseConfigurationsForOrganizationResponse =
  typeof ListLicenseConfigurationsForOrganizationResponse.Type;

export const CreateLicenseConversionTaskForResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: Arn,
      SourceLicenseContext: LicenseConversionContext,
      DestinationLicenseContext: LicenseConversionContext,
    }),
  );

export type CreateLicenseConversionTaskForResourceRequest =
  typeof CreateLicenseConversionTaskForResourceRequest.Type;

export const GetLicenseConversionTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConversionTaskId: optionalKey(LicenseConversionTaskId),
      ResourceArn: optionalKey(Schema_String),
      SourceLicenseContext: optionalKey(LicenseConversionContext),
      DestinationLicenseContext: optionalKey(LicenseConversionContext),
      StatusMessage: optionalKey(Schema_String),
      Status: optionalKey(LicenseConversionTaskStatus),
      StartTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LicenseConversionTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetLicenseConversionTaskResponse =
  typeof GetLicenseConversionTaskResponse.Type;

export const LicenseConversionTask = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseConversionTaskId: optionalKey(LicenseConversionTaskId),
    ResourceArn: optionalKey(Schema_String),
    SourceLicenseContext: optionalKey(LicenseConversionContext),
    DestinationLicenseContext: optionalKey(LicenseConversionContext),
    Status: optionalKey(LicenseConversionTaskStatus),
    StatusMessage: optionalKey(Schema_String),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LicenseConversionTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LicenseConversionTask" }),
);

export type LicenseConversionTask = typeof LicenseConversionTask.Type;

export const ListReceivedLicensesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Licenses: optionalKey(Schema_Array(GrantedLicense)),
      NextToken: optionalKey(Schema_String),
    }),
);

export type ListReceivedLicensesResponse =
  typeof ListReceivedLicensesResponse.Type;

export const ListReceivedLicensesForOrganizationResponse =
  ListReceivedLicensesResponse;

export type ListReceivedLicensesForOrganizationResponse =
  typeof ListReceivedLicensesForOrganizationResponse.Type;

export const RuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LicenseConfigurationRuleStatement: optionalKey(
      LicenseConfigurationRuleStatement,
    ),
    LicenseRuleStatement: optionalKey(LicenseRuleStatement),
    InstanceRuleStatement: optionalKey(InstanceRuleStatement),
  }).annotate({ identifier: "RuleStatement" }),
);

export type RuleStatement = typeof RuleStatement.Type;

export const ServiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CrossAccountDiscovery: optionalKey(CrossAccountDiscoveryServiceStatus),
    CrossRegionDiscovery: optionalKey(CrossRegionDiscoveryStatus),
  }).annotate({ identifier: "ServiceStatus" }),
);

export type ServiceStatus = typeof ServiceStatus.Type;

export const ListLicenseConversionTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseConversionTasks: optionalKey(Schema_Array(LicenseConversionTask)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListLicenseConversionTasksResponse =
  typeof ListLicenseConversionTasksResponse.Type;

export const LicenseAssetRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RuleStatement: RuleStatement,
  }).annotate({ identifier: "LicenseAssetRule" }),
);

export type LicenseAssetRule = typeof LicenseAssetRule.Type;

export const GetServiceSettingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3BucketArn: optionalKey(Schema_String),
    SnsTopicArn: optionalKey(Schema_String),
    OrganizationConfiguration: optionalKey(OrganizationConfiguration),
    EnableCrossAccountsDiscovery: optionalKey(Schema_Boolean),
    LicenseManagerResourceShareArn: optionalKey(Schema_String),
    CrossRegionDiscoveryHomeRegion: optionalKey(Schema_String),
    CrossRegionDiscoverySourceRegions: optionalKey(Schema_Array(Schema_String)),
    ServiceStatus: optionalKey(ServiceStatus),
  }),
);

export type GetServiceSettingsResponse = typeof GetServiceSettingsResponse.Type;

export const CreateLicenseAssetRulesetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: LicenseAssetResourceName,
      Description: optionalKey(LicenseAssetResourceDescription),
      Rules: Schema_Array(LicenseAssetRule),
      Tags: optionalKey(Schema_Array(Tag)),
      ClientToken: Schema_String,
    }),
  );

export type CreateLicenseAssetRulesetRequest =
  typeof CreateLicenseAssetRulesetRequest.Type;

export const UpdateLicenseAssetRulesetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: optionalKey(LicenseAssetResourceName),
      Description: optionalKey(LicenseAssetResourceDescription),
      Rules: Schema_Array(LicenseAssetRule),
      LicenseAssetRulesetArn: Arn,
      ClientToken: Schema_String,
    }),
  );

export type UpdateLicenseAssetRulesetRequest =
  typeof UpdateLicenseAssetRulesetRequest.Type;

export const LicenseAssetRuleset = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String,
    Description: optionalKey(Schema_String),
    Rules: Schema_Array(LicenseAssetRule),
    LicenseAssetRulesetArn: Arn,
  }).annotate({ identifier: "LicenseAssetRuleset" }),
);

export type LicenseAssetRuleset = typeof LicenseAssetRuleset.Type;

export const GetLicenseAssetRulesetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LicenseAssetRuleset: LicenseAssetRuleset,
    }),
);

export type GetLicenseAssetRulesetResponse =
  typeof GetLicenseAssetRulesetResponse.Type;

export const ListLicenseAssetRulesetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LicenseAssetRulesets: optionalKey(Schema_Array(LicenseAssetRuleset)),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type ListLicenseAssetRulesetsResponse =
  typeof ListLicenseAssetRulesetsResponse.Type;
