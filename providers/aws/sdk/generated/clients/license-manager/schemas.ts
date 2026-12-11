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
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
  Never as Schema_Never,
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
      "^arn:aws[a-zA-Z-]*:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(-?(?:[1-9][0-9]*)?[0-9]{4})-(1[0-2]|0[1-9])-(3[0-1]|0[1-9]|[1-2][0-9])T(2[0-3]|[0-1][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?(Z|[+-](?:2[ 0-3]|[0-1][0-9]):[0-5][0-9])+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^lct-[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]{1,25}$", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    LicenseConsumptionToken: Schema_String,
    Beneficiary: Schema_optionalKey(Schema_String),
  }),
);

export type CheckInLicenseRequest = typeof CheckInLicenseRequest.Type;

export const ResourceNotFoundException = InvalidParameterValueException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = InvalidParameterValueException;

export type ConflictException = typeof ConflictException.Type;

export const RedirectException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_optionalKey(Schema_String),
    Message: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      LicenseAssetGroupArn: Schema_String,
      Status: Schema_String,
    }),
);

export type CreateLicenseAssetGroupResponse =
  typeof CreateLicenseAssetGroupResponse.Type;

export const CreateLicenseAssetRulesetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseAssetRulesetArn: Schema_String,
    }),
  );

export type CreateLicenseAssetRulesetResponse =
  typeof CreateLicenseAssetRulesetResponse.Type;

export const CreateLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_optionalKey(Schema_String),
    }),
  );

export type CreateLicenseConfigurationResponse =
  typeof CreateLicenseConfigurationResponse.Type;

export const CreateLicenseManagerReportGeneratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseManagerReportGeneratorArn: Schema_optionalKey(Schema_String),
    }),
  );

export type CreateLicenseManagerReportGeneratorResponse =
  typeof CreateLicenseManagerReportGeneratorResponse.Type;

export const DeleteLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_String,
    }),
  );

export type DeleteLicenseConfigurationRequest =
  typeof DeleteLicenseConfigurationRequest.Type;

export const DeleteLicenseManagerReportGeneratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseManagerReportGeneratorArn: Schema_String,
    }),
  );

export type DeleteLicenseManagerReportGeneratorRequest =
  typeof DeleteLicenseManagerReportGeneratorRequest.Type;

export const DeleteTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TokenId: Schema_String,
  }),
);

export type DeleteTokenRequest = typeof DeleteTokenRequest.Type;

export const ExtendLicenseConsumptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseConsumptionToken: Schema_String,
      DryRun: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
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
  Schema_Record(Schema_String, Schema_Never),
);

export type GetServiceSettingsRequest = typeof GetServiceSettingsRequest.Type;

export const ListAssetsForLicenseAssetGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseAssetGroupArn: Schema_String,
      AssetType: Schema_String,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListAssetsForLicenseAssetGroupRequest =
  typeof ListAssetsForLicenseAssetGroupRequest.Type;

export const ListAssociationsForLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_String,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      ResourceArn: Schema_String,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListLicenseSpecificationsForResourceRequest =
  typeof ListLicenseSpecificationsForResourceRequest.Type;

export const FailedDependencyException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    ErrorCode: Schema_optionalKey(Schema_String),
  }),
);

export type FailedDependencyException = typeof FailedDependencyException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const GrantStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_WORKFLOW"),
    Schema_Literal("PENDING_ACCEPT"),
    Schema_Literal("REJECTED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("FAILED_WORKFLOW"),
    Schema_Literal("DELETED"),
    Schema_Literal("PENDING_DELETE"),
    Schema_Literal("DISABLED"),
    Schema_Literal("WORKFLOW_COMPLETED"),
  ]).annotate({ identifier: "GrantStatus" }),
);

export type GrantStatus = typeof GrantStatus.Type;

export const DigitalSignatureMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("JWT_PS384").annotate({
    identifier: "DigitalSignatureMethod",
  }),
);

export type DigitalSignatureMethod = typeof DigitalSignatureMethod.Type;

export const Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Metadata" }),
);

export type Metadata = typeof Metadata.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const SignedToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(4096).annotate({ identifier: "SignedToken" }),
  ),
);

export type SignedToken = typeof SignedToken.Type;

export const ISO8601DateTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50),
    schemaPattern_3.annotate({ identifier: "ISO8601DateTime" }),
  ),
);

export type ISO8601DateTime = typeof ISO8601DateTime.Type;

export const CheckoutType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PROVISIONAL"),
    Schema_Literal("PERPETUAL"),
  ]).annotate({ identifier: "CheckoutType" }),
);

export type CheckoutType = typeof CheckoutType.Type;

export const AllowedOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CreateGrant"),
    Schema_Literal("CheckoutLicense"),
    Schema_Literal("CheckoutBorrowLicense"),
    Schema_Literal("CheckInLicense"),
    Schema_Literal("ExtendConsumptionLicense"),
    Schema_Literal("ListPurchasedLicenses"),
    Schema_Literal("CreateToken"),
    Schema_Literal("ListReceivedLicenses"),
  ]).annotate({ identifier: "AllowedOperation" }),
);

export type AllowedOperation = typeof AllowedOperation.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BuyerGrant"),
    Schema_Literal("DelegateGrant"),
  ]).annotate({ identifier: "GrantType" }),
);

export type GrantType = typeof GrantType.Type;

export const StatusReasonMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(400),
    schemaPattern_4.annotate({ identifier: "StatusReasonMessage" }),
  ),
);

export type StatusReasonMessage = typeof StatusReasonMessage.Type;

export const Issuer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    SignKey: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Issuer" }),
);

export type Issuer = typeof Issuer.Type;

export const LicenseStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("PENDING_AVAILABLE"),
    Schema_Literal("DEACTIVATED"),
    Schema_Literal("SUSPENDED"),
    Schema_Literal("EXPIRED"),
    Schema_Literal("PENDING_DELETE"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "LicenseStatus" }),
);

export type LicenseStatus = typeof LicenseStatus.Type;

export const LicenseAssetResourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(128).annotate({
      identifier: "LicenseAssetResourceName",
    }),
  ),
);

export type LicenseAssetResourceName = typeof LicenseAssetResourceName.Type;

export const LicenseAssetResourceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "LicenseAssetResourceDescription",
      }),
    ),
);

export type LicenseAssetResourceDescription =
  typeof LicenseAssetResourceDescription.Type;

export const LicenseAssetGroupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UsageDimension: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LicenseAssetGroupConfiguration" }),
);

export type LicenseAssetGroupConfiguration =
  typeof LicenseAssetGroupConfiguration.Type;

export const LicenseAssetGroupProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "LicenseAssetGroupProperty" }),
);

export type LicenseAssetGroupProperty = typeof LicenseAssetGroupProperty.Type;

export const LicenseCountingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("vCPU"),
    Schema_Literal("Instance"),
    Schema_Literal("Core"),
    Schema_Literal("Socket"),
  ]).annotate({ identifier: "LicenseCountingType" }),
);

export type LicenseCountingType = typeof LicenseCountingType.Type;

export const LicenseConversionTaskId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50),
    schemaPattern_5.annotate({ identifier: "LicenseConversionTaskId" }),
  ),
);

