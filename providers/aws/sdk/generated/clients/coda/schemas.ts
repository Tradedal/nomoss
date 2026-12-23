// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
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
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::[0-9]{12}:delegation\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::[0-9]{12}:access-group\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::[0-9]{12}:capability-grant\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F-\\u009F]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F\\u007F-\\u009F]*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:iam::aws:policy\\/([A-Za-z0-9.,+@=_-]+\\/)*[A-Za-z0-9.,+@=_-]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::(aws|[0-9]{12}):package\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::(aws|[0-9]{12}):capability\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::[0-9]{12}:linked-account\\/[0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:coda::(aws|[0-9]{12}):[a-z-]+\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z0-9-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@${},']+$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9 _.,@/=+-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[0-9a-z]{4,32}-[a-z0-9]{8,32}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const GetSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type GetSettingsInput = typeof GetSettingsInput.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const DelegationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_2.annotate({ identifier: "DelegationArn" }),
  ),
);

export type DelegationArn = typeof DelegationArn.Type;

export const DelegationAcknowledgment = /* @__PURE__ */ initializeSchema(() =>
  Literal("POLICY_AND_SCOPE_REVIEWED").annotate({
    identifier: "DelegationAcknowledgment",
  }),
);

export type DelegationAcknowledgment = typeof DelegationAcknowledgment.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACCESS_GROUP"),
    Literal("CAPABILITY"),
    Literal("CAPABILITY_GRANT"),
    Literal("CAPABILITY_GRANT_ASSOCIATION"),
    Literal("DELEGATION"),
    Literal("LINKED_ACCOUNT"),
    Literal("PACKAGE"),
  ]).annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const AccessGroupArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_3.annotate({ identifier: "AccessGroupArn" }),
  ),
);

export type AccessGroupArn = typeof AccessGroupArn.Type;

export const CapabilityGrantArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_4.annotate({ identifier: "CapabilityGrantArn" }),
  ),
);

export type CapabilityGrantArn = typeof CapabilityGrantArn.Type;

export const AccessGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "AccessGroupName" }),
  ),
);

export type AccessGroupName = typeof AccessGroupName.Type;

export const Description = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(1024),
    schemaPattern_6.annotate({ identifier: "Description" }),
  ),
);

export type Description = typeof Description.Type;

export const CapabilityName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_5.annotate({ identifier: "CapabilityName" }),
  ),
);

export type CapabilityName = typeof CapabilityName.Type;

export const CapabilityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DELEGATION_AND_ACCESS"),
    Literal("DELEGATION_ONLY"),
  ]).annotate({ identifier: "CapabilityType" }),
);

export type CapabilityType = typeof CapabilityType.Type;

export const RoleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_8.annotate({ identifier: "RoleName" }),
  ),
);

export type RoleName = typeof RoleName.Type;

export const ManagedPolicyArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(1011),
    schemaPattern_9.annotate({ identifier: "ManagedPolicyArn" }),
  ),
);

export type ManagedPolicyArn = typeof ManagedPolicyArn.Type;

export const PolicyDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(20480),
    schemaPattern_10.annotate({ identifier: "PolicyDocument" }),
  ),
);

export type PolicyDocument = typeof PolicyDocument.Type;

export const PackageArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_11.annotate({ identifier: "PackageArn" }),
  ),
);

export type PackageArn = typeof PackageArn.Type;

export const TargetName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "TargetName" }),
  ),
);

export type TargetName = typeof TargetName.Type;

export const PackageName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "PackageName" }),
  ),
);

export type PackageName = typeof PackageName.Type;

export const CapabilityArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_12.annotate({ identifier: "CapabilityArn" }),
  ),
);

export type CapabilityArn = typeof CapabilityArn.Type;

export const LinkedAccountArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_13.annotate({ identifier: "LinkedAccountArn" }),
  ),
);

