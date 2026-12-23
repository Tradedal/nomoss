// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/channel-handshake\\/)?ch-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/channel-contract\\/)?cc-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/program-management-account\\/pma-[a-z0-9]{13}(\\/relationship\\/rs-[a-z0-9]{13})?)|(pma|rs)-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/program-management-account\\/)?pma-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/program-management-account\\/pma-[a-z0-9]{13}\\/relationship\\/)?rs-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F\\x20]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/(program-management-account\\/pma-[a-z0-9]{13}(\\/relationship\\/rs-[a-z0-9]{13})?|channel-handshake\\/ch-[a-z0-9]{13}|channel-contract\\/cc-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ch-[a-z0-9]{13}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^cc-[a-z0-9]{13}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^pma-[a-z0-9]{13}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rs-[a-z0-9]{13}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\x00-\\x7E\\xA9\\xAE\\xA2-\\xA5\\u202F]+$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(pma|rs)-[a-z0-9]{13}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\p{Z}*[^\\p{C}\\p{Z}][^\\p{C}]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(Schema_String),
    resourceType: optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    serviceCode: optionalKey(Schema_String),
    quotaCode: optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "Catalog" }),
  ),
);

export type Catalog = typeof Catalog.Type;

export const ChannelHandshakeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "ChannelHandshakeIdentifier" }),
  ),
);

export type ChannelHandshakeIdentifier = typeof ChannelHandshakeIdentifier.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUEST_VALIDATION_FAILED"),
    Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ChannelContractIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(1011),
    schemaPattern_3.annotate({ identifier: "ChannelContractIdentifier" }),
  ),
);

export type ChannelContractIdentifier = typeof ChannelContractIdentifier.Type;

export const CancellationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "CancellationReason" }),
  ),
);

export type CancellationReason = typeof CancellationReason.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const ChannelContractType = /* @__PURE__ */ initializeSchema(() =>
  Literal("MANAGED_SERVICES_ATTESTATION").annotate({
    identifier: "ChannelContractType",
  }),
);

export type ChannelContractType = typeof ChannelContractType.Type;

export const HandshakeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("START_SERVICE_PERIOD"),
    Literal("REVOKE_SERVICE_PERIOD"),
    Literal("PROGRAM_MANAGEMENT_ACCOUNT"),
  ]).annotate({ identifier: "HandshakeType" }),
);

export type HandshakeType = typeof HandshakeType.Type;

export const AssociatedResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(16),
      isMaxCodePoints(1011),
      schemaPattern_6.annotate({ identifier: "AssociatedResourceIdentifier" }),
    ),
);

export type AssociatedResourceIdentifier =
  typeof AssociatedResourceIdentifier.Type;

export const Program = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SOLUTION_PROVIDER"),
    Literal("DISTRIBUTION"),
    Literal("DISTRIBUTION_SELLER"),
    Literal("MANAGED_SERVICES_PROVIDER"),
  ]).annotate({ identifier: "Program" }),
);

export type Program = typeof Program.Type;

export const ProgramManagementAccountDisplayName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(30),
      schemaPattern_4.annotate({
        identifier: "ProgramManagementAccountDisplayName",
      }),
    ),
  );

export type ProgramManagementAccountDisplayName =
  typeof ProgramManagementAccountDisplayName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_7.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const ProgramManagementAccountType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("RESALE_BILLING_TRANSFER"),
      Literal("MANAGED_SERVICES"),
    ]).annotate({ identifier: "ProgramManagementAccountType" }),
);

export type ProgramManagementAccountType =
  typeof ProgramManagementAccountType.Type;

export const AssociationType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DOWNSTREAM_SELLER"),
    Literal("END_CUSTOMER"),
    Literal("INTERNAL"),
    Literal("MANAGED_SERVICES_END_CUSTOMER"),
  ]).annotate({ identifier: "AssociationType" }),
);

export type AssociationType = typeof AssociationType.Type;

export const ProgramManagementAccountIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(1011),
      schemaPattern_8.annotate({
        identifier: "ProgramManagementAccountIdentifier",
      }),
    ),
  );

export type ProgramManagementAccountIdentifier =
  typeof ProgramManagementAccountIdentifier.Type;

export const RelationshipDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(30),
    schemaPattern_4.annotate({ identifier: "RelationshipDisplayName" }),
  ),
);

export type RelationshipDisplayName = typeof RelationshipDisplayName.Type;

export const ResaleAccountModel = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DISTRIBUTOR"),
    Literal("END_CUSTOMER"),
    Literal("SOLUTION_PROVIDER"),
  ]).annotate({ identifier: "ResaleAccountModel" }),
);

export type ResaleAccountModel = typeof ResaleAccountModel.Type;

export const Sector = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMMERCIAL"),
    Literal("GOVERNMENT"),
    Literal("GOVERNMENT_EXCEPTION"),
  ]).annotate({ identifier: "Sector" }),
);

export type Sector = typeof Sector.Type;

export const AccountScope = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENTIRE_ORGANIZATION"),
    Literal("SPECIFIC_MEMBER_ACCOUNTS"),
  ]).annotate({ identifier: "AccountScope" }),
);

export type AccountScope = typeof AccountScope.Type;

export const RelationshipIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(1011),
    schemaPattern_9.annotate({ identifier: "RelationshipIdentifier" }),
  ),
);