export type LicenseConversionTaskId = typeof LicenseConversionTaskId.Type;

export const ReportGeneratorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100).annotate({ identifier: "ReportGeneratorName" }),
  ),
);

export type ReportGeneratorName = typeof ReportGeneratorName.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LicenseConfigurationSummaryReport"),
    Schema_Literal("LicenseConfigurationUsageReport"),
    Schema_Literal("LicenseAssetGroupUsageReport"),
  ]).annotate({ identifier: "ReportType" }),
);

export type ReportType = typeof ReportType.Type;

export const ClientRequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(36).annotate({ identifier: "ClientRequestToken" }),
  ),
);

export type ClientRequestToken = typeof ClientRequestToken.Type;

export const TokenType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("REFRESH_TOKEN").annotate({ identifier: "TokenType" }),
);

export type TokenType = typeof TokenType.Type;

export const TokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(4096),
    schemaPattern_2.annotate({ identifier: "TokenString" }),
  ),
);

export type TokenString = typeof TokenString.Type;

export const LicenseDeletionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_DELETE"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "LicenseDeletionStatus" }),
);

export type LicenseDeletionStatus = typeof LicenseDeletionStatus.Type;

export const LicenseAssetGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACTIVE"),
    Schema_Literal("DISABLED"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "LicenseAssetGroupStatus" }),
);

export type LicenseAssetGroupStatus = typeof LicenseAssetGroupStatus.Type;

export const AutomatedDiscoveryInformation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LastRunTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "AutomatedDiscoveryInformation" }),
);

export type AutomatedDiscoveryInformation =
  typeof AutomatedDiscoveryInformation.Type;

export const LicenseConversionTaskStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("IN_PROGRESS"),
      Schema_Literal("SUCCEEDED"),
      Schema_Literal("FAILED"),
    ]).annotate({ identifier: "LicenseConversionTaskStatus" }),
);

export type LicenseConversionTaskStatus =
  typeof LicenseConversionTaskStatus.Type;

export const OrganizationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnableIntegration: Schema_Boolean.annotate({ default: false }),
  }).annotate({ identifier: "OrganizationConfiguration" }),
);

export type OrganizationConfiguration = typeof OrganizationConfiguration.Type;

export const Asset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssetArn: Schema_optionalKey(Schema_String),
    LatestAssetDiscoveryTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Asset" }),
);

export type Asset = typeof Asset.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const LicenseSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseConfigurationArn: Schema_String,
    AmiAssociationScope: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "LicenseSpecification" }),
);

export type LicenseSpecification = typeof LicenseSpecification.Type;

export const LicenseConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AVAILABLE"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "LicenseConfigurationStatus" }),
);

export type LicenseConfigurationStatus = typeof LicenseConfigurationStatus.Type;

export const EntitlementDataUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Count"),
    Schema_Literal("None"),
    Schema_Literal("Seconds"),
    Schema_Literal("Microseconds"),
    Schema_Literal("Milliseconds"),
    Schema_Literal("Bytes"),
    Schema_Literal("Kilobytes"),
    Schema_Literal("Megabytes"),
    Schema_Literal("Gigabytes"),
    Schema_Literal("Terabytes"),
    Schema_Literal("Bits"),
    Schema_Literal("Kilobits"),
    Schema_Literal("Megabits"),
    Schema_Literal("Gigabits"),
    Schema_Literal("Terabits"),
    Schema_Literal("Percent"),
    Schema_Literal("Bytes/Second"),
    Schema_Literal("Kilobytes/Second"),
    Schema_Literal("Megabytes/Second"),
    Schema_Literal("Gigabytes/Second"),
    Schema_Literal("Terabytes/Second"),
    Schema_Literal("Bits/Second"),
    Schema_Literal("Kilobits/Second"),
    Schema_Literal("Megabits/Second"),
    Schema_Literal("Gigabits/Second"),
    Schema_Literal("Terabits/Second"),
    Schema_Literal("Count/Second"),
  ]).annotate({ identifier: "EntitlementDataUnit" }),
);

export type EntitlementDataUnit = typeof EntitlementDataUnit.Type;

export const ActivationOverrideBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISTRIBUTED_GRANTS_ONLY"),
    Schema_Literal("ALL_GRANTS_PERMITTED_BY_ISSUER"),
  ]).annotate({ identifier: "ActivationOverrideBehavior" }),
);

export type ActivationOverrideBehavior = typeof ActivationOverrideBehavior.Type;

export const EntitlementUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Count"),
    Schema_Literal("None"),
    Schema_Literal("Seconds"),
    Schema_Literal("Microseconds"),
    Schema_Literal("Milliseconds"),
    Schema_Literal("Bytes"),
    Schema_Literal("Kilobytes"),
    Schema_Literal("Megabytes"),
    Schema_Literal("Gigabytes"),
    Schema_Literal("Terabytes"),
    Schema_Literal("Bits"),
    Schema_Literal("Kilobits"),
    Schema_Literal("Megabits"),
    Schema_Literal("Gigabits"),
    Schema_Literal("Terabits"),
    Schema_Literal("Percent"),
    Schema_Literal("Bytes/Second"),
    Schema_Literal("Kilobytes/Second"),
    Schema_Literal("Megabytes/Second"),
    Schema_Literal("Gigabytes/Second"),
    Schema_Literal("Terabytes/Second"),
    Schema_Literal("Bits/Second"),
    Schema_Literal("Kilobits/Second"),
    Schema_Literal("Megabits/Second"),
    Schema_Literal("Gigabits/Second"),
    Schema_Literal("Terabits/Second"),
    Schema_Literal("Count/Second"),
  ]).annotate({ identifier: "EntitlementUnit" }),
);

export type EntitlementUnit = typeof EntitlementUnit.Type;

export const RenewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("None"),
    Schema_Literal("Weekly"),
    Schema_Literal("Monthly"),
  ]).annotate({ identifier: "RenewType" }),
);

export type RenewType = typeof RenewType.Type;

export const ProvisionalConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxTimeToLiveInMinutes: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "ProvisionalConfiguration" }),
);

export type ProvisionalConfiguration = typeof ProvisionalConfiguration.Type;

export const BorrowConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AllowEarlyCheckIn: Schema_Boolean,
    MaxTimeToLiveInMinutes: Schema_Number.annotate({ format: "int32" }).check(
      Schema_isInt(),
    ),
  }).annotate({ identifier: "BorrowConfiguration" }),
);

export type BorrowConfiguration = typeof BorrowConfiguration.Type;

export const ProductInformationFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductInformationFilterName: Schema_String,
    ProductInformationFilterValue: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    ProductInformationFilterComparator: Schema_String,
  }).annotate({ identifier: "ProductInformationFilter" }),
);

export type ProductInformationFilter = typeof ProductInformationFilter.Type;

export const UsageOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(50).annotate({ identifier: "UsageOperation" }),
  ),
);

export type UsageOperation = typeof UsageOperation.Type;

export const ReportFrequencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DAY"),
    Schema_Literal("WEEK"),
    Schema_Literal("MONTH"),
    Schema_Literal("ONE_TIME"),
  ]).annotate({ identifier: "ReportFrequencyType" }),
);

export type ReportFrequencyType = typeof ReportFrequencyType.Type;

