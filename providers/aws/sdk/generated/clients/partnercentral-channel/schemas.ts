// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/channel-handshake\\/)?ch-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/program-management-account\\/pma-[a-z0-9]{13}(\\/relationship\\/rs-[a-z0-9]{13})?)|(pma|rs)-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/program-management-account\\/)?pma-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/program-management-account\\/pma-[a-z0-9]{13}\\/relationship\\/)?rs-[a-z0-9]{13}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F\\x20]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z-]+:partnercentral:[a-z0-9-]+:[0-9]{12}:catalog\\/[a-zA-Z]+\\/(program-management-account\\/pma-[a-z0-9]{13}(\\/relationship\\/rs-[a-z0-9]{13})?|channel-handshake\\/ch-[a-z0-9]{13})$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^ch-[a-z0-9]{13}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^pma-[a-z0-9]{13}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rs-[a-z0-9]{13}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\x00-\\x7E\\xA9\\xAE\\xA2-\\xA5\\u202F]+$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(pma|rs)-[a-z0-9]{13}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(Schema_String),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(Schema_String),
    resourceType: Schema_optionalKey(Schema_String),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(Schema_String),
    quotaCode: Schema_optionalKey(Schema_String),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const Catalog = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "Catalog" }),
  ),
);

export type Catalog = typeof Catalog.Type;

export const ChannelHandshakeIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "ChannelHandshakeIdentifier" }),
  ),
);

export type ChannelHandshakeIdentifier = typeof ChannelHandshakeIdentifier.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("REQUEST_VALIDATION_FAILED"),
    Schema_Literal("BUSINESS_VALIDATION_FAILED"),
  ]).annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    code: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const HandshakeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("START_SERVICE_PERIOD"),
    Schema_Literal("REVOKE_SERVICE_PERIOD"),
    Schema_Literal("PROGRAM_MANAGEMENT_ACCOUNT"),
  ]).annotate({ identifier: "HandshakeType" }),
);

export type HandshakeType = typeof HandshakeType.Type;

export const AssociatedResourceIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(1011),
      schemaPattern_3.annotate({ identifier: "AssociatedResourceIdentifier" }),
    ),
);

export type AssociatedResourceIdentifier =
  typeof AssociatedResourceIdentifier.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_4.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Program = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SOLUTION_PROVIDER"),
    Schema_Literal("DISTRIBUTION"),
    Schema_Literal("DISTRIBUTION_SELLER"),
  ]).annotate({ identifier: "Program" }),
);

export type Program = typeof Program.Type;

export const ProgramManagementAccountDisplayName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
      schemaPattern_5.annotate({
        identifier: "ProgramManagementAccountDisplayName",
      }),
    ),
  );

export type ProgramManagementAccountDisplayName =
  typeof ProgramManagementAccountDisplayName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_6.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const AssociationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOWNSTREAM_SELLER"),
    Schema_Literal("END_CUSTOMER"),
    Schema_Literal("INTERNAL"),
  ]).annotate({ identifier: "AssociationType" }),
);

export type AssociationType = typeof AssociationType.Type;

export const ProgramManagementAccountIdentifier =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinCodePoints(17),
      Schema_isMaxCodePoints(1011),
      schemaPattern_7.annotate({
        identifier: "ProgramManagementAccountIdentifier",
      }),
    ),
  );

export type ProgramManagementAccountIdentifier =
  typeof ProgramManagementAccountIdentifier.Type;

export const RelationshipDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(30),
    schemaPattern_5.annotate({ identifier: "RelationshipDisplayName" }),
  ),
);

export type RelationshipDisplayName = typeof RelationshipDisplayName.Type;

export const ResaleAccountModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISTRIBUTOR"),
    Schema_Literal("END_CUSTOMER"),
    Schema_Literal("SOLUTION_PROVIDER"),
  ]).annotate({ identifier: "ResaleAccountModel" }),
);

export type ResaleAccountModel = typeof ResaleAccountModel.Type;

export const Sector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("COMMERCIAL"),
    Schema_Literal("GOVERNMENT"),
    Schema_Literal("GOVERNMENT_EXCEPTION"),
  ]).annotate({ identifier: "Sector" }),
);

export type Sector = typeof Sector.Type;

