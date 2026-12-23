// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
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
  isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^http(s?):\\/\\/[a-zA-Z0-9._/-]*(\\?[a-zA-Z0-9._=&-]*)?(#[a-zA-Z0-9._/-]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_.-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w._-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?){0,31}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!\\.{1,2}(?:\\/|$))[A-Za-z0-9._-]+(?:\\/(?!\\.{1,2}(?:\\/|$))[A-Za-z0-9._-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=.*\\{)(?:\\{[A-Za-z0-9:/._-]+\\}|(?!\\.{1,2}(?:\\/|$))[A-Za-z0-9._-]+)(?:\\/(?:\\{[A-Za-z0-9:/._-]+\\}|(?!\\.{1,2}(?:\\/|$))[A-Za-z0-9._-]+))*$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\d]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9/_-]*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]*$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/+=,.@_-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=,.\\-]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^\\/[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*\\/$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[:\\w]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9_]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]*$", "u")),
);

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        message: optionalKey(Schema_String),
      }),
    ),
);

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const NoSuchEntityException = ConcurrentModificationException;

export type NoSuchEntityException = typeof NoSuchEntityException.Type;

export const ServiceFailureException = ConcurrentModificationException;

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const EntityAlreadyExistsException = ConcurrentModificationException;

export type EntityAlreadyExistsException =
  typeof EntityAlreadyExistsException.Type;

export const InvalidInputException = ConcurrentModificationException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const LimitExceededException = ConcurrentModificationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const MalformedPolicyDocumentException = ConcurrentModificationException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const NameConflictException = ConcurrentModificationException;

export type NameConflictException = typeof NameConflictException.Type;

export const RoleModifiedException = ConcurrentModificationException;

export type RoleModifiedException = typeof RoleModifiedException.Type;

export const RoleTemplateDisabledException = ConcurrentModificationException;

export type RoleTemplateDisabledException =
  typeof RoleTemplateDisabledException.Type;

export const UnmodifiableEntityException = ConcurrentModificationException;

export type UnmodifiableEntityException =
  typeof UnmodifiableEntityException.Type;

export const PolicyNotAttachableException = ConcurrentModificationException;

export type PolicyNotAttachableException =
  typeof PolicyNotAttachableException.Type;

export const EntityTemporarilyUnmodifiableException =
  ConcurrentModificationException;

export type EntityTemporarilyUnmodifiableException =
  typeof EntityTemporarilyUnmodifiableException.Type;

export const InvalidUserTypeException = ConcurrentModificationException;

export type InvalidUserTypeException = typeof InvalidUserTypeException.Type;

export const PasswordPolicyViolationException = ConcurrentModificationException;

export type PasswordPolicyViolationException =
  typeof PasswordPolicyViolationException.Type;

export const OpenIdIdpCommunicationErrorException =
  ConcurrentModificationException;

export type OpenIdIdpCommunicationErrorException =
  typeof OpenIdIdpCommunicationErrorException.Type;

export const ServiceNotSupportedException = ConcurrentModificationException;

export type ServiceNotSupportedException =
  typeof ServiceNotSupportedException.Type;

export const CreateWorkloadIdentityProviderOutboundSignerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
  );

export type CreateWorkloadIdentityProviderOutboundSignerResponse =
  typeof CreateWorkloadIdentityProviderOutboundSignerResponse.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Never),
);

export type Unit = typeof Unit.Type;

export const DeleteConflictException = ConcurrentModificationException;

export type DeleteConflictException = typeof DeleteConflictException.Type;

export const DeleteWorkloadIdentityProviderResourcePolicyResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type DeleteWorkloadIdentityProviderResourcePolicyResponse =
  typeof DeleteWorkloadIdentityProviderResourcePolicyResponse.Type;

export const DeleteWorkloadIdentityTemplateAttestationPolicyResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type DeleteWorkloadIdentityTemplateAttestationPolicyResponse =
  typeof DeleteWorkloadIdentityTemplateAttestationPolicyResponse.Type;

export const DisableOrganizationLevelResourcesRequest = Unit;

export type DisableOrganizationLevelResourcesRequest =
  typeof DisableOrganizationLevelResourcesRequest.Type;

export const CallerIsNotManagementAccountException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Message: optionalKey(Schema_String),
      }),
    ),
  );

export type CallerIsNotManagementAccountException =
  typeof CallerIsNotManagementAccountException.Type;

export const OrganizationLevelResourcesExistException =
  CallerIsNotManagementAccountException;

export type OrganizationLevelResourcesExistException =
  typeof OrganizationLevelResourcesExistException.Type;

export const OrganizationNotFoundException =
  CallerIsNotManagementAccountException;

export type OrganizationNotFoundException =
  typeof OrganizationNotFoundException.Type;

export const OrganizationNotInAllFeaturesModeException =
  CallerIsNotManagementAccountException;

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeException.Type;

export const ServiceAccessNotEnabledException =
  CallerIsNotManagementAccountException;

export type ServiceAccessNotEnabledException =
  typeof ServiceAccessNotEnabledException.Type;

export const DisableOrganizationsRootCredentialsManagementRequest = Unit;

export type DisableOrganizationsRootCredentialsManagementRequest =
  typeof DisableOrganizationsRootCredentialsManagementRequest.Type;

export const AccountNotManagementOrDelegatedAdministratorException =
  CallerIsNotManagementAccountException;

export type AccountNotManagementOrDelegatedAdministratorException =
  typeof AccountNotManagementOrDelegatedAdministratorException.Type;

export const DisableOrganizationsRootSessionsRequest = Unit;

export type DisableOrganizationsRootSessionsRequest =
  typeof DisableOrganizationsRootSessionsRequest.Type;

export const FeatureDisabledException = ConcurrentModificationException;

export type FeatureDisabledException = typeof FeatureDisabledException.Type;

export const DisableWorkloadIdentityProviderOutboundSignerResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type DisableWorkloadIdentityProviderOutboundSignerResponse =
  typeof DisableWorkloadIdentityProviderOutboundSignerResponse.Type;

export const InvalidAuthenticationCodeException =
  ConcurrentModificationException;

export type InvalidAuthenticationCodeException =
  typeof InvalidAuthenticationCodeException.Type;

export const EnableOrganizationLevelResourcesRequest = Unit;

export type EnableOrganizationLevelResourcesRequest =
  typeof EnableOrganizationLevelResourcesRequest.Type;

export const EnableOrganizationsRootCredentialsManagementRequest = Unit;

export type EnableOrganizationsRootCredentialsManagementRequest =
  typeof EnableOrganizationsRootCredentialsManagementRequest.Type;

export const EnableOrganizationsRootSessionsRequest = Unit;

export type EnableOrganizationsRootSessionsRequest =
  typeof EnableOrganizationsRootSessionsRequest.Type;

export const EnableOutboundWebIdentityFederationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        IssuerIdentifier: optionalKey(Schema_String),
      }),
    ),
  );

export type EnableOutboundWebIdentityFederationResponse =
  typeof EnableOutboundWebIdentityFederationResponse.Type;

export const FeatureEnabledException = ConcurrentModificationException;

export type FeatureEnabledException = typeof FeatureEnabledException.Type;

export const EnableWorkloadIdentityProviderOutboundSignerResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type EnableWorkloadIdentityProviderOutboundSignerResponse =
  typeof EnableWorkloadIdentityProviderOutboundSignerResponse.Type;

export const ReportGenerationLimitExceededException =
  ConcurrentModificationException;

export type ReportGenerationLimitExceededException =
  typeof ReportGenerationLimitExceededException.Type;

export const GetAccountPropertiesRequest = Unit;

export type GetAccountPropertiesRequest =
  typeof GetAccountPropertiesRequest.Type;

export const CredentialReportExpiredException = ConcurrentModificationException;

export type CredentialReportExpiredException =
  typeof CredentialReportExpiredException.Type;

export const CredentialReportNotPresentException =
  ConcurrentModificationException;

export type CredentialReportNotPresentException =
  typeof CredentialReportNotPresentException.Type;

export const CredentialReportNotReadyException =
  ConcurrentModificationException;

export type CredentialReportNotReadyException =
  typeof CredentialReportNotReadyException.Type;

export const GetOutboundWebIdentityFederationInfoResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        IssuerIdentifier: optionalKey(Schema_String),
        JwtVendingEnabled: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }),
    ),
  );

export type GetOutboundWebIdentityFederationInfoResponse =
  typeof GetOutboundWebIdentityFederationInfoResponse.Type;

export const UnrecognizedPublicKeyEncodingException =
  ConcurrentModificationException;

export type UnrecognizedPublicKeyEncodingException =
  typeof UnrecognizedPublicKeyEncodingException.Type;

export const ListOpenIDConnectProvidersRequest = Unit;

export type ListOpenIDConnectProvidersRequest =
  typeof ListOpenIDConnectProvidersRequest.Type;

export const ListOrganizationsFeaturesRequest = Unit;

export type ListOrganizationsFeaturesRequest =
  typeof ListOrganizationsFeaturesRequest.Type;

export const ListSAMLProvidersRequest = Unit;

export type ListSAMLProvidersRequest = typeof ListSAMLProvidersRequest.Type;

export const PutAccountPropertiesResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type PutAccountPropertiesResponse =
  typeof PutAccountPropertiesResponse.Type;

export const PutWorkloadIdentityProviderResourcePolicyResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type PutWorkloadIdentityProviderResourcePolicyResponse =
  typeof PutWorkloadIdentityProviderResourcePolicyResponse.Type;

export const PutWorkloadIdentityTemplateAttestationPolicyResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type PutWorkloadIdentityTemplateAttestationPolicyResponse =
  typeof PutWorkloadIdentityTemplateAttestationPolicyResponse.Type;

export const PolicyEvaluationException = ConcurrentModificationException;

export type PolicyEvaluationException = typeof PolicyEvaluationException.Type;

export const UpdateAccountPasswordPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        MinimumPasswordLength: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(6).annotate({
              expected: "a value greater than or equal to 6",
            }),
            isLessThanOrEqualTo(128).annotate({
              expected: "a value less than or equal to 128",
            }),
          ),
        ),
        RequireSymbols: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        RequireNumbers: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        RequireUppercaseCharacters: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        RequireLowercaseCharacters: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        AllowUsersToChangePassword: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
        MaxPasswordAge: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1095).annotate({
              expected: "a value less than or equal to 1095",
            }),
          ),
        ),
        PasswordReusePrevention: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(24).annotate({
              expected: "a value less than or equal to 24",
            }),
          ),
        ),
        HardExpiry: optionalKey(Schema_Boolean),
      }),
    ),
  );

export type UpdateAccountPasswordPolicyRequest =
  typeof UpdateAccountPasswordPolicyRequest.Type;

export const UpdateWorkloadIdentityProviderOutboundSignerResponse =
  CreateWorkloadIdentityProviderOutboundSignerResponse;

export type UpdateWorkloadIdentityProviderOutboundSignerResponse =
  typeof UpdateWorkloadIdentityProviderOutboundSignerResponse.Type;

export const DuplicateSSHPublicKeyException = ConcurrentModificationException;

export type DuplicateSSHPublicKeyException =
  typeof DuplicateSSHPublicKeyException.Type;

export const InvalidPublicKeyException = ConcurrentModificationException;

export type InvalidPublicKeyException = typeof InvalidPublicKeyException.Type;

export const KeyPairMismatchException = ConcurrentModificationException;

export type KeyPairMismatchException = typeof KeyPairMismatchException.Type;

export const MalformedCertificateException = ConcurrentModificationException;

export type MalformedCertificateException =
  typeof MalformedCertificateException.Type;

export const DuplicateCertificateException = ConcurrentModificationException;

export type DuplicateCertificateException =
  typeof DuplicateCertificateException.Type;

export const InvalidCertificateException = ConcurrentModificationException;

export type InvalidCertificateException =
  typeof InvalidCertificateException.Type;

export const DelegationRequestIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(128),
    schemaPattern.annotate({ identifier: "delegationRequestIdType" }),
  ),
);

export type DelegationRequestIdType = typeof DelegationRequestIdType.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048).annotate({ identifier: "arnType" }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const ClientIDType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "clientIDType" }),
  ),
);

export type ClientIDType = typeof ClientIDType.Type;

export const InstanceProfileNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "instanceProfileNameType" }),
  ),
);

export type InstanceProfileNameType = typeof InstanceProfileNameType.Type;

export const RoleNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "roleNameType" }),
  ),
);

export type RoleNameType = typeof RoleNameType.Type;

export const GroupNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "groupNameType" }),
  ),
);

export type GroupNameType = typeof GroupNameType.Type;

export const ExistingUserNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "existingUserNameType" }),
  ),
);

export type ExistingUserNameType = typeof ExistingUserNameType.Type;

export const UserNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "userNameType" }),
  ),
);

export type UserNameType = typeof UserNameType.Type;

export const PasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_3.annotate({ identifier: "passwordType" }),
  ),
);

export type PasswordType = typeof PasswordType.Type;

export const AccountAliasType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(63),
    schemaPattern_4.annotate({ identifier: "accountAliasType" }),
  ),
);

export type AccountAliasType = typeof AccountAliasType.Type;

export const AccountIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_5.annotate({ identifier: "accountIdType" }),
  ),
);

export type AccountIdType = typeof AccountIdType.Type;

export const DelegationRequestDescriptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
      schemaPattern_6.annotate({
        identifier: "delegationRequestDescriptionType",
      }),
    ),
  );

export type DelegationRequestDescriptionType =
  typeof DelegationRequestDescriptionType.Type;

export const RequestMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_6.annotate({ identifier: "requestMessageType" }),
  ),
);

export type RequestMessageType = typeof RequestMessageType.Type;

export const RequestorWorkflowIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(400),
    schemaPattern_7.annotate({ identifier: "requestorWorkflowIdType" }),
  ),
);

export type RequestorWorkflowIdType = typeof RequestorWorkflowIdType.Type;

export const RedirectUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255),
    schemaPattern_8.annotate({ identifier: "redirectUrlType" }),
  ),
);

export type RedirectUrlType = typeof RedirectUrlType.Type;

export const NotificationChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(400),
    schemaPattern_9.annotate({ identifier: "notificationChannelType" }),
  ),
);

export type NotificationChannelType = typeof NotificationChannelType.Type;

export const ConsoleDeepLinkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(255).annotate({ identifier: "consoleDeepLinkType" }),
  ),
);

export type ConsoleDeepLinkType = typeof ConsoleDeepLinkType.Type;

export const PathType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_10.annotate({ identifier: "pathType" }),
  ),
);

export type PathType = typeof PathType.Type;

export const OpenIDConnectProviderUrlType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "OpenIDConnectProviderUrlType",
      }),
    ),
);

export type OpenIDConnectProviderUrlType =
  typeof OpenIDConnectProviderUrlType.Type;

export const ThumbprintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(40),
    isMaxCodePoints(40).annotate({ identifier: "thumbprintType" }),
  ),
);

export type ThumbprintType = typeof ThumbprintType.Type;

export const IdentityCenterInstanceArnType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(1224).annotate({
        identifier: "identityCenterInstanceArnType",
      }),
    ),
);

export type IdentityCenterInstanceArnType =
  typeof IdentityCenterInstanceArnType.Type;

export const PolicyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "policyNameType" }),
  ),
);

export type PolicyNameType = typeof PolicyNameType.Type;

export const PolicyPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_11.annotate({ identifier: "policyPathType" }),
  ),
);

export type PolicyPathType = typeof PolicyPathType.Type;

export const PolicyDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(131072),
    schemaPattern_3.annotate({ identifier: "policyDocumentType" }),
  ),
);

export type PolicyDocumentType = typeof PolicyDocumentType.Type;

export const PolicyDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "policyDescriptionType" }),
  ),
);

export type PolicyDescriptionType = typeof PolicyDescriptionType.Type;

export const RoleDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000),
    schemaPattern_6.annotate({ identifier: "roleDescriptionType" }),
  ),
);

export type RoleDescriptionType = typeof RoleDescriptionType.Type;

export const SAMLMetadataDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(1000),
    isMaxCodePoints(10000000).annotate({
      identifier: "SAMLMetadataDocumentType",
    }),
  ),
);

export type SAMLMetadataDocumentType = typeof SAMLMetadataDocumentType.Type;

export const SAMLProviderNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_12.annotate({ identifier: "SAMLProviderNameType" }),
  ),
);

export type SAMLProviderNameType = typeof SAMLProviderNameType.Type;

export const AssertionEncryptionModeType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([Literal("Required"), Literal("Allowed")]).annotate({
      identifier: "assertionEncryptionModeType",
    }),
);

export type AssertionEncryptionModeType =
  typeof AssertionEncryptionModeType.Type;

export const PrivateKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    isMinLength(1),
    isMaxCodePoints(16384),
    schemaPattern_3.annotate({ identifier: "privateKeyType" }),
  ),
);

export type PrivateKeyType = typeof PrivateKeyType.Type;

export const CustomSuffixType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "customSuffixType" }),
  ),
);

export type CustomSuffixType = typeof CustomSuffixType.Type;

export const VirtualMFADeviceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_2.annotate({ identifier: "virtualMFADeviceName" }),
  ),
);

export type VirtualMFADeviceName = typeof VirtualMFADeviceName.Type;

export const WorkloadIdentityProviderNameType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_14.annotate({
        identifier: "workloadIdentityProviderNameType",
      }),
    ),
  );

export type WorkloadIdentityProviderNameType =
  typeof WorkloadIdentityProviderNameType.Type;

export const WorkloadIdentityProviderDescriptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255),
      schemaPattern_6.annotate({
        identifier: "workloadIdentityProviderDescriptionType",
      }),
    ),
  );

export type WorkloadIdentityProviderDescriptionType =
  typeof WorkloadIdentityProviderDescriptionType.Type;

export const WorkloadIdentityProviderSchemeType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("NONE"), Literal("SPIFFE")]).annotate({
      identifier: "workloadIdentityProviderSchemeType",
    }),
  );

export type WorkloadIdentityProviderSchemeType =
  typeof WorkloadIdentityProviderSchemeType.Type;

export const WorkloadIdentityDomainType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_15.annotate({ identifier: "WorkloadIdentityDomainType" }),
  ),
);

export type WorkloadIdentityDomainType = typeof WorkloadIdentityDomainType.Type;

export const WorkloadIdentityProviderScopeType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ACCOUNT"), Literal("ORGANIZATION")]).annotate({
      identifier: "workloadIdentityProviderScopeType",
    }),
  );

export type WorkloadIdentityProviderScopeType =
  typeof WorkloadIdentityProviderScopeType.Type;

export const IdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "idType" }),
  ),
);

export type IdType = typeof IdType.Type;

export const WorkloadIdentityTemplateNameType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_17.annotate({
        identifier: "WorkloadIdentityTemplateNameType",
      }),
    ),
  );