export const IssuerDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    SignKey: Schema_optionalKey(Schema_String),
    KeyFingerprint: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "IssuerDetails" }),
);

export type IssuerDetails = typeof IssuerDetails.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EC2_INSTANCE"),
    Schema_Literal("EC2_HOST"),
    Schema_Literal("EC2_AMI"),
    Schema_Literal("RDS"),
    Schema_Literal("SYSTEMS_MANAGER_MANAGED_INSTANCE"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(Schema_String),
    keyPrefix: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const CrossAccountDiscoveryServiceStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Message: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "CrossAccountDiscoveryServiceStatus" }),
  );

export type CrossAccountDiscoveryServiceStatus =
  typeof CrossAccountDiscoveryServiceStatus.Type;

export const InventoryFilterCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EQUALS"),
    Schema_Literal("NOT_EQUALS"),
    Schema_Literal("BEGINS_WITH"),
    Schema_Literal("CONTAINS"),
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
  Schema_Literal("marketplace").annotate({ identifier: "ProductCodeType" }),
);

export type ProductCodeType = typeof ProductCodeType.Type;

export const ReceivedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING_WORKFLOW"),
    Schema_Literal("PENDING_ACCEPT"),
    Schema_Literal("REJECTED"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("FAILED_WORKFLOW"),
    Schema_Literal("DELETED"),
    Schema_Literal("DISABLED"),
    Schema_Literal("WORKFLOW_COMPLETED"),
  ]).annotate({ identifier: "ReceivedStatus" }),
);

export type ReceivedStatus = typeof ReceivedStatus.Type;

export const MatchingRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyToMatch: Schema_String,
    Constraint: Schema_String,
    ValueToMatch: Schema_Array(Schema_String),
  }).annotate({ identifier: "MatchingRuleStatement" }),
);

export type MatchingRuleStatement = typeof MatchingRuleStatement.Type;

export const ScriptRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyToMatch: Schema_String,
    Script: Schema_String,
  }).annotate({ identifier: "ScriptRuleStatement" }),
);

export type ScriptRuleStatement = typeof ScriptRuleStatement.Type;

export const RegionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RegionStatus" }),
);

export type RegionStatus = typeof RegionStatus.Type;

export const AcceptGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrantArn: Arn,
  }),
);

export type AcceptGrantRequest = typeof AcceptGrantRequest.Type;

export const DeleteLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArn: Arn,
    SourceVersion: Schema_String,
  }),
);

export type DeleteLicenseRequest = typeof DeleteLicenseRequest.Type;

export const DeleteLicenseAssetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseAssetGroupArn: Arn,
    }),
);

export type DeleteLicenseAssetGroupRequest =
  typeof DeleteLicenseAssetGroupRequest.Type;

export const DeleteLicenseAssetRulesetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseAssetRulesetArn: Arn,
    }),
  );

export type DeleteLicenseAssetRulesetRequest =
  typeof DeleteLicenseAssetRulesetRequest.Type;

export const GetGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrantArn: Arn,
    Version: Schema_optionalKey(Schema_String),
  }),
);

export type GetGrantRequest = typeof GetGrantRequest.Type;

export const GetLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArn: Arn,
    Version: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    LicenseArn: Arn,
  }),
);

export type GetLicenseUsageRequest = typeof GetLicenseUsageRequest.Type;

export const ListLicenseVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArn: Arn,
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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

export type ListLicenseVersionsRequest = typeof ListLicenseVersionsRequest.Type;

export const RejectGrantRequest = AcceptGrantRequest;

export type RejectGrantRequest = typeof RejectGrantRequest.Type;

export const ReportContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    licenseConfigurationArns: Schema_optionalKey(
      Schema_Array(Arn).annotate({ default: [] }),
    ),
    licenseAssetGroupArns: Schema_optionalKey(Schema_Array(Arn)),
    reportStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    reportEndDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ReportContext" }),
);

export type ReportContext = typeof ReportContext.Type;

export const AcceptGrantResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrantArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(GrantStatus),
    Version: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    LicenseArn: Arn,
    RoleArns: Schema_optionalKey(Schema_Array(Arn)),
    ExpirationInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    TokenProperties: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
    ClientToken: ClientToken,
  }),
);

export type CreateTokenRequest = typeof CreateTokenRequest.Type;

export const ExtendLicenseConsumptionResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConsumptionToken: Schema_optionalKey(Schema_String),
      Expiration: Schema_optionalKey(ISO8601DateTime),
    }),
  );

export type ExtendLicenseConsumptionResponse =
  typeof ExtendLicenseConsumptionResponse.Type;

export const DatetimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Begin: ISO8601DateTime,
    End: Schema_optionalKey(ISO8601DateTime),
  }).annotate({ identifier: "DatetimeRange" }),
);

export type DatetimeRange = typeof DatetimeRange.Type;

export const TokenData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TokenId: Schema_optionalKey(Schema_String),
    TokenType: Schema_optionalKey(Schema_String),
    LicenseArn: Schema_optionalKey(Schema_String),
    ExpirationTime: Schema_optionalKey(ISO8601DateTime),
    TokenProperties: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
    RoleArns: Schema_optionalKey(Schema_Array(Arn)),
    Status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "TokenData" }),
);

export type TokenData = typeof TokenData.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrantArn: Arn,
    StatusReason: Schema_optionalKey(StatusReasonMessage),
    Version: Schema_String,
  }),
);

export type DeleteGrantRequest = typeof DeleteGrantRequest.Type;

export const CreateLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArn: Schema_optionalKey(Arn),
    Status: Schema_optionalKey(LicenseStatus),
    Version: Schema_optionalKey(Schema_String),
  }),
);

export type CreateLicenseResponse = typeof CreateLicenseResponse.Type;

export const CreateLicenseVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseArn: Schema_optionalKey(Arn),
      Version: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(LicenseStatus),
    }),
);

export type CreateLicenseVersionResponse =
  typeof CreateLicenseVersionResponse.Type;

export const CreateLicenseAssetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: LicenseAssetResourceName,
      Description: Schema_optionalKey(LicenseAssetResourceDescription),
      LicenseAssetGroupConfigurations: Schema_Array(
        LicenseAssetGroupConfiguration,
      ),
      AssociatedLicenseAssetRulesetARNs: Schema_Array(Arn),
      Properties: Schema_optionalKey(Schema_Array(LicenseAssetGroupProperty)),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      ClientToken: Schema_String,
    }),
);

export type CreateLicenseAssetGroupRequest =
  typeof CreateLicenseAssetGroupRequest.Type;

export const CreateLicenseConversionTaskForResourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConversionTaskId: Schema_optionalKey(LicenseConversionTaskId),
    }),
  );

export type CreateLicenseConversionTaskForResourceResponse =
  typeof CreateLicenseConversionTaskForResourceResponse.Type;

export const GetLicenseConversionTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseConversionTaskId: LicenseConversionTaskId,
    }),
);

export type GetLicenseConversionTaskRequest =
  typeof GetLicenseConversionTaskRequest.Type;

export const CreateTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TokenId: Schema_optionalKey(Schema_String),
    TokenType: Schema_optionalKey(TokenType),
    Token: Schema_optionalKey(TokenString),
  }),
);