export type RelationshipIdentifier = typeof RelationshipIdentifier.Type;

export const ChannelContractStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACCEPTED"),
    Literal("EXPIRED"),
    Literal("CANCELED"),
    Literal("INACTIVE"),
  ]).annotate({ identifier: "ChannelContractStatus" }),
);

export type ChannelContractStatus = typeof ChannelContractStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048),
    schemaPattern_10.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SENDER"), Literal("RECEIVER")]).annotate({
    identifier: "ParticipantType",
  }),
);

export type ParticipantType = typeof ParticipantType.Type;

export const HandshakeStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING"),
    Literal("ACCEPTED"),
    Literal("REJECTED"),
    Literal("CANCELED"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "HandshakeStatus" }),
);

export type HandshakeStatus = typeof HandshakeStatus.Type;

export const ProgramManagementAccountStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("PENDING"),
      Literal("ACTIVE"),
      Literal("INACTIVE"),
    ]).annotate({ identifier: "ProgramManagementAccountStatus" }),
);

export type ProgramManagementAccountStatus =
  typeof ProgramManagementAccountStatus.Type;

export const TaggableArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_11.annotate({ identifier: "TaggableArn" }),
  ),
);

export type TaggableArn = typeof TaggableArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Revision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10),
    schemaPattern_7.annotate({ identifier: "Revision" }),
  ),
);

export type Revision = typeof Revision.Type;

export const ChannelHandshakeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(16),
    schemaPattern_13.annotate({ identifier: "ChannelHandshakeId" }),
  ),
);

export type ChannelHandshakeId = typeof ChannelHandshakeId.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const ChannelContractId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(16),
    schemaPattern_14.annotate({ identifier: "ChannelContractId" }),
  ),
);

export type ChannelContractId = typeof ChannelContractId.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256),
    schemaPattern_12.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ProgramManagementAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(17),
    isMaxCodePoints(17),
    schemaPattern_15.annotate({ identifier: "ProgramManagementAccountId" }),
  ),
);

export type ProgramManagementAccountId = typeof ProgramManagementAccountId.Type;

export const RelationshipId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(16),
    schemaPattern_16.annotate({ identifier: "RelationshipId" }),
  ),
);

export type RelationshipId = typeof RelationshipId.Type;

export const PartnerProfileDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(40),
    schemaPattern_17.annotate({ identifier: "PartnerProfileDisplayName" }),
  ),
);

export type PartnerProfileDisplayName = typeof PartnerProfileDisplayName.Type;

export const AssociatedResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(17),
    schemaPattern_18.annotate({ identifier: "AssociatedResourceId" }),
  ),
);

export type AssociatedResourceId = typeof AssociatedResourceId.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Ascending"), Literal("Descending")]).annotate({
    identifier: "SortOrder",
  }),
);

export type SortOrder = typeof SortOrder.Type;

export const ListProgramManagementAccountsSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("UpdatedAt").annotate({
      identifier: "ListProgramManagementAccountsSortName",
    }),
  );

export type ListProgramManagementAccountsSortName =
  typeof ListProgramManagementAccountsSortName.Type;

export const ListRelationshipsSortName = /* @__PURE__ */ initializeSchema(() =>
  Literal("UpdatedAt").annotate({ identifier: "ListRelationshipsSortName" }),
);

export type ListRelationshipsSortName = typeof ListRelationshipsSortName.Type;

export const ChannelContractLegalEntityName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(300),
      schemaPattern_4.annotate({
        identifier: "ChannelContractLegalEntityName",
      }),
    ),
);

export type ChannelContractLegalEntityName =
  typeof ChannelContractLegalEntityName.Type;

export const ManagedServicesSupportedService = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("MONITORING"),
      Literal("PATCHING"),
      Literal("SECURITY"),
      Literal("BACKUP_AND_DISASTER_RECOVERY"),
      Literal("FINANCIAL_OPERATIONS"),
      Literal("INFRASTRUCTURE_AS_CODE_AND_AUTOMATION"),
      Literal("WELL_ARCHITECTED"),
      Literal("ARTIFICIAL_INTELLIGENCE_AND_MACHINE_LEARNING_OPERATIONS"),
    ]).annotate({ identifier: "ManagedServicesSupportedService" }),
);

export type ManagedServicesSupportedService =
  typeof ManagedServicesSupportedService.Type;

export const ChannelContractSignatoryName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4.annotate({ identifier: "ChannelContractSignatoryName" }),
    ),
);

export type ChannelContractSignatoryName =
  typeof ChannelContractSignatoryName.Type;

export const ChannelContractSignatoryEmail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_19.annotate({
        identifier: "ChannelContractSignatoryEmail",
      }),
    ),
);

export type ChannelContractSignatoryEmail =
  typeof ChannelContractSignatoryEmail.Type;

export const Note = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(300),
    schemaPattern_4.annotate({ identifier: "Note" }),
  ),
);

export type Note = typeof Note.Type;

export const ServicePeriodType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("MINIMUM_NOTICE_PERIOD"),
    Literal("FIXED_COMMITMENT_PERIOD"),
  ]).annotate({ identifier: "ServicePeriodType" }),
);

export type ServicePeriodType = typeof ServicePeriodType.Type;