export const RelationshipIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(1011),
    schemaPattern_8.annotate({ identifier: "RelationshipIdentifier" }),
  ),
);

export type RelationshipIdentifier = typeof RelationshipIdentifier.Type;

export const ParticipantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("SENDER"), Schema_Literal("RECEIVER")]).annotate(
    { identifier: "ParticipantType" },
  ),
);

export type ParticipantType = typeof ParticipantType.Type;

export const HandshakeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACCEPTED"),
    Schema_Literal("REJECTED"),
    Schema_Literal("CANCELED"),
    Schema_Literal("EXPIRED"),
  ]).annotate({ identifier: "HandshakeStatus" }),
);

export type HandshakeStatus = typeof HandshakeStatus.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_9.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const ProgramManagementAccountStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("PENDING"),
      Schema_Literal("ACTIVE"),
      Schema_Literal("INACTIVE"),
    ]).annotate({ identifier: "ProgramManagementAccountStatus" }),
);

export type ProgramManagementAccountStatus =
  typeof ProgramManagementAccountStatus.Type;

export const TaggableArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011),
    schemaPattern_10.annotate({ identifier: "TaggableArn" }),
  ),
);

export type TaggableArn = typeof TaggableArn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_11.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const Revision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10),
    schemaPattern_6.annotate({ identifier: "Revision" }),
  ),
);

export type Revision = typeof Revision.Type;

export const ChannelHandshakeId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(16),
    schemaPattern_12.annotate({ identifier: "ChannelHandshakeId" }),
  ),
);

export type ChannelHandshakeId = typeof ChannelHandshakeId.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1011).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMaxCodePoints(256),
    schemaPattern_11.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ProgramManagementAccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(17),
    Schema_isMaxCodePoints(17),
    schemaPattern_13.annotate({ identifier: "ProgramManagementAccountId" }),
  ),
);

export type ProgramManagementAccountId = typeof ProgramManagementAccountId.Type;

export const RelationshipId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(16),
    schemaPattern_14.annotate({ identifier: "RelationshipId" }),
  ),
);

export type RelationshipId = typeof RelationshipId.Type;

export const PartnerProfileDisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(40),
    schemaPattern_15.annotate({ identifier: "PartnerProfileDisplayName" }),
  ),
);

export type PartnerProfileDisplayName = typeof PartnerProfileDisplayName.Type;

export const AssociatedResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(16),
    Schema_isMaxCodePoints(17),
    schemaPattern_16.annotate({ identifier: "AssociatedResourceId" }),
  ),
);

export type AssociatedResourceId = typeof AssociatedResourceId.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Ascending"),
    Schema_Literal("Descending"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ListProgramManagementAccountsSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("UpdatedAt").annotate({
      identifier: "ListProgramManagementAccountsSortName",
    }),
  );

export type ListProgramManagementAccountsSortName =
  typeof ListProgramManagementAccountsSortName.Type;

export const ListRelationshipsSortName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("UpdatedAt").annotate({
    identifier: "ListRelationshipsSortName",
  }),
);

export type ListRelationshipsSortName = typeof ListRelationshipsSortName.Type;

export const Note = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(300),
    schemaPattern_5.annotate({ identifier: "Note" }),
  ),
);

export type Note = typeof Note.Type;

export const ServicePeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MINIMUM_NOTICE_PERIOD"),
    Schema_Literal("FIXED_COMMITMENT_PERIOD"),
  ]).annotate({ identifier: "ServicePeriodType" }),
);

export type ServicePeriodType = typeof ServicePeriodType.Type;

export const MinimumNoticeDays = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(10),
    schemaPattern_6.annotate({ identifier: "MinimumNoticeDays" }),
  ),
);

export type MinimumNoticeDays = typeof MinimumNoticeDays.Type;

export const Coverage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENTIRE_ORGANIZATION"),
    Schema_Literal("MANAGEMENT_ACCOUNT_ONLY"),
  ]).annotate({ identifier: "Coverage" }),
);

export type Coverage = typeof Coverage.Type;

export const Provider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DISTRIBUTOR"),
    Schema_Literal("DISTRIBUTION_SELLER"),
  ]).annotate({ identifier: "Provider" }),
);

export type Provider = typeof Provider.Type;