export type CreateTokenResponse = typeof CreateTokenResponse.Type;

export const GetAccessTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Token: TokenString,
    TokenProperties: Schema_optionalKey(
      Schema_Array(Schema_String).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(3),
      ),
    ),
  }),
);

export type GetAccessTokenRequest = typeof GetAccessTokenRequest.Type;

export const GetAccessTokenResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccessToken: Schema_optionalKey(TokenString),
  }),
);

export type GetAccessTokenResponse = typeof GetAccessTokenResponse.Type;

export const DeleteLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(LicenseDeletionStatus),
    DeletionDate: Schema_optionalKey(ISO8601DateTime),
  }),
);

export type DeleteLicenseResponse = typeof DeleteLicenseResponse.Type;

export const DeleteLicenseAssetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: LicenseAssetGroupStatus,
    }),
);

export type DeleteLicenseAssetGroupResponse =
  typeof DeleteLicenseAssetGroupResponse.Type;

export const UpdateLicenseAssetGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(LicenseAssetResourceName),
      Description: Schema_optionalKey(LicenseAssetResourceDescription),
      LicenseAssetGroupConfigurations: Schema_optionalKey(
        Schema_Array(LicenseAssetGroupConfiguration),
      ),
      AssociatedLicenseAssetRulesetARNs: Schema_Array(Arn),
      Properties: Schema_optionalKey(Schema_Array(LicenseAssetGroupProperty)),
      LicenseAssetGroupArn: Arn,
      Status: Schema_optionalKey(LicenseAssetGroupStatus),
      ClientToken: Schema_String,
    }),
);

export type UpdateLicenseAssetGroupRequest =
  typeof UpdateLicenseAssetGroupRequest.Type;

export const LicenseAssetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    LicenseAssetGroupConfigurations: Schema_optionalKey(
      Schema_Array(LicenseAssetGroupConfiguration),
    ),
    AssociatedLicenseAssetRulesetARNs: Schema_Array(Arn),
    Properties: Schema_optionalKey(Schema_Array(LicenseAssetGroupProperty)),
    LicenseAssetGroupArn: Arn,
    Status: LicenseAssetGroupStatus,
    StatusMessage: Schema_optionalKey(Schema_String),
    LatestUsageAnalysisTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LatestResourceDiscoveryTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LicenseAssetGroup" }),
);

export type LicenseAssetGroup = typeof LicenseAssetGroup.Type;

export const UpdateServiceSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3BucketArn: Schema_optionalKey(Schema_String),
      SnsTopicArn: Schema_optionalKey(Schema_String),
      OrganizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
      EnableCrossAccountsDiscovery: Schema_optionalKey(Schema_Boolean),
      EnabledDiscoverySourceRegions: Schema_optionalKey(
        Schema_Array(Schema_String),
      ),
    }),
);

export type UpdateServiceSettingsRequest =
  typeof UpdateServiceSettingsRequest.Type;

export const ListAssetsForLicenseAssetGroupResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Assets: Schema_optionalKey(Schema_Array(Asset)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListAssetsForLicenseAssetGroupResponse =
  typeof ListAssetsForLicenseAssetGroupResponse.Type;

export const ListDistributedGrantsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GrantArns: Schema_optionalKey(Schema_Array(Arn)),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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

export type ListDistributedGrantsRequest =
  typeof ListDistributedGrantsRequest.Type;

export const ListLicenseAssetGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListLicenseAssetGroupsRequest =
  typeof ListLicenseAssetGroupsRequest.Type;

export const ListLicenseAssetRulesetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      ShowAWSManagedLicenseAssetRulesets: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListLicenseAssetRulesetsRequest =
  typeof ListLicenseAssetRulesetsRequest.Type;

export const ListLicenseConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArns: Schema_optionalKey(Schema_Array(Schema_String)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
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
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
  );

export type ListLicenseConversionTasksRequest =
  typeof ListLicenseConversionTasksRequest.Type;

export const ListLicenseManagerReportGeneratorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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

export type ListLicenseManagerReportGeneratorsRequest =
  typeof ListLicenseManagerReportGeneratorsRequest.Type;

export const ListLicensesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArns: Schema_optionalKey(Schema_Array(Arn)),
    Filters: Schema_optionalKey(Schema_Array(Filter)),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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

export type ListLicensesRequest = typeof ListLicensesRequest.Type;

export const ListReceivedGrantsRequest = ListDistributedGrantsRequest;

export type ListReceivedGrantsRequest = typeof ListReceivedGrantsRequest.Type;

export const ListReceivedGrantsForOrganizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseArn: Arn,
      Filters: Schema_optionalKey(Schema_Array(Filter)),
      NextToken: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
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
  Schema_Struct({
    TokenIds: Schema_optionalKey(Schema_Array(Schema_String)),
    Filters: Schema_optionalKey(Schema_Array(Filter)),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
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

export type ListTokensRequest = typeof ListTokensRequest.Type;

export const ListUsageForLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_String,
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(Filter)),
    }),
  );

export type ListUsageForLicenseConfigurationRequest =
  typeof ListUsageForLicenseConfigurationRequest.Type;

export const ListLicenseSpecificationsForResourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseSpecifications: Schema_optionalKey(
        Schema_Array(LicenseSpecification),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListLicenseSpecificationsForResourceResponse =
  typeof ListLicenseSpecificationsForResourceResponse.Type;

export const UpdateLicenseSpecificationsForResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_String,
      AddLicenseSpecifications: Schema_optionalKey(
        Schema_Array(LicenseSpecification),
      ),
      RemoveLicenseSpecifications: Schema_optionalKey(
        Schema_Array(LicenseSpecification),
      ),
    }),
  );

export type UpdateLicenseSpecificationsForResourceRequest =
  typeof UpdateLicenseSpecificationsForResourceRequest.Type;

export const EntitlementData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_optionalKey(Schema_String),
    Unit: EntitlementDataUnit,
  }).annotate({ identifier: "EntitlementData" }),
);

export type EntitlementData = typeof EntitlementData.Type;

export const EntitlementUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    ConsumedValue: Schema_String,
    MaxCount: Schema_optionalKey(Schema_String),
    Unit: EntitlementDataUnit,
  }).annotate({ identifier: "EntitlementUsage" }),
);

export type EntitlementUsage = typeof EntitlementUsage.Type;

export const Options = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActivationOverrideBehavior: Schema_optionalKey(ActivationOverrideBehavior),
    DesiredStatus: Schema_optionalKey(GrantStatus),
  }).annotate({ identifier: "Options" }),
);

export type Options = typeof Options.Type;

export const Entitlement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_optionalKey(Schema_String),
    MaxCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Overage: Schema_optionalKey(Schema_Boolean),
    Unit: EntitlementUnit,
    AllowCheckIn: Schema_optionalKey(Schema_Boolean),
  }).annotate({ identifier: "Entitlement" }),
);

export type Entitlement = typeof Entitlement.Type;

export const ConsumptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RenewType: Schema_optionalKey(RenewType),
    ProvisionalConfiguration: Schema_optionalKey(ProvisionalConfiguration),
    BorrowConfiguration: Schema_optionalKey(BorrowConfiguration),
  }).annotate({ identifier: "ConsumptionConfiguration" }),
);