export type LinkedAccountArn = typeof LinkedAccountArn.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const OwnerType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SERVICE_PROVIDER"), Literal("AWS_MANAGED")]).annotate({
    identifier: "OwnerType",
  }),
);

export type OwnerType = typeof OwnerType.Type;

export const DelegationDirection = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INCOMING"), Literal("OUTGOING")]).annotate({
    identifier: "DelegationDirection",
  }),
);

export type DelegationDirection = typeof DelegationDirection.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_14.annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_7.annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const DisplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256),
    schemaPattern_5.annotate({ identifier: "DisplayName" }),
  ),
);

export type DisplayName = typeof DisplayName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(12),
    isMaxCodePoints(12),
    schemaPattern_15.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const DelegationStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("REQUESTED"),
    Literal("REJECTED"),
    Literal("CANCELLED"),
    Literal("ACCEPTED"),
    Literal("REQUEST_EXPIRED"),
    Literal("EXPIRED"),
    Literal("REVOKED"),
    Literal("SUSPENDED"),
  ]).annotate({ identifier: "DelegationStatus" }),
);

export type DelegationStatus = typeof DelegationStatus.Type;

export const RenewalStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PENDING_RENEWAL"),
    Literal("RENEWED"),
    Literal("RENEWAL_REJECTED"),
    Literal("RENEWAL_REQUEST_EXPIRED"),
  ]).annotate({ identifier: "RenewalStatus" }),
);

export type RenewalStatus = typeof RenewalStatus.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMaxCodePoints(256),
    schemaPattern_7.annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const ParameterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_5.annotate({ identifier: "ParameterName" }),
  ),
);

export type ParameterName = typeof ParameterName.Type;

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("STRING"), Literal("NUMBER"), Literal("BOOLEAN")]).annotate({
    identifier: "ParameterType",
  }),
);

export type ParameterType = typeof ParameterType.Type;

export const ParameterSource = /* @__PURE__ */ initializeSchema(() =>
  Literal("SERVICE_PROVIDER").annotate({ identifier: "ParameterSource" }),
);

export type ParameterSource = typeof ParameterSource.Type;

export const GrantType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DELEGATION_AND_ACCESS"),
    Literal("DELEGATION_ONLY"),
  ]).annotate({ identifier: "GrantType" }),
);

export type GrantType = typeof GrantType.Type;

export const GrantStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("ACTIVE"),
    Literal("FAILED"),
    Literal("INACTIVE"),
    Literal("REVOKED"),
    Literal("SUSPENDED"),
  ]).annotate({ identifier: "GrantStatus" }),
);

export type GrantStatus = typeof GrantStatus.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(1011),
    schemaPattern_16.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const FilterComparison = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EQUALS"), Literal("CONTAINS")]).annotate({
    identifier: "FilterComparison",
  }),
);

export type FilterComparison = typeof FilterComparison.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1011),
    schemaPattern_5.annotate({ identifier: "FilterValue" }),
  ),
);

export type FilterValue = typeof FilterValue.Type;

export const SessionContextValueExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_17.annotate({
        identifier: "SessionContextValueExpression",
      }),
    ),
);

export type SessionContextValueExpression =
  typeof SessionContextValueExpression.Type;

export const CapabilityParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(1024),
    schemaPattern_18.annotate({ identifier: "CapabilityParameterValue" }),
  ),
);

export type CapabilityParameterValue = typeof CapabilityParameterValue.Type;

export const OrganizationalUnitId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(68),
    schemaPattern_19.annotate({ identifier: "OrganizationalUnitId" }),
  ),
);

export type OrganizationalUnitId = typeof OrganizationalUnitId.Type;

export const AcceptDelegationRenewalInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(ClientToken),
      DelegationArn: DelegationArn,
    }),
);

export type AcceptDelegationRenewalInput =
  typeof AcceptDelegationRenewalInput.Type;

export const CancelDelegationInput = AcceptDelegationRenewalInput;

export type CancelDelegationInput = typeof CancelDelegationInput.Type;