export type WorkloadIdentityTemplateNameType =
  typeof WorkloadIdentityTemplateNameType.Type;

export const WorkloadIdentityDescriptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1000),
      schemaPattern_6.annotate({
        identifier: "WorkloadIdentityDescriptionType",
      }),
    ),
);

export type WorkloadIdentityDescriptionType =
  typeof WorkloadIdentityDescriptionType.Type;

export const WorkloadIdentityResourceScopeType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("ACCOUNT"), Literal("ORGANIZATION")]).annotate({
      identifier: "WorkloadIdentityResourceScopeType",
    }),
  );

export type WorkloadIdentityResourceScopeType =
  typeof WorkloadIdentityResourceScopeType.Type;

export const WorkloadIdentityPathPrefixType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_18.annotate({
        identifier: "WorkloadIdentityPathPrefixType",
      }),
    ),
);

export type WorkloadIdentityPathPrefixType =
  typeof WorkloadIdentityPathPrefixType.Type;

export const WorkloadIdentityTemplatePathPatternType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(16384),
      schemaPattern_19.annotate({
        identifier: "WorkloadIdentityTemplatePathPatternType",
      }),
    ),
  );

export type WorkloadIdentityTemplatePathPatternType =
  typeof WorkloadIdentityTemplatePathPatternType.Type;

export const SerialNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(9),
    isMaxCodePoints(256),
    schemaPattern_20.annotate({ identifier: "serialNumberType" }),
  ),
);

export type SerialNumberType = typeof SerialNumberType.Type;

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(16),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "accessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof AccessKeyIdType.Type;

export const PolicyVersionIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_21.annotate({ identifier: "policyVersionIdType" }),
  ),
);

export type PolicyVersionIdType = typeof PolicyVersionIdType.Type;

export const PublicKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "publicKeyIdType" }),
  ),
);

export type PublicKeyIdType = typeof PublicKeyIdType.Type;

export const ServerCertificateNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "serverCertificateNameType" }),
  ),
);

export type ServerCertificateNameType = typeof ServerCertificateNameType.Type;

export const DeletionTaskIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1000).annotate({ identifier: "DeletionTaskIdType" }),
  ),
);

export type DeletionTaskIdType = typeof DeletionTaskIdType.Type;

export const ServiceSpecificCredentialId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(128),
      schemaPattern_16.annotate({ identifier: "serviceSpecificCredentialId" }),
    ),
);

export type ServiceSpecificCredentialId =
  typeof ServiceSpecificCredentialId.Type;

export const CertificateIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(24),
    isMaxCodePoints(128),
    schemaPattern_16.annotate({ identifier: "certificateIdType" }),
  ),
);

export type CertificateIdType = typeof CertificateIdType.Type;

export const WorkloadIdentityOutboundSignerDeletionStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("SUCCEEDED").annotate({
      identifier: "workloadIdentityOutboundSignerDeletionStatusType",
    }),
  );

export type WorkloadIdentityOutboundSignerDeletionStatusType =
  typeof WorkloadIdentityOutboundSignerDeletionStatusType.Type;

export const WorkloadIdentityTemplateDeletionStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("SUCCEEDED").annotate({
      identifier: "WorkloadIdentityTemplateDeletionStatusType",
    }),
  );

export type WorkloadIdentityTemplateDeletionStatusType =
  typeof WorkloadIdentityTemplateDeletionStatusType.Type;

export const OrganizationIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(34),
    schemaPattern_22.annotate({ identifier: "OrganizationIdType" }),
  ),
);

export type OrganizationIdType = typeof OrganizationIdType.Type;

export const FeatureType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RootCredentialsManagement"),
    Literal("RootSessions"),
    Literal("OrganizationIamResources"),
  ]).annotate({ identifier: "FeatureType" }),
);

export type FeatureType = typeof FeatureType.Type;

export const WorkloadIdentityOutboundSignerTypeType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("X509"), Literal("JWT")]).annotate({
      identifier: "workloadIdentityOutboundSignerTypeType",
    }),
  );

export type WorkloadIdentityOutboundSignerTypeType =
  typeof WorkloadIdentityOutboundSignerTypeType.Type;

export const AuthenticationCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(6),
    isMaxCodePoints(6),
    schemaPattern_23.annotate({ identifier: "authenticationCodeType" }),
  ),
);

export type AuthenticationCodeType = typeof AuthenticationCodeType.Type;

export const ReportStateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("STARTED"),
    Literal("INPROGRESS"),
    Literal("COMPLETE"),
  ]).annotate({ identifier: "ReportStateType" }),
);

export type ReportStateType = typeof ReportStateType.Type;

export const OrganizationsEntityPathType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(19),
      isMaxCodePoints(427),
      schemaPattern_24.annotate({ identifier: "organizationsEntityPathType" }),
    ),
);

export type OrganizationsEntityPathType =
  typeof OrganizationsEntityPathType.Type;

export const OrganizationsPolicyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_25.annotate({ identifier: "organizationsPolicyIdType" }),
  ),
);

export type OrganizationsPolicyIdType = typeof OrganizationsPolicyIdType.Type;

export const JobIDType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(36),
    isMaxCodePoints(36).annotate({ identifier: "jobIDType" }),
  ),
);

export type JobIDType = typeof JobIDType.Type;

export const AccessAdvisorUsageGranularityType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([Literal("SERVICE_LEVEL"), Literal("ACTION_LEVEL")]).annotate({
      identifier: "AccessAdvisorUsageGranularityType",
    }),
  );

export type AccessAdvisorUsageGranularityType =
  typeof AccessAdvisorUsageGranularityType.Type;

export const AccessKeyLastUsed = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LastUsedDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    ServiceName: Schema_String,
    Region: Schema_String,
  }).annotate({ identifier: "AccessKeyLastUsed" }),
);

export type AccessKeyLastUsed = typeof AccessKeyLastUsed.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("User"),
    Literal("Role"),
    Literal("Group"),
    Literal("LocalManagedPolicy"),
    Literal("AWSManagedPolicy"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const MarkerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(320),
    schemaPattern_26.annotate({ identifier: "markerType" }),
  ),
);

export type MarkerType = typeof MarkerType.Type;

export const PasswordPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      MinimumPasswordLength: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(6).annotate({
            expected: "a value greater than or equal to 6",
          }),
          isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      RequireSymbols: optionalKey(Schema_Boolean.annotate({ default: false })),
      RequireNumbers: optionalKey(Schema_Boolean.annotate({ default: false })),
      RequireUppercaseCharacters: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      RequireLowercaseCharacters: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      AllowUsersToChangePassword: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ExpirePasswords: optionalKey(Schema_Boolean.annotate({ default: false })),
      MaxPasswordAge: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1095).annotate({
            expected: "a value less than or equal to 1095",
          }),
        ),
      ),
      PasswordReusePrevention: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      HardExpiry: optionalKey(Schema_Boolean),
    }).annotate({ identifier: "PasswordPolicy" }),
  ),
);

export type PasswordPolicy = typeof PasswordPolicy.Type;

export const SummaryMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Number.check(Schema_isFinite())).check(
    isPropertyNames(
      Union([
        Literal("Users"),
        Literal("UsersQuota"),
        Literal("Groups"),
        Literal("GroupsQuota"),
        Literal("ServerCertificates"),
        Literal("ServerCertificatesQuota"),
        Literal("UserPolicySizeQuota"),
        Literal("GroupPolicySizeQuota"),
        Literal("GroupsPerUserQuota"),
        Literal("SigningCertificatesPerUserQuota"),
        Literal("AccessKeysPerUserQuota"),
        Literal("MFADevices"),
        Literal("MFADevicesInUse"),
        Literal("AccountMFAEnabled"),
        Literal("AccountAccessKeysPresent"),
        Literal("AccountPasswordPresent"),
        Literal("AccountSigningCertificatesPresent"),
        Literal("AttachedPoliciesPerGroupQuota"),
        Literal("AttachedPoliciesPerRoleQuota"),
        Literal("AttachedPoliciesPerUserQuota"),
        Literal("Policies"),
        Literal("PoliciesQuota"),
        Literal("PolicySizeQuota"),
        Literal("PolicyVersionsInUse"),
        Literal("PolicyVersionsInUseQuota"),
        Literal("VersionsPerPolicyQuota"),
        Literal("GlobalEndpointTokenVersion"),
        Literal("AssumeRolePolicySizeQuota"),
        Literal("InstanceProfiles"),
        Literal("InstanceProfilesQuota"),
        Literal("Providers"),
        Literal("RolePolicySizeQuota"),
        Literal("Roles"),
        Literal("RolesQuota"),
      ]),
    ).annotate({
      identifier: "summaryMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SummaryMapType = typeof SummaryMapType.Type;

export const ContextKeyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(256).annotate({ identifier: "ContextKeyNameType" }),
  ),
);

export type ContextKeyNameType = typeof ContextKeyNameType.Type;

export const ReportFormatType = /* @__PURE__ */ initializeSchema(() =>
  Literal("text/csv").annotate({ identifier: "ReportFormatType" }),
);

export type ReportFormatType = typeof ReportFormatType.Type;

export const PermissionCheckStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("COMPLETE"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
  ]).annotate({ identifier: "permissionCheckStatusType" }),
);

export type PermissionCheckStatusType = typeof PermissionCheckStatusType.Type;

export const PermissionCheckResultType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALLOWED"), Literal("DENIED"), Literal("UNSURE")]).annotate({
    identifier: "permissionCheckResultType",
  }),
);

export type PermissionCheckResultType = typeof PermissionCheckResultType.Type;

export const LocaleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(2),
    isMaxCodePoints(12).annotate({ identifier: "localeType" }),
  ),
);

export type LocaleType = typeof LocaleType.Type;

export const SummaryContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(10000).annotate({ identifier: "summaryContentType" }),
  ),
);

export type SummaryContentType = typeof SummaryContentType.Type;

export const SummaryStateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AVAILABLE"),
    Literal("NOT_AVAILABLE"),
    Literal("NOT_SUPPORTED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "summaryStateType" }),
);

export type SummaryStateType = typeof SummaryStateType.Type;

export const IdentityStoreArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(62),
    isMaxCodePoints(93).annotate({ identifier: "identityStoreArnType" }),
  ),
);

export type IdentityStoreArnType = typeof IdentityStoreArnType.Type;

export const SortKeyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SERVICE_NAMESPACE_ASCENDING"),
    Literal("SERVICE_NAMESPACE_DESCENDING"),
    Literal("LAST_AUTHENTICATED_TIME_ASCENDING"),
    Literal("LAST_AUTHENTICATED_TIME_DESCENDING"),
  ]).annotate({ identifier: "sortKeyType" }),
);

export type SortKeyType = typeof SortKeyType.Type;

export const JobStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("IN_PROGRESS"),
    Literal("COMPLETED"),
    Literal("FAILED"),
  ]).annotate({ identifier: "jobStatusType" }),
);

export type JobStatusType = typeof JobStatusType.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
    Code: Schema_String,
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const PrivateKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(22),
    isMaxCodePoints(64),
    schemaPattern_28.annotate({ identifier: "privateKeyIdType" }),
  ),
);

export type PrivateKeyIdType = typeof PrivateKeyIdType.Type;

export const EncodingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SSH"), Literal("PEM")]).annotate({
    identifier: "encodingType",
  }),
);

export type EncodingType = typeof EncodingType.Type;

export const ServiceNamespaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64),
    schemaPattern_29.annotate({ identifier: "serviceNamespaceType" }),
  ),
);

export type ServiceNamespaceType = typeof ServiceNamespaceType.Type;

export const DeletionTaskStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("SUCCEEDED"),
    Literal("IN_PROGRESS"),
    Literal("FAILED"),
    Literal("NOT_STARTED"),
  ]).annotate({ identifier: "DeletionTaskStatusType" }),
);

export type DeletionTaskStatusType = typeof DeletionTaskStatusType.Type;

export const OwnerIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(20),
    isMaxCodePoints(2048),
    schemaPattern_30.annotate({ identifier: "ownerIdType" }),
  ),
);

export type OwnerIdType = typeof OwnerIdType.Type;

export const PolicyUsageType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PermissionsPolicy"),
    Literal("PermissionsBoundary"),
  ]).annotate({ identifier: "PolicyUsageType" }),
);

export type PolicyUsageType = typeof PolicyUsageType.Type;

export const PathPrefixType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512),
    schemaPattern_31.annotate({ identifier: "pathPrefixType" }),
  ),
);

export type PathPrefixType = typeof PathPrefixType.Type;

export const PolicyScopeType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("All"), Literal("AWS"), Literal("Local")]).annotate({
    identifier: "policyScopeType",
  }),
);

export type PolicyScopeType = typeof PolicyScopeType.Type;

export const AssignmentStatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Assigned"), Literal("Unassigned"), Literal("Any")]).annotate({
    identifier: "assignmentStatusType",
  }),
);

export type AssignmentStatusType = typeof AssignmentStatusType.Type;

export const WorkloadIdentityTemplateFilterType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256).annotate({
        identifier: "workloadIdentityTemplateFilterType",
      }),
    ),
  );

export type WorkloadIdentityTemplateFilterType =
  typeof WorkloadIdentityTemplateFilterType.Type;

export const NotesType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(500),
    schemaPattern_6.annotate({ identifier: "notesType" }),
  ),
);

export type NotesType = typeof NotesType.Type;

export const GlobalEndpointTokenVersion = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("v1Token"), Literal("v2Token")]).annotate({
    identifier: "globalEndpointTokenVersion",
  }),
);

export type GlobalEndpointTokenVersion = typeof GlobalEndpointTokenVersion.Type;

export const ActionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(3),
    isMaxCodePoints(128).annotate({ identifier: "ActionNameType" }),
  ),
);

export type ActionNameType = typeof ActionNameType.Type;

export const ResourceNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2048).annotate({ identifier: "ResourceNameType" }),
  ),
);

export type ResourceNameType = typeof ResourceNameType.Type;

export const ResourceHandlingOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(64).annotate({ identifier: "ResourceHandlingOptionType" }),
  ),
);

export type ResourceHandlingOptionType = typeof ResourceHandlingOptionType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_32.annotate({ identifier: "tagKeyType" }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("Active"), Literal("Inactive"), Literal("Expired")]).annotate({
    identifier: "statusType",
  }),
);

export type StatusType = typeof StatusType.Type;

export const PublicKeyMaterialType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16384),
    schemaPattern_3.annotate({ identifier: "publicKeyMaterialType" }),
  ),
);

export type PublicKeyMaterialType = typeof PublicKeyMaterialType.Type;

export const CertificateBodyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(16384),
    schemaPattern_3.annotate({ identifier: "certificateBodyType" }),
  ),
);

export type CertificateBodyType = typeof CertificateBodyType.Type;

export const CertificateChainType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(2097152),
    schemaPattern_3.annotate({ identifier: "certificateChainType" }),
  ),
);

export type CertificateChainType = typeof CertificateChainType.Type;

export const ReplacementValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Values: awsXmlList(
      Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
      "member",
      true,
    ),
  }).annotate({ identifier: "ReplacementValueEntry" }),
);

export type ReplacementValueEntry = typeof ReplacementValueEntry.Type;

export const RoleLastUsed = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      LastUsedDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      Region: optionalKey(Schema_String),
    }).annotate({ identifier: "RoleLastUsed" }),
  ),
);

export type RoleLastUsed = typeof RoleLastUsed.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_33.annotate({ identifier: "tagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ContextProviderSourceKeyType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "contextProviderSourceKeyType",
      }),
    ),
);

export type ContextProviderSourceKeyType =
  typeof ContextProviderSourceKeyType.Type;

export const SubjectTypeValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(128).annotate({ identifier: "subjectTypeValueType" }),
  ),
);

export type SubjectTypeValueType = typeof SubjectTypeValueType.Type;

export const ServiceCredentialAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(200),
    schemaPattern_2.annotate({ identifier: "serviceCredentialAlias" }),
  ),
);

export type ServiceCredentialAlias = typeof ServiceCredentialAlias.Type;

export const WorkloadIdentitySignerUriType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255).annotate({
        identifier: "workloadIdentitySignerUriType",
      }),
    ),
);

export type WorkloadIdentitySignerUriType =
  typeof WorkloadIdentitySignerUriType.Type;

export const AccountPropertyValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "accountPropertyValueType" }),
  ),
);

export type AccountPropertyValueType = typeof AccountPropertyValueType.Type;

export const StateType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("UNASSIGNED"),
    Literal("ASSIGNED"),
    Literal("PENDING_APPROVAL"),
    Literal("FINALIZED"),
    Literal("ACCEPTED"),
    Literal("REJECTED"),
    Literal("EXPIRED"),
  ]).annotate({ identifier: "stateType" }),
);

export type StateType = typeof StateType.Type;

export const RequestorNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(30),
    schemaPattern_6.annotate({ identifier: "requestorNameType" }),
  ),
);

export type RequestorNameType = typeof RequestorNameType.Type;

export const CertificationValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(32),
    schemaPattern_26.annotate({ identifier: "CertificationValueType" }),
  ),
);

export type CertificationValueType = typeof CertificationValueType.Type;

export const RoleTemplateNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_34.annotate({ identifier: "roleTemplateNameType" }),
  ),
);

export type RoleTemplateNameType = typeof RoleTemplateNameType.Type;

export const RoleTemplateDescriptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_6.annotate({ identifier: "roleTemplateDescriptionType" }),
    ),
);

export type RoleTemplateDescriptionType =
  typeof RoleTemplateDescriptionType.Type;

export const ManagedByTypeType = /* @__PURE__ */ initializeSchema(() =>
  Literal("Service").annotate({ identifier: "managedByTypeType" }),
);

export type ManagedByTypeType = typeof ManagedByTypeType.Type;

export const ManagedByValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "managedByValueType" }),
  ),
);

export type ManagedByValueType = typeof ManagedByValueType.Type;

export const RoleNamePatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256).annotate({ identifier: "roleNamePatternType" }),
  ),
);

export type RoleNamePatternType = typeof RoleNamePatternType.Type;

export const RolePathPatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(256),
    schemaPattern_35.annotate({ identifier: "rolePathPatternType" }),
  ),
);

export type RolePathPatternType = typeof RolePathPatternType.Type;

export const RoleDescriptionPatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(512).annotate({ identifier: "roleDescriptionPatternType" }),
  ),
);

export type RoleDescriptionPatternType = typeof RoleDescriptionPatternType.Type;

export const SAMLIssuerURLType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(1024).annotate({ identifier: "SAMLIssuerURLType" }),
  ),
);

export type SAMLIssuerURLType = typeof SAMLIssuerURLType.Type;

export const PublicKeyFingerprintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(48),
    isMaxCodePoints(48),
    schemaPattern_36.annotate({ identifier: "publicKeyFingerprintType" }),
  ),
);

export type PublicKeyFingerprintType = typeof PublicKeyFingerprintType.Type;