export type ConsumptionConfiguration = typeof ConsumptionConfiguration.Type;

export const ProductInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_String,
    ProductInformationFilterList: Schema_Array(ProductInformationFilter),
  }).annotate({ identifier: "ProductInformation" }),
);

export type ProductInformation = typeof ProductInformation.Type;

export const ReportFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    period: Schema_optionalKey(ReportFrequencyType),
  }).annotate({ identifier: "ReportFrequency" }),
);

export type ReportFrequency = typeof ReportFrequency.Type;

export const ConsumedLicenseSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(ResourceType),
    ConsumedLicenses: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ConsumedLicenseSummary" }),
);

export type ConsumedLicenseSummary = typeof ConsumedLicenseSummary.Type;

export const ManagedResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_optionalKey(ResourceType),
    AssociationCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ManagedResourceSummary" }),
);

export type ManagedResourceSummary = typeof ManagedResourceSummary.Type;

export const LicenseConfigurationAssociation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(Schema_String),
      ResourceType: Schema_optionalKey(ResourceType),
      ResourceOwnerId: Schema_optionalKey(Schema_String),
      AssociationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      AmiAssociationScope: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "LicenseConfigurationAssociation" }),
);

export type LicenseConfigurationAssociation =
  typeof LicenseConfigurationAssociation.Type;

export const LicenseOperationFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(Schema_String),
    ResourceType: Schema_optionalKey(ResourceType),
    ErrorMessage: Schema_optionalKey(Schema_String),
    FailureTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    OperationName: Schema_optionalKey(Schema_String),
    ResourceOwnerId: Schema_optionalKey(Schema_String),
    OperationRequestedBy: Schema_optionalKey(Schema_String),
    MetadataList: Schema_optionalKey(Schema_Array(Metadata)),
  }).annotate({ identifier: "LicenseOperationFailure" }),
);

export type LicenseOperationFailure = typeof LicenseOperationFailure.Type;

export const ResourceInventory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceId: Schema_optionalKey(Schema_String),
    ResourceType: Schema_optionalKey(ResourceType),
    ResourceArn: Schema_optionalKey(Schema_String),
    Platform: Schema_optionalKey(Schema_String),
    PlatformVersion: Schema_optionalKey(Schema_String),
    ResourceOwningAccountId: Schema_optionalKey(Schema_String),
    MarketplaceProductCodes: Schema_optionalKey(Schema_Array(Schema_String)),
    UsageOperation: Schema_optionalKey(Schema_String),
    AmiId: Schema_optionalKey(Schema_String),
    HostId: Schema_optionalKey(Schema_String),
    Region: Schema_optionalKey(Schema_String),
    InstanceType: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ResourceInventory" }),
);

export type ResourceInventory = typeof ResourceInventory.Type;

export const LicenseConfigurationUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_optionalKey(Schema_String),
    ResourceType: Schema_optionalKey(ResourceType),
    ResourceStatus: Schema_optionalKey(Schema_String),
    ResourceOwnerId: Schema_optionalKey(Schema_String),
    AssociationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ConsumedLicenses: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "LicenseConfigurationUsage" }),
);

export type LicenseConfigurationUsage = typeof LicenseConfigurationUsage.Type;

export const InventoryFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Condition: InventoryFilterCondition,
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "InventoryFilter" }),
);

export type InventoryFilter = typeof InventoryFilter.Type;

export const ProductCodeListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductCodeId: ProductCodeId,
    ProductCodeType: ProductCodeType,
  }).annotate({ identifier: "ProductCodeListItem" }),
);

export type ProductCodeListItem = typeof ProductCodeListItem.Type;

export const ReceivedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReceivedStatus: Schema_optionalKey(ReceivedStatus),
    ReceivedStatusReason: Schema_optionalKey(StatusReasonMessage),
    AllowedOperations: Schema_optionalKey(
      Schema_Array(AllowedOperation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(8),
      ),
    ),
    GrantType: Schema_optionalKey(GrantType),
  }).annotate({ identifier: "ReceivedMetadata" }),
);

export type ReceivedMetadata = typeof ReceivedMetadata.Type;

export const AndRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MatchingRuleStatements: Schema_optionalKey(
      Schema_Array(MatchingRuleStatement),
    ),
    ScriptRuleStatements: Schema_optionalKey(Schema_Array(ScriptRuleStatement)),
  }).annotate({ identifier: "AndRuleStatement" }),
);

export type AndRuleStatement = typeof AndRuleStatement.Type;

export const OrRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MatchingRuleStatements: Schema_optionalKey(
      Schema_Array(MatchingRuleStatement),
    ),
    ScriptRuleStatements: Schema_optionalKey(Schema_Array(ScriptRuleStatement)),
  }).annotate({ identifier: "OrRuleStatement" }),
);

export type OrRuleStatement = typeof OrRuleStatement.Type;

export const RegionStatusMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RegionStatus).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RegionStatusMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RegionStatusMap = typeof RegionStatusMap.Type;

export const ListTokensResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tokens: Schema_optionalKey(Schema_Array(TokenData)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTokensResponse = typeof ListTokensResponse.Type;

export const GetLicenseAssetGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseAssetGroup: LicenseAssetGroup,
    }),
);

export type GetLicenseAssetGroupResponse =
  typeof GetLicenseAssetGroupResponse.Type;

export const ListLicenseAssetGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseAssetGroups: Schema_optionalKey(Schema_Array(LicenseAssetGroup)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListLicenseAssetGroupsResponse =
  typeof ListLicenseAssetGroupsResponse.Type;

export const CheckoutBorrowLicenseRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseArn: Arn,
      Entitlements: Schema_Array(EntitlementData),
      DigitalSignatureMethod: DigitalSignatureMethod,
      NodeId: Schema_optionalKey(Schema_String),
      CheckoutMetadata: Schema_optionalKey(Schema_Array(Metadata)),
      ClientToken: ClientToken,
    }),
);

export type CheckoutBorrowLicenseRequest =
  typeof CheckoutBorrowLicenseRequest.Type;

export const CheckoutBorrowLicenseResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseArn: Schema_optionalKey(Arn),
      LicenseConsumptionToken: Schema_optionalKey(Schema_String),
      EntitlementsAllowed: Schema_optionalKey(Schema_Array(EntitlementData)),
      NodeId: Schema_optionalKey(Schema_String),
      SignedToken: Schema_optionalKey(SignedToken),
      IssuedAt: Schema_optionalKey(ISO8601DateTime),
      Expiration: Schema_optionalKey(ISO8601DateTime),
      CheckoutMetadata: Schema_optionalKey(Schema_Array(Metadata)),
    }),
);

export type CheckoutBorrowLicenseResponse =
  typeof CheckoutBorrowLicenseResponse.Type;

export const CheckoutLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductSKU: Schema_String,
    CheckoutType: CheckoutType,
    KeyFingerprint: Schema_String,
    Entitlements: Schema_Array(EntitlementData),
    ClientToken: ClientToken,
    Beneficiary: Schema_optionalKey(Schema_String),
    NodeId: Schema_optionalKey(Schema_String),
  }),
);

export type CheckoutLicenseRequest = typeof CheckoutLicenseRequest.Type;