export const CreateDelegationRenewalInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(ClientToken),
      DelegationArn: DelegationArn,
      ProposedExpiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type CreateDelegationRenewalInput =
  typeof CreateDelegationRenewalInput.Type;

export const GetDelegationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DelegationArn: DelegationArn,
  }),
);

export type GetDelegationInput = typeof GetDelegationInput.Type;

export const RejectDelegationInput = AcceptDelegationRenewalInput;

export type RejectDelegationInput = typeof RejectDelegationInput.Type;

export const RejectDelegationRenewalInput = AcceptDelegationRenewalInput;

export type RejectDelegationRenewalInput =
  typeof RejectDelegationRenewalInput.Type;

export const RevokeDelegationInput = AcceptDelegationRenewalInput;

export type RevokeDelegationInput = typeof RevokeDelegationInput.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    ResourceId: optionalKey(Schema_String),
    ResourceType: optionalKey(ResourceType),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Message: Schema_String,
      QuotaCode: optionalKey(Schema_String),
      ServiceCode: optionalKey(Schema_String),
      ResourceType: optionalKey(ResourceType),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteAccessGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    AccessGroupArn: AccessGroupArn,
  }),
);

export type DeleteAccessGroupInput = typeof DeleteAccessGroupInput.Type;

export const GetAccessGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessGroupArn: AccessGroupArn,
  }),
);

export type GetAccessGroupInput = typeof GetAccessGroupInput.Type;

export const GetAccessGroupPolicyInput = GetAccessGroupInput;

export type GetAccessGroupPolicyInput = typeof GetAccessGroupPolicyInput.Type;

export const AssociateCapabilityGrantInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ClientToken: optionalKey(ClientToken),
      AccessGroupArn: AccessGroupArn,
      CapabilityGrantArn: CapabilityGrantArn,
    }),
);

export type AssociateCapabilityGrantInput =
  typeof AssociateCapabilityGrantInput.Type;

export const DisassociateCapabilityGrantInput = AssociateCapabilityGrantInput;

export type DisassociateCapabilityGrantInput =
  typeof DisassociateCapabilityGrantInput.Type;

export const GetCapabilityGrantInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityGrantArn: CapabilityGrantArn,
  }),
);

export type GetCapabilityGrantInput = typeof GetCapabilityGrantInput.Type;

export const AccessGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessGroupArn: AccessGroupArn,
    Name: AccessGroupName,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AccessGroupSummary" }),
);

export type AccessGroupSummary = typeof AccessGroupSummary.Type;

export const UpdateAccessGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    AccessGroupArn: AccessGroupArn,
    Name: optionalKey(AccessGroupName),
    Description: optionalKey(Description),
  }),
);

export type UpdateAccessGroupInput = typeof UpdateAccessGroupInput.Type;

export const GetAccessGroupPolicyOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyDocument: PolicyDocument,
  }),
);

export type GetAccessGroupPolicyOutput = typeof GetAccessGroupPolicyOutput.Type;

export const PutAccessGroupPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    AccessGroupArn: AccessGroupArn,
    PolicyDocument: PolicyDocument,
  }),
);

export type PutAccessGroupPolicyInput = typeof PutAccessGroupPolicyInput.Type;

export const DeletePackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    PackageArn: PackageArn,
  }),
);

export type DeletePackageInput = typeof DeletePackageInput.Type;

export const GetPackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageArn: PackageArn,
  }),
);

export type GetPackageInput = typeof GetPackageInput.Type;

export const DeleteCapabilityInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    CapabilityArn: CapabilityArn,
  }),
);

export type DeleteCapabilityInput = typeof DeleteCapabilityInput.Type;

export const GetCapabilityInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityArn: CapabilityArn,
  }),
);

export type GetCapabilityInput = typeof GetCapabilityInput.Type;

export const GetLinkedAccountInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkedAccountArn: LinkedAccountArn,
  }),
);