export const ReasonType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "ReasonType" }),
  ),
);

export type ReasonType = typeof ReasonType.Type;

export const WorkloadIdentityOutboundSignerStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Union([
      Literal("IN_TRANSITION"),
      Literal("ACTIVE"),
      Literal("VALIDATING"),
      Literal("INACTIVE"),
    ]).annotate({ identifier: "workloadIdentityOutboundSignerStatusType" }),
  );

export type WorkloadIdentityOutboundSignerStatusType =
  typeof WorkloadIdentityOutboundSignerStatusType.Type;

export const WorkloadIdentitySignerAlgorithmType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_37.annotate({
        identifier: "workloadIdentitySignerAlgorithmType",
      }),
    ),
  );

export type WorkloadIdentitySignerAlgorithmType =
  typeof WorkloadIdentitySignerAlgorithmType.Type;

export const ContextKeyTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("string"),
    Literal("stringList"),
    Literal("numeric"),
    Literal("numericList"),
    Literal("boolean"),
    Literal("booleanList"),
    Literal("ip"),
    Literal("ipList"),
    Literal("binary"),
    Literal("binaryList"),
    Literal("date"),
    Literal("dateList"),
  ]).annotate({ identifier: "ContextKeyTypeEnum" }),
);

export type ContextKeyTypeEnum = typeof ContextKeyTypeEnum.Type;

export const PolicyEvaluationDecisionType = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("allowed"),
      Literal("explicitDeny"),
      Literal("implicitDeny"),
    ]).annotate({ identifier: "PolicyEvaluationDecisionType" }),
);

export type PolicyEvaluationDecisionType =
  typeof PolicyEvaluationDecisionType.Type;

export const OrganizationsDecisionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AllowedByOrganizations: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "OrganizationsDecisionDetail" }),
    ),
);

export type OrganizationsDecisionDetail =
  typeof OrganizationsDecisionDetail.Type;

export const PermissionsBoundaryDecisionDetail =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AllowedByPermissionsBoundary: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "PermissionsBoundaryDecisionDetail" }),
    ),
  );

export type PermissionsBoundaryDecisionDetail =
  typeof PermissionsBoundaryDecisionDetail.Type;

export const PolicyIdentifierPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("inline"),
    Literal("aws-managed"),
    Literal("user-managed"),
    Literal("permission-boundary"),
    Literal("scp"),
    Literal("rcp"),
  ]).annotate({ identifier: "PolicyIdentifierPolicyType" }),
);

export type PolicyIdentifierPolicyType = typeof PolicyIdentifierPolicyType.Type;

export const PermissionsBoundaryAttachmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Literal("PermissionsBoundaryPolicy").annotate({
      identifier: "PermissionsBoundaryAttachmentType",
    }),
  );

export type PermissionsBoundaryAttachmentType =
  typeof PermissionsBoundaryAttachmentType.Type;

export const PolicyParameterNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(5),
    isMaxCodePoints(256),
    schemaPattern_38.annotate({ identifier: "policyParameterNameType" }),
  ),
);

export type PolicyParameterNameType = typeof PolicyParameterNameType.Type;

export const PolicyParameterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_38.annotate({ identifier: "policyParameterValueType" }),
  ),
);

export type PolicyParameterValueType = typeof PolicyParameterValueType.Type;

export const PolicyParameterTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("string"), Literal("stringList")]).annotate({
    identifier: "PolicyParameterTypeEnum",
  }),
);

export type PolicyParameterTypeEnum = typeof PolicyParameterTypeEnum.Type;

export const ContextProviderTargetKeyType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128).annotate({
        identifier: "contextProviderTargetKeyType",
      }),
    ),
);

export type ContextProviderTargetKeyType =
  typeof ContextProviderTargetKeyType.Type;

export const WorkloadIdentityCertificateAuthorityIdType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_39.annotate({
        identifier: "workloadIdentityCertificateAuthorityIdType",
      }),
    ),
  );

export type WorkloadIdentityCertificateAuthorityIdType =
  typeof WorkloadIdentityCertificateAuthorityIdType.Type;

export const WorkloadIdentityReplacementValueEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Values: awsXmlList(
        Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(20)),
        "member",
        true,
      ),
    }).annotate({ identifier: "WorkloadIdentityReplacementValueEntry" }),
  );

export type WorkloadIdentityReplacementValueEntry =
  typeof WorkloadIdentityReplacementValueEntry.Type;

export const ParameterNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128).annotate({ identifier: "parameterNameType" }),
  ),
);

export type ParameterNameType = typeof ParameterNameType.Type;

export const ParameterTypeType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("String"),
    Literal("StringList"),
    Literal("Number"),
    Literal("NumberList"),
    Literal("Arn"),
    Literal("ArnList"),
  ]).annotate({ identifier: "parameterTypeType" }),
);

export type ParameterTypeType = typeof ParameterTypeType.Type;

export const ParameterSubTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256).annotate({ identifier: "parameterSubTypeType" }),
  ),
);

export type ParameterSubTypeType = typeof ParameterSubTypeType.Type;

export const ParameterDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1000).annotate({ identifier: "parameterDescriptionType" }),
  ),
);

export type ParameterDescriptionType = typeof ParameterDescriptionType.Type;

export const ParameterDefaultValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(1024).annotate({ identifier: "parameterDefaultValueType" }),
  ),
);

export type ParameterDefaultValueType = typeof ParameterDefaultValueType.Type;

export const TagTemplateKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_40.annotate({ identifier: "tagTemplateKeyType" }),
  ),
);

export type TagTemplateKeyType = typeof TagTemplateKeyType.Type;

export const TagTemplateValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(256),
    schemaPattern_41.annotate({ identifier: "tagTemplateValueType" }),
  ),
);

export type TagTemplateValueType = typeof TagTemplateValueType.Type;

export const PolicyOwnerEntityType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("USER"), Literal("ROLE"), Literal("GROUP")]).annotate({
    identifier: "policyOwnerEntityType",
  }),
);

export type PolicyOwnerEntityType = typeof PolicyOwnerEntityType.Type;

export const RegionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(100).annotate({ identifier: "RegionNameType" }),
  ),
);

export type RegionNameType = typeof RegionNameType.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("INLINE"), Literal("MANAGED")]).annotate({
    identifier: "policyType",
  }),
);

export type PolicyType = typeof PolicyType.Type;

export const EntityNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "entityNameType" }),
  ),
);

export type EntityNameType = typeof EntityNameType.Type;

export const PolicySourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("user"),
    Literal("group"),
    Literal("role"),
    Literal("aws-managed"),
    Literal("user-managed"),
    Literal("resource"),
    Literal("none"),
  ]).annotate({ identifier: "PolicySourceType" }),
);

export type PolicySourceType = typeof PolicySourceType.Type;

export const Position = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Line: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      Column: optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "Position" }),
  ),
);

export type Position = typeof Position.Type;

export const AttachmentType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("user"), Literal("group"), Literal("role")]).annotate({
    identifier: "AttachmentType",
  }),
);

export type AttachmentType = typeof AttachmentType.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    isMaxCodePoints(128),
    schemaPattern_2.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof AttachmentName.Type;

export const AcceptDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DelegationRequestId: DelegationRequestIdType,
    }),
);

export type AcceptDelegationRequestRequest =
  typeof AcceptDelegationRequestRequest.Type;

export const AssociateDelegationRequestRequest = AcceptDelegationRequestRequest;

export type AssociateDelegationRequestRequest =
  typeof AssociateDelegationRequestRequest.Type;

export const GetDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DelegationRequestId: DelegationRequestIdType,
      DelegationPermissionCheck: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type GetDelegationRequestRequest =
  typeof GetDelegationRequestRequest.Type;

export const SendDelegationTokenRequest = AcceptDelegationRequestRequest;

export type SendDelegationTokenRequest = typeof SendDelegationTokenRequest.Type;

export const DeleteOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
    }),
  );

export type DeleteOpenIDConnectProviderRequest =
  typeof DeleteOpenIDConnectProviderRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyArn: ArnType,
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeleteSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SAMLProviderArn: ArnType,
  }),
);

export type DeleteSAMLProviderRequest = typeof DeleteSAMLProviderRequest.Type;

export const DeleteWorkloadIdentityProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
    }),
  );

export type DeleteWorkloadIdentityProviderRequest =
  typeof DeleteWorkloadIdentityProviderRequest.Type;

export const DeleteWorkloadIdentityProviderResourcePolicyRequest =
  DeleteWorkloadIdentityProviderRequest;

export type DeleteWorkloadIdentityProviderResourcePolicyRequest =
  typeof DeleteWorkloadIdentityProviderResourcePolicyRequest.Type;

export const DeleteWorkloadIdentityTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: ArnType,
    }),
  );

export type DeleteWorkloadIdentityTemplateRequest =
  typeof DeleteWorkloadIdentityTemplateRequest.Type;

export const DeleteWorkloadIdentityTemplateAttestationPolicyRequest =
  DeleteWorkloadIdentityTemplateRequest;

export type DeleteWorkloadIdentityTemplateAttestationPolicyRequest =
  typeof DeleteWorkloadIdentityTemplateAttestationPolicyRequest.Type;

export const GetOpenIDConnectProviderRequest =
  DeleteOpenIDConnectProviderRequest;

export type GetOpenIDConnectProviderRequest =
  typeof GetOpenIDConnectProviderRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetRoleTemplateVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TemplateArn: ArnType,
      MinorVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
);

export type GetRoleTemplateVersionRequest =
  typeof GetRoleTemplateVersionRequest.Type;

export const GetSAMLProviderRequest = DeleteSAMLProviderRequest;

export type GetSAMLProviderRequest = typeof GetSAMLProviderRequest.Type;

export const GetWorkloadIdentityProviderRequest =
  DeleteWorkloadIdentityProviderRequest;

export type GetWorkloadIdentityProviderRequest =
  typeof GetWorkloadIdentityProviderRequest.Type;

export const GetWorkloadIdentityProviderResourcePolicyRequest =
  DeleteWorkloadIdentityProviderRequest;

export type GetWorkloadIdentityProviderResourcePolicyRequest =
  typeof GetWorkloadIdentityProviderResourcePolicyRequest.Type;

export const GetWorkloadIdentityTemplateRequest =
  DeleteWorkloadIdentityTemplateRequest;

export type GetWorkloadIdentityTemplateRequest =
  typeof GetWorkloadIdentityTemplateRequest.Type;

export const GetWorkloadIdentityTemplateAttestationPolicyRequest =
  DeleteWorkloadIdentityTemplateRequest;

export type GetWorkloadIdentityTemplateAttestationPolicyRequest =
  typeof GetWorkloadIdentityTemplateAttestationPolicyRequest.Type;

export const UpdateSAMLProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SAMLProviderArn: optionalKey(ArnType),
    }),
  ),
);

export type UpdateSAMLProviderResponse = typeof UpdateSAMLProviderResponse.Type;

export const OpenIDConnectProviderListEntry = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Arn: optionalKey(ArnType),
        IsTrustedIdentityPropagationEnabled: optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "OpenIDConnectProviderListEntry" }),
    ),
);

export type OpenIDConnectProviderListEntry =
  typeof OpenIDConnectProviderListEntry.Type;

export const SAMLProviderListEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Arn: optionalKey(ArnType),
      ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      IsTrustedIdentityPropagationEnabled: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "SAMLProviderListEntry" }),
  ),
);

export type SAMLProviderListEntry = typeof SAMLProviderListEntry.Type;

export const SourceRoleTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: ArnType,
    TemplateMinorVersion: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "SourceRoleTemplate" }),
);

export type SourceRoleTemplate = typeof SourceRoleTemplate.Type;

export const TrackedActionLastAccessed = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ActionName: optionalKey(Schema_String),
      LastAccessedEntity: optionalKey(ArnType),
      LastAccessedTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      LastAccessedRegion: optionalKey(Schema_String),
    }).annotate({ identifier: "TrackedActionLastAccessed" }),
  ),
);

export type TrackedActionLastAccessed = typeof TrackedActionLastAccessed.Type;

export const AddClientIDToOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
      ClientID: ClientIDType,
    }),
  );

export type AddClientIDToOpenIDConnectProviderRequest =
  typeof AddClientIDToOpenIDConnectProviderRequest.Type;

export const RemoveClientIDFromOpenIDConnectProviderRequest =
  AddClientIDToOpenIDConnectProviderRequest;

export type RemoveClientIDFromOpenIDConnectProviderRequest =
  typeof RemoveClientIDFromOpenIDConnectProviderRequest.Type;

export const DeleteInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfileName: InstanceProfileNameType,
    }),
);

export type DeleteInstanceProfileRequest =
  typeof DeleteInstanceProfileRequest.Type;

export const GetInstanceProfileRequest = DeleteInstanceProfileRequest;

export type GetInstanceProfileRequest = typeof GetInstanceProfileRequest.Type;

export const AddRoleToInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfileName: InstanceProfileNameType,
      RoleName: RoleNameType,
    }),
);

export type AddRoleToInstanceProfileRequest =
  typeof AddRoleToInstanceProfileRequest.Type;

export const AttachRolePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
    PolicyArn: ArnType,
  }),
);

export type AttachRolePolicyRequest = typeof AttachRolePolicyRequest.Type;

export const DeleteRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
  }),
);

export type DeleteRoleRequest = typeof DeleteRoleRequest.Type;

export const DeleteRolePermissionsBoundaryRequest = DeleteRoleRequest;

export type DeleteRolePermissionsBoundaryRequest =
  typeof DeleteRolePermissionsBoundaryRequest.Type;

export const DeleteServiceLinkedRoleRequest = DeleteRoleRequest;

export type DeleteServiceLinkedRoleRequest =
  typeof DeleteServiceLinkedRoleRequest.Type;

export const DetachRolePolicyRequest = AttachRolePolicyRequest;

export type DetachRolePolicyRequest = typeof DetachRolePolicyRequest.Type;

export const GetRoleRequest = DeleteRoleRequest;

export type GetRoleRequest = typeof GetRoleRequest.Type;

export const PutRolePermissionsBoundaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleName: RoleNameType,
      PermissionsBoundary: ArnType,
    }),
  );

export type PutRolePermissionsBoundaryRequest =
  typeof PutRolePermissionsBoundaryRequest.Type;

export const RemoveRoleFromInstanceProfileRequest =
  AddRoleToInstanceProfileRequest;

export type RemoveRoleFromInstanceProfileRequest =
  typeof RemoveRoleFromInstanceProfileRequest.Type;

export const AttachGroupPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    PolicyArn: ArnType,
  }),
);

export type AttachGroupPolicyRequest = typeof AttachGroupPolicyRequest.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DetachGroupPolicyRequest = AttachGroupPolicyRequest;

export type DetachGroupPolicyRequest = typeof DetachGroupPolicyRequest.Type;

export const AddUserToGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    UserName: ExistingUserNameType,
  }),
);

export type AddUserToGroupRequest = typeof AddUserToGroupRequest.Type;

export const CreateAccessKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(ExistingUserNameType),
    }),
  ),
);

export type CreateAccessKeyRequest = typeof CreateAccessKeyRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const GetUserRequest = CreateAccessKeyRequest;

export type GetUserRequest = typeof GetUserRequest.Type;

export const RemoveUserFromGroupRequest = AddUserToGroupRequest;

export type RemoveUserFromGroupRequest = typeof RemoveUserFromGroupRequest.Type;

export const AttachUserPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    PolicyArn: ArnType,
  }),
);

export type AttachUserPolicyRequest = typeof AttachUserPolicyRequest.Type;

export const CreateServiceSpecificCredentialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: UserNameType,
      ServiceName: Schema_String,
      CredentialAgeDays: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(36600).annotate({
            expected: "a value less than or equal to 36600",
          }),
        ),
      ),
    }),
  );

export type CreateServiceSpecificCredentialRequest =
  typeof CreateServiceSpecificCredentialRequest.Type;

export const DeleteLoginProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(UserNameType),
    }),
  ),
);

export type DeleteLoginProfileRequest = typeof DeleteLoginProfileRequest.Type;

export const DeleteUserPermissionsBoundaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: UserNameType,
    }),
  );

export type DeleteUserPermissionsBoundaryRequest =
  typeof DeleteUserPermissionsBoundaryRequest.Type;

export const DetachUserPolicyRequest = AttachUserPolicyRequest;

export type DetachUserPolicyRequest = typeof DetachUserPolicyRequest.Type;

export const GetLoginProfileRequest = DeleteLoginProfileRequest;

export type GetLoginProfileRequest = typeof GetLoginProfileRequest.Type;

export const PutUserPermissionsBoundaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: UserNameType,
      PermissionsBoundary: ArnType,
    }),
  );

export type PutUserPermissionsBoundaryRequest =
  typeof PutUserPermissionsBoundaryRequest.Type;

export const LoginProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    CreateDate: Schema_String.annotate({ format: "date-time" }),
    PasswordResetRequired: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    MaxSigninSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(7776000).annotate({
          expected: "a value less than or equal to 7776000",
        }),
      ),
    ),
  }).annotate({ identifier: "LoginProfile" }),
);

export type LoginProfile = typeof LoginProfile.Type;

export const ChangePasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    OldPassword: PasswordType,
    NewPassword: PasswordType,
  }),
);

export type ChangePasswordRequest = typeof ChangePasswordRequest.Type;

export const CreateLoginProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(UserNameType),
      Password: optionalKey(PasswordType),
      PasswordResetRequired: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      MaxSigninSessionDuration: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          isLessThanOrEqualTo(7776000).annotate({
            expected: "a value less than or equal to 7776000",
          }),
        ),
      ),
    }),
  ),
);

export type CreateLoginProfileRequest = typeof CreateLoginProfileRequest.Type;

export const UpdateLoginProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    Password: optionalKey(PasswordType),
    PasswordResetRequired: optionalKey(Schema_Boolean),
    MaxSigninSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(7776000).annotate({
          expected: "a value less than or equal to 7776000",
        }),
      ),
    ),
    ResetMaxSigninSessionDuration: optionalKey(Schema_Boolean),
  }),
);

export type UpdateLoginProfileRequest = typeof UpdateLoginProfileRequest.Type;

export const CreateAccountAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountAlias: AccountAliasType,
  }),
);

export type CreateAccountAliasRequest = typeof CreateAccountAliasRequest.Type;

export const DeleteAccountAliasRequest = CreateAccountAliasRequest;

export type DeleteAccountAliasRequest = typeof DeleteAccountAliasRequest.Type;

export const ListAccountAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccountAliases: awsXmlList(Schema_Array(AccountAliasType), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListAccountAliasesResponse = typeof ListAccountAliasesResponse.Type;

export const CreateDelegationRequestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ConsoleDeepLink: optionalKey(ConsoleDeepLinkType),
        DelegationRequestId: optionalKey(DelegationRequestIdType),
      }),
    ),
);