export const MinimumNoticeDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10),
    schemaPattern_7.annotate({ identifier: "MinimumNoticeDays" }),
  ),
);

export type MinimumNoticeDays = typeof MinimumNoticeDays.Type;

export const Coverage = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ENTIRE_ORGANIZATION"),
    Literal("MANAGEMENT_ACCOUNT_ONLY"),
  ]).annotate({ identifier: "Coverage" }),
);

export type Coverage = typeof Coverage.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("DISTRIBUTOR"), Literal("DISTRIBUTION_SELLER")]).annotate({
    identifier: "Provider",
  }),
);

export type Provider = typeof Provider.Type;

export const ManagedServicesAttestationTypeSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("UpdatedAt").annotate({
      identifier: "ManagedServicesAttestationTypeSortName",
    }),
  );

export type ManagedServicesAttestationTypeSortName =
  typeof ManagedServicesAttestationTypeSortName.Type;

export const StartServicePeriodTypeSortName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("UpdatedAt").annotate({
      identifier: "StartServicePeriodTypeSortName",
    }),
);

export type StartServicePeriodTypeSortName =
  typeof StartServicePeriodTypeSortName.Type;

export const RevokeServicePeriodTypeSortName = /* @__PURE__ */ initializeSchema(
  () =>
    Literal("UpdatedAt").annotate({
      identifier: "RevokeServicePeriodTypeSortName",
    }),
);

export type RevokeServicePeriodTypeSortName =
  typeof RevokeServicePeriodTypeSortName.Type;

export const ProgramManagementAccountTypeSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("UpdatedAt").annotate({
      identifier: "ProgramManagementAccountTypeSortName",
    }),
  );

export type ProgramManagementAccountTypeSortName =
  typeof ProgramManagementAccountTypeSortName.Type;

export const City = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_20.annotate({ identifier: "City" }),
  ),
);

export type City = typeof City.Type;

export const StateOrRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(50),
    schemaPattern_20.annotate({ identifier: "StateOrRegion" }),
  ),
);

export type StateOrRegion = typeof StateOrRegion.Type;

export const PostalCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(10),
    schemaPattern_20.annotate({ identifier: "PostalCode" }),
  ),
);

export type PostalCode = typeof PostalCode.Type;

export const CountryCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(2),
    schemaPattern_21.annotate({ identifier: "CountryCode" }),
  ),
);

export type CountryCode = typeof CountryCode.Type;

export const AddressLine = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(200),
    schemaPattern_20.annotate({ identifier: "AddressLine" }),
  ),
);

export type AddressLine = typeof AddressLine.Type;

export const AcceptChannelHandshakeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: Catalog,
      identifier: ChannelHandshakeIdentifier,
    }),
);

export type AcceptChannelHandshakeRequest =
  typeof AcceptChannelHandshakeRequest.Type;

export const CancelChannelHandshakeRequest = AcceptChannelHandshakeRequest;

export type CancelChannelHandshakeRequest =
  typeof CancelChannelHandshakeRequest.Type;

export const RejectChannelHandshakeRequest = AcceptChannelHandshakeRequest;

export type RejectChannelHandshakeRequest =
  typeof RejectChannelHandshakeRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const GetChannelContractRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Catalog,
    identifier: ChannelContractIdentifier,
  }),
);

export type GetChannelContractRequest = typeof GetChannelContractRequest.Type;

export const CancelChannelContractRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: Catalog,
      identifier: ChannelContractIdentifier,
      reason: optionalKey(CancellationReason),
      clientToken: optionalKey(ClientToken),
    }),
);

export type CancelChannelContractRequest =
  typeof CancelChannelContractRequest.Type;

export const ProgramManagementAccountTypeFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programs: optionalKey(Schema_Array(Program)),
    }).annotate({ identifier: "ProgramManagementAccountTypeFilters" }),
  );

export type ProgramManagementAccountTypeFilters =
  typeof ProgramManagementAccountTypeFilters.Type;

export const ProgramManagementAccountHandshakeDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      program: optionalKey(Program),
    }).annotate({ identifier: "ProgramManagementAccountHandshakeDetail" }),
  );

export type ProgramManagementAccountHandshakeDetail =
  typeof ProgramManagementAccountHandshakeDetail.Type;

export const DeleteProgramManagementAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Catalog,
      identifier: ProgramManagementAccountIdentifier,
      clientToken: optionalKey(ClientToken),
    }),
  );

export type DeleteProgramManagementAccountRequest =
  typeof DeleteProgramManagementAccountRequest.Type;

export const DeleteRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Catalog,
    identifier: RelationshipIdentifier,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    clientToken: optionalKey(ClientToken),
  }),
);

export type DeleteRelationshipRequest = typeof DeleteRelationshipRequest.Type;

export const GetRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Catalog,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    identifier: RelationshipIdentifier,
  }),
);

export type GetRelationshipRequest = typeof GetRelationshipRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: TaggableArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: TaggableArn,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProgramManagementAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Catalog,
      identifier: ProgramManagementAccountIdentifier,
      revision: optionalKey(Revision),
      displayName: optionalKey(ProgramManagementAccountDisplayName),
    }),
  );

export type UpdateProgramManagementAccountRequest =
  typeof UpdateProgramManagementAccountRequest.Type;