export type GetLinkedAccountInput = typeof GetLinkedAccountInput.Type;

export const CapabilitySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityArn: CapabilityArn,
    OwnerType: OwnerType,
    Name: CapabilityName,
    Description: optionalKey(Description),
    Type: CapabilityType,
    DefaultRoleName: optionalKey(RoleName),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CapabilitySummary" }),
);

export type CapabilitySummary = typeof CapabilitySummary.Type;

export const PackageSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageArn: PackageArn,
    OwnerType: OwnerType,
    Name: PackageName,
    Description: optionalKey(Description),
    CapabilityArns: Schema_Array(CapabilityArn).check(
      isMinLength(1),
      isMaxLength(50),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PackageSummary" }),
);

export type PackageSummary = typeof PackageSummary.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Arn,
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    ResourceArn: Arn,
    TagKeys: Schema_Array(TagKey).check(isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateLinkedAccountInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    LinkedAccountArn: LinkedAccountArn,
    DisplayName: optionalKey(DisplayName),
  }),
);

export type UpdateLinkedAccountInput = typeof UpdateLinkedAccountInput.Type;

export const LinkedAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkedAccountArn: LinkedAccountArn,
    DisplayName: optionalKey(DisplayName),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "LinkedAccountSummary" }),
);

export type LinkedAccountSummary = typeof LinkedAccountSummary.Type;

export const OrganizationTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagementAccountId: AccountId,
  }).annotate({ identifier: "OrganizationTarget" }),
);

export type OrganizationTarget = typeof OrganizationTarget.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const RoleTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TagValue).check(
    isMaxProperties(25).annotate({
      expected: "a value with at most 25 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "RoleTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RoleTagMap = typeof RoleTagMap.Type;

export const CapabilityParameterDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: ParameterName,
      Type: ParameterType,
      Description: Description,
      IsRequired: Schema_Boolean,
      Source: ParameterSource,
    }).annotate({ identifier: "CapabilityParameterDefinition" }),
);

export type CapabilityParameterDefinition =
  typeof CapabilityParameterDefinition.Type;

export const CapabilityGrantSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityGrantArn: CapabilityGrantArn,
    DelegationArn: DelegationArn,
    CapabilityArn: CapabilityArn,
    LinkedAccountArn: LinkedAccountArn,
    Type: GrantType,
    Status: GrantStatus,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CapabilityGrantSummary" }),
);

export type CapabilityGrantSummary = typeof CapabilityGrantSummary.Type;

export const CapabilityTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: FilterComparison,
    Value: optionalKey(CapabilityType),
  }).annotate({ identifier: "CapabilityTypeFilter" }),
);

export type CapabilityTypeFilter = typeof CapabilityTypeFilter.Type;

export const GrantStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: FilterComparison,
    Value: optionalKey(GrantStatus),
  }).annotate({ identifier: "GrantStatusFilter" }),
);

export type GrantStatusFilter = typeof GrantStatusFilter.Type;

export const GrantTypeFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: FilterComparison,
    Value: optionalKey(GrantType),
  }).annotate({ identifier: "GrantTypeFilter" }),
);

export type GrantTypeFilter = typeof GrantTypeFilter.Type;

export const DelegationStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: FilterComparison,
    Value: optionalKey(DelegationStatus),
  }).annotate({ identifier: "DelegationStatusFilter" }),
);

export type DelegationStatusFilter = typeof DelegationStatusFilter.Type;

export const RenewalStatusFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: FilterComparison,
    Value: optionalKey(RenewalStatus),
  }).annotate({ identifier: "RenewalStatusFilter" }),
);

export type RenewalStatusFilter = typeof RenewalStatusFilter.Type;

export const StringFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Comparison: FilterComparison,
    Value: optionalKey(FilterValue),
  }).annotate({ identifier: "StringFilter" }),
);

export type StringFilter = typeof StringFilter.Type;