export type CreateDelegationRequestResponse =
  typeof CreateDelegationRequestResponse.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(PathType),
    GroupName: GroupNameType,
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    NewPath: optionalKey(PathType),
    NewGroupName: optionalKey(GroupNameType),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    NewPath: optionalKey(PathType),
    NewUserName: optionalKey(UserNameType),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UpdateOpenIDConnectProviderThumbprintRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
      ThumbprintList: awsXmlList(Schema_Array(ThumbprintType), "member", true),
    }),
  );

export type UpdateOpenIDConnectProviderThumbprintRequest =
  typeof UpdateOpenIDConnectProviderThumbprintRequest.Type;

export const DeleteGroupPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    PolicyName: PolicyNameType,
  }),
);

export type DeleteGroupPolicyRequest = typeof DeleteGroupPolicyRequest.Type;

export const DeleteRolePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
    PolicyName: PolicyNameType,
  }),
);

export type DeleteRolePolicyRequest = typeof DeleteRolePolicyRequest.Type;

export const DeleteUserPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    PolicyName: PolicyNameType,
  }),
);

export type DeleteUserPolicyRequest = typeof DeleteUserPolicyRequest.Type;

export const GetGroupPolicyRequest = DeleteGroupPolicyRequest;

export type GetGroupPolicyRequest = typeof GetGroupPolicyRequest.Type;

export const GetRolePolicyRequest = DeleteRolePolicyRequest;

export type GetRolePolicyRequest = typeof GetRolePolicyRequest.Type;

export const GetUserPolicyRequest = DeleteUserPolicyRequest;

export type GetUserPolicyRequest = typeof GetUserPolicyRequest.Type;

export const ListGroupPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyNames: awsXmlList(Schema_Array(PolicyNameType), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListGroupPoliciesResponse = typeof ListGroupPoliciesResponse.Type;

export const ListRolePoliciesResponse = ListGroupPoliciesResponse;

export type ListRolePoliciesResponse = typeof ListRolePoliciesResponse.Type;

export const ListUserPoliciesResponse = ListGroupPoliciesResponse;

export type ListUserPoliciesResponse = typeof ListUserPoliciesResponse.Type;

export const AttachedPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyName: optionalKey(PolicyNameType),
      PolicyArn: optionalKey(ArnType),
    }).annotate({ identifier: "AttachedPolicy" }),
  ),
);

export type AttachedPolicy = typeof AttachedPolicy.Type;

export const CreatePolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyArn: ArnType,
    PolicyDocument: PolicyDocumentType,
    SetAsDefault: optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequest.Type;

export const GetContextKeysForCustomPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyInputList: awsXmlList(
        Schema_Array(PolicyDocumentType),
        "member",
        true,
      ),
    }),
  );

export type GetContextKeysForCustomPolicyRequest =
  typeof GetContextKeysForCustomPolicyRequest.Type;

export const GetContextKeysForPrincipalPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicySourceArn: ArnType,
      PolicyInputList: optionalKey(
        awsXmlList(Schema_Array(PolicyDocumentType), "member", true),
      ),
    }),
  );

export type GetContextKeysForPrincipalPolicyRequest =
  typeof GetContextKeysForPrincipalPolicyRequest.Type;

export const GetGroupPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }),
);

export type GetGroupPolicyResponse = typeof GetGroupPolicyResponse.Type;

export const GetRolePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }),
);

export type GetRolePolicyResponse = typeof GetRolePolicyResponse.Type;

export const GetUserPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }),
);

export type GetUserPolicyResponse = typeof GetUserPolicyResponse.Type;

export const GetWorkloadIdentityProviderResourcePolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: ArnType,
      PolicyDocument: PolicyDocumentType,
    }),
  );

export type GetWorkloadIdentityProviderResourcePolicyResponse =
  typeof GetWorkloadIdentityProviderResourcePolicyResponse.Type;

export const GetWorkloadIdentityTemplateAttestationPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: ArnType,
      AttestationPolicy: PolicyDocumentType,
    }),
  );

export type GetWorkloadIdentityTemplateAttestationPolicyResponse =
  typeof GetWorkloadIdentityTemplateAttestationPolicyResponse.Type;

export const PutGroupPolicyRequest = GetGroupPolicyResponse;

export type PutGroupPolicyRequest = typeof PutGroupPolicyRequest.Type;

export const PutRolePolicyRequest = GetRolePolicyResponse;

export type PutRolePolicyRequest = typeof PutRolePolicyRequest.Type;

export const PutUserPolicyRequest = GetUserPolicyResponse;

export type PutUserPolicyRequest = typeof PutUserPolicyRequest.Type;

export const PutWorkloadIdentityProviderResourcePolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      PolicyDocument: PolicyDocumentType,
    }),
  );

export type PutWorkloadIdentityProviderResourcePolicyRequest =
  typeof PutWorkloadIdentityProviderResourcePolicyRequest.Type;

export const PutWorkloadIdentityTemplateAttestationPolicyRequest =
  GetWorkloadIdentityTemplateAttestationPolicyResponse;

export type PutWorkloadIdentityTemplateAttestationPolicyRequest =
  typeof PutWorkloadIdentityTemplateAttestationPolicyRequest.Type;

export const UpdateAssumeRolePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleName: RoleNameType,
      PolicyDocument: PolicyDocumentType,
    }),
);

export type UpdateAssumeRolePolicyRequest =
  typeof UpdateAssumeRolePolicyRequest.Type;

export const OrderedOrganizationPolicyType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServiceControlPolicyInputList: optionalKey(
          awsXmlList(Schema_Array(PolicyDocumentType), "member", true),
        ),
      }).annotate({ identifier: "OrderedOrganizationPolicyType" }),
    ),
);

export type OrderedOrganizationPolicyType =
  typeof OrderedOrganizationPolicyType.Type;

export const PolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyName: optionalKey(PolicyNameType),
      PolicyDocument: optionalKey(PolicyDocumentType),
    }).annotate({ identifier: "PolicyDetail" }),
  ),
);

export type PolicyDetail = typeof PolicyDetail.Type;

export const InlinePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }).annotate({ identifier: "InlinePolicy" }),
);

export type InlinePolicy = typeof InlinePolicy.Type;

export const UpdateRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
    Description: optionalKey(RoleDescriptionType),
    MaxSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    MaxSigninSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(7776000).annotate({
          expected: "a value less than or equal to 7776000",
        }),
      ),
    ),
    ResetMaxSigninSessionDuration: optionalKey(Schema_Boolean),
  }),
);

export type UpdateRoleRequest = typeof UpdateRoleRequest.Type;

export const UpdateRoleDescriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleName: RoleNameType,
      Description: RoleDescriptionType,
    }),
);

export type UpdateRoleDescriptionRequest =
  typeof UpdateRoleDescriptionRequest.Type;

export const CreateServiceLinkedRoleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AWSServiceName: GroupNameType,
      Description: optionalKey(RoleDescriptionType),
      CustomSuffix: optionalKey(CustomSuffixType),
    }),
);

export type CreateServiceLinkedRoleRequest =
  typeof CreateServiceLinkedRoleRequest.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PathType,
    GroupName: GroupNameType,
    GroupId: IdType,
    Arn: ArnType,
    CreateDate: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const PolicyGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      GroupName: optionalKey(GroupNameType),
      GroupId: optionalKey(IdType),
    }).annotate({ identifier: "PolicyGroup" }),
  ),
);

export type PolicyGroup = typeof PolicyGroup.Type;

export const PolicyUser = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(UserNameType),
      UserId: optionalKey(IdType),
    }).annotate({ identifier: "PolicyUser" }),
  ),
);

export type PolicyUser = typeof PolicyUser.Type;

export const PolicyRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      RoleName: optionalKey(RoleNameType),
      RoleId: optionalKey(IdType),
    }).annotate({ identifier: "PolicyRole" }),
  ),
);

export type PolicyRole = typeof PolicyRole.Type;

export const WorkloadIdentityProviderListEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: ArnType,
      ProviderName: WorkloadIdentityProviderNameType,
      ProviderId: IdType,
      ResourceScope: WorkloadIdentityProviderScopeType,
      Scheme: WorkloadIdentityProviderSchemeType,
      Description: optionalKey(WorkloadIdentityProviderDescriptionType),
      WorkloadIdentityDomain: optionalKey(WorkloadIdentityDomainType),
      CreateDate: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "WorkloadIdentityProviderListEntry" }),
  );

export type WorkloadIdentityProviderListEntry =
  typeof WorkloadIdentityProviderListEntry.Type;

export const WorkloadIdentityTemplateSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: WorkloadIdentityTemplateNameType,
      Arn: ArnType,
      WorkloadIdentityProviderArn: ArnType,
      ResourceScope: WorkloadIdentityResourceScopeType,
      Description: optionalKey(WorkloadIdentityDescriptionType),
      PathPrefix: optionalKey(WorkloadIdentityPathPrefixType),
      PathPattern: WorkloadIdentityTemplatePathPatternType,
      CreateDate: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "WorkloadIdentityTemplateSummary" }),
);

export type WorkloadIdentityTemplateSummary =
  typeof WorkloadIdentityTemplateSummary.Type;

export const DeactivateMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: optionalKey(ExistingUserNameType),
    SerialNumber: SerialNumberType,
  }),
);

export type DeactivateMFADeviceRequest = typeof DeactivateMFADeviceRequest.Type;

export const DeleteVirtualMFADeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SerialNumber: SerialNumberType,
    }),
);

export type DeleteVirtualMFADeviceRequest =
  typeof DeleteVirtualMFADeviceRequest.Type;

export const GetMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SerialNumber: SerialNumberType,
    UserName: optionalKey(UserNameType),
  }),
);

export type GetMFADeviceRequest = typeof GetMFADeviceRequest.Type;

export const MFADevice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SerialNumber: SerialNumberType,
    EnableDate: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "MFADevice" }),
);

export type MFADevice = typeof MFADevice.Type;

export const DeleteAccessKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: optionalKey(ExistingUserNameType),
    AccessKeyId: AccessKeyIdType,
  }),
);

export type DeleteAccessKeyRequest = typeof DeleteAccessKeyRequest.Type;

export const GetAccessKeyLastUsedRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AccessKeyId: AccessKeyIdType,
    }),
);

export type GetAccessKeyLastUsedRequest =
  typeof GetAccessKeyLastUsedRequest.Type;

export const DeletePolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyArn: ArnType,
    VersionId: PolicyVersionIdType,
  }),
);

export type DeletePolicyVersionRequest = typeof DeletePolicyVersionRequest.Type;

export const GetPolicyVersionRequest = DeletePolicyVersionRequest;

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequest.Type;

export const SetDefaultPolicyVersionRequest = DeletePolicyVersionRequest;

export type SetDefaultPolicyVersionRequest =
  typeof SetDefaultPolicyVersionRequest.Type;

export const PolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Document: optionalKey(PolicyDocumentType),
      VersionId: optionalKey(PolicyVersionIdType),
      IsDefaultVersion: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "PolicyVersion" }),
  ),
);

export type PolicyVersion = typeof PolicyVersion.Type;

export const DeleteSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
  }),
);

export type DeleteSSHPublicKeyRequest = typeof DeleteSSHPublicKeyRequest.Type;

export const DeleteServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificateName: ServerCertificateNameType,
    }),
);

export type DeleteServerCertificateRequest =
  typeof DeleteServerCertificateRequest.Type;

export const GetServerCertificateRequest = DeleteServerCertificateRequest;

export type GetServerCertificateRequest =
  typeof GetServerCertificateRequest.Type;

export const UpdateServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificateName: ServerCertificateNameType,
      NewPath: optionalKey(PathType),
      NewServerCertificateName: optionalKey(ServerCertificateNameType),
    }),
);

export type UpdateServerCertificateRequest =
  typeof UpdateServerCertificateRequest.Type;

export const ServerCertificateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PathType,
    ServerCertificateName: ServerCertificateNameType,
    ServerCertificateId: IdType,
    Arn: ArnType,
    UploadDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    Expiration: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "ServerCertificateMetadata" }),
);

export type ServerCertificateMetadata = typeof ServerCertificateMetadata.Type;

export const DeleteServiceLinkedRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DeletionTaskId: DeletionTaskIdType,
    }),
);

export type DeleteServiceLinkedRoleResponse =
  typeof DeleteServiceLinkedRoleResponse.Type;

export const DeleteWorkloadIdentityProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        DeletionTaskId: optionalKey(DeletionTaskIdType),
      }),
    ),
  );

export type DeleteWorkloadIdentityProviderResponse =
  typeof DeleteWorkloadIdentityProviderResponse.Type;

export const GetServiceLinkedRoleDeletionStatusRequest =
  DeleteServiceLinkedRoleResponse;

export type GetServiceLinkedRoleDeletionStatusRequest =
  typeof GetServiceLinkedRoleDeletionStatusRequest.Type;

export const GetWorkloadIdentityProviderDeletionStatusRequest =
  DeleteServiceLinkedRoleResponse;

export type GetWorkloadIdentityProviderDeletionStatusRequest =
  typeof GetWorkloadIdentityProviderDeletionStatusRequest.Type;

export const DeleteServiceSpecificCredentialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: optionalKey(UserNameType),
      ServiceSpecificCredentialId: ServiceSpecificCredentialId,
    }),
  );

export type DeleteServiceSpecificCredentialRequest =
  typeof DeleteServiceSpecificCredentialRequest.Type;

export const ResetServiceSpecificCredentialRequest =
  DeleteServiceSpecificCredentialRequest;

export type ResetServiceSpecificCredentialRequest =
  typeof ResetServiceSpecificCredentialRequest.Type;

export const DeleteSigningCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserName: optionalKey(ExistingUserNameType),
      CertificateId: CertificateIdType,
    }),
);

export type DeleteSigningCertificateRequest =
  typeof DeleteSigningCertificateRequest.Type;

export const DeleteWorkloadIdentityTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: ArnType,
      Status: WorkloadIdentityTemplateDeletionStatusType,
    }),
  );

export type DeleteWorkloadIdentityTemplateResponse =
  typeof DeleteWorkloadIdentityTemplateResponse.Type;

export const DisableOrganizationLevelResourcesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        OrganizationId: optionalKey(OrganizationIdType),
        EnabledFeatures: optionalKey(
          awsXmlList(Schema_Array(FeatureType), "member", true),
        ),
      }),
    ),
  );

export type DisableOrganizationLevelResourcesResponse =
  typeof DisableOrganizationLevelResourcesResponse.Type;

export const DisableOrganizationsRootCredentialsManagementResponse =
  DisableOrganizationLevelResourcesResponse;

export type DisableOrganizationsRootCredentialsManagementResponse =
  typeof DisableOrganizationsRootCredentialsManagementResponse.Type;

export const DisableOrganizationsRootSessionsResponse =
  DisableOrganizationLevelResourcesResponse;

export type DisableOrganizationsRootSessionsResponse =
  typeof DisableOrganizationsRootSessionsResponse.Type;

export const EnableOrganizationLevelResourcesResponse =
  DisableOrganizationLevelResourcesResponse;

export type EnableOrganizationLevelResourcesResponse =
  typeof EnableOrganizationLevelResourcesResponse.Type;

export const EnableOrganizationsRootCredentialsManagementResponse =
  DisableOrganizationLevelResourcesResponse;

export type EnableOrganizationsRootCredentialsManagementResponse =
  typeof EnableOrganizationsRootCredentialsManagementResponse.Type;

export const EnableOrganizationsRootSessionsResponse =
  DisableOrganizationLevelResourcesResponse;

export type EnableOrganizationsRootSessionsResponse =
  typeof EnableOrganizationsRootSessionsResponse.Type;

export const ListOrganizationsFeaturesResponse =
  DisableOrganizationLevelResourcesResponse;

export type ListOrganizationsFeaturesResponse =
  typeof ListOrganizationsFeaturesResponse.Type;

export const DisableWorkloadIdentityProviderOutboundSignerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      SignerType: WorkloadIdentityOutboundSignerTypeType,
    }),
  );

export type DisableWorkloadIdentityProviderOutboundSignerRequest =
  typeof DisableWorkloadIdentityProviderOutboundSignerRequest.Type;

export const EnableWorkloadIdentityProviderOutboundSignerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      SignerType: WorkloadIdentityOutboundSignerTypeType,
      SigningDelayInHours: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(48).annotate({
            expected: "a value less than or equal to 48",
          }),
        ),
      ),
    }),
  );

export type EnableWorkloadIdentityProviderOutboundSignerRequest =
  typeof EnableWorkloadIdentityProviderOutboundSignerRequest.Type;

export const EnableMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    SerialNumber: SerialNumberType,
    AuthenticationCode1: AuthenticationCodeType,
    AuthenticationCode2: AuthenticationCodeType,
  }),
);

export type EnableMFADeviceRequest = typeof EnableMFADeviceRequest.Type;

export const ResyncMFADeviceRequest = EnableMFADeviceRequest;

export type ResyncMFADeviceRequest = typeof ResyncMFADeviceRequest.Type;

export const GenerateCredentialReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        State: optionalKey(ReportStateType),
        Description: optionalKey(Schema_String),
      }),
    ),
  );

export type GenerateCredentialReportResponse =
  typeof GenerateCredentialReportResponse.Type;

export const GenerateOrganizationsAccessReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EntityPath: OrganizationsEntityPathType,
      OrganizationsPolicyId: optionalKey(OrganizationsPolicyIdType),
    }),
  );

export type GenerateOrganizationsAccessReportRequest =
  typeof GenerateOrganizationsAccessReportRequest.Type;

export const GenerateOrganizationsAccessReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        JobId: optionalKey(JobIDType),
      }),
    ),
  );

export type GenerateOrganizationsAccessReportResponse =
  typeof GenerateOrganizationsAccessReportResponse.Type;

export const GenerateServiceLastAccessedDetailsResponse =
  GenerateOrganizationsAccessReportResponse;

export type GenerateServiceLastAccessedDetailsResponse =
  typeof GenerateServiceLastAccessedDetailsResponse.Type;

export const GenerateServiceLastAccessedDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: ArnType,
      Granularity: optionalKey(AccessAdvisorUsageGranularityType),
    }),
  );

export type GenerateServiceLastAccessedDetailsRequest =
  typeof GenerateServiceLastAccessedDetailsRequest.Type;

export const GetAccessKeyLastUsedResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        UserName: optionalKey(ExistingUserNameType),
        AccessKeyLastUsed: optionalKey(AccessKeyLastUsed),
      }),
    ),
);

export type GetAccessKeyLastUsedResponse =
  typeof GetAccessKeyLastUsedResponse.Type;

export const GetAccountAuthorizationDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Filter: optionalKey(
          awsXmlList(Schema_Array(EntityType), "member", true),
        ),
        MaxItems: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        Marker: optionalKey(MarkerType),
      }),
    ),
  );