export const AcceptChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ChannelHandshakeId),
      arn: optionalKey(Arn),
      status: optionalKey(HandshakeStatus),
    }).annotate({ identifier: "AcceptChannelHandshakeDetail" }),
);

export type AcceptChannelHandshakeDetail =
  typeof AcceptChannelHandshakeDetail.Type;

export const CancelChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ChannelHandshakeId),
      arn: optionalKey(Arn),
      status: optionalKey(HandshakeStatus),
    }).annotate({ identifier: "CancelChannelHandshakeDetail" }),
);

export type CancelChannelHandshakeDetail =
  typeof CancelChannelHandshakeDetail.Type;

export const CreateChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ChannelHandshakeId),
      arn: optionalKey(Arn),
    }).annotate({ identifier: "CreateChannelHandshakeDetail" }),
);

export type CreateChannelHandshakeDetail =
  typeof CreateChannelHandshakeDetail.Type;

export const RejectChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ChannelHandshakeId),
      arn: optionalKey(Arn),
      status: optionalKey(HandshakeStatus),
    }).annotate({ identifier: "RejectChannelHandshakeDetail" }),
);

export type RejectChannelHandshakeDetail =
  typeof RejectChannelHandshakeDetail.Type;

export const CancelChannelContractDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ChannelContractId),
      arn: optionalKey(Arn),
      status: optionalKey(ChannelContractStatus),
      cancellationReason: optionalKey(CancellationReason),
    }).annotate({ identifier: "CancelChannelContractDetail" }),
);

export type CancelChannelContractDetail =
  typeof CancelChannelContractDetail.Type;

export const CreateChannelContractDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ChannelContractId),
      arn: optionalKey(Arn),
    }).annotate({ identifier: "CreateChannelContractDetail" }),
);

export type CreateChannelContractDetail =
  typeof CreateChannelContractDetail.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CreateProgramManagementAccountDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(ProgramManagementAccountId),
      arn: optionalKey(Arn),
    }).annotate({ identifier: "CreateProgramManagementAccountDetail" }),
  );

export type CreateProgramManagementAccountDetail =
  typeof CreateProgramManagementAccountDetail.Type;

export const ProgramManagementAccountSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(ProgramManagementAccountId),
      revision: optionalKey(Revision),
      catalog: optionalKey(Catalog),
      program: optionalKey(Program),
      displayName: optionalKey(ProgramManagementAccountDisplayName),
      accountId: optionalKey(AccountId),
      arn: optionalKey(Arn),
      createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      updatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
      startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      status: optionalKey(ProgramManagementAccountStatus),
      type: optionalKey(ProgramManagementAccountType),
    }).annotate({ identifier: "ProgramManagementAccountSummary" }),
);

export type ProgramManagementAccountSummary =
  typeof ProgramManagementAccountSummary.Type;

export const UpdateProgramManagementAccountDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(ProgramManagementAccountId),
      arn: optionalKey(Arn),
      revision: optionalKey(Revision),
      displayName: optionalKey(ProgramManagementAccountDisplayName),
    }).annotate({ identifier: "UpdateProgramManagementAccountDetail" }),
  );

export type UpdateProgramManagementAccountDetail =
  typeof UpdateProgramManagementAccountDetail.Type;

export const CreateRelationshipDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Arn),
    id: optionalKey(RelationshipId),
  }).annotate({ identifier: "CreateRelationshipDetail" }),
);

export type CreateRelationshipDetail = typeof CreateRelationshipDetail.Type;

export const RelationshipDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Arn),
    id: optionalKey(RelationshipId),
    revision: optionalKey(Revision),
    catalog: optionalKey(Catalog),
    associationType: optionalKey(AssociationType),
    programManagementAccountId: optionalKey(ProgramManagementAccountId),
    associatedAccountId: optionalKey(AccountId),
    displayName: optionalKey(RelationshipDisplayName),
    resaleAccountModel: optionalKey(ResaleAccountModel),
    sector: optionalKey(Sector),
    accountScope: optionalKey(AccountScope),
    channelContractId: optionalKey(ChannelContractId),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    updatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    endDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "RelationshipDetail" }),
);

export type RelationshipDetail = typeof RelationshipDetail.Type;

export const RelationshipSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Arn),
    id: optionalKey(RelationshipId),
    revision: optionalKey(Revision),
    catalog: optionalKey(Catalog),
    associationType: optionalKey(AssociationType),
    programManagementAccountId: optionalKey(ProgramManagementAccountId),
    associatedAccountId: optionalKey(AccountId),
    displayName: optionalKey(RelationshipDisplayName),
    sector: optionalKey(Sector),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    updatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "RelationshipSummary" }),
);

export type RelationshipSummary = typeof RelationshipSummary.Type;

export const UpdateRelationshipDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(Arn),
    id: optionalKey(RelationshipId),
    revision: optionalKey(Revision),
    displayName: optionalKey(RelationshipDisplayName),
  }).annotate({ identifier: "UpdateRelationshipDetail" }),
);

export type UpdateRelationshipDetail = typeof UpdateRelationshipDetail.Type;

export const ListProgramManagementAccountsSortBase =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sortOrder: SortOrder,
      sortBy: ListProgramManagementAccountsSortName,
    }).annotate({ identifier: "ListProgramManagementAccountsSortBase" }),
  );

export type ListProgramManagementAccountsSortBase =
  typeof ListProgramManagementAccountsSortBase.Type;