export const StartServicePeriodTypeSortName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("UpdatedAt").annotate({
      identifier: "StartServicePeriodTypeSortName",
    }),
);

export type StartServicePeriodTypeSortName =
  typeof StartServicePeriodTypeSortName.Type;

export const RevokeServicePeriodTypeSortName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Literal("UpdatedAt").annotate({
      identifier: "RevokeServicePeriodTypeSortName",
    }),
);

export type RevokeServicePeriodTypeSortName =
  typeof RevokeServicePeriodTypeSortName.Type;

export const ProgramManagementAccountTypeSortName =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Literal("UpdatedAt").annotate({
      identifier: "ProgramManagementAccountTypeSortName",
    }),
  );

export type ProgramManagementAccountTypeSortName =
  typeof ProgramManagementAccountTypeSortName.Type;

export const AcceptChannelHandshakeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(Schema_Array(ValidationExceptionField)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ProgramManagementAccountTypeFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      programs: Schema_optionalKey(Schema_Array(Program)),
    }).annotate({ identifier: "ProgramManagementAccountTypeFilters" }),
  );

export type ProgramManagementAccountTypeFilters =
  typeof ProgramManagementAccountTypeFilters.Type;

export const ProgramManagementAccountHandshakeDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      program: Schema_optionalKey(Program),
    }).annotate({ identifier: "ProgramManagementAccountHandshakeDetail" }),
  );

export type ProgramManagementAccountHandshakeDetail =
  typeof ProgramManagementAccountHandshakeDetail.Type;

export const DeleteProgramManagementAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      catalog: Catalog,
      identifier: ProgramManagementAccountIdentifier,
      clientToken: Schema_optionalKey(ClientToken),
    }),
  );

export type DeleteProgramManagementAccountRequest =
  typeof DeleteProgramManagementAccountRequest.Type;

export const DeleteRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Catalog,
    identifier: RelationshipIdentifier,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    clientToken: Schema_optionalKey(ClientToken),
  }),
);

export type DeleteRelationshipRequest = typeof DeleteRelationshipRequest.Type;

export const GetRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Catalog,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    identifier: RelationshipIdentifier,
  }),
);

export type GetRelationshipRequest = typeof GetRelationshipRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: TaggableArn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: TaggableArn,
    tagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateProgramManagementAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      catalog: Catalog,
      identifier: ProgramManagementAccountIdentifier,
      revision: Schema_optionalKey(Revision),
      displayName: Schema_optionalKey(ProgramManagementAccountDisplayName),
    }),
  );

export type UpdateProgramManagementAccountRequest =
  typeof UpdateProgramManagementAccountRequest.Type;

export const AcceptChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(ChannelHandshakeId),
      arn: Schema_optionalKey(Arn),
      status: Schema_optionalKey(HandshakeStatus),
    }).annotate({ identifier: "AcceptChannelHandshakeDetail" }),
);

export type AcceptChannelHandshakeDetail =
  typeof AcceptChannelHandshakeDetail.Type;

export const CancelChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(ChannelHandshakeId),
      arn: Schema_optionalKey(Arn),
      status: Schema_optionalKey(HandshakeStatus),
    }).annotate({ identifier: "CancelChannelHandshakeDetail" }),
);

export type CancelChannelHandshakeDetail =
  typeof CancelChannelHandshakeDetail.Type;

export const CreateChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(ChannelHandshakeId),
      arn: Schema_optionalKey(Arn),
    }).annotate({ identifier: "CreateChannelHandshakeDetail" }),
);

export type CreateChannelHandshakeDetail =
  typeof CreateChannelHandshakeDetail.Type;

export const RejectChannelHandshakeDetail = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(ChannelHandshakeId),
      arn: Schema_optionalKey(Arn),
      status: Schema_optionalKey(HandshakeStatus),
    }).annotate({ identifier: "RejectChannelHandshakeDetail" }),
);

export type RejectChannelHandshakeDetail =
  typeof RejectChannelHandshakeDetail.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: TagKey,
    value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CreateProgramManagementAccountDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ProgramManagementAccountId),
      arn: Schema_optionalKey(Arn),
    }).annotate({ identifier: "CreateProgramManagementAccountDetail" }),
  );