export const SessionContextMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OperatorEntity: SessionContextValueExpression,
    OperatorDepartment: optionalKey(SessionContextValueExpression),
    OperatorTeam: optionalKey(SessionContextValueExpression),
    Operator: SessionContextValueExpression,
  }).annotate({ identifier: "SessionContextMapping" }),
);

export type SessionContextMapping = typeof SessionContextMapping.Type;

export const ParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ParameterName,
    Value: CapabilityParameterValue,
  }).annotate({ identifier: "ParameterValue" }),
);

export type ParameterValue = typeof ParameterValue.Type;

export const OrganizationalUnitsTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManagementAccountId: AccountId,
    OrganizationalUnitIds: Schema_Array(OrganizationalUnitId).check(
      isMaxLength(100),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "OrganizationalUnitsTarget" }),
);

export type OrganizationalUnitsTarget = typeof OrganizationalUnitsTarget.Type;

export const ListAccessGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    AccessGroups: Schema_Array(AccessGroupSummary).check(isMaxLength(100)),
  }),
);

export type ListAccessGroupsOutput = typeof ListAccessGroupsOutput.Type;

export const ListCapabilitiesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Capabilities: Schema_Array(CapabilitySummary).check(isMaxLength(100)),
  }),
);

export type ListCapabilitiesOutput = typeof ListCapabilitiesOutput.Type;

export const ListPackagesOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Packages: Schema_Array(PackageSummary).check(isMaxLength(100)),
  }),
);

export type ListPackagesOutput = typeof ListPackagesOutput.Type;

export const ListLinkedAccountsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    LinkedAccounts: Schema_Array(LinkedAccountSummary).check(isMaxLength(100)),
  }),
);

export type ListLinkedAccountsOutput = typeof ListLinkedAccountsOutput.Type;

export const CreateAccessGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    Name: AccessGroupName,
    Description: optionalKey(Description),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateAccessGroupInput = typeof CreateAccessGroupInput.Type;

export const CreatePackageInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    Name: PackageName,
    CapabilityArns: Schema_Array(CapabilityArn).check(
      isMinLength(1),
      isMaxLength(50),
    ),
    Description: optionalKey(Description),
    Tags: optionalKey(TagMap),
  }),
);

export type CreatePackageInput = typeof CreatePackageInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tags: optionalKey(TagMap),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    ResourceArn: Arn,
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const AccessGroupDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessGroupArn: AccessGroupArn,
    Name: AccessGroupName,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Description: optionalKey(Description),
    Tags: optionalKey(TagMap),
  }).annotate({ identifier: "AccessGroupDetail" }),
);

export type AccessGroupDetail = typeof AccessGroupDetail.Type;

export const PackageDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PackageArn: PackageArn,
    OwnerType: OwnerType,
    Name: PackageName,
    Description: optionalKey(Description),
    CapabilityArns: Schema_Array(CapabilityArn).check(
      isMinLength(1),
      isMaxLength(50),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Tags: optionalKey(TagMap),
  }).annotate({ identifier: "PackageDetail" }),
);

export type PackageDetail = typeof PackageDetail.Type;

export const LinkedAccountDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkedAccountArn: LinkedAccountArn,
    DisplayName: optionalKey(DisplayName),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Tags: optionalKey(TagMap),
  }).annotate({ identifier: "LinkedAccountDetail" }),
);

export type LinkedAccountDetail = typeof LinkedAccountDetail.Type;

export const DelegationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DelegationArn: DelegationArn,
    PackageArn: PackageArn,
    TargetAccountId: AccountId,
    Status: DelegationStatus,
    ExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AcceptedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RenewalStatus: optionalKey(RenewalStatus),
    Description: optionalKey(Description),
    TargetName: optionalKey(TargetName),
    Tags: optionalKey(TagMap),
  }).annotate({ identifier: "DelegationSummary" }),
);

export type DelegationSummary = typeof DelegationSummary.Type;