export type GetAccountAuthorizationDetailsRequest =
  typeof GetAccountAuthorizationDetailsRequest.Type;

export const GetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: GroupNameType,
    Marker: optionalKey(MarkerType),
    MaxItems: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const GetServiceLastAccessedDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: JobIDType,
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: optionalKey(MarkerType),
    }),
  );

export type GetServiceLastAccessedDetailsRequest =
  typeof GetServiceLastAccessedDetailsRequest.Type;

export const ListAccessKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(ExistingUserNameType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  ),
);

export type ListAccessKeysRequest = typeof ListAccessKeysRequest.Type;

export const ListAccountAliasesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  ),
);

export type ListAccountAliasesRequest = typeof ListAccountAliasesRequest.Type;

export const ListAttachedGroupPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GroupName: GroupNameType,
      PathPrefix: optionalKey(PolicyPathType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListAttachedGroupPoliciesRequest =
  typeof ListAttachedGroupPoliciesRequest.Type;

export const ListAttachedRolePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleName: RoleNameType,
      PathPrefix: optionalKey(PolicyPathType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListAttachedRolePoliciesRequest =
  typeof ListAttachedRolePoliciesRequest.Type;

export const ListAttachedUserPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserName: UserNameType,
      PathPrefix: optionalKey(PolicyPathType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListAttachedUserPoliciesRequest =
  typeof ListAttachedUserPoliciesRequest.Type;

export const ListGroupPoliciesRequest = GetGroupRequest;

export type ListGroupPoliciesRequest = typeof ListGroupPoliciesRequest.Type;

export const ListGroupsForUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    Marker: optionalKey(MarkerType),
    MaxItems: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListGroupsForUserRequest = typeof ListGroupsForUserRequest.Type;

export const ListInstanceProfileTagsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfileName: InstanceProfileNameType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListInstanceProfileTagsRequest =
  typeof ListInstanceProfileTagsRequest.Type;

export const ListInstanceProfilesForRoleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      RoleName: RoleNameType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListInstanceProfilesForRoleRequest =
  typeof ListInstanceProfilesForRoleRequest.Type;

export const ListMFADeviceTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SerialNumber: SerialNumberType,
    Marker: optionalKey(MarkerType),
    MaxItems: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListMFADeviceTagsRequest = typeof ListMFADeviceTagsRequest.Type;

export const ListMFADevicesRequest = ListAccessKeysRequest;

export type ListMFADevicesRequest = typeof ListMFADevicesRequest.Type;

export const ListOpenIDConnectProviderTagsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListOpenIDConnectProviderTagsRequest =
  typeof ListOpenIDConnectProviderTagsRequest.Type;

export const ListPolicyTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyArn: ArnType,
    Marker: optionalKey(MarkerType),
    MaxItems: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListPolicyTagsRequest = typeof ListPolicyTagsRequest.Type;

export const ListPolicyVersionsRequest = ListPolicyTagsRequest;

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequest.Type;

export const ListRolePoliciesRequest = ListInstanceProfilesForRoleRequest;

export type ListRolePoliciesRequest = typeof ListRolePoliciesRequest.Type;

export const ListRoleTagsRequest = ListInstanceProfilesForRoleRequest;

export type ListRoleTagsRequest = typeof ListRoleTagsRequest.Type;

export const ListSAMLProviderTagsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SAMLProviderArn: ArnType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListSAMLProviderTagsRequest =
  typeof ListSAMLProviderTagsRequest.Type;

export const ListSSHPublicKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(UserNameType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  ),
);

export type ListSSHPublicKeysRequest = typeof ListSSHPublicKeysRequest.Type;

export const ListServerCertificateTagsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ServerCertificateName: ServerCertificateNameType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListServerCertificateTagsRequest =
  typeof ListServerCertificateTagsRequest.Type;

export const ListServiceSpecificCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        UserName: optionalKey(UserNameType),
        ServiceName: optionalKey(Schema_String),
        AllUsers: optionalKey(Schema_Boolean),
        Marker: optionalKey(MarkerType),
        MaxItems: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      }),
    ),
  );

export type ListServiceSpecificCredentialsRequest =
  typeof ListServiceSpecificCredentialsRequest.Type;

export const ListSigningCertificatesRequest = ListAccessKeysRequest;

export type ListSigningCertificatesRequest =
  typeof ListSigningCertificatesRequest.Type;

export const ListUserPoliciesRequest = ListGroupsForUserRequest;

export type ListUserPoliciesRequest = typeof ListUserPoliciesRequest.Type;

export const ListUserTagsRequest = ListGroupsForUserRequest;

export type ListUserTagsRequest = typeof ListUserTagsRequest.Type;

export const ListWorkloadIdentityProviderOutboundSignersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListWorkloadIdentityProviderOutboundSignersRequest =
  typeof ListWorkloadIdentityProviderOutboundSignersRequest.Type;

export const ListWorkloadIdentityProviderTagsRequest =
  ListWorkloadIdentityProviderOutboundSignersRequest;

export type ListWorkloadIdentityProviderTagsRequest =
  typeof ListWorkloadIdentityProviderTagsRequest.Type;

export const ListWorkloadIdentityProvidersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ResourceScope: optionalKey(WorkloadIdentityProviderScopeType),
        Marker: optionalKey(MarkerType),
        MaxItems: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      }),
    ),
  );

export type ListWorkloadIdentityProvidersRequest =
  typeof ListWorkloadIdentityProvidersRequest.Type;

export const ListWorkloadIdentityTemplateTagsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: ArnType,
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListWorkloadIdentityTemplateTagsRequest =
  typeof ListWorkloadIdentityTemplateTagsRequest.Type;

export const GetAccountPasswordPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PasswordPolicy: PasswordPolicy,
    }),
  );

export type GetAccountPasswordPolicyResponse =
  typeof GetAccountPasswordPolicyResponse.Type;

export const GetAccountSummaryResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SummaryMap: optionalKey(
        awsXmlMap(SummaryMapType, "key", "value", false, true),
      ),
    }),
  ),
);

export type GetAccountSummaryResponse = typeof GetAccountSummaryResponse.Type;

export const GetContextKeysForPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ContextKeyNames: optionalKey(
          awsXmlList(Schema_Array(ContextKeyNameType), "member", true),
        ),
      }),
    ),
);

export type GetContextKeysForPolicyResponse =
  typeof GetContextKeysForPolicyResponse.Type;

export const GetCredentialReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Content: optionalKey(Schema_String),
        ReportFormat: optionalKey(ReportFormatType),
        GeneratedTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }),
    ),
);

export type GetCredentialReportResponse =
  typeof GetCredentialReportResponse.Type;

export const GetHumanReadableSummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityArn: ArnType,
      Locale: optionalKey(LocaleType),
    }),
);

export type GetHumanReadableSummaryRequest =
  typeof GetHumanReadableSummaryRequest.Type;

export const GetHumanReadableSummaryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        SummaryContent: optionalKey(SummaryContentType),
        Locale: optionalKey(LocaleType),
        SummaryState: optionalKey(SummaryStateType),
      }),
    ),
);

export type GetHumanReadableSummaryResponse =
  typeof GetHumanReadableSummaryResponse.Type;

export const GetOrganizationsAccessReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: JobIDType,
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: optionalKey(MarkerType),
      SortKey: optionalKey(SortKeyType),
    }),
  );

export type GetOrganizationsAccessReportRequest =
  typeof GetOrganizationsAccessReportRequest.Type;

export const SAMLPrivateKey = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      KeyId: optionalKey(PrivateKeyIdType),
      Timestamp: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "SAMLPrivateKey" }),
  ),
);

export type SAMLPrivateKey = typeof SAMLPrivateKey.Type;

export const GetSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Encoding: EncodingType,
  }),
);

export type GetSSHPublicKeyRequest = typeof GetSSHPublicKeyRequest.Type;

export const GetServiceLastAccessedDetailsWithEntitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobId: JobIDType,
      ServiceNamespace: ServiceNamespaceType,
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: optionalKey(MarkerType),
    }),
  );

export type GetServiceLastAccessedDetailsWithEntitiesRequest =
  typeof GetServiceLastAccessedDetailsWithEntitiesRequest.Type;

export const ListPoliciesGrantingServiceAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Marker: optionalKey(MarkerType),
      Arn: ArnType,
      ServiceNamespaces: awsXmlList(
        Schema_Array(ServiceNamespaceType).check(
          isMinLength(1),
          isMaxLength(200),
        ),
        "member",
        true,
      ),
    }),
  );

export type ListPoliciesGrantingServiceAccessRequest =
  typeof ListPoliciesGrantingServiceAccessRequest.Type;

export const AccessDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceName: Schema_String,
    ServiceNamespace: ServiceNamespaceType,
    Region: optionalKey(Schema_String),
    EntityPath: optionalKey(OrganizationsEntityPathType),
    LastAuthenticatedTime: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    TotalAuthenticatedEntities: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "AccessDetail" }),
);

export type AccessDetail = typeof AccessDetail.Type;

export const GetWorkloadIdentityProviderDeletionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      Status: DeletionTaskStatusType,
    }),
  );

export type GetWorkloadIdentityProviderDeletionStatusResponse =
  typeof GetWorkloadIdentityProviderDeletionStatusResponse.Type;

export const ListDelegationRequestsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        OwnerId: optionalKey(OwnerIdType),
        Marker: optionalKey(MarkerType),
        MaxItems: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      }),
    ),
);

export type ListDelegationRequestsRequest =
  typeof ListDelegationRequestsRequest.Type;

export const ListEntitiesForPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyArn: ArnType,
      EntityFilter: optionalKey(EntityType),
      PathPrefix: optionalKey(PathType),
      PolicyUsageFilter: optionalKey(PolicyUsageType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
);

export type ListEntitiesForPolicyRequest =
  typeof ListEntitiesForPolicyRequest.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PathPrefix: optionalKey(PathPrefixType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  ),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListInstanceProfilesRequest = ListGroupsRequest;

export type ListInstanceProfilesRequest =
  typeof ListInstanceProfilesRequest.Type;

export const ListRolesRequest = ListGroupsRequest;

export type ListRolesRequest = typeof ListRolesRequest.Type;

export const ListServerCertificatesRequest = ListGroupsRequest;

export type ListServerCertificatesRequest =
  typeof ListServerCertificatesRequest.Type;

export const ListUsersRequest = ListGroupsRequest;

export type ListUsersRequest = typeof ListUsersRequest.Type;

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Scope: optionalKey(PolicyScopeType),
      OnlyAttached: optionalKey(Schema_Boolean.annotate({ default: false })),
      PathPrefix: optionalKey(PolicyPathType),
      PolicyUsageFilter: optionalKey(PolicyUsageType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  ),
);

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListVirtualMFADevicesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        AssignmentStatus: optionalKey(AssignmentStatusType),
        Marker: optionalKey(MarkerType),
        MaxItems: optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      }),
    ),
);

export type ListVirtualMFADevicesRequest =
  typeof ListVirtualMFADevicesRequest.Type;

export const ListWorkloadIdentityTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      ResourceScope: optionalKey(WorkloadIdentityResourceScopeType),
      Marker: optionalKey(MarkerType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Filter: optionalKey(WorkloadIdentityTemplateFilterType),
    }),
  );

export type ListWorkloadIdentityTemplatesRequest =
  typeof ListWorkloadIdentityTemplatesRequest.Type;

export const RejectDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DelegationRequestId: DelegationRequestIdType,
      Notes: optionalKey(NotesType),
    }),
);

export type RejectDelegationRequestRequest =
  typeof RejectDelegationRequestRequest.Type;

export const UpdateDelegationRequestRequest = RejectDelegationRequestRequest;

export type UpdateDelegationRequestRequest =
  typeof UpdateDelegationRequestRequest.Type;

export const SetSecurityTokenServicePreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      GlobalEndpointTokenVersion: GlobalEndpointTokenVersion,
    }),
  );

export type SetSecurityTokenServicePreferencesRequest =
  typeof SetSecurityTokenServicePreferencesRequest.Type;

export const UntagInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfileName: InstanceProfileNameType,
      TagKeys: awsXmlList(
        Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
);

export type UntagInstanceProfileRequest =
  typeof UntagInstanceProfileRequest.Type;

export const UntagMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SerialNumber: SerialNumberType,
    TagKeys: awsXmlList(
      Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type UntagMFADeviceRequest = typeof UntagMFADeviceRequest.Type;

export const UntagOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
      TagKeys: awsXmlList(
        Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
  );

export type UntagOpenIDConnectProviderRequest =
  typeof UntagOpenIDConnectProviderRequest.Type;

export const UntagPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyArn: ArnType,
    TagKeys: awsXmlList(
      Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type UntagPolicyRequest = typeof UntagPolicyRequest.Type;

export const UntagRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
    TagKeys: awsXmlList(
      Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type UntagRoleRequest = typeof UntagRoleRequest.Type;

export const UntagSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SAMLProviderArn: ArnType,
    TagKeys: awsXmlList(
      Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type UntagSAMLProviderRequest = typeof UntagSAMLProviderRequest.Type;

export const UntagServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificateName: ServerCertificateNameType,
      TagKeys: awsXmlList(
        Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
);

export type UntagServerCertificateRequest =
  typeof UntagServerCertificateRequest.Type;

export const UntagUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    TagKeys: awsXmlList(
      Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type UntagUserRequest = typeof UntagUserRequest.Type;

export const UntagWorkloadIdentityProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      TagKeys: awsXmlList(
        Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
  );

export type UntagWorkloadIdentityProviderRequest =
  typeof UntagWorkloadIdentityProviderRequest.Type;

export const UntagWorkloadIdentityTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: ArnType,
      TagKeys: awsXmlList(
        Schema_Array(TagKeyType).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
  );

export type UntagWorkloadIdentityTemplateRequest =
  typeof UntagWorkloadIdentityTemplateRequest.Type;

export const UpdateAccessKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: optionalKey(ExistingUserNameType),
    AccessKeyId: AccessKeyIdType,
    Status: StatusType,
  }),
);

export type UpdateAccessKeyRequest = typeof UpdateAccessKeyRequest.Type;

export const UpdateSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Status: StatusType,
  }),
);

export type UpdateSSHPublicKeyRequest = typeof UpdateSSHPublicKeyRequest.Type;

export const UpdateServiceSpecificCredentialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: optionalKey(UserNameType),
      ServiceSpecificCredentialId: ServiceSpecificCredentialId,
      Status: StatusType,
    }),
  );

export type UpdateServiceSpecificCredentialRequest =
  typeof UpdateServiceSpecificCredentialRequest.Type;

export const UpdateSigningCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserName: optionalKey(ExistingUserNameType),
      CertificateId: CertificateIdType,
      Status: StatusType,
    }),
);

export type UpdateSigningCertificateRequest =
  typeof UpdateSigningCertificateRequest.Type;

export const AccessKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    AccessKeyId: AccessKeyIdType,
    Status: StatusType,
    SecretAccessKey: Schema_String.annotate({ format: "password" }),
    CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "AccessKey" }),
);

export type AccessKey = typeof AccessKey.Type;

export const AccessKeyMetadata = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      UserName: optionalKey(UserNameType),
      AccessKeyId: optionalKey(AccessKeyIdType),
      Status: optionalKey(StatusType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "AccessKeyMetadata" }),
  ),
);

export type AccessKeyMetadata = typeof AccessKeyMetadata.Type;

export const SSHPublicKeyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Status: StatusType,
    UploadDate: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SSHPublicKeyMetadata" }),
);

export type SSHPublicKeyMetadata = typeof SSHPublicKeyMetadata.Type;

export const UploadSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SSHPublicKeyBody: PublicKeyMaterialType,
  }),
);

export type UploadSSHPublicKeyRequest = typeof UploadSSHPublicKeyRequest.Type;

export const UploadSigningCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      UserName: optionalKey(ExistingUserNameType),
      CertificateBody: CertificateBodyType,
    }),
);

export type UploadSigningCertificateRequest =
  typeof UploadSigningCertificateRequest.Type;

export const SigningCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    CertificateId: CertificateIdType,
    CertificateBody: CertificateBodyType,
    Status: StatusType,
    UploadDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "SigningCertificate" }),
);

export type SigningCertificate = typeof SigningCertificate.Type;

export const MapStringReplacementValueEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ReplacementValueEntry).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(30).annotate({
        expected: "a value with at most 30 entries",
      }),
      isPropertyNames(Schema_String).annotate({
        identifier: "mapStringReplacementValueEntry",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapStringReplacementValueEntry =
  typeof MapStringReplacementValueEntry.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagKeyType,
    Value: TagValueType,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ServiceSpecificCredential = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CreateDate: Schema_String.annotate({ format: "date-time" }),
    ExpirationDate: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ServiceName: Schema_String,
    ServiceUserName: optionalKey(
      Schema_String.annotate({ default: "" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(200),
        schemaPattern_13,
      ),
    ),
    ServicePassword: optionalKey(
      Schema_String.annotate({ format: "password", default: "" }),
    ),
    ServiceCredentialAlias: optionalKey(ServiceCredentialAlias),
    ServiceCredentialSecret: optionalKey(
      Schema_String.annotate({ format: "password" }),
    ),
    ServiceSpecificCredentialId: ServiceSpecificCredentialId,
    UserName: UserNameType,
    Status: StatusType,
  }).annotate({ identifier: "ServiceSpecificCredential" }),
);

export type ServiceSpecificCredential = typeof ServiceSpecificCredential.Type;

export const ServiceSpecificCredentialMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      UserName: UserNameType,
      Status: StatusType,
      ServiceUserName: optionalKey(
        Schema_String.annotate({ default: "" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(200),
          schemaPattern_13,
        ),
      ),
      ServiceCredentialAlias: optionalKey(ServiceCredentialAlias),
      CreateDate: Schema_String.annotate({ format: "date-time" }),
      ExpirationDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      ServiceSpecificCredentialId: ServiceSpecificCredentialId,
      ServiceName: Schema_String,
    }).annotate({ identifier: "ServiceSpecificCredentialMetadata" }),
  );

export type ServiceSpecificCredentialMetadata =
  typeof ServiceSpecificCredentialMetadata.Type;

export const AccountPropertiesMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AccountPropertyValueType).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(50),
        schemaPattern_27,
      ),
    ).annotate({
      identifier: "accountPropertiesMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AccountPropertiesMapType = typeof AccountPropertiesMapType.Type;

export const CertificationMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CertificationValueType).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
    ).annotate({
      identifier: "CertificationMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CertificationMapType = typeof CertificationMapType.Type;

export const SAMLKeyHashEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      IssuerURL: optionalKey(SAMLIssuerURLType),
      KeyHashes: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "SAMLKeyHashEntry" }),
  ),
);

export type SAMLKeyHashEntry = typeof SAMLKeyHashEntry.Type;