export type CreateProgramManagementAccountDetail =
  typeof CreateProgramManagementAccountDetail.Type;

export const ProgramManagementAccountSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(ProgramManagementAccountId),
      revision: Schema_optionalKey(Revision),
      catalog: Schema_optionalKey(Catalog),
      program: Schema_optionalKey(Program),
      displayName: Schema_optionalKey(ProgramManagementAccountDisplayName),
      accountId: Schema_optionalKey(AccountId),
      arn: Schema_optionalKey(Arn),
      createdAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      updatedAt: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      startDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      status: Schema_optionalKey(ProgramManagementAccountStatus),
    }).annotate({ identifier: "ProgramManagementAccountSummary" }),
);

export type ProgramManagementAccountSummary =
  typeof ProgramManagementAccountSummary.Type;

export const UpdateProgramManagementAccountDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_optionalKey(ProgramManagementAccountId),
      arn: Schema_optionalKey(Arn),
      revision: Schema_optionalKey(Revision),
      displayName: Schema_optionalKey(ProgramManagementAccountDisplayName),
    }).annotate({ identifier: "UpdateProgramManagementAccountDetail" }),
  );

export type UpdateProgramManagementAccountDetail =
  typeof UpdateProgramManagementAccountDetail.Type;

export const CreateRelationshipDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(Arn),
    id: Schema_optionalKey(RelationshipId),
  }).annotate({ identifier: "CreateRelationshipDetail" }),
);

export type CreateRelationshipDetail = typeof CreateRelationshipDetail.Type;

export const RelationshipDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(Arn),
    id: Schema_optionalKey(RelationshipId),
    revision: Schema_optionalKey(Revision),
    catalog: Schema_optionalKey(Catalog),
    associationType: Schema_optionalKey(AssociationType),
    programManagementAccountId: Schema_optionalKey(ProgramManagementAccountId),
    associatedAccountId: Schema_optionalKey(AccountId),
    displayName: Schema_optionalKey(RelationshipDisplayName),
    resaleAccountModel: Schema_optionalKey(ResaleAccountModel),
    sector: Schema_optionalKey(Sector),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    updatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    startDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "RelationshipDetail" }),
);

export type RelationshipDetail = typeof RelationshipDetail.Type;

export const RelationshipSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(Arn),
    id: Schema_optionalKey(RelationshipId),
    revision: Schema_optionalKey(Revision),
    catalog: Schema_optionalKey(Catalog),
    associationType: Schema_optionalKey(AssociationType),
    programManagementAccountId: Schema_optionalKey(ProgramManagementAccountId),
    associatedAccountId: Schema_optionalKey(AccountId),
    displayName: Schema_optionalKey(RelationshipDisplayName),
    sector: Schema_optionalKey(Sector),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    updatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    startDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "RelationshipSummary" }),
);

export type RelationshipSummary = typeof RelationshipSummary.Type;

export const UpdateRelationshipDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(Arn),
    id: Schema_optionalKey(RelationshipId),
    revision: Schema_optionalKey(Revision),
    displayName: Schema_optionalKey(RelationshipDisplayName),
  }).annotate({ identifier: "UpdateRelationshipDetail" }),
);

export type UpdateRelationshipDetail = typeof UpdateRelationshipDetail.Type;

export const ListProgramManagementAccountsSortBase =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sortOrder: SortOrder,
      sortBy: ListProgramManagementAccountsSortName,
    }).annotate({ identifier: "ListProgramManagementAccountsSortBase" }),
  );

export type ListProgramManagementAccountsSortBase =
  typeof ListProgramManagementAccountsSortBase.Type;

export const ListRelationshipsSortBase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortOrder: SortOrder,
    sortBy: ListRelationshipsSortName,
  }).annotate({ identifier: "ListRelationshipsSortBase" }),
);

export type ListRelationshipsSortBase = typeof ListRelationshipsSortBase.Type;

export const RevokeServicePeriodPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    note: Schema_optionalKey(Note),
  }).annotate({ identifier: "RevokeServicePeriodPayload" }),
);

export type RevokeServicePeriodPayload = typeof RevokeServicePeriodPayload.Type;