export const CreateCapabilityInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    Name: CapabilityName,
    Type: CapabilityType,
    Description: optionalKey(Description),
    DefaultRoleName: optionalKey(RoleName),
    ManagedPolicyArns: optionalKey(
      Schema_Array(ManagedPolicyArn).check(isMaxLength(20)),
    ),
    PolicyDocument: optionalKey(PolicyDocument),
    ParameterDefinitions: optionalKey(
      Schema_Array(CapabilityParameterDefinition).check(isMaxLength(5)),
    ),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateCapabilityInput = typeof CreateCapabilityInput.Type;

export const CapabilityDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityArn: CapabilityArn,
    OwnerType: OwnerType,
    Name: CapabilityName,
    Description: optionalKey(Description),
    Type: CapabilityType,
    DefaultRoleName: optionalKey(RoleName),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ManagedPolicyArns: optionalKey(
      Schema_Array(ManagedPolicyArn).check(isMaxLength(20)),
    ),
    PolicyDocument: optionalKey(PolicyDocument),
    ParameterDefinitions: optionalKey(
      Schema_Array(CapabilityParameterDefinition).check(isMaxLength(5)),
    ),
    Tags: optionalKey(TagMap),
  }).annotate({ identifier: "CapabilityDetail" }),
);

export type CapabilityDetail = typeof CapabilityDetail.Type;

export const ListCapabilityGrantsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    CapabilityGrants: Schema_Array(CapabilityGrantSummary).check(
      isMaxLength(100),
    ),
  }),
);

export type ListCapabilityGrantsOutput = typeof ListCapabilityGrantsOutput.Type;

export const ListAccessGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(NextToken),
    Name: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    CapabilityGrantArn: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    LinkedAccountArn: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type ListAccessGroupsInput = typeof ListAccessGroupsInput.Type;

export const ListCapabilitiesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(NextToken),
    OwnerType: OwnerType,
    Name: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    Type: optionalKey(
      Schema_Array(CapabilityTypeFilter).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type ListCapabilitiesInput = typeof ListCapabilitiesInput.Type;

export const ListCapabilityGrantsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(NextToken),
    AccessGroupArn: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    CapabilityArn: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    DelegationArn: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    LinkedAccountArn: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    Status: optionalKey(
      Schema_Array(GrantStatusFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    Type: optionalKey(
      Schema_Array(GrantTypeFilter).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type ListCapabilityGrantsInput = typeof ListCapabilityGrantsInput.Type;

export const ListDelegationsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(NextToken),
    Direction: optionalKey(DelegationDirection),
    Status: optionalKey(
      Schema_Array(DelegationStatusFilter).check(
        isMinLength(1),
        isMaxLength(1),
      ),
    ),
    RenewalStatus: optionalKey(
      Schema_Array(RenewalStatusFilter).check(isMinLength(1), isMaxLength(1)),
    ),
    TargetAccountId: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type ListDelegationsInput = typeof ListDelegationsInput.Type;

export const ListLinkedAccountsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(NextToken),
    DisplayName: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type ListLinkedAccountsInput = typeof ListLinkedAccountsInput.Type;

export const ListPackagesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    NextToken: optionalKey(NextToken),
    Name: optionalKey(
      Schema_Array(StringFilter).check(isMinLength(1), isMaxLength(1)),
    ),
  }),
);

export type ListPackagesInput = typeof ListPackagesInput.Type;

export const UpdateSettingsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    SessionContextMapping: SessionContextMapping,
  }),
);

export type UpdateSettingsInput = typeof UpdateSettingsInput.Type;

export const SettingsDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SessionContextMapping: SessionContextMapping,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SettingsDetail" }),
);

export type SettingsDetail = typeof SettingsDetail.Type;

export const DelegationCapabilityParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CapabilityArn: CapabilityArn,
      Parameters: optionalKey(
        Schema_Array(ParameterValue).check(isMaxLength(5)),
      ),
      RoleName: optionalKey(RoleName),
    }).annotate({ identifier: "DelegationCapabilityParameter" }),
);