export const CheckoutLicenseResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CheckoutType: Schema_optionalKey(CheckoutType),
    LicenseConsumptionToken: Schema_optionalKey(Schema_String),
    EntitlementsAllowed: Schema_optionalKey(Schema_Array(EntitlementData)),
    SignedToken: Schema_optionalKey(SignedToken),
    NodeId: Schema_optionalKey(Schema_String),
    IssuedAt: Schema_optionalKey(ISO8601DateTime),
    Expiration: Schema_optionalKey(ISO8601DateTime),
    LicenseArn: Schema_optionalKey(Schema_String),
  }),
);

export type CheckoutLicenseResponse = typeof CheckoutLicenseResponse.Type;

export const LicenseUsage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntitlementUsages: Schema_optionalKey(Schema_Array(EntitlementUsage)),
  }).annotate({ identifier: "LicenseUsage" }),
);

export type LicenseUsage = typeof LicenseUsage.Type;

export const CreateGrantRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: ClientToken,
    GrantName: Schema_String,
    LicenseArn: Arn,
    Principals: Schema_Array(Arn).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
    HomeRegion: Schema_String,
    AllowedOperations: Schema_Array(AllowedOperation).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(8),
    ),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    GrantType: Schema_optionalKey(GrantType),
    Options: Schema_optionalKey(Options),
  }),
);

export type CreateGrantRequest = typeof CreateGrantRequest.Type;

export const CreateGrantVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClientToken: ClientToken,
    GrantArn: Arn,
    GrantName: Schema_optionalKey(Schema_String),
    AllowedOperations: Schema_optionalKey(
      Schema_Array(AllowedOperation).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(8),
      ),
    ),
    Status: Schema_optionalKey(GrantStatus),
    StatusReason: Schema_optionalKey(StatusReasonMessage),
    SourceVersion: Schema_optionalKey(Schema_String),
    Options: Schema_optionalKey(Options),
  }),
);

export type CreateGrantVersionRequest = typeof CreateGrantVersionRequest.Type;

export const Grant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GrantArn: Arn,
    GrantName: Schema_String,
    ParentArn: Arn,
    LicenseArn: Arn,
    GranteePrincipalArn: Arn,
    HomeRegion: Schema_String,
    GrantStatus: GrantStatus,
    StatusReason: Schema_optionalKey(StatusReasonMessage),
    Version: Schema_String,
    GrantedOperations: Schema_Array(AllowedOperation).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(8),
    ),
    Options: Schema_optionalKey(Options),
    GrantType: Schema_optionalKey(GrantType),
  }).annotate({ identifier: "Grant" }),
);

export type Grant = typeof Grant.Type;

export const CreateLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseName: Schema_String,
    ProductName: Schema_String,
    ProductSKU: Schema_String,
    Issuer: Issuer,
    HomeRegion: Schema_String,
    Validity: DatetimeRange,
    Entitlements: Schema_Array(Entitlement),
    Beneficiary: Schema_String,
    ConsumptionConfiguration: ConsumptionConfiguration,
    LicenseMetadata: Schema_optionalKey(Schema_Array(Metadata)),
    ClientToken: ClientToken,
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateLicenseRequest = typeof CreateLicenseRequest.Type;

export const CreateLicenseVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseArn: Arn,
      LicenseName: Schema_String,
      ProductName: Schema_String,
      Issuer: Issuer,
      HomeRegion: Schema_String,
      Validity: DatetimeRange,
      LicenseMetadata: Schema_optionalKey(Schema_Array(Metadata)),
      Entitlements: Schema_Array(Entitlement),
      ConsumptionConfiguration: ConsumptionConfiguration,
      Status: LicenseStatus,
      ClientToken: ClientToken,
      SourceVersion: Schema_optionalKey(Schema_String),
      ResetUsage: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type CreateLicenseVersionRequest =
  typeof CreateLicenseVersionRequest.Type;

export const License = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArn: Schema_optionalKey(Arn),
    LicenseName: Schema_optionalKey(Schema_String),
    ProductName: Schema_optionalKey(Schema_String),
    ProductSKU: Schema_optionalKey(Schema_String),
    Issuer: Schema_optionalKey(IssuerDetails),
    HomeRegion: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(LicenseStatus),
    Validity: Schema_optionalKey(DatetimeRange),
    Beneficiary: Schema_optionalKey(Schema_String),
    Entitlements: Schema_optionalKey(Schema_Array(Entitlement)),
    ConsumptionConfiguration: Schema_optionalKey(ConsumptionConfiguration),
    LicenseMetadata: Schema_optionalKey(Schema_Array(Metadata)),
    CreateTime: Schema_optionalKey(ISO8601DateTime),
    Version: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "License" }),
);

export type License = typeof License.Type;

export const CreateLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      LicenseCountingType: LicenseCountingType,
      LicenseCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      LicenseCountHardLimit: Schema_optionalKey(Schema_Boolean),
      LicenseRules: Schema_optionalKey(Schema_Array(Schema_String)),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      DisassociateWhenNotFound: Schema_optionalKey(Schema_Boolean),
      ProductInformationList: Schema_optionalKey(
        Schema_Array(ProductInformation),
      ),
      LicenseExpiry: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
  );

export type CreateLicenseConfigurationRequest =
  typeof CreateLicenseConfigurationRequest.Type;

export const UpdateLicenseConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationArn: Schema_String,
      LicenseConfigurationStatus: Schema_optionalKey(
        LicenseConfigurationStatus,
      ),
      LicenseRules: Schema_optionalKey(Schema_Array(Schema_String)),
      LicenseCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      LicenseCountHardLimit: Schema_optionalKey(Schema_Boolean),
      Name: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      ProductInformationList: Schema_optionalKey(
        Schema_Array(ProductInformation),
      ),
      DisassociateWhenNotFound: Schema_optionalKey(Schema_Boolean),
      LicenseExpiry: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
  );

export type UpdateLicenseConfigurationRequest =
  typeof UpdateLicenseConfigurationRequest.Type;

export const CreateLicenseManagerReportGeneratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportGeneratorName: ReportGeneratorName,
      Type: Schema_Array(ReportType),
      ReportContext: ReportContext,
      ReportFrequency: ReportFrequency,
      ClientToken: ClientRequestToken,
      Description: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateLicenseManagerReportGeneratorRequest =
  typeof CreateLicenseManagerReportGeneratorRequest.Type;

export const UpdateLicenseManagerReportGeneratorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseManagerReportGeneratorArn: Schema_String,
      ReportGeneratorName: ReportGeneratorName,
      Type: Schema_Array(ReportType),
      ReportContext: ReportContext,
      ReportFrequency: ReportFrequency,
      ClientToken: ClientRequestToken,
      Description: Schema_optionalKey(Schema_String),
    }),
  );

export type UpdateLicenseManagerReportGeneratorRequest =
  typeof UpdateLicenseManagerReportGeneratorRequest.Type;