export const SSHPublicKey = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Fingerprint: PublicKeyFingerprintType,
    SSHPublicKeyBody: PublicKeyMaterialType,
    Status: StatusType,
    UploadDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
  }).annotate({ identifier: "SSHPublicKey" }),
);

export type SSHPublicKey = typeof SSHPublicKey.Type;

export const WorkloadIdentityJwtSignerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      KeyAlgorithm: WorkloadIdentitySignerAlgorithmType,
    }).annotate({ identifier: "WorkloadIdentityJwtSignerConfiguration" }),
  );

export type WorkloadIdentityJwtSignerConfiguration =
  typeof WorkloadIdentityJwtSignerConfiguration.Type;

export const ContextEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      ContextKeyName: optionalKey(ContextKeyNameType),
      ContextKeyValues: optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ContextKeyType: optionalKey(ContextKeyTypeEnum),
    }).annotate({ identifier: "ContextEntry" }),
  ),
);

export type ContextEntry = typeof ContextEntry.Type;

export const EvalDecisionDetailsType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, PolicyEvaluationDecisionType).check(
    isPropertyNames(
      Schema_String.check(isMinCodePoints(3), isMaxCodePoints(256)),
    ).annotate({
      identifier: "EvalDecisionDetailsType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EvalDecisionDetailsType = typeof EvalDecisionDetailsType.Type;

export const AttachedPermissionsBoundary = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PermissionsBoundaryType: optionalKey(PermissionsBoundaryAttachmentType),
        PermissionsBoundaryArn: optionalKey(ArnType),
      }).annotate({ identifier: "AttachedPermissionsBoundary" }),
    ),
);

export type AttachedPermissionsBoundary =
  typeof AttachedPermissionsBoundary.Type;

export const PolicyParameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Name: optionalKey(PolicyParameterNameType),
      Values: optionalKey(
        awsXmlList(Schema_Array(PolicyParameterValueType), "member", true),
      ),
      Type: optionalKey(PolicyParameterTypeEnum),
    }).annotate({ identifier: "PolicyParameter" }),
  ),
);

export type PolicyParameter = typeof PolicyParameter.Type;

export const ContextProviderKeyDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SourceKey: ContextProviderSourceKeyType,
      TargetKey: optionalKey(ContextProviderTargetKeyType),
    }).annotate({ identifier: "ContextProviderKeyDefinition" }),
);

export type ContextProviderKeyDefinition =
  typeof ContextProviderKeyDefinition.Type;

export const WorkloadIdentityPrivateCa = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CertificateAuthorityId: WorkloadIdentityCertificateAuthorityIdType,
    AccountId: AccountIdType,
  }).annotate({ identifier: "WorkloadIdentityPrivateCa" }),
);

export type WorkloadIdentityPrivateCa = typeof WorkloadIdentityPrivateCa.Type;

export const MapStringWorkloadIdentityReplacementValueEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, WorkloadIdentityReplacementValueEntry).check(
      isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      isMaxProperties(30).annotate({
        expected: "a value with at most 30 entries",
      }),
      isPropertyNames(Schema_String).annotate({
        identifier: "mapStringWorkloadIdentityReplacementValueEntry",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type MapStringWorkloadIdentityReplacementValueEntry =
  typeof MapStringWorkloadIdentityReplacementValueEntry.Type;

export const ParameterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: ParameterNameType,
    Type: ParameterTypeType,
    SubType: optionalKey(ParameterSubTypeType),
    Description: optionalKey(ParameterDescriptionType),
    IsRequired: optionalKey(Schema_Boolean.annotate({ default: false })),
    DefaultValue: optionalKey(ParameterDefaultValueType),
    Immutable: optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ParameterDefinition" }),
);

export type ParameterDefinition = typeof ParameterDefinition.Type;

export const TagTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: TagTemplateKeyType,
    Value: TagTemplateValueType,
  }).annotate({ identifier: "TagTemplate" }),
);

export type TagTemplate = typeof TagTemplate.Type;

export const EntityInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: ArnType,
    Name: UserNameType,
    Type: PolicyOwnerEntityType,
    Id: IdType,
    Path: optionalKey(PathType),
  }).annotate({ identifier: "EntityInfo" }),
);

export type EntityInfo = typeof EntityInfo.Type;

export const RoleUsageType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Region: optionalKey(RegionNameType),
      Resources: optionalKey(awsXmlList(Schema_Array(ArnType), "member", true)),
    }).annotate({ identifier: "RoleUsageType" }),
  ),
);

export type RoleUsageType = typeof RoleUsageType.Type;

export const PolicyGrantingServiceAccess = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyName: PolicyNameType,
      PolicyType: PolicyType,
      PolicyArn: optionalKey(ArnType),
      EntityType: optionalKey(PolicyOwnerEntityType),
      EntityName: optionalKey(EntityNameType),
    }).annotate({ identifier: "PolicyGrantingServiceAccess" }),
);

export type PolicyGrantingServiceAccess =
  typeof PolicyGrantingServiceAccess.Type;

export const Statement = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SourcePolicyId: optionalKey(Schema_String),
      SourcePolicyType: optionalKey(PolicySourceType),
      StartPosition: optionalKey(Position),
      EndPosition: optionalKey(Position),
    }).annotate({ identifier: "Statement" }),
  ),
);

export type Statement = typeof Statement.Type;

export const InlinePolicyIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: PolicyNameType,
    AttachmentType: AttachmentType,
    AttachmentName: AttachmentName,
  }).annotate({ identifier: "InlinePolicyIdentifierType" }),
);

export type InlinePolicyIdentifierType = typeof InlinePolicyIdentifierType.Type;

export const ListOpenIDConnectProvidersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        OpenIDConnectProviderList: optionalKey(
          awsXmlList(
            Schema_Array(OpenIDConnectProviderListEntry),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type ListOpenIDConnectProvidersResponse =
  typeof ListOpenIDConnectProvidersResponse.Type;

export const ListSAMLProvidersResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SAMLProviderList: optionalKey(
        awsXmlList(Schema_Array(SAMLProviderListEntry), "member", true),
      ),
    }),
  ),
);

export type ListSAMLProvidersResponse = typeof ListSAMLProvidersResponse.Type;

export const ServiceLastAccessed = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceName: Schema_String,
    LastAuthenticated: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ServiceNamespace: ServiceNamespaceType,
    LastAuthenticatedEntity: optionalKey(ArnType),
    LastAuthenticatedRegion: optionalKey(Schema_String),
    TotalAuthenticatedEntities: optionalKey(
      Schema_Number.check(Schema_isFinite()),
    ),
    TrackedActionsLastAccessed: optionalKey(
      awsXmlList(Schema_Array(TrackedActionLastAccessed), "member", true),
    ),
  }).annotate({ identifier: "ServiceLastAccessed" }),
);

export type ServiceLastAccessed = typeof ServiceLastAccessed.Type;

export const CreateLoginProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    LoginProfile: LoginProfile,
  }),
);

export type CreateLoginProfileResponse = typeof CreateLoginProfileResponse.Type;

export const GetLoginProfileResponse = CreateLoginProfileResponse;

export type GetLoginProfileResponse = typeof GetLoginProfileResponse.Type;

export const ListAttachedGroupPoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        AttachedPolicies: optionalKey(
          awsXmlList(Schema_Array(AttachedPolicy), "member", true),
        ),
        IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type ListAttachedGroupPoliciesResponse =
  typeof ListAttachedGroupPoliciesResponse.Type;

export const ListAttachedRolePoliciesResponse =
  ListAttachedGroupPoliciesResponse;

export type ListAttachedRolePoliciesResponse =
  typeof ListAttachedRolePoliciesResponse.Type;

export const ListAttachedUserPoliciesResponse =
  ListAttachedGroupPoliciesResponse;

export type ListAttachedUserPoliciesResponse =
  typeof ListAttachedUserPoliciesResponse.Type;

export const GroupDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Path: optionalKey(PathType),
      GroupName: optionalKey(GroupNameType),
      GroupId: optionalKey(IdType),
      Arn: optionalKey(ArnType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      GroupPolicyList: optionalKey(
        awsXmlList(Schema_Array(PolicyDetail), "member", true),
      ),
      AttachedManagedPolicies: optionalKey(
        awsXmlList(Schema_Array(AttachedPolicy), "member", true),
      ),
    }).annotate({ identifier: "GroupDetail" }),
  ),
);

export type GroupDetail = typeof GroupDetail.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Group: Group,
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const ListGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Groups: awsXmlList(Schema_Array(Group), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListGroupsForUserResponse = ListGroupsResponse;

export type ListGroupsForUserResponse = typeof ListGroupsForUserResponse.Type;

export const ListEntitiesForPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PolicyGroups: optionalKey(
          awsXmlList(Schema_Array(PolicyGroup), "member", true),
        ),
        PolicyUsers: optionalKey(
          awsXmlList(Schema_Array(PolicyUser), "member", true),
        ),
        PolicyRoles: optionalKey(
          awsXmlList(Schema_Array(PolicyRole), "member", true),
        ),
        IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
        Marker: optionalKey(Schema_String),
      }),
    ),
);

export type ListEntitiesForPolicyResponse =
  typeof ListEntitiesForPolicyResponse.Type;

export const ListWorkloadIdentityProvidersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviders: awsXmlList(
        Schema_Array(WorkloadIdentityProviderListEntry).check(
          isMinLength(0),
          isMaxLength(1000),
        ),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
  );

export type ListWorkloadIdentityProvidersResponse =
  typeof ListWorkloadIdentityProvidersResponse.Type;

export const ListWorkloadIdentityTemplatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplates: awsXmlList(
        Schema_Array(WorkloadIdentityTemplateSummary),
        "member",
        true,
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      Marker: optionalKey(Schema_String),
    }),
  );

export type ListWorkloadIdentityTemplatesResponse =
  typeof ListWorkloadIdentityTemplatesResponse.Type;

export const ListMFADevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MFADevices: awsXmlList(Schema_Array(MFADevice), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListMFADevicesResponse = typeof ListMFADevicesResponse.Type;

export const CreatePolicyVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        PolicyVersion: optionalKey(PolicyVersion),
      }),
    ),
);

export type CreatePolicyVersionResponse =
  typeof CreatePolicyVersionResponse.Type;

export const GetPolicyVersionResponse = CreatePolicyVersionResponse;

export type GetPolicyVersionResponse = typeof GetPolicyVersionResponse.Type;

export const ListPolicyVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Versions: optionalKey(
        awsXmlList(Schema_Array(PolicyVersion), "member", true),
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type ListPolicyVersionsResponse = typeof ListPolicyVersionsResponse.Type;

export const ManagedPolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyName: optionalKey(PolicyNameType),
      PolicyId: optionalKey(IdType),
      Arn: optionalKey(ArnType),
      Path: optionalKey(PolicyPathType),
      DefaultVersionId: optionalKey(PolicyVersionIdType),
      AttachmentCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      PermissionsBoundaryUsageCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      IsAttachable: optionalKey(Schema_Boolean.annotate({ default: false })),
      Description: optionalKey(PolicyDescriptionType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UpdateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      PolicyVersionList: optionalKey(
        awsXmlList(Schema_Array(PolicyVersion), "member", true),
      ),
    }).annotate({ identifier: "ManagedPolicyDetail" }),
  ),
);

export type ManagedPolicyDetail = typeof ManagedPolicyDetail.Type;

export const ListServerCertificatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificateMetadataList: awsXmlList(
        Schema_Array(ServerCertificateMetadata),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
);

export type ListServerCertificatesResponse =
  typeof ListServerCertificatesResponse.Type;

export const GetOrganizationsAccessReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobStatus: JobStatusType,
      JobCreationDate: Schema_String.annotate({ format: "date-time" }),
      JobCompletionDate: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      NumberOfServicesAccessible: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      NumberOfServicesNotAccessed: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      AccessDetails: optionalKey(
        awsXmlList(Schema_Array(AccessDetail), "member", true),
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(MarkerType),
      ErrorDetails: optionalKey(ErrorDetails),
    }),
  );

export type GetOrganizationsAccessReportResponse =
  typeof GetOrganizationsAccessReportResponse.Type;

export const CreateAccessKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKey: AccessKey,
  }),
);

export type CreateAccessKeyResponse = typeof CreateAccessKeyResponse.Type;

export const ListAccessKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AccessKeyMetadata: awsXmlList(
      Schema_Array(AccessKeyMetadata),
      "member",
      true,
    ),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListAccessKeysResponse = typeof ListAccessKeysResponse.Type;

export const ListSSHPublicKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SSHPublicKeys: optionalKey(
        awsXmlList(Schema_Array(SSHPublicKeyMetadata), "member", true),
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type ListSSHPublicKeysResponse = typeof ListSSHPublicKeysResponse.Type;

export const ListSigningCertificatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Certificates: awsXmlList(
        Schema_Array(SigningCertificate),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
);

export type ListSigningCertificatesResponse =
  typeof ListSigningCertificatesResponse.Type;

export const UploadSigningCertificateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Certificate: SigningCertificate,
    }),
  );

export type UploadSigningCertificateResponse =
  typeof UploadSigningCertificateResponse.Type;

export const AcquireRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TemplateArn: ArnType,
    TemplateMinorVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
    ReplacementValues: optionalKey(
      awsXmlMap(MapStringReplacementValueEntry, "key", "value", false, true),
    ),
  }),
);

export type AcquireRoleRequest = typeof AcquireRoleRequest.Type;

export const CreateInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfileName: InstanceProfileNameType,
      Path: optionalKey(PathType),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }),
);

export type CreateInstanceProfileRequest =
  typeof CreateInstanceProfileRequest.Type;

export const CreateOpenIDConnectProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        OpenIDConnectProviderArn: optionalKey(ArnType),
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type CreateOpenIDConnectProviderResponse =
  typeof CreateOpenIDConnectProviderResponse.Type;

export const CreatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: PolicyNameType,
    Path: optionalKey(PolicyPathType),
    PolicyDocument: PolicyDocumentType,
    Description: optionalKey(PolicyDescriptionType),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }),
);

export type CreatePolicyRequest = typeof CreatePolicyRequest.Type;

export const CreateRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(PathType),
    RoleName: RoleNameType,
    AssumeRolePolicyDocument: PolicyDocumentType,
    Description: optionalKey(RoleDescriptionType),
    MaxSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    MaxSigninSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(7776000).annotate({
          expected: "a value less than or equal to 7776000",
        }),
      ),
    ),
    PermissionsBoundary: optionalKey(ArnType),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateRoleRequest = typeof CreateRoleRequest.Type;

export const CreateSAMLProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SAMLProviderArn: optionalKey(ArnType),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }),
  ),
);

export type CreateSAMLProviderResponse = typeof CreateSAMLProviderResponse.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: optionalKey(PathType),
    UserName: UserNameType,
    PermissionsBoundary: optionalKey(ArnType),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const CreateVirtualMFADeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Path: optionalKey(PathType),
      VirtualMFADeviceName: VirtualMFADeviceName,
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }),
);

export type CreateVirtualMFADeviceRequest =
  typeof CreateVirtualMFADeviceRequest.Type;

export const CreateWorkloadIdentityProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProviderName: WorkloadIdentityProviderNameType,
      Description: optionalKey(WorkloadIdentityProviderDescriptionType),
      Scheme: WorkloadIdentityProviderSchemeType,
      WorkloadIdentityDomain: optionalKey(WorkloadIdentityDomainType),
      ResourceScope: optionalKey(WorkloadIdentityProviderScopeType),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }),
  );

export type CreateWorkloadIdentityProviderRequest =
  typeof CreateWorkloadIdentityProviderRequest.Type;

export const CreateWorkloadIdentityTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: WorkloadIdentityTemplateNameType,
      TemplateId: IdType,
      Description: optionalKey(WorkloadIdentityDescriptionType),
      ResourceScope: WorkloadIdentityResourceScopeType,
      Arn: ArnType,
      WorkloadIdentityProviderArn: ArnType,
      PathPrefix: optionalKey(WorkloadIdentityPathPrefixType),
      PathPattern: WorkloadIdentityTemplatePathPatternType,
      AttestationPolicy: optionalKey(PolicyDocumentType),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      CreateDate: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateWorkloadIdentityTemplateResponse =
  typeof CreateWorkloadIdentityTemplateResponse.Type;

export const GetWorkloadIdentityTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Name: WorkloadIdentityTemplateNameType,
      TemplateId: IdType,
      Description: optionalKey(WorkloadIdentityDescriptionType),
      ResourceScope: WorkloadIdentityResourceScopeType,
      Arn: ArnType,
      WorkloadIdentityProviderArn: ArnType,
      PathPrefix: optionalKey(WorkloadIdentityPathPrefixType),
      PathPattern: WorkloadIdentityTemplatePathPatternType,
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      CreateDate: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetWorkloadIdentityTemplateResponse =
  typeof GetWorkloadIdentityTemplateResponse.Type;

export const ListInstanceProfileTagsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
);

export type ListInstanceProfileTagsResponse =
  typeof ListInstanceProfileTagsResponse.Type;

export const ListMFADeviceTagsResponse = ListInstanceProfileTagsResponse;

export type ListMFADeviceTagsResponse = typeof ListMFADeviceTagsResponse.Type;

export const ListOpenIDConnectProviderTagsResponse =
  ListInstanceProfileTagsResponse;

export type ListOpenIDConnectProviderTagsResponse =
  typeof ListOpenIDConnectProviderTagsResponse.Type;

export const ListPolicyTagsResponse = ListInstanceProfileTagsResponse;

export type ListPolicyTagsResponse = typeof ListPolicyTagsResponse.Type;

export const ListRoleTagsResponse = ListInstanceProfileTagsResponse;

export type ListRoleTagsResponse = typeof ListRoleTagsResponse.Type;

export const ListSAMLProviderTagsResponse = ListInstanceProfileTagsResponse;

export type ListSAMLProviderTagsResponse =
  typeof ListSAMLProviderTagsResponse.Type;

export const ListServerCertificateTagsResponse =
  ListInstanceProfileTagsResponse;

export type ListServerCertificateTagsResponse =
  typeof ListServerCertificateTagsResponse.Type;

export const ListUserTagsResponse = ListInstanceProfileTagsResponse;

export type ListUserTagsResponse = typeof ListUserTagsResponse.Type;

export const ListWorkloadIdentityProviderTagsResponse =
  ListInstanceProfileTagsResponse;

export type ListWorkloadIdentityProviderTagsResponse =
  typeof ListWorkloadIdentityProviderTagsResponse.Type;

export const ListWorkloadIdentityTemplateTagsResponse =
  ListInstanceProfileTagsResponse;

export type ListWorkloadIdentityTemplateTagsResponse =
  typeof ListWorkloadIdentityTemplateTagsResponse.Type;