export const StartServicePeriodTypeFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      servicePeriodTypes: Schema_optionalKey(Schema_Array(ServicePeriodType)),
    }).annotate({ identifier: "StartServicePeriodTypeFilters" }),
);

export type StartServicePeriodTypeFilters =
  typeof StartServicePeriodTypeFilters.Type;

export const RevokeServicePeriodTypeFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      servicePeriodTypes: Schema_optionalKey(Schema_Array(ServicePeriodType)),
    }).annotate({ identifier: "RevokeServicePeriodTypeFilters" }),
);

export type RevokeServicePeriodTypeFilters =
  typeof RevokeServicePeriodTypeFilters.Type;

export const StartServicePeriodPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    note: Schema_optionalKey(Note),
    servicePeriodType: ServicePeriodType,
    minimumNoticeDays: Schema_optionalKey(MinimumNoticeDays),
    endDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "StartServicePeriodPayload" }),
);

export type StartServicePeriodPayload = typeof StartServicePeriodPayload.Type;

export const StartServicePeriodHandshakeDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      note: Schema_optionalKey(Note),
      servicePeriodType: Schema_optionalKey(ServicePeriodType),
      minimumNoticeDays: Schema_optionalKey(MinimumNoticeDays),
      startDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      endDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "StartServicePeriodHandshakeDetail" }),
  );

export type StartServicePeriodHandshakeDetail =
  typeof StartServicePeriodHandshakeDetail.Type;

export const RevokeServicePeriodHandshakeDetail =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      note: Schema_optionalKey(Note),
      servicePeriodType: Schema_optionalKey(ServicePeriodType),
      minimumNoticeDays: Schema_optionalKey(MinimumNoticeDays),
      startDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      endDate: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RevokeServicePeriodHandshakeDetail" }),
  );

export type RevokeServicePeriodHandshakeDetail =
  typeof RevokeServicePeriodHandshakeDetail.Type;

export const ResoldEnterprise = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coverage: Coverage,
    tamLocation: Schema_String,
    chargeAccountId: Schema_optionalKey(AccountId),
  }).annotate({ identifier: "ResoldEnterprise" }),
);

export type ResoldEnterprise = typeof ResoldEnterprise.Type;

export const ResoldUnifiedOperations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coverage: Coverage,
    tamLocation: Schema_String,
    chargeAccountId: Schema_optionalKey(AccountId),
  }).annotate({ identifier: "ResoldUnifiedOperations" }),
);

export type ResoldUnifiedOperations = typeof ResoldUnifiedOperations.Type;

export const PartnerLedSupport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    coverage: Coverage,
    provider: Schema_optionalKey(Provider),
    tamLocation: Schema_String,
  }).annotate({ identifier: "PartnerLedSupport" }),
);

export type PartnerLedSupport = typeof PartnerLedSupport.Type;

export const StartServicePeriodTypeSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sortOrder: SortOrder,
    sortBy: StartServicePeriodTypeSortName,
  }).annotate({ identifier: "StartServicePeriodTypeSort" }),
);

export type StartServicePeriodTypeSort = typeof StartServicePeriodTypeSort.Type;

export const RevokeServicePeriodTypeSort = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sortOrder: SortOrder,
      sortBy: RevokeServicePeriodTypeSortName,
    }).annotate({ identifier: "RevokeServicePeriodTypeSort" }),
);

export type RevokeServicePeriodTypeSort =
  typeof RevokeServicePeriodTypeSort.Type;

export const ProgramManagementAccountTypeSort =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sortOrder: SortOrder,
      sortBy: ProgramManagementAccountTypeSortName,
    }).annotate({ identifier: "ProgramManagementAccountTypeSort" }),
  );

export type ProgramManagementAccountTypeSort =
  typeof ProgramManagementAccountTypeSort.Type;

export const AcceptChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelHandshakeDetail: Schema_optionalKey(AcceptChannelHandshakeDetail),
    }),
);

export type AcceptChannelHandshakeResponse =
  typeof AcceptChannelHandshakeResponse.Type;

export const CancelChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelHandshakeDetail: Schema_optionalKey(CancelChannelHandshakeDetail),
    }),
);

export type CancelChannelHandshakeResponse =
  typeof CancelChannelHandshakeResponse.Type;