export const ReportGenerator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportGeneratorName: Schema_optionalKey(Schema_String),
    ReportType: Schema_optionalKey(Schema_Array(ReportType)),
    ReportContext: Schema_optionalKey(ReportContext),
    ReportFrequency: Schema_optionalKey(ReportFrequency),
    LicenseManagerReportGeneratorArn: Schema_optionalKey(Schema_String),
    LastRunStatus: Schema_optionalKey(Schema_String),
    LastRunFailureReason: Schema_optionalKey(Schema_String),
    LastReportGenerationTime: Schema_optionalKey(Schema_String),
    ReportCreatorAccount: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    S3Location: Schema_optionalKey(S3Location),
    CreateTime: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "ReportGenerator" }),
);

export type ReportGenerator = typeof ReportGenerator.Type;

export const GetLicenseConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseConfigurationId: Schema_optionalKey(Schema_String),
      LicenseConfigurationArn: Schema_optionalKey(Schema_String),
      Name: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      LicenseCountingType: Schema_optionalKey(LicenseCountingType),
      LicenseRules: Schema_optionalKey(Schema_Array(Schema_String)),
      LicenseCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      LicenseCountHardLimit: Schema_optionalKey(Schema_Boolean),
      ConsumedLicenses: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      Status: Schema_optionalKey(Schema_String),
      OwnerAccountId: Schema_optionalKey(Schema_String),
      ConsumedLicenseSummaryList: Schema_optionalKey(
        Schema_Array(ConsumedLicenseSummary),
      ),
      ManagedResourceSummaryList: Schema_optionalKey(
        Schema_Array(ManagedResourceSummary),
      ),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      ProductInformationList: Schema_optionalKey(
        Schema_Array(ProductInformation),
      ),
      AutomatedDiscoveryInformation: Schema_optionalKey(
        AutomatedDiscoveryInformation,
      ),
      DisassociateWhenNotFound: Schema_optionalKey(Schema_Boolean),
      LicenseExpiry: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
    }),
);

export type GetLicenseConfigurationResponse =
  typeof GetLicenseConfigurationResponse.Type;

export const LicenseConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseConfigurationId: Schema_optionalKey(Schema_String),
    LicenseConfigurationArn: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    LicenseCountingType: Schema_optionalKey(LicenseCountingType),
    LicenseRules: Schema_optionalKey(Schema_Array(Schema_String)),
    LicenseCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    LicenseCountHardLimit: Schema_optionalKey(Schema_Boolean),
    DisassociateWhenNotFound: Schema_optionalKey(Schema_Boolean),
    ConsumedLicenses: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Status: Schema_optionalKey(Schema_String),
    OwnerAccountId: Schema_optionalKey(Schema_String),
    ConsumedLicenseSummaryList: Schema_optionalKey(
      Schema_Array(ConsumedLicenseSummary),
    ),
    ManagedResourceSummaryList: Schema_optionalKey(
      Schema_Array(ManagedResourceSummary),
    ),
    ProductInformationList: Schema_optionalKey(
      Schema_Array(ProductInformation),
    ),
    AutomatedDiscoveryInformation: Schema_optionalKey(
      AutomatedDiscoveryInformation,
    ),
    LicenseExpiry: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "LicenseConfiguration" }),
);

export type LicenseConfiguration = typeof LicenseConfiguration.Type;

export const ListAssociationsForLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationAssociations: Schema_optionalKey(
        Schema_Array(LicenseConfigurationAssociation),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListAssociationsForLicenseConfigurationResponse =
  typeof ListAssociationsForLicenseConfigurationResponse.Type;

export const ListFailuresForLicenseConfigurationOperationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseOperationFailureList: Schema_optionalKey(
        Schema_Array(LicenseOperationFailure),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListFailuresForLicenseConfigurationOperationsResponse =
  typeof ListFailuresForLicenseConfigurationOperationsResponse.Type;

export const ListResourceInventoryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceInventoryList: Schema_optionalKey(
        Schema_Array(ResourceInventory),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListResourceInventoryResponse =
  typeof ListResourceInventoryResponse.Type;

export const ListUsageForLicenseConfigurationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurationUsageList: Schema_optionalKey(
        Schema_Array(LicenseConfigurationUsage),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListUsageForLicenseConfigurationResponse =
  typeof ListUsageForLicenseConfigurationResponse.Type;

export const ListResourceInventoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      Filters: Schema_optionalKey(Schema_Array(InventoryFilter)),
    }),
);

export type ListResourceInventoryRequest =
  typeof ListResourceInventoryRequest.Type;

export const LicenseConversionContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UsageOperation: Schema_optionalKey(UsageOperation),
    ProductCodes: Schema_optionalKey(Schema_Array(ProductCodeListItem)),
  }).annotate({ identifier: "LicenseConversionContext" }),
);

export type LicenseConversionContext = typeof LicenseConversionContext.Type;

export const GrantedLicense = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseArn: Schema_optionalKey(Arn),
    LicenseName: Schema_optionalKey(Schema_String),
    ProductName: Schema_optionalKey(Schema_String),
    ProductSKU: Schema_optionalKey(Schema_String),
    Issuer: Schema_optionalKey(IssuerDetails),
    HomeRegion: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(LicenseStatus),
    Validity: Schema_optionalKey(DatetimeRange),
    Beneficiary: Schema_optionalKey(Schema_String),
    Entitlements: Schema_optionalKey(Schema_Array(Entitlement)),
    ConsumptionConfiguration: Schema_optionalKey(ConsumptionConfiguration),
    LicenseMetadata: Schema_optionalKey(Schema_Array(Metadata)),
    CreateTime: Schema_optionalKey(ISO8601DateTime),
    Version: Schema_optionalKey(Schema_String),
    ReceivedMetadata: Schema_optionalKey(ReceivedMetadata),
  }).annotate({ identifier: "GrantedLicense" }),
);

export type GrantedLicense = typeof GrantedLicense.Type;

export const LicenseConfigurationRuleStatement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AndRuleStatement: Schema_optionalKey(AndRuleStatement),
      OrRuleStatement: Schema_optionalKey(OrRuleStatement),
      MatchingRuleStatement: Schema_optionalKey(MatchingRuleStatement),
    }).annotate({ identifier: "LicenseConfigurationRuleStatement" }),
  );

export type LicenseConfigurationRuleStatement =
  typeof LicenseConfigurationRuleStatement.Type;

export const LicenseRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AndRuleStatement: Schema_optionalKey(AndRuleStatement),
    OrRuleStatement: Schema_optionalKey(OrRuleStatement),
    MatchingRuleStatement: Schema_optionalKey(MatchingRuleStatement),
  }).annotate({ identifier: "LicenseRuleStatement" }),
);

export type LicenseRuleStatement = typeof LicenseRuleStatement.Type;

export const InstanceRuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AndRuleStatement: Schema_optionalKey(AndRuleStatement),
    OrRuleStatement: Schema_optionalKey(OrRuleStatement),
    MatchingRuleStatement: Schema_optionalKey(MatchingRuleStatement),
    ScriptRuleStatement: Schema_optionalKey(ScriptRuleStatement),
  }).annotate({ identifier: "InstanceRuleStatement" }),
);

export type InstanceRuleStatement = typeof InstanceRuleStatement.Type;

export const CrossRegionDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(RegionStatusMap),
  }).annotate({ identifier: "CrossRegionDiscoveryStatus" }),
);

export type CrossRegionDiscoveryStatus = typeof CrossRegionDiscoveryStatus.Type;