export const TagInstanceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InstanceProfileName: InstanceProfileNameType,
    Tags: awsXmlList(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type TagInstanceProfileRequest = typeof TagInstanceProfileRequest.Type;

export const TagMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SerialNumber: SerialNumberType,
    Tags: awsXmlList(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type TagMFADeviceRequest = typeof TagMFADeviceRequest.Type;

export const TagOpenIDConnectProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
      Tags: awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
);

export type TagOpenIDConnectProviderRequest =
  typeof TagOpenIDConnectProviderRequest.Type;

export const TagPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyArn: ArnType,
    Tags: awsXmlList(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type TagPolicyRequest = typeof TagPolicyRequest.Type;

export const TagRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleName: RoleNameType,
    Tags: awsXmlList(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type TagRoleRequest = typeof TagRoleRequest.Type;

export const TagSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SAMLProviderArn: ArnType,
    Tags: awsXmlList(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type TagSAMLProviderRequest = typeof TagSAMLProviderRequest.Type;

export const TagServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificateName: ServerCertificateNameType,
      Tags: awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
);

export type TagServerCertificateRequest =
  typeof TagServerCertificateRequest.Type;

export const TagUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: ExistingUserNameType,
    Tags: awsXmlList(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
      "member",
      true,
    ),
  }),
);

export type TagUserRequest = typeof TagUserRequest.Type;

export const TagWorkloadIdentityProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      Tags: awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
  );

export type TagWorkloadIdentityProviderRequest =
  typeof TagWorkloadIdentityProviderRequest.Type;

export const TagWorkloadIdentityTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityTemplateArn: ArnType,
      Tags: awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    }),
  );

export type TagWorkloadIdentityTemplateRequest =
  typeof TagWorkloadIdentityTemplateRequest.Type;

export const UploadServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Path: optionalKey(PathType),
      ServerCertificateName: ServerCertificateNameType,
      CertificateBody: CertificateBodyType,
      PrivateKey: PrivateKeyType,
      CertificateChain: optionalKey(CertificateChainType),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }),
);

export type UploadServerCertificateRequest =
  typeof UploadServerCertificateRequest.Type;

export const UploadServerCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        ServerCertificateMetadata: optionalKey(ServerCertificateMetadata),
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
            "member",
            true,
          ),
        ),
      }),
    ),
);

export type UploadServerCertificateResponse =
  typeof UploadServerCertificateResponse.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyName: optionalKey(PolicyNameType),
      PolicyId: optionalKey(IdType),
      Arn: optionalKey(ArnType),
      Path: optionalKey(PolicyPathType),
      DefaultVersionId: optionalKey(PolicyVersionIdType),
      AttachmentCount: optionalKey(Schema_Number.check(Schema_isFinite())),
      PermissionsBoundaryUsageCount: optionalKey(
        Schema_Number.check(Schema_isFinite()),
      ),
      IsAttachable: optionalKey(Schema_Boolean.annotate({ default: false })),
      Description: optionalKey(PolicyDescriptionType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UpdateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Policy.Type;

export const ServerCertificate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServerCertificateMetadata: ServerCertificateMetadata,
    CertificateBody: CertificateBodyType,
    CertificateChain: optionalKey(CertificateChainType),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "ServerCertificate" }),
);

export type ServerCertificate = typeof ServerCertificate.Type;

export const CreateServiceSpecificCredentialResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ServiceSpecificCredential: optionalKey(ServiceSpecificCredential),
      }),
    ),
  );

export type CreateServiceSpecificCredentialResponse =
  typeof CreateServiceSpecificCredentialResponse.Type;

export const ResetServiceSpecificCredentialResponse =
  CreateServiceSpecificCredentialResponse;

export type ResetServiceSpecificCredentialResponse =
  typeof ResetServiceSpecificCredentialResponse.Type;

export const ListServiceSpecificCredentialsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ServiceSpecificCredentials: optionalKey(
          awsXmlList(
            Schema_Array(ServiceSpecificCredentialMetadata),
            "member",
            true,
          ),
        ),
        Marker: optionalKey(Schema_String),
        IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      }),
    ),
  );

export type ListServiceSpecificCredentialsResponse =
  typeof ListServiceSpecificCredentialsResponse.Type;

export const GetAccountPropertiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Properties: optionalKey(
          awsXmlMap(AccountPropertiesMapType, "key", "value", false, true),
        ),
      }),
    ),
);

export type GetAccountPropertiesResponse =
  typeof GetAccountPropertiesResponse.Type;

export const PutAccountPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Properties: awsXmlMap(
        AccountPropertiesMapType,
        "key",
        "value",
        false,
        true,
      ),
    }),
);

export type PutAccountPropertiesRequest =
  typeof PutAccountPropertiesRequest.Type;

export const GetMFADeviceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: optionalKey(UserNameType),
    SerialNumber: SerialNumberType,
    EnableDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    Certifications: optionalKey(
      awsXmlMap(CertificationMapType, "key", "value", false, true),
    ),
  }),
);

export type GetMFADeviceResponse = typeof GetMFADeviceResponse.Type;

export const GetSSHPublicKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SSHPublicKey: optionalKey(SSHPublicKey),
    }),
  ),
);

export type GetSSHPublicKeyResponse = typeof GetSSHPublicKeyResponse.Type;

export const UploadSSHPublicKeyResponse = GetSSHPublicKeyResponse;

export type UploadSSHPublicKeyResponse = typeof UploadSSHPublicKeyResponse.Type;

export const WorkloadIdentityJwtOutboundSignerDetail =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        SigningAlgorithm: optionalKey(WorkloadIdentitySignerAlgorithmType),
        Configuration: optionalKey(WorkloadIdentityJwtSignerConfiguration),
        StartSigningTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "WorkloadIdentityJwtOutboundSignerDetail" }),
    ),
  );

export type WorkloadIdentityJwtOutboundSignerDetail =
  typeof WorkloadIdentityJwtOutboundSignerDetail.Type;

export const SimulateCustomPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicyInputList: awsXmlList(
        Schema_Array(PolicyDocumentType),
        "member",
        true,
      ),
      PermissionsBoundaryPolicyInputList: optionalKey(
        awsXmlList(Schema_Array(PolicyDocumentType), "member", true),
      ),
      OrderedOrganizationPolicyInputList: optionalKey(
        awsXmlList(
          Schema_Array(OrderedOrganizationPolicyType).check(
            isMinLength(0),
            isMaxLength(7),
          ),
          "member",
          true,
        ),
      ),
      ActionNames: awsXmlList(Schema_Array(ActionNameType), "member", true),
      ResourceArns: optionalKey(
        awsXmlList(Schema_Array(ResourceNameType), "member", true),
      ),
      ResourcePolicy: optionalKey(PolicyDocumentType),
      ResourceOwner: optionalKey(ResourceNameType),
      CallerArn: optionalKey(ResourceNameType),
      ContextEntries: optionalKey(
        awsXmlList(Schema_Array(ContextEntry), "member", true),
      ),
      ResourceHandlingOption: optionalKey(ResourceHandlingOptionType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: optionalKey(MarkerType),
    }),
);

export type SimulateCustomPolicyRequest =
  typeof SimulateCustomPolicyRequest.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PathType,
    RoleName: RoleNameType,
    RoleId: IdType,
    Arn: ArnType,
    CreateDate: Schema_String.annotate({ format: "date-time" }),
    AssumeRolePolicyDocument: optionalKey(PolicyDocumentType),
    Description: optionalKey(RoleDescriptionType),
    MaxSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    MaxSigninSessionDuration: optionalKey(
      Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        isLessThanOrEqualTo(7776000).annotate({
          expected: "a value less than or equal to 7776000",
        }),
      ),
    ),
    PermissionsBoundary: optionalKey(AttachedPermissionsBoundary),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    RoleLastUsed: optionalKey(RoleLastUsed),
    SourceRoleTemplate: optionalKey(SourceRoleTemplate),
  }).annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PathType,
    UserName: UserNameType,
    UserId: IdType,
    Arn: ArnType,
    CreateDate: Schema_String.annotate({ format: "date-time" }),
    PasswordLastUsed: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    PermissionsBoundary: optionalKey(AttachedPermissionsBoundary),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const UserDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Path: optionalKey(PathType),
      UserName: optionalKey(UserNameType),
      UserId: optionalKey(IdType),
      Arn: optionalKey(ArnType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      UserPolicyList: optionalKey(
        awsXmlList(Schema_Array(PolicyDetail), "member", true),
      ),
      GroupList: optionalKey(
        awsXmlList(Schema_Array(GroupNameType), "member", true),
      ),
      AttachedManagedPolicies: optionalKey(
        awsXmlList(Schema_Array(AttachedPolicy), "member", true),
      ),
      PermissionsBoundary: optionalKey(AttachedPermissionsBoundary),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "UserDetail" }),
  ),
);

export type UserDetail = typeof UserDetail.Type;

export const DelegationPermission = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      PolicyTemplateArn: optionalKey(ArnType),
      Parameters: optionalKey(
        awsXmlList(
          Schema_Array(PolicyParameter).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "DelegationPermission" }),
  ),
);

export type DelegationPermission = typeof DelegationPermission.Type;

export const ContextProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KeyDefinitionList: optionalKey(
      awsXmlList(
        Schema_Array(ContextProviderKeyDefinition).check(
          isMinLength(0),
          isMaxLength(10),
        ),
        "member",
        true,
      ),
    ),
    SubjectSourceKey: ContextProviderSourceKeyType,
    SubjectTypeValue: optionalKey(SubjectTypeValueType),
    SubjectTypeSourceKey: optionalKey(ContextProviderSourceKeyType),
  }).annotate({ identifier: "ContextProvider" }),
);

export type ContextProvider = typeof ContextProvider.Type;

export const WorkloadIdentityOutboundSignerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          X509: WorkloadIdentityPrivateCa,
        }).annotate({ title: "X509" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "WorkloadIdentityOutboundSignerConfiguration" }),
  );

export type WorkloadIdentityOutboundSignerConfiguration =
  typeof WorkloadIdentityOutboundSignerConfiguration.Type;

export const WorkloadIdentityX509OutboundSignerDetail =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Configuration: optionalKey(WorkloadIdentityPrivateCa),
        Status: optionalKey(WorkloadIdentityOutboundSignerStatusType),
        StartSigningTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        EndSigningTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        DiscoveryExpirationTime: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
      }).annotate({ identifier: "WorkloadIdentityX509OutboundSignerDetail" }),
    ),
  );

export type WorkloadIdentityX509OutboundSignerDetail =
  typeof WorkloadIdentityX509OutboundSignerDetail.Type;

export const WorkloadIdentityOutboundSignerDetailConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          X509: WorkloadIdentityPrivateCa,
        }).annotate({ title: "X509" }),
        Struct({
          Jwt: WorkloadIdentityJwtSignerConfiguration,
        }).annotate({ title: "Jwt" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "WorkloadIdentityOutboundSignerDetailConfiguration",
    }),
  );

export type WorkloadIdentityOutboundSignerDetailConfiguration =
  typeof WorkloadIdentityOutboundSignerDetailConfiguration.Type;

export const WorkloadIdentityTemplateDefinitionType =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TemplateDefinitionArn: ArnType,
      ReplacementValues: optionalKey(
        awsXmlMap(
          MapStringWorkloadIdentityReplacementValueEntry,
          "key",
          "value",
          false,
          true,
        ),
      ),
    }).annotate({ identifier: "WorkloadIdentityTemplateDefinitionType" }),
  );

export type WorkloadIdentityTemplateDefinitionType =
  typeof WorkloadIdentityTemplateDefinitionType.Type;

export const RoleTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      TemplateArn: optionalKey(ArnType),
      TemplateName: optionalKey(RoleTemplateNameType),
      TemplateVersionId: optionalKey(IdType),
      Description: optionalKey(RoleTemplateDescriptionType),
      MajorVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      DefaultMinorVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      ManagedByType: optionalKey(ManagedByTypeType),
      ManagedByValue: optionalKey(ManagedByValueType),
      Enabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      MinorVersion: optionalKey(Schema_Number.check(Schema_isFinite())),
      RoleNamePattern: optionalKey(RoleNamePatternType),
      RolePathPattern: optionalKey(RolePathPatternType),
      RoleDescriptionPattern: optionalKey(RoleDescriptionPatternType),
      AssumeRolePolicyDocumentTemplate: optionalKey(PolicyDocumentType),
      InlinePolicyTemplates: optionalKey(
        awsXmlList(Schema_Array(InlinePolicy), "member", true),
      ),
      ManagedPolicyArns: optionalKey(
        awsXmlList(Schema_Array(ArnType), "member", true),
      ),
      PermissionBoundaryArn: optionalKey(ArnType),
      ParametersDefinition: optionalKey(
        awsXmlList(Schema_Array(ParameterDefinition), "member", true),
      ),
      RoleTagsTemplate: optionalKey(
        awsXmlList(
          Schema_Array(TagTemplate).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      MaxSessionDuration: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      VersionEnabled: optionalKey(Schema_Boolean.annotate({ default: false })),
      CreateTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      UpdateTimestamp: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RoleTemplateVersion" }),
  ),
);

export type RoleTemplateVersion = typeof RoleTemplateVersion.Type;

export const EntityDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityInfo: EntityInfo,
    LastAuthenticated: optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "EntityDetails" }),
);

export type EntityDetails = typeof EntityDetails.Type;

export const DeletionTaskFailureReasonType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Reason: optionalKey(ReasonType),
        RoleUsageList: optionalKey(
          awsXmlList(Schema_Array(RoleUsageType), "member", true),
        ),
      }).annotate({ identifier: "DeletionTaskFailureReasonType" }),
    ),
);

export type DeletionTaskFailureReasonType =
  typeof DeletionTaskFailureReasonType.Type;

export const ListPoliciesGrantingServiceAccessEntry =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        ServiceNamespace: optionalKey(ServiceNamespaceType),
        Policies: optionalKey(
          awsXmlList(Schema_Array(PolicyGrantingServiceAccess), "member", true),
        ),
      }).annotate({ identifier: "ListPoliciesGrantingServiceAccessEntry" }),
    ),
  );

export type ListPoliciesGrantingServiceAccessEntry =
  typeof ListPoliciesGrantingServiceAccessEntry.Type;

export const ResourceSpecificResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvalResourceName: ResourceNameType,
    EvalResourceDecision: PolicyEvaluationDecisionType,
    MatchedStatements: optionalKey(
      awsXmlList(Schema_Array(Statement), "member", true),
    ),
    MissingContextValues: optionalKey(
      awsXmlList(Schema_Array(ContextKeyNameType), "member", true),
    ),
    EvalDecisionDetails: optionalKey(
      awsXmlMap(EvalDecisionDetailsType, "key", "value", false, true),
    ),
    PermissionsBoundaryDecisionDetail: optionalKey(
      PermissionsBoundaryDecisionDetail,
    ),
  }).annotate({ identifier: "ResourceSpecificResult" }),
);

export type ResourceSpecificResult = typeof ResourceSpecificResult.Type;

export const PolicyIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        PolicyType: PolicyIdentifierPolicyType,
      }).annotate({ title: "PolicyType" }),
      Struct({
        PolicyArn: ArnType,
      }).annotate({ title: "PolicyArn" }),
      Struct({
        InlinePolicyIdentifier: InlinePolicyIdentifierType,
      }).annotate({ title: "InlinePolicyIdentifier" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyIdentifier" }),
);

export type PolicyIdentifier = typeof PolicyIdentifier.Type;

export const GetServiceLastAccessedDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobStatus: JobStatusType,
      JobType: optionalKey(AccessAdvisorUsageGranularityType),
      JobCreationDate: Schema_String.annotate({ format: "date-time" }),
      ServicesLastAccessed: awsXmlList(
        Schema_Array(ServiceLastAccessed),
        "member",
        true,
      ),
      JobCompletionDate: Schema_String.annotate({ format: "date-time" }),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
      Error: optionalKey(ErrorDetails),
    }),
  );

export type GetServiceLastAccessedDetailsResponse =
  typeof GetServiceLastAccessedDetailsResponse.Type;

export const CreatePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Policy: optionalKey(Policy),
    }),
  ),
);

export type CreatePolicyResponse = typeof CreatePolicyResponse.Type;

export const GetPolicyResponse = CreatePolicyResponse;

export type GetPolicyResponse = typeof GetPolicyResponse.Type;

export const ListPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Policies: optionalKey(awsXmlList(Schema_Array(Policy), "member", true)),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type ListPoliciesResponse = typeof ListPoliciesResponse.Type;

export const GetServerCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServerCertificate: ServerCertificate,
    }),
);

export type GetServerCertificateResponse =
  typeof GetServerCertificateResponse.Type;

export const AcquireRoleResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Role: Role,
  }),
);

export type AcquireRoleResponse = typeof AcquireRoleResponse.Type;

export const CreateRoleResponse = AcquireRoleResponse;

export type CreateRoleResponse = typeof CreateRoleResponse.Type;

export const CreateServiceLinkedRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        Role: optionalKey(Role),
      }),
    ),
);

export type CreateServiceLinkedRoleResponse =
  typeof CreateServiceLinkedRoleResponse.Type;

export const GetRoleResponse = AcquireRoleResponse;

export type GetRoleResponse = typeof GetRoleResponse.Type;

export const ListRolesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Roles: awsXmlList(Schema_Array(Role), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListRolesResponse = typeof ListRolesResponse.Type;

export const UpdateRoleDescriptionResponse = CreateServiceLinkedRoleResponse;

export type UpdateRoleDescriptionResponse =
  typeof UpdateRoleDescriptionResponse.Type;

export const InstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Path: PathType,
    InstanceProfileName: InstanceProfileNameType,
    InstanceProfileId: IdType,
    Arn: ArnType,
    CreateDate: Schema_String.annotate({ format: "date-time" }),
    Roles: awsXmlList(Schema_Array(Role), "member", true),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "InstanceProfile" }),
);

export type InstanceProfile = typeof InstanceProfile.Type;

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      User: optionalKey(User),
    }),
  ),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const GetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Group: Group,
    Users: awsXmlList(Schema_Array(User), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type GetGroupResponse = typeof GetGroupResponse.Type;

export const GetUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    User: User,
  }),
);

export type GetUserResponse = typeof GetUserResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: awsXmlList(Schema_Array(User), "member", true),
    IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
    Marker: optionalKey(Schema_String),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const VirtualMFADevice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SerialNumber: SerialNumberType,
    Base32StringSeed: optionalKey(Schema_String),
    QRCodePNG: optionalKey(Schema_String),
    User: optionalKey(User),
    EnableDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "VirtualMFADevice" }),
);

export type VirtualMFADevice = typeof VirtualMFADevice.Type;