export const ListRelationshipsSortBase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortOrder: SortOrder,
    sortBy: ListRelationshipsSortName,
  }).annotate({ identifier: "ListRelationshipsSortBase" }),
);

export type ListRelationshipsSortBase = typeof ListRelationshipsSortBase.Type;

export const ManagedServicesAttestationTypeFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      relationshipIdentifiers: optionalKey(
        Schema_Array(RelationshipIdentifier),
      ),
      legalEntityNames: optionalKey(
        Schema_Array(ChannelContractLegalEntityName),
      ),
    }).annotate({ identifier: "ManagedServicesAttestationTypeFilters" }),
  );

export type ManagedServicesAttestationTypeFilters =
  typeof ManagedServicesAttestationTypeFilters.Type;

export const ManagedServicesAttestationSummaryDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      legalEntityName: ChannelContractLegalEntityName,
      relationshipIdentifier: RelationshipIdentifier,
      programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
      memberAccountIds: optionalKey(Schema_Array(AccountId)),
      endDate: Schema_String.annotate({ format: "date-time" }),
      supportedServices: Schema_Array(ManagedServicesSupportedService),
    }).annotate({ identifier: "ManagedServicesAttestationSummaryDetails" }),
  );

export type ManagedServicesAttestationSummaryDetails =
  typeof ManagedServicesAttestationSummaryDetails.Type;

export const RevokeServicePeriodPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    note: optionalKey(Note),
  }).annotate({ identifier: "RevokeServicePeriodPayload" }),
);

export type RevokeServicePeriodPayload = typeof RevokeServicePeriodPayload.Type;

export const StartServicePeriodTypeFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      servicePeriodTypes: optionalKey(Schema_Array(ServicePeriodType)),
    }).annotate({ identifier: "StartServicePeriodTypeFilters" }),
);

export type StartServicePeriodTypeFilters =
  typeof StartServicePeriodTypeFilters.Type;

export const RevokeServicePeriodTypeFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      servicePeriodTypes: optionalKey(Schema_Array(ServicePeriodType)),
    }).annotate({ identifier: "RevokeServicePeriodTypeFilters" }),
);

export type RevokeServicePeriodTypeFilters =
  typeof RevokeServicePeriodTypeFilters.Type;

export const StartServicePeriodPayload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    note: optionalKey(Note),
    servicePeriodType: ServicePeriodType,
    minimumNoticeDays: optionalKey(MinimumNoticeDays),
    endDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "StartServicePeriodPayload" }),
);

export type StartServicePeriodPayload = typeof StartServicePeriodPayload.Type;

export const StartServicePeriodHandshakeDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      note: optionalKey(Note),
      servicePeriodType: optionalKey(ServicePeriodType),
      minimumNoticeDays: optionalKey(MinimumNoticeDays),
      startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      endDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "StartServicePeriodHandshakeDetail" }),
  );

export type StartServicePeriodHandshakeDetail =
  typeof StartServicePeriodHandshakeDetail.Type;

export const RevokeServicePeriodHandshakeDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      note: optionalKey(Note),
      servicePeriodType: optionalKey(ServicePeriodType),
      minimumNoticeDays: optionalKey(MinimumNoticeDays),
      startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      endDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "RevokeServicePeriodHandshakeDetail" }),
  );

export type RevokeServicePeriodHandshakeDetail =
  typeof RevokeServicePeriodHandshakeDetail.Type;

export const ResoldEnterprise = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    coverage: Coverage,
    tamLocation: Schema_String,
    chargeAccountId: optionalKey(AccountId),
  }).annotate({ identifier: "ResoldEnterprise" }),
);

export type ResoldEnterprise = typeof ResoldEnterprise.Type;

export const ResoldUnifiedOperations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    coverage: Coverage,
    tamLocation: Schema_String,
    chargeAccountId: optionalKey(AccountId),
  }).annotate({ identifier: "ResoldUnifiedOperations" }),
);

export type ResoldUnifiedOperations = typeof ResoldUnifiedOperations.Type;

export const PartnerLedSupport = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    coverage: Coverage,
    provider: optionalKey(Provider),
    tamLocation: Schema_String,
  }).annotate({ identifier: "PartnerLedSupport" }),
);

export type PartnerLedSupport = typeof PartnerLedSupport.Type;

export const ManagedServicesAttestationTypeSort =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sortOrder: SortOrder,
      sortBy: ManagedServicesAttestationTypeSortName,
    }).annotate({ identifier: "ManagedServicesAttestationTypeSort" }),
  );

export type ManagedServicesAttestationTypeSort =
  typeof ManagedServicesAttestationTypeSort.Type;

export const StartServicePeriodTypeSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sortOrder: SortOrder,
    sortBy: StartServicePeriodTypeSortName,
  }).annotate({ identifier: "StartServicePeriodTypeSort" }),
);

export type StartServicePeriodTypeSort = typeof StartServicePeriodTypeSort.Type;

export const RevokeServicePeriodTypeSort = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      sortOrder: SortOrder,
      sortBy: RevokeServicePeriodTypeSortName,
    }).annotate({ identifier: "RevokeServicePeriodTypeSort" }),
);

export type RevokeServicePeriodTypeSort =
  typeof RevokeServicePeriodTypeSort.Type;