export type DelegationCapabilityParameter =
  typeof DelegationCapabilityParameter.Type;

export const CapabilityGrantDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityGrantArn: CapabilityGrantArn,
    DelegationArn: DelegationArn,
    CapabilityArn: CapabilityArn,
    LinkedAccountArn: LinkedAccountArn,
    Type: GrantType,
    Status: GrantStatus,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RoleArn: optionalKey(RoleArn),
    Parameters: optionalKey(Schema_Array(ParameterValue).check(isMaxLength(5))),
    Tags: optionalKey(TagMap),
  }).annotate({ identifier: "CapabilityGrantDetail" }),
);

export type CapabilityGrantDetail = typeof CapabilityGrantDetail.Type;

export const DelegationCapability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityArn: CapabilityArn,
    CapabilityName: optionalKey(CapabilityName),
    Description: optionalKey(Description),
    GrantType: optionalKey(GrantType),
    RoleName: optionalKey(RoleName),
    Parameters: optionalKey(Schema_Array(ParameterValue).check(isMaxLength(5))),
    ManagedPolicyArns: optionalKey(
      Schema_Array(ManagedPolicyArn).check(isMaxLength(20)),
    ),
    PolicyDocument: optionalKey(PolicyDocument),
  }).annotate({ identifier: "DelegationCapability" }),
);

export type DelegationCapability = typeof DelegationCapability.Type;

export const DelegationTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Account: AccountId,
      }).annotate({ title: "Account" }),
      Struct({
        Organization: OrganizationTarget,
      }).annotate({ title: "Organization" }),
      Struct({
        OrganizationalUnits: OrganizationalUnitsTarget,
      }).annotate({ title: "OrganizationalUnits" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "DelegationTarget" }),
);

export type DelegationTarget = typeof DelegationTarget.Type;

export const CreateAccessGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessGroup: AccessGroupDetail,
  }),
);

export type CreateAccessGroupOutput = typeof CreateAccessGroupOutput.Type;

export const GetAccessGroupOutput = CreateAccessGroupOutput;

export type GetAccessGroupOutput = typeof GetAccessGroupOutput.Type;

export const UpdateAccessGroupOutput = CreateAccessGroupOutput;

export type UpdateAccessGroupOutput = typeof UpdateAccessGroupOutput.Type;

export const CreatePackageOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Package: PackageDetail,
  }),
);

export type CreatePackageOutput = typeof CreatePackageOutput.Type;

export const GetPackageOutput = CreatePackageOutput;

export type GetPackageOutput = typeof GetPackageOutput.Type;

export const GetLinkedAccountOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LinkedAccount: LinkedAccountDetail,
  }),
);

export type GetLinkedAccountOutput = typeof GetLinkedAccountOutput.Type;

export const UpdateLinkedAccountOutput = GetLinkedAccountOutput;

export type UpdateLinkedAccountOutput = typeof UpdateLinkedAccountOutput.Type;

export const ListDelegationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(NextToken),
    Delegations: Schema_Array(DelegationSummary).check(isMaxLength(100)),
  }),
);

export type ListDelegationsOutput = typeof ListDelegationsOutput.Type;

export const CreateCapabilityOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Capability: CapabilityDetail,
  }),
);

export type CreateCapabilityOutput = typeof CreateCapabilityOutput.Type;

export const GetCapabilityOutput = CreateCapabilityOutput;

export type GetCapabilityOutput = typeof GetCapabilityOutput.Type;

export const GetSettingsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Settings: optionalKey(SettingsDetail),
  }),
);

export type GetSettingsOutput = typeof GetSettingsOutput.Type;

export const UpdateSettingsOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Settings: SettingsDetail,
  }),
);

export type UpdateSettingsOutput = typeof UpdateSettingsOutput.Type;

export const AcceptDelegationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    DelegationArn: DelegationArn,
    Acknowledgments: Schema_Array(DelegationAcknowledgment).check(
      isMinLength(1),
      isMaxLength(10),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    CapabilityParameters: optionalKey(
      Schema_Array(DelegationCapabilityParameter).check(
        isMaxLength(50),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }),
);