export const CreateDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      OwnerAccountId: optionalKey(AccountIdType),
      Description: DelegationRequestDescriptionType,
      Permissions: DelegationPermission,
      RequestMessage: optionalKey(RequestMessageType),
      RequestorWorkflowId: RequestorWorkflowIdType,
      RedirectUrl: optionalKey(RedirectUrlType),
      NotificationChannel: NotificationChannelType,
      SessionDuration: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(300).annotate({
          expected: "a value greater than or equal to 300",
        }),
        isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
      OnlySendByOwner: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type CreateDelegationRequestRequest =
  typeof CreateDelegationRequestRequest.Type;

export const DelegationRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      DelegationRequestId: optionalKey(DelegationRequestIdType),
      OwnerAccountId: optionalKey(AccountIdType),
      Description: optionalKey(DelegationRequestDescriptionType),
      RequestMessage: optionalKey(RequestMessageType),
      Permissions: optionalKey(DelegationPermission),
      PermissionPolicy: optionalKey(Schema_String),
      RolePermissionRestrictionArns: optionalKey(
        awsXmlList(Schema_Array(ArnType), "member", true),
      ),
      OwnerId: optionalKey(OwnerIdType),
      ApproverId: optionalKey(ArnType),
      State: optionalKey(StateType),
      ExpirationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      RequestorId: optionalKey(AccountIdType),
      RequestorName: optionalKey(RequestorNameType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      SessionDuration: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
          isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      RedirectUrl: optionalKey(RedirectUrlType),
      Notes: optionalKey(NotesType),
      RejectionReason: optionalKey(NotesType),
      OnlySendByOwner: optionalKey(Schema_Boolean.annotate({ default: false })),
      UpdatedTime: optionalKey(Schema_String.annotate({ format: "date-time" })),
    }).annotate({ identifier: "DelegationRequest" }),
  ),
);

export type DelegationRequest = typeof DelegationRequest.Type;

export const CreateOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Url: OpenIDConnectProviderUrlType,
      ClientIDList: optionalKey(
        awsXmlList(Schema_Array(ClientIDType), "member", true),
      ),
      ThumbprintList: optionalKey(
        awsXmlList(Schema_Array(ThumbprintType), "member", true),
      ),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      ContextProvider: optionalKey(ContextProvider),
      IdentityCenterInstanceArn: optionalKey(IdentityCenterInstanceArnType),
    }),
  );

export type CreateOpenIDConnectProviderRequest =
  typeof CreateOpenIDConnectProviderRequest.Type;

export const CreateSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SAMLMetadataDocument: SAMLMetadataDocumentType,
    Name: SAMLProviderNameType,
    Tags: optionalKey(
      awsXmlList(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
        "member",
        true,
      ),
    ),
    AssertionEncryptionMode: optionalKey(AssertionEncryptionModeType),
    AddPrivateKey: optionalKey(PrivateKeyType),
    ContextProvider: optionalKey(ContextProvider),
    IdentityCenterInstanceArn: optionalKey(IdentityCenterInstanceArnType),
  }),
);

export type CreateSAMLProviderRequest = typeof CreateSAMLProviderRequest.Type;

export const GetOpenIDConnectProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Url: optionalKey(OpenIDConnectProviderUrlType),
        ClientIDList: optionalKey(
          awsXmlList(Schema_Array(ClientIDType), "member", true),
        ),
        ThumbprintList: optionalKey(
          awsXmlList(Schema_Array(ThumbprintType), "member", true),
        ),
        CreateDate: optionalKey(
          Schema_String.annotate({ format: "date-time" }),
        ),
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
            "member",
            true,
          ),
        ),
        ContextProvider: optionalKey(ContextProvider),
        IdentityCenterInstanceArn: optionalKey(IdentityCenterInstanceArnType),
        IdentityStoreArn: optionalKey(IdentityStoreArnType),
      }),
    ),
  );

export type GetOpenIDConnectProviderResponse =
  typeof GetOpenIDConnectProviderResponse.Type;

export const GetSAMLProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      SAMLProviderUUID: optionalKey(PrivateKeyIdType),
      SAMLMetadataDocument: optionalKey(SAMLMetadataDocumentType),
      ContextProvider: optionalKey(ContextProvider),
      SAMLKeyHashes: optionalKey(
        awsXmlList(Schema_Array(SAMLKeyHashEntry), "member", true),
      ),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      ValidUntil: optionalKey(Schema_String.annotate({ format: "date-time" })),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      AssertionEncryptionMode: optionalKey(AssertionEncryptionModeType),
      PrivateKeyList: optionalKey(
        awsXmlList(
          Schema_Array(SAMLPrivateKey).check(isMinLength(0), isMaxLength(2)),
          "member",
          true,
        ),
      ),
      IdentityCenterInstanceArn: optionalKey(IdentityCenterInstanceArnType),
      IdentityStoreArn: optionalKey(IdentityStoreArnType),
    }),
  ),
);

export type GetSAMLProviderResponse = typeof GetSAMLProviderResponse.Type;

export const UpdateOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OpenIDConnectProviderArn: ArnType,
      ContextProvider: optionalKey(ContextProvider),
      IdentityCenterInstanceArn: optionalKey(IdentityCenterInstanceArnType),
      RemoveContextProvider: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      RemoveIdentityCenterInstance: optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
  );

export type UpdateOpenIDConnectProviderRequest =
  typeof UpdateOpenIDConnectProviderRequest.Type;

export const UpdateSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SAMLMetadataDocument: optionalKey(SAMLMetadataDocumentType),
    SAMLProviderArn: ArnType,
    AssertionEncryptionMode: optionalKey(AssertionEncryptionModeType),
    AddPrivateKey: optionalKey(PrivateKeyType),
    RemovePrivateKey: optionalKey(PrivateKeyIdType),
    ContextProvider: optionalKey(ContextProvider),
    IdentityCenterInstanceArn: optionalKey(IdentityCenterInstanceArnType),
    RemoveContextProvider: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    RemoveIdentityCenterInstance: optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }),
);

export type UpdateSAMLProviderRequest = typeof UpdateSAMLProviderRequest.Type;

export const CreateWorkloadIdentityProviderOutboundSignerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      OutboundSigner: WorkloadIdentityOutboundSignerConfiguration,
      SigningDelayInHours: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(48).annotate({
            expected: "a value less than or equal to 48",
          }),
        ),
      ),
    }),
  );

export type CreateWorkloadIdentityProviderOutboundSignerRequest =
  typeof CreateWorkloadIdentityProviderOutboundSignerRequest.Type;

export const DeleteWorkloadIdentityProviderOutboundSignerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      OutboundSigner: WorkloadIdentityOutboundSignerConfiguration,
    }),
  );

export type DeleteWorkloadIdentityProviderOutboundSignerRequest =
  typeof DeleteWorkloadIdentityProviderOutboundSignerRequest.Type;

export const DeleteWorkloadIdentityProviderOutboundSignerResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WorkloadIdentityProviderArn: ArnType,
      OutboundSigner: WorkloadIdentityOutboundSignerConfiguration,
      Status: WorkloadIdentityOutboundSignerDeletionStatusType,
    }),
  );

export type DeleteWorkloadIdentityProviderOutboundSignerResponse =
  typeof DeleteWorkloadIdentityProviderOutboundSignerResponse.Type;

export const UpdateWorkloadIdentityProviderOutboundSignerRequest =
  CreateWorkloadIdentityProviderOutboundSignerRequest;

export type UpdateWorkloadIdentityProviderOutboundSignerRequest =
  typeof UpdateWorkloadIdentityProviderOutboundSignerRequest.Type;

export const WorkloadIdentityOutboundSigners = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        X509: optionalKey(
          awsXmlList(
            Schema_Array(WorkloadIdentityX509OutboundSignerDetail).check(
              isMinLength(0),
              isMaxLength(10),
            ),
            "member",
            true,
          ),
        ),
        Jwt: optionalKey(
          awsXmlList(
            Schema_Array(WorkloadIdentityJwtOutboundSignerDetail).check(
              isMinLength(0),
              isMaxLength(10),
            ),
            "member",
            true,
          ),
        ),
        OidcIssuerUri: optionalKey(WorkloadIdentitySignerUriType),
        BundleEndpointUrl: optionalKey(WorkloadIdentitySignerUriType),
      }).annotate({ identifier: "WorkloadIdentityOutboundSigners" }),
    ),
);

export type WorkloadIdentityOutboundSigners =
  typeof WorkloadIdentityOutboundSigners.Type;

export const WorkloadIdentityOutboundSignerSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SignerType: WorkloadIdentityOutboundSignerTypeType,
      Configuration: optionalKey(
        WorkloadIdentityOutboundSignerDetailConfiguration,
      ),
      Status: optionalKey(WorkloadIdentityOutboundSignerStatusType),
      SigningAlgorithm: optionalKey(WorkloadIdentitySignerAlgorithmType),
      StartSigningTime: Schema_String.annotate({ format: "date-time" }),
      EndSigningTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DiscoveryExpirationTime: optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "WorkloadIdentityOutboundSignerSummary" }),
  );

export type WorkloadIdentityOutboundSignerSummary =
  typeof WorkloadIdentityOutboundSignerSummary.Type;

export const CreateWorkloadIdentityTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        Name: optionalKey(WorkloadIdentityTemplateNameType),
        Description: optionalKey(WorkloadIdentityDescriptionType),
        ResourceScope: optionalKey(WorkloadIdentityResourceScopeType),
        WorkloadIdentityProviderArn: optionalKey(ArnType),
        PathPrefix: optionalKey(WorkloadIdentityPathPrefixType),
        PathPattern: optionalKey(WorkloadIdentityTemplatePathPatternType),
        AttestationPolicy: optionalKey(PolicyDocumentType),
        Tags: optionalKey(
          awsXmlList(
            Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
            "member",
            true,
          ),
        ),
        TemplateDefinition: optionalKey(WorkloadIdentityTemplateDefinitionType),
      }),
    ),
  );

export type CreateWorkloadIdentityTemplateRequest =
  typeof CreateWorkloadIdentityTemplateRequest.Type;

export const GetRoleTemplateVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RoleTemplateVersion: RoleTemplateVersion,
    }),
);

export type GetRoleTemplateVersionResponse =
  typeof GetRoleTemplateVersionResponse.Type;

export const GetServiceLastAccessedDetailsWithEntitiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      JobStatus: JobStatusType,
      JobCreationDate: Schema_String.annotate({ format: "date-time" }),
      JobCompletionDate: Schema_String.annotate({ format: "date-time" }),
      EntityDetailsList: awsXmlList(
        Schema_Array(EntityDetails),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
      Error: optionalKey(ErrorDetails),
    }),
  );

export type GetServiceLastAccessedDetailsWithEntitiesResponse =
  typeof GetServiceLastAccessedDetailsWithEntitiesResponse.Type;

export const GetServiceLinkedRoleDeletionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Status: DeletionTaskStatusType,
      Reason: optionalKey(DeletionTaskFailureReasonType),
    }),
  );

export type GetServiceLinkedRoleDeletionStatusResponse =
  typeof GetServiceLinkedRoleDeletionStatusResponse.Type;

export const ListPoliciesGrantingServiceAccessResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PoliciesGrantingServiceAccess: awsXmlList(
        Schema_Array(ListPoliciesGrantingServiceAccessEntry),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
  );

export type ListPoliciesGrantingServiceAccessResponse =
  typeof ListPoliciesGrantingServiceAccessResponse.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EvalActionName: ActionNameType,
    EvalResourceName: optionalKey(ResourceNameType),
    EvalDecision: PolicyEvaluationDecisionType,
    MatchedStatements: optionalKey(
      awsXmlList(Schema_Array(Statement), "member", true),
    ),
    MissingContextValues: optionalKey(
      awsXmlList(Schema_Array(ContextKeyNameType), "member", true),
    ),
    OrganizationsDecisionDetail: optionalKey(OrganizationsDecisionDetail),
    PermissionsBoundaryDecisionDetail: optionalKey(
      PermissionsBoundaryDecisionDetail,
    ),
    EvalDecisionDetails: optionalKey(
      awsXmlMap(EvalDecisionDetailsType, "key", "value", false, true),
    ),
    ResourceSpecificResults: optionalKey(
      awsXmlList(Schema_Array(ResourceSpecificResult), "member", true),
    ),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const SimulatePrincipalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicySourceArn: ArnType,
      PolicyInputList: optionalKey(
        awsXmlList(Schema_Array(PolicyDocumentType), "member", true),
      ),
      PermissionsBoundaryPolicyInputList: optionalKey(
        awsXmlList(Schema_Array(PolicyDocumentType), "member", true),
      ),
      PolicyExclusionList: optionalKey(
        awsXmlList(
          Schema_Array(PolicyIdentifier).check(
            isMinLength(0),
            isMaxLength(256),
          ),
          "member",
          true,
        ),
      ),
      ActionNames: awsXmlList(Schema_Array(ActionNameType), "member", true),
      ResourceArns: optionalKey(
        awsXmlList(Schema_Array(ResourceNameType), "member", true),
      ),
      ResourcePolicy: optionalKey(PolicyDocumentType),
      ResourceOwner: optionalKey(ResourceNameType),
      CallerArn: optionalKey(ResourceNameType),
      ContextEntries: optionalKey(
        awsXmlList(Schema_Array(ContextEntry), "member", true),
      ),
      ResourceHandlingOption: optionalKey(ResourceHandlingOptionType),
      MaxItems: optionalKey(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: optionalKey(MarkerType),
    }),
);

export type SimulatePrincipalPolicyRequest =
  typeof SimulatePrincipalPolicyRequest.Type;

export const CreateInstanceProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfile: InstanceProfile,
    }),
);

export type CreateInstanceProfileResponse =
  typeof CreateInstanceProfileResponse.Type;

export const GetInstanceProfileResponse = CreateInstanceProfileResponse;

export type GetInstanceProfileResponse = typeof GetInstanceProfileResponse.Type;

export const ListInstanceProfilesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      InstanceProfiles: awsXmlList(
        Schema_Array(InstanceProfile),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
);

export type ListInstanceProfilesResponse =
  typeof ListInstanceProfilesResponse.Type;

export const ListInstanceProfilesForRoleResponse = ListInstanceProfilesResponse;

export type ListInstanceProfilesForRoleResponse =
  typeof ListInstanceProfilesForRoleResponse.Type;

export const RoleDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      Path: optionalKey(PathType),
      RoleName: optionalKey(RoleNameType),
      RoleId: optionalKey(IdType),
      Arn: optionalKey(ArnType),
      CreateDate: optionalKey(Schema_String.annotate({ format: "date-time" })),
      AssumeRolePolicyDocument: optionalKey(PolicyDocumentType),
      InstanceProfileList: optionalKey(
        awsXmlList(Schema_Array(InstanceProfile), "member", true),
      ),
      RolePolicyList: optionalKey(
        awsXmlList(Schema_Array(PolicyDetail), "member", true),
      ),
      AttachedManagedPolicies: optionalKey(
        awsXmlList(Schema_Array(AttachedPolicy), "member", true),
      ),
      PermissionsBoundary: optionalKey(AttachedPermissionsBoundary),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      RoleLastUsed: optionalKey(RoleLastUsed),
    }).annotate({ identifier: "RoleDetail" }),
  ),
);

export type RoleDetail = typeof RoleDetail.Type;

export const CreateVirtualMFADeviceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VirtualMFADevice: VirtualMFADevice,
    }),
);

export type CreateVirtualMFADeviceResponse =
  typeof CreateVirtualMFADeviceResponse.Type;

export const ListVirtualMFADevicesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      VirtualMFADevices: awsXmlList(
        Schema_Array(VirtualMFADevice),
        "member",
        true,
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
);

export type ListVirtualMFADevicesResponse =
  typeof ListVirtualMFADevicesResponse.Type;

export const GetDelegationRequestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DelegationRequest: optionalKey(DelegationRequest),
        PermissionCheckStatus: optionalKey(PermissionCheckStatusType),
        PermissionCheckResult: optionalKey(PermissionCheckResultType),
      }),
    ),
);

export type GetDelegationRequestResponse =
  typeof GetDelegationRequestResponse.Type;

export const ListDelegationRequestsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Struct({
        DelegationRequests: optionalKey(
          awsXmlList(Schema_Array(DelegationRequest), "member", true),
        ),
        Marker: optionalKey(MarkerType),
        isTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      }),
    ),
);

export type ListDelegationRequestsResponse =
  typeof ListDelegationRequestsResponse.Type;

export const CreateWorkloadIdentityProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: ArnType,
      ResourceScope: WorkloadIdentityProviderScopeType,
      ProviderName: WorkloadIdentityProviderNameType,
      ProviderId: IdType,
      Description: optionalKey(WorkloadIdentityProviderDescriptionType),
      Scheme: WorkloadIdentityProviderSchemeType,
      WorkloadIdentityDomain: optionalKey(WorkloadIdentityDomainType),
      OutboundSigners: optionalKey(WorkloadIdentityOutboundSigners),
      Tags: optionalKey(
        awsXmlList(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(50)),
          "member",
          true,
        ),
      ),
      CreateDate: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateWorkloadIdentityProviderResponse =
  typeof CreateWorkloadIdentityProviderResponse.Type;

export const GetWorkloadIdentityProviderResponse =
  CreateWorkloadIdentityProviderResponse;

export type GetWorkloadIdentityProviderResponse =
  typeof GetWorkloadIdentityProviderResponse.Type;

export const ListWorkloadIdentityProviderOutboundSignersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      OutboundSigners: awsXmlList(
        Schema_Array(WorkloadIdentityOutboundSignerSummary).check(
          isMinLength(0),
          isMaxLength(1000),
        ),
        "member",
        true,
      ),
      IsTruncated: Schema_Boolean.annotate({ default: false }),
      Marker: optionalKey(Schema_String),
    }),
  );

export type ListWorkloadIdentityProviderOutboundSignersResponse =
  typeof ListWorkloadIdentityProviderOutboundSignersResponse.Type;

export const SimulatePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Struct({
      EvaluationResults: optionalKey(
        awsXmlList(Schema_Array(EvaluationResult), "member", true),
      ),
      IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
      Marker: optionalKey(Schema_String),
    }),
  ),
);

export type SimulatePolicyResponse = typeof SimulatePolicyResponse.Type;

export const GetAccountAuthorizationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Struct({
        UserDetailList: optionalKey(
          awsXmlList(Schema_Array(UserDetail), "member", true),
        ),
        GroupDetailList: optionalKey(
          awsXmlList(Schema_Array(GroupDetail), "member", true),
        ),
        RoleDetailList: optionalKey(
          awsXmlList(Schema_Array(RoleDetail), "member", true),
        ),
        Policies: optionalKey(
          awsXmlList(Schema_Array(ManagedPolicyDetail), "member", true),
        ),
        IsTruncated: optionalKey(Schema_Boolean.annotate({ default: false })),
        Marker: optionalKey(Schema_String),
      }),
    ),
  );

export type GetAccountAuthorizationDetailsResponse =
  typeof GetAccountAuthorizationDetailsResponse.Type;