export const ProgramManagementAccountTypeSort =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      sortOrder: SortOrder,
      sortBy: ProgramManagementAccountTypeSortName,
    }).annotate({ identifier: "ProgramManagementAccountTypeSort" }),
  );

export type ProgramManagementAccountTypeSort =
  typeof ProgramManagementAccountTypeSort.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    city: City,
    stateOrRegion: StateOrRegion,
    postalCode: PostalCode,
    countryCode: CountryCode,
    addressLine: AddressLine,
    addressLine2: optionalKey(AddressLine),
  }).annotate({ identifier: "Address", format: "password" }),
);

export type Address = typeof Address.Type;

export const AcceptChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelHandshakeDetail: optionalKey(AcceptChannelHandshakeDetail),
    }),
);

export type AcceptChannelHandshakeResponse =
  typeof AcceptChannelHandshakeResponse.Type;

export const CancelChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelHandshakeDetail: optionalKey(CancelChannelHandshakeDetail),
    }),
);

export type CancelChannelHandshakeResponse =
  typeof CancelChannelHandshakeResponse.Type;

export const CreateChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelHandshakeDetail: optionalKey(CreateChannelHandshakeDetail),
    }),
);

export type CreateChannelHandshakeResponse =
  typeof CreateChannelHandshakeResponse.Type;

export const RejectChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelHandshakeDetail: optionalKey(RejectChannelHandshakeDetail),
    }),
);

export type RejectChannelHandshakeResponse =
  typeof RejectChannelHandshakeResponse.Type;

export const CancelChannelContractResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelContractDetail: optionalKey(CancelChannelContractDetail),
    }),
);

export type CancelChannelContractResponse =
  typeof CancelChannelContractResponse.Type;

export const CreateChannelContractResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      channelContractDetail: optionalKey(CreateChannelContractDetail),
    }),
);

export type CreateChannelContractResponse =
  typeof CreateChannelContractResponse.Type;

export const CreateProgramManagementAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Catalog,
      program: Program,
      displayName: ProgramManagementAccountDisplayName,
      accountId: AccountId,
      clientToken: optionalKey(ClientToken),
      tags: optionalKey(Schema_Array(Tag)),
      type: optionalKey(ProgramManagementAccountType),
    }),
  );

export type CreateProgramManagementAccountRequest =
  typeof CreateProgramManagementAccountRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: TaggableArn,
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateProgramManagementAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programManagementAccountDetail: optionalKey(
        CreateProgramManagementAccountDetail,
      ),
    }),
  );

export type CreateProgramManagementAccountResponse =
  typeof CreateProgramManagementAccountResponse.Type;

export const ListProgramManagementAccountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(Schema_Array(ProgramManagementAccountSummary)),
      nextToken: optionalKey(NextToken),
    }),
  );

export type ListProgramManagementAccountsResponse =
  typeof ListProgramManagementAccountsResponse.Type;

export const UpdateProgramManagementAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      programManagementAccountDetail: optionalKey(
        UpdateProgramManagementAccountDetail,
      ),
    }),
  );

export type UpdateProgramManagementAccountResponse =
  typeof UpdateProgramManagementAccountResponse.Type;

export const CreateRelationshipResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relationshipDetail: optionalKey(CreateRelationshipDetail),
  }),
);

export type CreateRelationshipResponse = typeof CreateRelationshipResponse.Type;

export const GetRelationshipResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relationshipDetail: optionalKey(RelationshipDetail),
  }),
);

export type GetRelationshipResponse = typeof GetRelationshipResponse.Type;

export const ListRelationshipsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(Schema_Array(RelationshipSummary)),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListRelationshipsResponse = typeof ListRelationshipsResponse.Type;

export const UpdateRelationshipResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    relationshipDetail: optionalKey(UpdateRelationshipDetail),
  }),
);

export type UpdateRelationshipResponse = typeof UpdateRelationshipResponse.Type;

export const ListProgramManagementAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      catalog: Catalog,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      displayNames: optionalKey(
        Schema_Array(ProgramManagementAccountDisplayName),
      ),
      programs: optionalKey(Schema_Array(Program)),
      accountIds: optionalKey(Schema_Array(AccountId)),
      statuses: optionalKey(Schema_Array(ProgramManagementAccountStatus)),
      sort: optionalKey(ListProgramManagementAccountsSortBase),
      nextToken: optionalKey(NextToken),
      type: optionalKey(ProgramManagementAccountType),
    }),
  );

export type ListProgramManagementAccountsRequest =
  typeof ListProgramManagementAccountsRequest.Type;

export const ListRelationshipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Catalog,
    maxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    associatedAccountIds: optionalKey(Schema_Array(AccountId)),
    associationTypes: optionalKey(Schema_Array(AssociationType)),
    displayNames: optionalKey(Schema_Array(RelationshipDisplayName)),
    programManagementAccountIdentifiers: optionalKey(
      Schema_Array(ProgramManagementAccountIdentifier),
    ),
    sort: optionalKey(ListRelationshipsSortBase),
    nextToken: optionalKey(NextToken),
  }),
);

export type ListRelationshipsRequest = typeof ListRelationshipsRequest.Type;