export const CreateChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelHandshakeDetail: Schema_optionalKey(CreateChannelHandshakeDetail),
    }),
);

export type CreateChannelHandshakeResponse =
  typeof CreateChannelHandshakeResponse.Type;

export const RejectChannelHandshakeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelHandshakeDetail: Schema_optionalKey(RejectChannelHandshakeDetail),
    }),
);

export type RejectChannelHandshakeResponse =
  typeof RejectChannelHandshakeResponse.Type;

export const CreateProgramManagementAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      catalog: Catalog,
      program: Program,
      displayName: ProgramManagementAccountDisplayName,
      accountId: AccountId,
      clientToken: Schema_optionalKey(ClientToken),
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
  );

export type CreateProgramManagementAccountRequest =
  typeof CreateProgramManagementAccountRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: TaggableArn,
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateProgramManagementAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      programManagementAccountDetail: Schema_optionalKey(
        CreateProgramManagementAccountDetail,
      ),
    }),
  );

export type CreateProgramManagementAccountResponse =
  typeof CreateProgramManagementAccountResponse.Type;

export const ListProgramManagementAccountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(ProgramManagementAccountSummary)),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListProgramManagementAccountsResponse =
  typeof ListProgramManagementAccountsResponse.Type;

export const UpdateProgramManagementAccountResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      programManagementAccountDetail: Schema_optionalKey(
        UpdateProgramManagementAccountDetail,
      ),
    }),
  );

export type UpdateProgramManagementAccountResponse =
  typeof UpdateProgramManagementAccountResponse.Type;

export const CreateRelationshipResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    relationshipDetail: Schema_optionalKey(CreateRelationshipDetail),
  }),
);

export type CreateRelationshipResponse = typeof CreateRelationshipResponse.Type;

export const GetRelationshipResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    relationshipDetail: Schema_optionalKey(RelationshipDetail),
  }),
);

export type GetRelationshipResponse = typeof GetRelationshipResponse.Type;

export const ListRelationshipsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    items: Schema_optionalKey(Schema_Array(RelationshipSummary)),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRelationshipsResponse = typeof ListRelationshipsResponse.Type;

export const UpdateRelationshipResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    relationshipDetail: Schema_optionalKey(UpdateRelationshipDetail),
  }),
);

export type UpdateRelationshipResponse = typeof UpdateRelationshipResponse.Type;

export const ListProgramManagementAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      catalog: Catalog,
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      displayNames: Schema_optionalKey(
        Schema_Array(ProgramManagementAccountDisplayName),
      ),
      programs: Schema_optionalKey(Schema_Array(Program)),
      accountIds: Schema_optionalKey(Schema_Array(AccountId)),
      statuses: Schema_optionalKey(
        Schema_Array(ProgramManagementAccountStatus),
      ),
      sort: Schema_optionalKey(ListProgramManagementAccountsSortBase),
      nextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListProgramManagementAccountsRequest =
  typeof ListProgramManagementAccountsRequest.Type;

export const ListRelationshipsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Catalog,
    maxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 20 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
    associatedAccountIds: Schema_optionalKey(Schema_Array(AccountId)),
    associationTypes: Schema_optionalKey(Schema_Array(AssociationType)),
    displayNames: Schema_optionalKey(Schema_Array(RelationshipDisplayName)),
    programManagementAccountIdentifiers: Schema_optionalKey(
      Schema_Array(ProgramManagementAccountIdentifier),
    ),
    sort: Schema_optionalKey(ListRelationshipsSortBase),
    nextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRelationshipsRequest = typeof ListRelationshipsRequest.Type;

export const ListChannelHandshakesTypeFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          startServicePeriodTypeFilters: StartServicePeriodTypeFilters,
        }).annotate({ title: "startServicePeriodTypeFilters" }),
        Schema_Struct({
          revokeServicePeriodTypeFilters: RevokeServicePeriodTypeFilters,
        }).annotate({ title: "revokeServicePeriodTypeFilters" }),
        Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        startServicePeriodPayload: StartServicePeriodPayload,
      }).annotate({ title: "startServicePeriodPayload" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        startServicePeriodHandshakeDetail: StartServicePeriodHandshakeDetail,
      }).annotate({ title: "startServicePeriodHandshakeDetail" }),
      Schema_Struct({
        revokeServicePeriodHandshakeDetail: RevokeServicePeriodHandshakeDetail,
      }).annotate({ title: "revokeServicePeriodHandshakeDetail" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        resoldEnterprise: ResoldEnterprise,
      }).annotate({ title: "resoldEnterprise" }),
      Schema_Struct({
        partnerLedSupport: PartnerLedSupport,
      }).annotate({ title: "partnerLedSupport" }),
      Schema_Struct({
        resoldUnifiedOperations: ResoldUnifiedOperations,
      }).annotate({ title: "resoldUnifiedOperations" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SupportPlan" }),
);

export type SupportPlan = typeof SupportPlan.Type;

export const ListChannelHandshakesTypeSort = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          startServicePeriodTypeSort: StartServicePeriodTypeSort,
        }).annotate({ title: "startServicePeriodTypeSort" }),
        Schema_Struct({
          revokeServicePeriodTypeSort: RevokeServicePeriodTypeSort,
        }).annotate({ title: "revokeServicePeriodTypeSort" }),
        Schema_Struct({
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

export const CreateChannelHandshakeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      handshakeType: HandshakeType,
      catalog: Catalog,
      associatedResourceIdentifier: AssociatedResourceIdentifier,
      payload: Schema_optionalKey(ChannelHandshakePayload),
      clientToken: Schema_optionalKey(ClientToken),
      tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type CreateChannelHandshakeRequest =
  typeof CreateChannelHandshakeRequest.Type;

export const ChannelHandshakeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(ChannelHandshakeId),
    arn: Schema_optionalKey(Arn),
    catalog: Schema_optionalKey(Catalog),
    handshakeType: Schema_optionalKey(HandshakeType),
    ownerAccountId: Schema_optionalKey(AccountId),
    senderAccountId: Schema_optionalKey(AccountId),
    senderDisplayName: Schema_optionalKey(PartnerProfileDisplayName),
    receiverAccountId: Schema_optionalKey(AccountId),
    associatedResourceId: Schema_optionalKey(AssociatedResourceId),
    detail: Schema_optionalKey(HandshakeDetail),
    createdAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    updatedAt: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    status: Schema_optionalKey(HandshakeStatus),
  }).annotate({ identifier: "ChannelHandshakeSummary" }),
);

export type ChannelHandshakeSummary = typeof ChannelHandshakeSummary.Type;

export const CreateRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Catalog,
    associationType: AssociationType,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    associatedAccountId: AccountId,
    displayName: RelationshipDisplayName,
    resaleAccountModel: Schema_optionalKey(ResaleAccountModel),
    sector: Sector,
    clientToken: Schema_optionalKey(ClientToken),
    tags: Schema_optionalKey(Schema_Array(Tag)),
    requestedSupportPlan: Schema_optionalKey(SupportPlan),
  }),
);

export type CreateRelationshipRequest = typeof CreateRelationshipRequest.Type;

export const UpdateRelationshipRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalog: Catalog,
    identifier: RelationshipIdentifier,
    programManagementAccountIdentifier: ProgramManagementAccountIdentifier,
    revision: Schema_optionalKey(Revision),
    displayName: Schema_optionalKey(RelationshipDisplayName),
    requestedSupportPlan: Schema_optionalKey(SupportPlan),
  }),
);

export type UpdateRelationshipRequest = typeof UpdateRelationshipRequest.Type;

export const ListChannelHandshakesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      handshakeType: HandshakeType,
      catalog: Catalog,
      participantType: ParticipantType,
      maxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 20 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
      statuses: Schema_optionalKey(Schema_Array(HandshakeStatus)),
      associatedResourceIdentifiers: Schema_optionalKey(
        Schema_Array(AssociatedResourceIdentifier),
      ),
      handshakeTypeFilters: Schema_optionalKey(
        ListChannelHandshakesTypeFilters,
      ),
      handshakeTypeSort: Schema_optionalKey(ListChannelHandshakesTypeSort),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListChannelHandshakesRequest =
  typeof ListChannelHandshakesRequest.Type;

export const ListChannelHandshakesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(Schema_Array(ChannelHandshakeSummary)),
      nextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListChannelHandshakesResponse =
  typeof ListChannelHandshakesResponse.Type;