export const GetLicenseUsageResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseUsage: Schema_optionalKey(LicenseUsage),
  }),
);

export type GetLicenseUsageResponse = typeof GetLicenseUsageResponse.Type;

export const GetGrantResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Grant: Schema_optionalKey(Grant),
  }),
);

export type GetGrantResponse = typeof GetGrantResponse.Type;

export const ListDistributedGrantsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Grants: Schema_optionalKey(Schema_Array(Grant)),
      NextToken: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    License: Schema_optionalKey(License),
  }),
);

export type GetLicenseResponse = typeof GetLicenseResponse.Type;

export const ListLicenseVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Licenses: Schema_optionalKey(Schema_Array(License)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListLicenseVersionsResponse =
  typeof ListLicenseVersionsResponse.Type;

export const ListLicensesResponse = ListLicenseVersionsResponse;

export type ListLicensesResponse = typeof ListLicensesResponse.Type;

export const GetLicenseManagerReportGeneratorResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportGenerator: Schema_optionalKey(ReportGenerator),
    }),
  );

export type GetLicenseManagerReportGeneratorResponse =
  typeof GetLicenseManagerReportGeneratorResponse.Type;

export const ListLicenseManagerReportGeneratorsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReportGenerators: Schema_optionalKey(Schema_Array(ReportGenerator)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListLicenseManagerReportGeneratorsResponse =
  typeof ListLicenseManagerReportGeneratorsResponse.Type;

export const ListLicenseConfigurationsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConfigurations: Schema_optionalKey(
        Schema_Array(LicenseConfiguration),
      ),
      NextToken: Schema_optionalKey(Schema_String),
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
    Schema_Struct({
      ResourceArn: Arn,
      SourceLicenseContext: LicenseConversionContext,
      DestinationLicenseContext: LicenseConversionContext,
    }),
  );

export type CreateLicenseConversionTaskForResourceRequest =
  typeof CreateLicenseConversionTaskForResourceRequest.Type;

export const GetLicenseConversionTaskResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConversionTaskId: Schema_optionalKey(LicenseConversionTaskId),
      ResourceArn: Schema_optionalKey(Schema_String),
      SourceLicenseContext: Schema_optionalKey(LicenseConversionContext),
      DestinationLicenseContext: Schema_optionalKey(LicenseConversionContext),
      StatusMessage: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(LicenseConversionTaskStatus),
      StartTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LicenseConversionTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
  );

export type GetLicenseConversionTaskResponse =
  typeof GetLicenseConversionTaskResponse.Type;

export const LicenseConversionTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseConversionTaskId: Schema_optionalKey(LicenseConversionTaskId),
    ResourceArn: Schema_optionalKey(Schema_String),
    SourceLicenseContext: Schema_optionalKey(LicenseConversionContext),
    DestinationLicenseContext: Schema_optionalKey(LicenseConversionContext),
    Status: Schema_optionalKey(LicenseConversionTaskStatus),
    StatusMessage: Schema_optionalKey(Schema_String),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LicenseConversionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "LicenseConversionTask" }),
);

export type LicenseConversionTask = typeof LicenseConversionTask.Type;

export const ListReceivedLicensesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Licenses: Schema_optionalKey(Schema_Array(GrantedLicense)),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type ListReceivedLicensesResponse =
  typeof ListReceivedLicensesResponse.Type;

export const ListReceivedLicensesForOrganizationResponse =
  ListReceivedLicensesResponse;

export type ListReceivedLicensesForOrganizationResponse =
  typeof ListReceivedLicensesForOrganizationResponse.Type;

export const RuleStatement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LicenseConfigurationRuleStatement: Schema_optionalKey(
      LicenseConfigurationRuleStatement,
    ),
    LicenseRuleStatement: Schema_optionalKey(LicenseRuleStatement),
    InstanceRuleStatement: Schema_optionalKey(InstanceRuleStatement),
  }).annotate({ identifier: "RuleStatement" }),
);

export type RuleStatement = typeof RuleStatement.Type;

export const ServiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CrossAccountDiscovery: Schema_optionalKey(
      CrossAccountDiscoveryServiceStatus,
    ),
    CrossRegionDiscovery: Schema_optionalKey(CrossRegionDiscoveryStatus),
  }).annotate({ identifier: "ServiceStatus" }),
);

export type ServiceStatus = typeof ServiceStatus.Type;

export const ListLicenseConversionTasksResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseConversionTasks: Schema_optionalKey(
        Schema_Array(LicenseConversionTask),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListLicenseConversionTasksResponse =
  typeof ListLicenseConversionTasksResponse.Type;

export const LicenseAssetRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleStatement: RuleStatement,
  }).annotate({ identifier: "LicenseAssetRule" }),
);

export type LicenseAssetRule = typeof LicenseAssetRule.Type;

export const GetServiceSettingsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3BucketArn: Schema_optionalKey(Schema_String),
    SnsTopicArn: Schema_optionalKey(Schema_String),
    OrganizationConfiguration: Schema_optionalKey(OrganizationConfiguration),
    EnableCrossAccountsDiscovery: Schema_optionalKey(Schema_Boolean),
    LicenseManagerResourceShareArn: Schema_optionalKey(Schema_String),
    CrossRegionDiscoveryHomeRegion: Schema_optionalKey(Schema_String),
    CrossRegionDiscoverySourceRegions: Schema_optionalKey(
      Schema_Array(Schema_String),
    ),
    ServiceStatus: Schema_optionalKey(ServiceStatus),
  }),
);

export type GetServiceSettingsResponse = typeof GetServiceSettingsResponse.Type;

export const CreateLicenseAssetRulesetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: LicenseAssetResourceName,
      Description: Schema_optionalKey(LicenseAssetResourceDescription),
      Rules: Schema_Array(LicenseAssetRule),
      Tags: Schema_optionalKey(Schema_Array(Tag)),
      ClientToken: Schema_String,
    }),
  );

export type CreateLicenseAssetRulesetRequest =
  typeof CreateLicenseAssetRulesetRequest.Type;

export const UpdateLicenseAssetRulesetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(LicenseAssetResourceName),
      Description: Schema_optionalKey(LicenseAssetResourceDescription),
      Rules: Schema_Array(LicenseAssetRule),
      LicenseAssetRulesetArn: Arn,
      ClientToken: Schema_String,
    }),
  );

export type UpdateLicenseAssetRulesetRequest =
  typeof UpdateLicenseAssetRulesetRequest.Type;

export const LicenseAssetRuleset = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    Rules: Schema_Array(LicenseAssetRule),
    LicenseAssetRulesetArn: Arn,
  }).annotate({ identifier: "LicenseAssetRuleset" }),
);

export type LicenseAssetRuleset = typeof LicenseAssetRuleset.Type;

export const GetLicenseAssetRulesetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LicenseAssetRuleset: LicenseAssetRuleset,
    }),
);

export type GetLicenseAssetRulesetResponse =
  typeof GetLicenseAssetRulesetResponse.Type;

export const ListLicenseAssetRulesetsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseAssetRulesets: Schema_optionalKey(
        Schema_Array(LicenseAssetRuleset),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type ListLicenseAssetRulesetsResponse =
  typeof ListLicenseAssetRulesetsResponse.Type;