export const ListChannelContractsTypeFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          managedServicesAttestationTypeFilters:
            ManagedServicesAttestationTypeFilters,
        }).annotate({ title: "managedServicesAttestationTypeFilters" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ListChannelContractsTypeFilters" }),
);

export type ListChannelContractsTypeFilters =
  typeof ListChannelContractsTypeFilters.Type;

export const ChannelContractSummaryDetails = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          managedServicesAttestationDetails:
            ManagedServicesAttestationSummaryDetails,
        }).annotate({ title: "managedServicesAttestationDetails" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ChannelContractSummaryDetails" }),
);

export type ChannelContractSummaryDetails =
  typeof ChannelContractSummaryDetails.Type;

export const ListChannelHandshakesTypeFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          startServicePeriodTypeFilters: StartServicePeriodTypeFilters,
        }).annotate({ title: "startServicePeriodTypeFilters" }),
        Struct({
          revokeServicePeriodTypeFilters: RevokeServicePeriodTypeFilters,
        }).annotate({ title: "revokeServicePeriodTypeFilters" }),
        Struct({
          programManagementAccountTypeFilters:
            ProgramManagementAccountTypeFilters,
        }).annotate({ title: "programManagementAccountTypeFilters" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ListChannelHandshakesTypeFilters" }),
  );

export type ListChannelHandshakesTypeFilters =
  typeof ListChannelHandshakesTypeFilters.Type;

export const ChannelHandshakePayload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        startServicePeriodPayload: StartServicePeriodPayload,
      }).annotate({ title: "startServicePeriodPayload" }),
      Struct({
        revokeServicePeriodPayload: RevokeServicePeriodPayload,
      }).annotate({ title: "revokeServicePeriodPayload" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChannelHandshakePayload" }),
);

export type ChannelHandshakePayload = typeof ChannelHandshakePayload.Type;

export const HandshakeDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        startServicePeriodHandshakeDetail: StartServicePeriodHandshakeDetail,
      }).annotate({ title: "startServicePeriodHandshakeDetail" }),
      Struct({
        revokeServicePeriodHandshakeDetail: RevokeServicePeriodHandshakeDetail,
      }).annotate({ title: "revokeServicePeriodHandshakeDetail" }),
      Struct({
        programManagementAccountHandshakeDetail:
          ProgramManagementAccountHandshakeDetail,
      }).annotate({ title: "programManagementAccountHandshakeDetail" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HandshakeDetail" }),
);

export type HandshakeDetail = typeof HandshakeDetail.Type;

export const SupportPlan = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        resoldEnterprise: ResoldEnterprise,
      }).annotate({ title: "resoldEnterprise" }),
      Struct({
        partnerLedSupport: PartnerLedSupport,
      }).annotate({ title: "partnerLedSupport" }),
      Struct({
        resoldUnifiedOperations: ResoldUnifiedOperations,
      }).annotate({ title: "resoldUnifiedOperations" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SupportPlan" }),
);

export type SupportPlan = typeof SupportPlan.Type;

export const ListChannelContractsTypeSort = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          managedServicesAttestationTypeSort:
            ManagedServicesAttestationTypeSort,
        }).annotate({ title: "managedServicesAttestationTypeSort" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ListChannelContractsTypeSort" }),
);

export type ListChannelContractsTypeSort =
  typeof ListChannelContractsTypeSort.Type;

export const ListChannelHandshakesTypeSort = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          startServicePeriodTypeSort: StartServicePeriodTypeSort,
        }).annotate({ title: "startServicePeriodTypeSort" }),
        Struct({
          revokeServicePeriodTypeSort: RevokeServicePeriodTypeSort,
        }).annotate({ title: "revokeServicePeriodTypeSort" }),
        Struct({
          programManagementAccountTypeSort: ProgramManagementAccountTypeSort,
        }).annotate({ title: "programManagementAccountTypeSort" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ListChannelHandshakesTypeSort" }),
);

export type ListChannelHandshakesTypeSort =
  typeof ListChannelHandshakesTypeSort.Type;

export const ManagedServicesAttestationPayload =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      legalEntityName: ChannelContractLegalEntityName,
      relationshipIdentifier: RelationshipIdentifier,
      programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
      memberAccountIds: optionalKey(Schema_Array(AccountId)),
      endDate: Schema_String.annotate({ format: "date-time" }),
      supportedServices: Schema_Array(ManagedServicesSupportedService),
      legalEntityAddress: Address,
      signatoryName: ChannelContractSignatoryName,
      signatoryEmail: ChannelContractSignatoryEmail,
    }).annotate({ identifier: "ManagedServicesAttestationPayload" }),
  );

export type ManagedServicesAttestationPayload =
  typeof ManagedServicesAttestationPayload.Type;

export const ManagedServicesAttestationDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      legalEntityName: ChannelContractLegalEntityName,
      relationshipIdentifier: RelationshipIdentifier,
      programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
      memberAccountIds: optionalKey(Schema_Array(AccountId)),
      endDate: Schema_String.annotate({ format: "date-time" }),
      supportedServices: Schema_Array(ManagedServicesSupportedService),
      signatoryName: ChannelContractSignatoryName,
      signatoryEmail: ChannelContractSignatoryEmail,
      legalEntityAddress: optionalKey(Address),
    }).annotate({ identifier: "ManagedServicesAttestationDetails" }),
  );

export type ManagedServicesAttestationDetails =
  typeof ManagedServicesAttestationDetails.Type;