export type AcceptDelegationInput = typeof AcceptDelegationInput.Type;

export const GetCapabilityGrantOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CapabilityGrant: CapabilityGrantDetail,
  }),
);

export type GetCapabilityGrantOutput = typeof GetCapabilityGrantOutput.Type;

export const CreateDelegationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClientToken: optionalKey(ClientToken),
    PackageArn: PackageArn,
    DefaultAccessGroupArn: AccessGroupArn,
    Target: DelegationTarget,
    TargetName: optionalKey(TargetName),
    ExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Description: optionalKey(Description),
    CapabilityParameters: optionalKey(
      Schema_Array(DelegationCapabilityParameter).check(
        isMaxLength(50),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
    RoleTags: optionalKey(RoleTagMap),
    Tags: optionalKey(TagMap),
  }),
);

export type CreateDelegationInput = typeof CreateDelegationInput.Type;

export const DelegationTransition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DelegationArn: DelegationArn,
    PackageArn: PackageArn,
    TargetAccountId: AccountId,
    Status: DelegationStatus,
    ExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AcceptedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RenewalStatus: optionalKey(RenewalStatus),
    Target: DelegationTarget,
    AcceptanceAcknowledgments: optionalKey(
      Schema_Array(DelegationAcknowledgment).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "DelegationTransition" }),
);

export type DelegationTransition = typeof DelegationTransition.Type;

export const DelegationDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DelegationArn: DelegationArn,
    PackageArn: PackageArn,
    TargetAccountId: AccountId,
    Status: DelegationStatus,
    ExpiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AcceptedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RevokedAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    RenewalStatus: optionalKey(RenewalStatus),
    ProposedExpiresAt: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    DefaultAccessGroupArn: optionalKey(AccessGroupArn),
    Target: DelegationTarget,
    Description: optionalKey(Description),
    TargetName: optionalKey(TargetName),
    Tags: optionalKey(TagMap),
    RoleTags: optionalKey(RoleTagMap),
    AcceptanceAcknowledgments: optionalKey(
      Schema_Array(DelegationAcknowledgment).check(
        isMinLength(1),
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  }).annotate({ identifier: "DelegationDetail" }),
);

export type DelegationDetail = typeof DelegationDetail.Type;

export const AcceptDelegationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Delegation: DelegationTransition,
  }),
);

export type AcceptDelegationOutput = typeof AcceptDelegationOutput.Type;

export const AcceptDelegationRenewalOutput = AcceptDelegationOutput;

export type AcceptDelegationRenewalOutput =
  typeof AcceptDelegationRenewalOutput.Type;

export const RejectDelegationOutput = AcceptDelegationOutput;

export type RejectDelegationOutput = typeof RejectDelegationOutput.Type;

export const RejectDelegationRenewalOutput = AcceptDelegationOutput;

export type RejectDelegationRenewalOutput =
  typeof RejectDelegationRenewalOutput.Type;

export const RevokeDelegationOutput = AcceptDelegationOutput;

export type RevokeDelegationOutput = typeof RevokeDelegationOutput.Type;

export const CancelDelegationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Delegation: DelegationDetail,
  }),
);

export type CancelDelegationOutput = typeof CancelDelegationOutput.Type;

export const CreateDelegationOutput = CancelDelegationOutput;

export type CreateDelegationOutput = typeof CreateDelegationOutput.Type;

export const CreateDelegationRenewalOutput = CancelDelegationOutput;

export type CreateDelegationRenewalOutput =
  typeof CreateDelegationRenewalOutput.Type;

export const GetDelegationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Delegation: DelegationDetail,
    Capabilities: optionalKey(
      Schema_Array(DelegationCapability).check(isMaxLength(50)),
    ),
  }),
);

export type GetDelegationOutput = typeof GetDelegationOutput.Type;