export const ChannelContractSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: ChannelContractId,
    arn: Arn,
    catalog: Catalog,
    contractType: ChannelContractType,
    status: ChannelContractStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    respondedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    details: ChannelContractSummaryDetails,
  }).annotate({ identifier: "ChannelContractSummary" }),
);

export type ChannelContractSummary = typeof ChannelContractSummary.Type;

export const CreateChannelHandshakeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      handshakeType: HandshakeType,
      catalog: Catalog,
      associatedResourceIdentifier: AssociatedResourceIdentifier,
      payload: optionalKey(ChannelHandshakePayload),
      clientToken: optionalKey(ClientToken),
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateChannelHandshakeRequest =
  typeof CreateChannelHandshakeRequest.Type;

export const ChannelHandshakeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(ChannelHandshakeId),
    arn: optionalKey(Arn),
    catalog: optionalKey(Catalog),
    handshakeType: optionalKey(HandshakeType),
    ownerAccountId: optionalKey(AccountId),
    senderAccountId: optionalKey(AccountId),
    senderDisplayName: optionalKey(PartnerProfileDisplayName),
    receiverAccountId: optionalKey(AccountId),
    associatedResourceId: optionalKey(AssociatedResourceId),
    detail: optionalKey(HandshakeDetail),
    createdAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    updatedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    status: optionalKey(HandshakeStatus),
  }).annotate({ identifier: "ChannelHandshakeSummary" }),
);

export type ChannelHandshakeSummary = typeof ChannelHandshakeSummary.Type;

export const CreateRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Catalog,
    associationType: AssociationType,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    associatedAccountId: optionalKey(AccountId),
    displayName: RelationshipDisplayName,
    resaleAccountModel: optionalKey(ResaleAccountModel),
    sector: Sector,
    clientToken: optionalKey(ClientToken),
    tags: optionalKey(Schema_Array(Tag)),
    requestedSupportPlan: optionalKey(SupportPlan),
    accountScope: optionalKey(AccountScope),
    startDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }),
);

export type CreateRelationshipRequest = typeof CreateRelationshipRequest.Type;

export const UpdateRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    catalog: Catalog,
    identifier: RelationshipIdentifier,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    revision: optionalKey(Revision),
    displayName: optionalKey(RelationshipDisplayName),
    requestedSupportPlan: optionalKey(SupportPlan),
  }),
);

export type UpdateRelationshipRequest = typeof UpdateRelationshipRequest.Type;

export const ListChannelContractsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      catalog: Catalog,
      contractType: ChannelContractType,
      statuses: optionalKey(Schema_Array(ChannelContractStatus)),
      contractTypeFilters: optionalKey(ListChannelContractsTypeFilters),
      contractTypeSort: optionalKey(ListChannelContractsTypeSort),
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListChannelContractsRequest =
  typeof ListChannelContractsRequest.Type;

export const ListChannelHandshakesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      handshakeType: HandshakeType,
      catalog: Catalog,
      participantType: ParticipantType,
      maxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      statuses: optionalKey(Schema_Array(HandshakeStatus)),
      associatedResourceIdentifiers: optionalKey(
        Schema_Array(AssociatedResourceIdentifier),
      ),
      handshakeTypeFilters: optionalKey(ListChannelHandshakesTypeFilters),
      handshakeTypeSort: optionalKey(ListChannelHandshakesTypeSort),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListChannelHandshakesRequest =
  typeof ListChannelHandshakesRequest.Type;

export const ChannelContractPayload = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        managedServicesAttestationPayload: ManagedServicesAttestationPayload,
      }).annotate({ title: "managedServicesAttestationPayload" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChannelContractPayload" }),
);

export type ChannelContractPayload = typeof ChannelContractPayload.Type;

export const ChannelContractDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        managedServicesAttestationDetails: ManagedServicesAttestationDetails,
      }).annotate({ title: "managedServicesAttestationDetails" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ChannelContractDetails" }),
);

export type ChannelContractDetails = typeof ChannelContractDetails.Type;

export const ListChannelContractsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(ChannelContractSummary),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListChannelContractsResponse =
  typeof ListChannelContractsResponse.Type;

export const ListChannelHandshakesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(Schema_Array(ChannelHandshakeSummary)),
      nextToken: optionalKey(NextToken),
    }),
);

export type ListChannelHandshakesResponse =
  typeof ListChannelHandshakesResponse.Type;

export const CreateChannelContractRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contractType: ChannelContractType,
      catalog: Catalog,
      payload: ChannelContractPayload,
      clientToken: optionalKey(ClientToken),
      tags: optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateChannelContractRequest =
  typeof CreateChannelContractRequest.Type;

export const ChannelContractDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: ChannelContractId,
    arn: Arn,
    catalog: Catalog,
    contractType: ChannelContractType,
    status: ChannelContractStatus,
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    respondedAt: optionalKey(Schema_String.annotate({ format: "date-time" })),
    cancellationReason: optionalKey(CancellationReason),
    details: ChannelContractDetails,
  }).annotate({ identifier: "ChannelContractDetail" }),
);

export type ChannelContractDetail = typeof ChannelContractDetail.Type;

export const GetChannelContractResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    channelContractDetail: optionalKey(ChannelContractDetail),
  }),
);

export type GetChannelContractResponse = typeof GetChannelContractResponse.Type;
