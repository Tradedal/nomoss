// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[a-z0-9]([a-z0-9]|-(?!-)){1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^http(s?):\\/\\/[a-zA-Z0-9._/-]*(\\?[a-zA-Z0-9._=&-]*)?(#[a-zA-Z0-9._/-]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_.-]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(\\u002F)|(\\u002F[\\u0021-\\u007E]+\\u002F)$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^((\\/[A-Za-z0-9\\.,\\+@=_-]+)*)\\/$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w._-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.@-]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^v[1-9][0-9]*(\\.[A-Za-z0-9-]*)?$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\d]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^o-[0-9a-z]{10,32}\\/r-[0-9a-z]{4,32}[0-9a-z-\\/]*$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^p-[0-9a-zA-Z_]{8,128}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\u0020-\\u00FF]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z][A-Za-z0-9/_-]*$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/+=,.@_-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\u002F[\\u0021-\\u007F]*$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\w+=,.\\-]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^\\/[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u00A1-\\u00FF]*\\/$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[:\\w]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]+$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@{}]*$", "u"),
  ),
);

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        message: Schema.optionalKey(Schema.String),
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

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Never),
);

export type Unit = typeof Unit.Type;

export const DeleteConflictException = ConcurrentModificationException;

export type DeleteConflictException = typeof DeleteConflictException.Type;

export const DisableOrganizationsRootCredentialsManagementRequest = Unit;

export type DisableOrganizationsRootCredentialsManagementRequest =
  typeof DisableOrganizationsRootCredentialsManagementRequest.Type;

export const AccountNotManagementOrDelegatedAdministratorException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Message: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type AccountNotManagementOrDelegatedAdministratorException =
  typeof AccountNotManagementOrDelegatedAdministratorException.Type;

export const OrganizationNotFoundException =
  AccountNotManagementOrDelegatedAdministratorException;

export type OrganizationNotFoundException =
  typeof OrganizationNotFoundException.Type;

export const OrganizationNotInAllFeaturesModeException =
  AccountNotManagementOrDelegatedAdministratorException;

export type OrganizationNotInAllFeaturesModeException =
  typeof OrganizationNotInAllFeaturesModeException.Type;

export const ServiceAccessNotEnabledException =
  AccountNotManagementOrDelegatedAdministratorException;

export type ServiceAccessNotEnabledException =
  typeof ServiceAccessNotEnabledException.Type;

export const DisableOrganizationsRootSessionsRequest = Unit;

export type DisableOrganizationsRootSessionsRequest =
  typeof DisableOrganizationsRootSessionsRequest.Type;

export const FeatureDisabledException = ConcurrentModificationException;

export type FeatureDisabledException = typeof FeatureDisabledException.Type;

export const InvalidAuthenticationCodeException =
  ConcurrentModificationException;

export type InvalidAuthenticationCodeException =
  typeof InvalidAuthenticationCodeException.Type;

export const EnableOrganizationsRootCredentialsManagementRequest = Unit;

export type EnableOrganizationsRootCredentialsManagementRequest =
  typeof EnableOrganizationsRootCredentialsManagementRequest.Type;

export const CallerIsNotManagementAccountException =
  AccountNotManagementOrDelegatedAdministratorException;

export type CallerIsNotManagementAccountException =
  typeof CallerIsNotManagementAccountException.Type;

export const EnableOrganizationsRootSessionsRequest = Unit;

export type EnableOrganizationsRootSessionsRequest =
  typeof EnableOrganizationsRootSessionsRequest.Type;

export const EnableOutboundWebIdentityFederationResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        IssuerIdentifier: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type EnableOutboundWebIdentityFederationResponse =
  typeof EnableOutboundWebIdentityFederationResponse.Type;

export const FeatureEnabledException = ConcurrentModificationException;

export type FeatureEnabledException = typeof FeatureEnabledException.Type;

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
      Schema.Struct({
        IssuerIdentifier: Schema.optionalKey(Schema.String),
        JwtVendingEnabled: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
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

export const PutAccountPropertiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
);

export type PutAccountPropertiesResponse =
  typeof PutAccountPropertiesResponse.Type;

export const PolicyEvaluationException = ConcurrentModificationException;

export type PolicyEvaluationException = typeof PolicyEvaluationException.Type;

export const UpdateAccountPasswordPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        MinimumPasswordLength: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(6).annotate({
              expected: "a value greater than or equal to 6",
            }),
            Schema.isLessThanOrEqualTo(128).annotate({
              expected: "a value less than or equal to 128",
            }),
          ),
        ),
        RequireSymbols: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        RequireNumbers: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        RequireUppercaseCharacters: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        RequireLowercaseCharacters: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        AllowUsersToChangePassword: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        MaxPasswordAge: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1095).annotate({
              expected: "a value less than or equal to 1095",
            }),
          ),
        ),
        PasswordReusePrevention: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(24).annotate({
              expected: "a value less than or equal to 24",
            }),
          ),
        ),
        HardExpiry: Schema.optionalKey(Schema.Boolean),
      }),
    ),
  );

export type UpdateAccountPasswordPolicyRequest =
  typeof UpdateAccountPasswordPolicyRequest.Type;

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
  Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "delegationRequestIdType" }),
  ),
);

export type DelegationRequestIdType = typeof DelegationRequestIdType.Type;

export const ArnType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "arnType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ArnType = typeof ArnType.Type;

export const ClientIDType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "clientIDType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ClientIDType = typeof ClientIDType.Type;

export const InstanceProfileNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "instanceProfileNameType" }),
  ),
);

export type InstanceProfileNameType = typeof InstanceProfileNameType.Type;

export const RoleNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "roleNameType" }),
  ),
);

export type RoleNameType = typeof RoleNameType.Type;

export const GroupNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "groupNameType" }),
  ),
);

export type GroupNameType = typeof GroupNameType.Type;

export const ExistingUserNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "existingUserNameType" }),
  ),
);

export type ExistingUserNameType = typeof ExistingUserNameType.Type;

export const UserNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "userNameType" }),
  ),
);

export type UserNameType = typeof UserNameType.Type;

export const PasswordType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_3.annotate({ identifier: "passwordType" }),
  ),
);

export type PasswordType = typeof PasswordType.Type;

export const AccountAliasType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
    schemaPattern_4.annotate({ identifier: "accountAliasType" }),
  ),
);

export type AccountAliasType = typeof AccountAliasType.Type;

export const AccountIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_5.annotate({ identifier: "accountIdType" }),
  ),
);

export type AccountIdType = typeof AccountIdType.Type;

export const DelegationRequestDescriptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
      schemaPattern_6.annotate({
        identifier: "delegationRequestDescriptionType",
      }),
    ),
  );

export type DelegationRequestDescriptionType =
  typeof DelegationRequestDescriptionType.Type;

export const RequestMessageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_6.annotate({ identifier: "requestMessageType" }),
  ),
);

export type RequestMessageType = typeof RequestMessageType.Type;

export const RequestorWorkflowIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(400).annotate({
      expected: "a string with at most 400 code points",
    }),
    schemaPattern_7.annotate({ identifier: "requestorWorkflowIdType" }),
  ),
);

export type RequestorWorkflowIdType = typeof RequestorWorkflowIdType.Type;

export const RedirectUrlType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
    schemaPattern_8.annotate({ identifier: "redirectUrlType" }),
  ),
);

export type RedirectUrlType = typeof RedirectUrlType.Type;

export const NotificationChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(400).annotate({
      expected: "a string with at most 400 code points",
    }),
    schemaPattern_9.annotate({ identifier: "notificationChannelType" }),
  ),
);

export type NotificationChannelType = typeof NotificationChannelType.Type;

export const ConsoleDeepLinkType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "consoleDeepLinkType",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type ConsoleDeepLinkType = typeof ConsoleDeepLinkType.Type;

export const PathType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_10.annotate({ identifier: "pathType" }),
  ),
);

export type PathType = typeof PathType.Type;

export const OpenIDConnectProviderUrlType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(255).annotate({
        identifier: "OpenIDConnectProviderUrlType",
        expected: "a string with at most 255 code points",
      }),
    ),
);

export type OpenIDConnectProviderUrlType =
  typeof OpenIDConnectProviderUrlType.Type;

export const ThumbprintType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(40).annotate({
      expected: "a string with at least 40 code points",
    }),
    Schema.isMaxCodePoints(40).annotate({
      identifier: "thumbprintType",
      expected: "a string with at most 40 code points",
    }),
  ),
);

export type ThumbprintType = typeof ThumbprintType.Type;

export const PolicyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "policyNameType" }),
  ),
);

export type PolicyNameType = typeof PolicyNameType.Type;

export const PolicyPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_11.annotate({ identifier: "policyPathType" }),
  ),
);

export type PolicyPathType = typeof PolicyPathType.Type;

export const PolicyDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(131072).annotate({
      expected: "a string with at most 131072 code points",
    }),
    schemaPattern_3.annotate({ identifier: "policyDocumentType" }),
  ),
);

export type PolicyDocumentType = typeof PolicyDocumentType.Type;

export const PolicyDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "policyDescriptionType",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type PolicyDescriptionType = typeof PolicyDescriptionType.Type;

export const RoleDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      expected: "a string with at most 1000 code points",
    }),
    schemaPattern_6.annotate({ identifier: "roleDescriptionType" }),
  ),
);

export type RoleDescriptionType = typeof RoleDescriptionType.Type;

export const SAMLMetadataDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(1000).annotate({
      expected: "a string with at least 1000 code points",
    }),
    Schema.isMaxCodePoints(10000000).annotate({
      identifier: "SAMLMetadataDocumentType",
      expected: "a string with at most 10000000 code points",
    }),
  ),
);

export type SAMLMetadataDocumentType = typeof SAMLMetadataDocumentType.Type;

export const SAMLProviderNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_12.annotate({ identifier: "SAMLProviderNameType" }),
  ),
);

export type SAMLProviderNameType = typeof SAMLProviderNameType.Type;

export const AssertionEncryptionModeType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("Required"),
      Schema.Literal("Allowed"),
    ]).annotate({ identifier: "assertionEncryptionModeType" }),
);

export type AssertionEncryptionModeType =
  typeof AssertionEncryptionModeType.Type;

export const PrivateKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16384).annotate({
      expected: "a string with at most 16384 code points",
    }),
    schemaPattern_3.annotate({ identifier: "privateKeyType" }),
  ),
);

export type PrivateKeyType = typeof PrivateKeyType.Type;

export const CustomSuffixType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "customSuffixType" }),
  ),
);

export type CustomSuffixType = typeof CustomSuffixType.Type;

export const VirtualMFADeviceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    schemaPattern_2.annotate({ identifier: "virtualMFADeviceName" }),
  ),
);

export type VirtualMFADeviceName = typeof VirtualMFADeviceName.Type;

export const SerialNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(9).annotate({
      expected: "a string with at least 9 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_14.annotate({ identifier: "serialNumberType" }),
  ),
);

export type SerialNumberType = typeof SerialNumberType.Type;

export const AccessKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "accessKeyIdType" }),
  ),
);

export type AccessKeyIdType = typeof AccessKeyIdType.Type;

export const PolicyVersionIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_16.annotate({ identifier: "policyVersionIdType" }),
  ),
);

export type PolicyVersionIdType = typeof PolicyVersionIdType.Type;

export const PublicKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "publicKeyIdType" }),
  ),
);

export type PublicKeyIdType = typeof PublicKeyIdType.Type;

export const ServerCertificateNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "serverCertificateNameType" }),
  ),
);

export type ServerCertificateNameType = typeof ServerCertificateNameType.Type;

export const DeletionTaskIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "DeletionTaskIdType",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type DeletionTaskIdType = typeof DeletionTaskIdType.Type;

export const ServiceSpecificCredentialId = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
      schemaPattern_15.annotate({ identifier: "serviceSpecificCredentialId" }),
    ),
);

export type ServiceSpecificCredentialId =
  typeof ServiceSpecificCredentialId.Type;

export const CertificateIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(24).annotate({
      expected: "a string with at least 24 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "certificateIdType" }),
  ),
);

export type CertificateIdType = typeof CertificateIdType.Type;

export const OrganizationIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(34).annotate({
      expected: "a string with at most 34 code points",
    }),
    schemaPattern_17.annotate({ identifier: "OrganizationIdType" }),
  ),
);

export type OrganizationIdType = typeof OrganizationIdType.Type;

export const FeatureType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("RootCredentialsManagement"),
    Schema.Literal("RootSessions"),
  ]).annotate({ identifier: "FeatureType" }),
);

export type FeatureType = typeof FeatureType.Type;

export const AuthenticationCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(6).annotate({
      expected: "a string with at least 6 code points",
    }),
    Schema.isMaxCodePoints(6).annotate({
      expected: "a string with at most 6 code points",
    }),
    schemaPattern_18.annotate({ identifier: "authenticationCodeType" }),
  ),
);

export type AuthenticationCodeType = typeof AuthenticationCodeType.Type;

export const ReportStateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STARTED"),
    Schema.Literal("INPROGRESS"),
    Schema.Literal("COMPLETE"),
  ]).annotate({ identifier: "ReportStateType" }),
);

export type ReportStateType = typeof ReportStateType.Type;

export const OrganizationsEntityPathType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(19).annotate({
        expected: "a string with at least 19 code points",
      }),
      Schema.isMaxCodePoints(427).annotate({
        expected: "a string with at most 427 code points",
      }),
      schemaPattern_19.annotate({ identifier: "organizationsEntityPathType" }),
    ),
);

export type OrganizationsEntityPathType =
  typeof OrganizationsEntityPathType.Type;

export const OrganizationsPolicyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_20.annotate({ identifier: "organizationsPolicyIdType" }),
  ),
);

export type OrganizationsPolicyIdType = typeof OrganizationsPolicyIdType.Type;

export const JobIDType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
    Schema.isMaxCodePoints(36).annotate({
      identifier: "jobIDType",
      expected: "a string with at most 36 code points",
    }),
  ),
);

export type JobIDType = typeof JobIDType.Type;

export const AccessAdvisorUsageGranularityType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union([
      Schema.Literal("SERVICE_LEVEL"),
      Schema.Literal("ACTION_LEVEL"),
    ]).annotate({ identifier: "AccessAdvisorUsageGranularityType" }),
  );

export type AccessAdvisorUsageGranularityType =
  typeof AccessAdvisorUsageGranularityType.Type;

export const AccessKeyLastUsed = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LastUsedDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceName: Schema.String,
    Region: Schema.String,
  }).annotate({ identifier: "AccessKeyLastUsed" }),
);

export type AccessKeyLastUsed = typeof AccessKeyLastUsed.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("User"),
    Schema.Literal("Role"),
    Schema.Literal("Group"),
    Schema.Literal("LocalManagedPolicy"),
    Schema.Literal("AWSManagedPolicy"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const MarkerType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(320).annotate({
      expected: "a string with at most 320 code points",
    }),
    schemaPattern_21.annotate({ identifier: "markerType" }),
  ),
);

export type MarkerType = typeof MarkerType.Type;

export const PasswordPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      MinimumPasswordLength: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(6).annotate({
            expected: "a value greater than or equal to 6",
          }),
          Schema.isLessThanOrEqualTo(128).annotate({
            expected: "a value less than or equal to 128",
          }),
        ),
      ),
      RequireSymbols: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      RequireNumbers: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      RequireUppercaseCharacters: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      RequireLowercaseCharacters: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      AllowUsersToChangePassword: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      ExpirePasswords: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      MaxPasswordAge: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1095).annotate({
            expected: "a value less than or equal to 1095",
          }),
        ),
      ),
      PasswordReusePrevention: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(24).annotate({
            expected: "a value less than or equal to 24",
          }),
        ),
      ),
      HardExpiry: Schema.optionalKey(Schema.Boolean),
    }).annotate({ identifier: "PasswordPolicy" }),
  ),
);

export type PasswordPolicy = typeof PasswordPolicy.Type;

export const SummaryMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("Users"),
        Schema.Literal("UsersQuota"),
        Schema.Literal("Groups"),
        Schema.Literal("GroupsQuota"),
        Schema.Literal("ServerCertificates"),
        Schema.Literal("ServerCertificatesQuota"),
        Schema.Literal("UserPolicySizeQuota"),
        Schema.Literal("GroupPolicySizeQuota"),
        Schema.Literal("GroupsPerUserQuota"),
        Schema.Literal("SigningCertificatesPerUserQuota"),
        Schema.Literal("AccessKeysPerUserQuota"),
        Schema.Literal("MFADevices"),
        Schema.Literal("MFADevicesInUse"),
        Schema.Literal("AccountMFAEnabled"),
        Schema.Literal("AccountAccessKeysPresent"),
        Schema.Literal("AccountPasswordPresent"),
        Schema.Literal("AccountSigningCertificatesPresent"),
        Schema.Literal("AttachedPoliciesPerGroupQuota"),
        Schema.Literal("AttachedPoliciesPerRoleQuota"),
        Schema.Literal("AttachedPoliciesPerUserQuota"),
        Schema.Literal("Policies"),
        Schema.Literal("PoliciesQuota"),
        Schema.Literal("PolicySizeQuota"),
        Schema.Literal("PolicyVersionsInUse"),
        Schema.Literal("PolicyVersionsInUseQuota"),
        Schema.Literal("VersionsPerPolicyQuota"),
        Schema.Literal("GlobalEndpointTokenVersion"),
        Schema.Literal("AssumeRolePolicySizeQuota"),
        Schema.Literal("InstanceProfiles"),
        Schema.Literal("InstanceProfilesQuota"),
        Schema.Literal("Providers"),
        Schema.Literal("RolePolicySizeQuota"),
        Schema.Literal("Roles"),
        Schema.Literal("RolesQuota"),
      ]),
    ).annotate({
      identifier: "summaryMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SummaryMapType = typeof SummaryMapType.Type;

export const ContextKeyNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ContextKeyNameType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ContextKeyNameType = typeof ContextKeyNameType.Type;

export const ReportFormatType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("text/csv").annotate({ identifier: "ReportFormatType" }),
);

export type ReportFormatType = typeof ReportFormatType.Type;

export const PermissionCheckStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("COMPLETE"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "permissionCheckStatusType" }),
);

export type PermissionCheckStatusType = typeof PermissionCheckStatusType.Type;

export const PermissionCheckResultType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ALLOWED"),
    Schema.Literal("DENIED"),
    Schema.Literal("UNSURE"),
  ]).annotate({ identifier: "permissionCheckResultType" }),
);

export type PermissionCheckResultType = typeof PermissionCheckResultType.Type;

export const LocaleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(2).annotate({
      expected: "a string with at least 2 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      identifier: "localeType",
      expected: "a string with at most 12 code points",
    }),
  ),
);

export type LocaleType = typeof LocaleType.Type;

export const SummaryContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(10000).annotate({
      identifier: "summaryContentType",
      expected: "a string with at most 10000 code points",
    }),
  ),
);

export type SummaryContentType = typeof SummaryContentType.Type;

export const SummaryStateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AVAILABLE"),
    Schema.Literal("NOT_AVAILABLE"),
    Schema.Literal("NOT_SUPPORTED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "summaryStateType" }),
);

export type SummaryStateType = typeof SummaryStateType.Type;

export const SortKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SERVICE_NAMESPACE_ASCENDING"),
    Schema.Literal("SERVICE_NAMESPACE_DESCENDING"),
    Schema.Literal("LAST_AUTHENTICATED_TIME_ASCENDING"),
    Schema.Literal("LAST_AUTHENTICATED_TIME_DESCENDING"),
  ]).annotate({ identifier: "sortKeyType" }),
);

export type SortKeyType = typeof SortKeyType.Type;

export const JobStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "jobStatusType" }),
);

export type JobStatusType = typeof JobStatusType.Type;

export const ErrorDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
    Code: Schema.String,
  }).annotate({ identifier: "ErrorDetails" }),
);

export type ErrorDetails = typeof ErrorDetails.Type;

export const PrivateKeyIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(22).annotate({
      expected: "a string with at least 22 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_23.annotate({ identifier: "privateKeyIdType" }),
  ),
);

export type PrivateKeyIdType = typeof PrivateKeyIdType.Type;

export const EncodingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("SSH"), Schema.Literal("PEM")]).annotate({
    identifier: "encodingType",
  }),
);

export type EncodingType = typeof EncodingType.Type;

export const ServiceNamespaceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_24.annotate({ identifier: "serviceNamespaceType" }),
  ),
);

export type ServiceNamespaceType = typeof ServiceNamespaceType.Type;

export const DeletionTaskStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("SUCCEEDED"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("NOT_STARTED"),
  ]).annotate({ identifier: "DeletionTaskStatusType" }),
);

export type DeletionTaskStatusType = typeof DeletionTaskStatusType.Type;

export const OwnerIdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_25.annotate({ identifier: "ownerIdType" }),
  ),
);

export type OwnerIdType = typeof OwnerIdType.Type;

export const PolicyUsageType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PermissionsPolicy"),
    Schema.Literal("PermissionsBoundary"),
  ]).annotate({ identifier: "PolicyUsageType" }),
);

export type PolicyUsageType = typeof PolicyUsageType.Type;

export const PathPrefixType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_26.annotate({ identifier: "pathPrefixType" }),
  ),
);

export type PathPrefixType = typeof PathPrefixType.Type;

export const PolicyScopeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("All"),
    Schema.Literal("AWS"),
    Schema.Literal("Local"),
  ]).annotate({ identifier: "policyScopeType" }),
);

export type PolicyScopeType = typeof PolicyScopeType.Type;

export const AssignmentStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Assigned"),
    Schema.Literal("Unassigned"),
    Schema.Literal("Any"),
  ]).annotate({ identifier: "assignmentStatusType" }),
);

export type AssignmentStatusType = typeof AssignmentStatusType.Type;

export const NotesType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(500).annotate({
      expected: "a string with at most 500 code points",
    }),
    schemaPattern_6.annotate({ identifier: "notesType" }),
  ),
);

export type NotesType = typeof NotesType.Type;

export const GlobalEndpointTokenVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("v1Token"), Schema.Literal("v2Token")]).annotate(
    { identifier: "globalEndpointTokenVersion" },
  ),
);

export type GlobalEndpointTokenVersion = typeof GlobalEndpointTokenVersion.Type;

export const ActionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ActionNameType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ActionNameType = typeof ActionNameType.Type;

export const ResourceNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "ResourceNameType",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type ResourceNameType = typeof ResourceNameType.Type;

export const ResourceHandlingOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "ResourceHandlingOptionType",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type ResourceHandlingOptionType = typeof ResourceHandlingOptionType.Type;

export const TagKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_27.annotate({ identifier: "tagKeyType" }),
  ),
);

export type TagKeyType = typeof TagKeyType.Type;

export const StatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Active"),
    Schema.Literal("Inactive"),
    Schema.Literal("Expired"),
  ]).annotate({ identifier: "statusType" }),
);

export type StatusType = typeof StatusType.Type;

export const PublicKeyMaterialType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16384).annotate({
      expected: "a string with at most 16384 code points",
    }),
    schemaPattern_3.annotate({ identifier: "publicKeyMaterialType" }),
  ),
);

export type PublicKeyMaterialType = typeof PublicKeyMaterialType.Type;

export const CertificateBodyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(16384).annotate({
      expected: "a string with at most 16384 code points",
    }),
    schemaPattern_3.annotate({ identifier: "certificateBodyType" }),
  ),
);

export type CertificateBodyType = typeof CertificateBodyType.Type;

export const CertificateChainType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2097152).annotate({
      expected: "a string with at most 2097152 code points",
    }),
    schemaPattern_3.annotate({ identifier: "certificateChainType" }),
  ),
);

export type CertificateChainType = typeof CertificateChainType.Type;

export const ReplacementValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Values: awsXmlList(
      Schema.Array(Schema.String).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
      "member",
      true,
    ),
  }).annotate({ identifier: "ReplacementValueEntry" }),
);

export type ReplacementValueEntry = typeof ReplacementValueEntry.Type;

export const IdType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(16).annotate({
      expected: "a string with at least 16 code points",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_15.annotate({ identifier: "idType" }),
  ),
);

export type IdType = typeof IdType.Type;

export const RoleLastUsed = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      LastUsedDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Region: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "RoleLastUsed" }),
  ),
);

export type RoleLastUsed = typeof RoleLastUsed.Type;

export const TagValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_28.annotate({ identifier: "tagValueType" }),
  ),
);

export type TagValueType = typeof TagValueType.Type;

export const ServiceCredentialAlias = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(200).annotate({
      expected: "a string with at most 200 code points",
    }),
    schemaPattern_2.annotate({ identifier: "serviceCredentialAlias" }),
  ),
);

export type ServiceCredentialAlias = typeof ServiceCredentialAlias.Type;

export const AccountPropertyValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "accountPropertyValueType",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type AccountPropertyValueType = typeof AccountPropertyValueType.Type;

export const StateType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("UNASSIGNED"),
    Schema.Literal("ASSIGNED"),
    Schema.Literal("PENDING_APPROVAL"),
    Schema.Literal("FINALIZED"),
    Schema.Literal("ACCEPTED"),
    Schema.Literal("REJECTED"),
    Schema.Literal("EXPIRED"),
  ]).annotate({ identifier: "stateType" }),
);

export type StateType = typeof StateType.Type;

export const RequestorNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(30).annotate({
      expected: "a string with at most 30 code points",
    }),
    schemaPattern_6.annotate({ identifier: "requestorNameType" }),
  ),
);

export type RequestorNameType = typeof RequestorNameType.Type;

export const CertificationValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
    schemaPattern_21.annotate({ identifier: "CertificationValueType" }),
  ),
);

export type CertificationValueType = typeof CertificationValueType.Type;

export const RoleTemplateNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_29.annotate({ identifier: "roleTemplateNameType" }),
  ),
);

export type RoleTemplateNameType = typeof RoleTemplateNameType.Type;

export const RoleTemplateDescriptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_6.annotate({ identifier: "roleTemplateDescriptionType" }),
    ),
);

export type RoleTemplateDescriptionType =
  typeof RoleTemplateDescriptionType.Type;

export const ManagedByTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("Service").annotate({ identifier: "managedByTypeType" }),
);

export type ManagedByTypeType = typeof ManagedByTypeType.Type;

export const ManagedByValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "managedByValueType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ManagedByValueType = typeof ManagedByValueType.Type;

export const RoleNamePatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "roleNamePatternType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type RoleNamePatternType = typeof RoleNamePatternType.Type;

export const RolePathPatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_30.annotate({ identifier: "rolePathPatternType" }),
  ),
);

export type RolePathPatternType = typeof RolePathPatternType.Type;

export const RoleDescriptionPatternType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "roleDescriptionPatternType",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type RoleDescriptionPatternType = typeof RoleDescriptionPatternType.Type;

export const PublicKeyFingerprintType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(48).annotate({
      expected: "a string with at least 48 code points",
    }),
    Schema.isMaxCodePoints(48).annotate({
      expected: "a string with at most 48 code points",
    }),
    schemaPattern_31.annotate({ identifier: "publicKeyFingerprintType" }),
  ),
);

export type PublicKeyFingerprintType = typeof PublicKeyFingerprintType.Type;

export const ReasonType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "ReasonType",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type ReasonType = typeof ReasonType.Type;

export const ContextKeyTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("string"),
    Schema.Literal("stringList"),
    Schema.Literal("numeric"),
    Schema.Literal("numericList"),
    Schema.Literal("boolean"),
    Schema.Literal("booleanList"),
    Schema.Literal("ip"),
    Schema.Literal("ipList"),
    Schema.Literal("binary"),
    Schema.Literal("binaryList"),
    Schema.Literal("date"),
    Schema.Literal("dateList"),
  ]).annotate({ identifier: "ContextKeyTypeEnum" }),
);

export type ContextKeyTypeEnum = typeof ContextKeyTypeEnum.Type;

export const PolicyEvaluationDecisionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("allowed"),
      Schema.Literal("explicitDeny"),
      Schema.Literal("implicitDeny"),
    ]).annotate({ identifier: "PolicyEvaluationDecisionType" }),
);

export type PolicyEvaluationDecisionType =
  typeof PolicyEvaluationDecisionType.Type;

export const OrganizationsDecisionDetail = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        AllowedByOrganizations: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "OrganizationsDecisionDetail" }),
    ),
);

export type OrganizationsDecisionDetail =
  typeof OrganizationsDecisionDetail.Type;

export const PermissionsBoundaryDecisionDetail =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AllowedByPermissionsBoundary: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }).annotate({ identifier: "PermissionsBoundaryDecisionDetail" }),
    ),
  );

export type PermissionsBoundaryDecisionDetail =
  typeof PermissionsBoundaryDecisionDetail.Type;

export const PolicyIdentifierPolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("inline"),
    Schema.Literal("aws-managed"),
    Schema.Literal("user-managed"),
    Schema.Literal("permission-boundary"),
    Schema.Literal("scp"),
    Schema.Literal("rcp"),
  ]).annotate({ identifier: "PolicyIdentifierPolicyType" }),
);

export type PolicyIdentifierPolicyType = typeof PolicyIdentifierPolicyType.Type;

export const PermissionsBoundaryAttachmentType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Literal("PermissionsBoundaryPolicy").annotate({
      identifier: "PermissionsBoundaryAttachmentType",
    }),
  );

export type PermissionsBoundaryAttachmentType =
  typeof PermissionsBoundaryAttachmentType.Type;

export const PolicyParameterNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(5).annotate({
      expected: "a string with at least 5 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_32.annotate({ identifier: "policyParameterNameType" }),
  ),
);

export type PolicyParameterNameType = typeof PolicyParameterNameType.Type;

export const PolicyParameterValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_32.annotate({ identifier: "policyParameterValueType" }),
  ),
);

export type PolicyParameterValueType = typeof PolicyParameterValueType.Type;

export const PolicyParameterTypeEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("string"),
    Schema.Literal("stringList"),
  ]).annotate({ identifier: "PolicyParameterTypeEnum" }),
);

export type PolicyParameterTypeEnum = typeof PolicyParameterTypeEnum.Type;

export const ParameterNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "parameterNameType",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ParameterNameType = typeof ParameterNameType.Type;

export const ParameterTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("String"),
    Schema.Literal("StringList"),
    Schema.Literal("Number"),
    Schema.Literal("NumberList"),
    Schema.Literal("Arn"),
    Schema.Literal("ArnList"),
  ]).annotate({ identifier: "parameterTypeType" }),
);

export type ParameterTypeType = typeof ParameterTypeType.Type;

export const ParameterSubTypeType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "parameterSubTypeType",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ParameterSubTypeType = typeof ParameterSubTypeType.Type;

export const ParameterDescriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1000).annotate({
      identifier: "parameterDescriptionType",
      expected: "a string with at most 1000 code points",
    }),
  ),
);

export type ParameterDescriptionType = typeof ParameterDescriptionType.Type;

export const ParameterDefaultValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "parameterDefaultValueType",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ParameterDefaultValueType = typeof ParameterDefaultValueType.Type;

export const TagTemplateKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_33.annotate({ identifier: "tagTemplateKeyType" }),
  ),
);

export type TagTemplateKeyType = typeof TagTemplateKeyType.Type;

export const TagTemplateValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_34.annotate({ identifier: "tagTemplateValueType" }),
  ),
);

export type TagTemplateValueType = typeof TagTemplateValueType.Type;

export const PolicyOwnerEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("USER"),
    Schema.Literal("ROLE"),
    Schema.Literal("GROUP"),
  ]).annotate({ identifier: "policyOwnerEntityType" }),
);

export type PolicyOwnerEntityType = typeof PolicyOwnerEntityType.Type;

export const RegionNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "RegionNameType",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type RegionNameType = typeof RegionNameType.Type;

export const PolicyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("INLINE"), Schema.Literal("MANAGED")]).annotate({
    identifier: "policyType",
  }),
);

export type PolicyType = typeof PolicyType.Type;

export const EntityNameType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "entityNameType" }),
  ),
);

export type EntityNameType = typeof EntityNameType.Type;

export const PolicySourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("user"),
    Schema.Literal("group"),
    Schema.Literal("role"),
    Schema.Literal("aws-managed"),
    Schema.Literal("user-managed"),
    Schema.Literal("resource"),
    Schema.Literal("none"),
  ]).annotate({ identifier: "PolicySourceType" }),
);

export type PolicySourceType = typeof PolicySourceType.Type;

export const Position = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Line: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Column: Schema.optionalKey(
        Schema.Number.annotate({ default: 0 }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }).annotate({ identifier: "Position" }),
  ),
);

export type Position = typeof Position.Type;

export const AttachmentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("user"),
    Schema.Literal("group"),
    Schema.Literal("role"),
  ]).annotate({ identifier: "AttachmentType" }),
);

export type AttachmentType = typeof AttachmentType.Type;

export const AttachmentName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_2.annotate({ identifier: "AttachmentName" }),
  ),
);

export type AttachmentName = typeof AttachmentName.Type;

export const AcceptDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    Schema.Struct({
      DelegationRequestId: DelegationRequestIdType,
      DelegationPermissionCheck: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type GetDelegationRequestRequest =
  typeof GetDelegationRequestRequest.Type;

export const SendDelegationTokenRequest = AcceptDelegationRequestRequest;

export type SendDelegationTokenRequest = typeof SendDelegationTokenRequest.Type;

export const DeleteOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OpenIDConnectProviderArn: ArnType,
    }),
  );

export type DeleteOpenIDConnectProviderRequest =
  typeof DeleteOpenIDConnectProviderRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyArn: ArnType,
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeleteSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SAMLProviderArn: ArnType,
  }),
);

export type DeleteSAMLProviderRequest = typeof DeleteSAMLProviderRequest.Type;

export const GetOpenIDConnectProviderRequest =
  DeleteOpenIDConnectProviderRequest;

export type GetOpenIDConnectProviderRequest =
  typeof GetOpenIDConnectProviderRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetRoleTemplateVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TemplateArn: ArnType,
      MinorVersion: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type GetRoleTemplateVersionRequest =
  typeof GetRoleTemplateVersionRequest.Type;

export const GetSAMLProviderRequest = DeleteSAMLProviderRequest;

export type GetSAMLProviderRequest = typeof GetSAMLProviderRequest.Type;

export const UpdateSAMLProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SAMLProviderArn: Schema.optionalKey(ArnType),
    }),
  ),
);

export type UpdateSAMLProviderResponse = typeof UpdateSAMLProviderResponse.Type;

export const OpenIDConnectProviderListEntry = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Arn: Schema.optionalKey(ArnType),
      }).annotate({ identifier: "OpenIDConnectProviderListEntry" }),
    ),
);

export type OpenIDConnectProviderListEntry =
  typeof OpenIDConnectProviderListEntry.Type;

export const SAMLProviderListEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Arn: Schema.optionalKey(ArnType),
      ValidUntil: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "SAMLProviderListEntry" }),
  ),
);

export type SAMLProviderListEntry = typeof SAMLProviderListEntry.Type;

export const SourceRoleTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TemplateArn: ArnType,
    TemplateMinorVersion: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  }).annotate({ identifier: "SourceRoleTemplate" }),
);

export type SourceRoleTemplate = typeof SourceRoleTemplate.Type;

export const TrackedActionLastAccessed = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ActionName: Schema.optionalKey(Schema.String),
      LastAccessedEntity: Schema.optionalKey(ArnType),
      LastAccessedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      LastAccessedRegion: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "TrackedActionLastAccessed" }),
  ),
);

export type TrackedActionLastAccessed = typeof TrackedActionLastAccessed.Type;

export const AddClientIDToOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      InstanceProfileName: InstanceProfileNameType,
    }),
);

export type DeleteInstanceProfileRequest =
  typeof DeleteInstanceProfileRequest.Type;

export const GetInstanceProfileRequest = DeleteInstanceProfileRequest;

export type GetInstanceProfileRequest = typeof GetInstanceProfileRequest.Type;

export const AddRoleToInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceProfileName: InstanceProfileNameType,
      RoleName: RoleNameType,
    }),
);

export type AddRoleToInstanceProfileRequest =
  typeof AddRoleToInstanceProfileRequest.Type;

export const AttachRolePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleName: RoleNameType,
    PolicyArn: ArnType,
  }),
);

export type AttachRolePolicyRequest = typeof AttachRolePolicyRequest.Type;

export const DeleteRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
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
  Schema.Struct({
    GroupName: GroupNameType,
    PolicyArn: ArnType,
  }),
);

export type AttachGroupPolicyRequest = typeof AttachGroupPolicyRequest.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DetachGroupPolicyRequest = AttachGroupPolicyRequest;

export type DetachGroupPolicyRequest = typeof DetachGroupPolicyRequest.Type;

export const AddUserToGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    UserName: ExistingUserNameType,
  }),
);

export type AddUserToGroupRequest = typeof AddUserToGroupRequest.Type;

export const CreateAccessKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UserName: Schema.optionalKey(ExistingUserNameType),
    }),
  ),
);

export type CreateAccessKeyRequest = typeof CreateAccessKeyRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: ExistingUserNameType,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const GetUserRequest = CreateAccessKeyRequest;

export type GetUserRequest = typeof GetUserRequest.Type;

export const RemoveUserFromGroupRequest = AddUserToGroupRequest;

export type RemoveUserFromGroupRequest = typeof RemoveUserFromGroupRequest.Type;

export const AttachUserPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    PolicyArn: ArnType,
  }),
);

export type AttachUserPolicyRequest = typeof AttachUserPolicyRequest.Type;

export const CreateServiceSpecificCredentialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserName: UserNameType,
      ServiceName: Schema.String,
      CredentialAgeDays: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(36600).annotate({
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
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
    }),
  ),
);

export type DeleteLoginProfileRequest = typeof DeleteLoginProfileRequest.Type;

export const DeleteUserPermissionsBoundaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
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
    Schema.Struct({
      UserName: UserNameType,
      PermissionsBoundary: ArnType,
    }),
  );

export type PutUserPermissionsBoundaryRequest =
  typeof PutUserPermissionsBoundaryRequest.Type;

export const LoginProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    PasswordResetRequired: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "LoginProfile" }),
);

export type LoginProfile = typeof LoginProfile.Type;

export const ChangePasswordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    OldPassword: PasswordType,
    NewPassword: PasswordType,
  }),
);

export type ChangePasswordRequest = typeof ChangePasswordRequest.Type;

export const CreateLoginProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
      Password: Schema.optionalKey(PasswordType),
      PasswordResetRequired: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
  ),
);

export type CreateLoginProfileRequest = typeof CreateLoginProfileRequest.Type;

export const UpdateLoginProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    Password: Schema.optionalKey(PasswordType),
    PasswordResetRequired: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateLoginProfileRequest = typeof UpdateLoginProfileRequest.Type;

export const CreateAccountAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountAlias: AccountAliasType,
  }),
);

export type CreateAccountAliasRequest = typeof CreateAccountAliasRequest.Type;

export const DeleteAccountAliasRequest = CreateAccountAliasRequest;

export type DeleteAccountAliasRequest = typeof DeleteAccountAliasRequest.Type;

export const ListAccountAliasesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccountAliases: awsXmlList(Schema.Array(AccountAliasType), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListAccountAliasesResponse = typeof ListAccountAliasesResponse.Type;

export const CreateDelegationRequestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ConsoleDeepLink: Schema.optionalKey(ConsoleDeepLinkType),
        DelegationRequestId: Schema.optionalKey(DelegationRequestIdType),
      }),
    ),
);

export type CreateDelegationRequestResponse =
  typeof CreateDelegationRequestResponse.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: Schema.optionalKey(PathType),
    GroupName: GroupNameType,
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

export const UpdateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    NewPath: Schema.optionalKey(PathType),
    NewGroupName: Schema.optionalKey(GroupNameType),
  }),
);

export type UpdateGroupRequest = typeof UpdateGroupRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: ExistingUserNameType,
    NewPath: Schema.optionalKey(PathType),
    NewUserName: Schema.optionalKey(UserNameType),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const UpdateOpenIDConnectProviderThumbprintRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OpenIDConnectProviderArn: ArnType,
      ThumbprintList: awsXmlList(Schema.Array(ThumbprintType), "member", true),
    }),
  );

export type UpdateOpenIDConnectProviderThumbprintRequest =
  typeof UpdateOpenIDConnectProviderThumbprintRequest.Type;

export const DeleteGroupPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    PolicyName: PolicyNameType,
  }),
);

export type DeleteGroupPolicyRequest = typeof DeleteGroupPolicyRequest.Type;

export const DeleteRolePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleName: RoleNameType,
    PolicyName: PolicyNameType,
  }),
);

export type DeleteRolePolicyRequest = typeof DeleteRolePolicyRequest.Type;

export const DeleteUserPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
  Schema.Struct({
    PolicyNames: awsXmlList(Schema.Array(PolicyNameType), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListGroupPoliciesResponse = typeof ListGroupPoliciesResponse.Type;

export const ListRolePoliciesResponse = ListGroupPoliciesResponse;

export type ListRolePoliciesResponse = typeof ListRolePoliciesResponse.Type;

export const ListUserPoliciesResponse = ListGroupPoliciesResponse;

export type ListUserPoliciesResponse = typeof ListUserPoliciesResponse.Type;

export const AttachedPolicy = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PolicyName: Schema.optionalKey(PolicyNameType),
      PolicyArn: Schema.optionalKey(ArnType),
    }).annotate({ identifier: "AttachedPolicy" }),
  ),
);

export type AttachedPolicy = typeof AttachedPolicy.Type;

export const CreatePolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyArn: ArnType,
    PolicyDocument: PolicyDocumentType,
    SetAsDefault: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }),
);

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequest.Type;

export const GetContextKeysForCustomPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PolicyInputList: awsXmlList(
        Schema.Array(PolicyDocumentType),
        "member",
        true,
      ),
    }),
  );

export type GetContextKeysForCustomPolicyRequest =
  typeof GetContextKeysForCustomPolicyRequest.Type;

export const GetContextKeysForPrincipalPolicyRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PolicySourceArn: ArnType,
      PolicyInputList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDocumentType), "member", true),
      ),
    }),
  );

export type GetContextKeysForPrincipalPolicyRequest =
  typeof GetContextKeysForPrincipalPolicyRequest.Type;

export const GetGroupPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }),
);

export type GetGroupPolicyResponse = typeof GetGroupPolicyResponse.Type;

export const GetRolePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleName: RoleNameType,
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }),
);

export type GetRolePolicyResponse = typeof GetRolePolicyResponse.Type;

export const GetUserPolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: ExistingUserNameType,
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }),
);

export type GetUserPolicyResponse = typeof GetUserPolicyResponse.Type;

export const PutGroupPolicyRequest = GetGroupPolicyResponse;

export type PutGroupPolicyRequest = typeof PutGroupPolicyRequest.Type;

export const PutRolePolicyRequest = GetRolePolicyResponse;

export type PutRolePolicyRequest = typeof PutRolePolicyRequest.Type;

export const PutUserPolicyRequest = GetUserPolicyResponse;

export type PutUserPolicyRequest = typeof PutUserPolicyRequest.Type;

export const UpdateAssumeRolePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RoleName: RoleNameType,
      PolicyDocument: PolicyDocumentType,
    }),
);

export type UpdateAssumeRolePolicyRequest =
  typeof UpdateAssumeRolePolicyRequest.Type;

export const OrderedOrganizationPolicyType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ServiceControlPolicyInputList: Schema.optionalKey(
          awsXmlList(Schema.Array(PolicyDocumentType), "member", true),
        ),
      }).annotate({ identifier: "OrderedOrganizationPolicyType" }),
    ),
);

export type OrderedOrganizationPolicyType =
  typeof OrderedOrganizationPolicyType.Type;

export const PolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PolicyName: Schema.optionalKey(PolicyNameType),
      PolicyDocument: Schema.optionalKey(PolicyDocumentType),
    }).annotate({ identifier: "PolicyDetail" }),
  ),
);

export type PolicyDetail = typeof PolicyDetail.Type;

export const InlinePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyName: PolicyNameType,
    PolicyDocument: PolicyDocumentType,
  }).annotate({ identifier: "InlinePolicy" }),
);

export type InlinePolicy = typeof InlinePolicy.Type;

export const UpdateRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleName: RoleNameType,
    Description: Schema.optionalKey(RoleDescriptionType),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
  }),
);

export type UpdateRoleRequest = typeof UpdateRoleRequest.Type;

export const UpdateRoleDescriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RoleName: RoleNameType,
      Description: RoleDescriptionType,
    }),
);

export type UpdateRoleDescriptionRequest =
  typeof UpdateRoleDescriptionRequest.Type;

export const CreateServiceLinkedRoleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AWSServiceName: GroupNameType,
      Description: Schema.optionalKey(RoleDescriptionType),
      CustomSuffix: Schema.optionalKey(CustomSuffixType),
    }),
);

export type CreateServiceLinkedRoleRequest =
  typeof CreateServiceLinkedRoleRequest.Type;

export const DeactivateMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: Schema.optionalKey(ExistingUserNameType),
    SerialNumber: SerialNumberType,
  }),
);

export type DeactivateMFADeviceRequest = typeof DeactivateMFADeviceRequest.Type;

export const DeleteVirtualMFADeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      SerialNumber: SerialNumberType,
    }),
);

export type DeleteVirtualMFADeviceRequest =
  typeof DeleteVirtualMFADeviceRequest.Type;

export const GetMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SerialNumber: SerialNumberType,
    UserName: Schema.optionalKey(UserNameType),
  }),
);

export type GetMFADeviceRequest = typeof GetMFADeviceRequest.Type;

export const MFADevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SerialNumber: SerialNumberType,
    EnableDate: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "MFADevice" }),
);

export type MFADevice = typeof MFADevice.Type;

export const DeleteAccessKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: Schema.optionalKey(ExistingUserNameType),
    AccessKeyId: AccessKeyIdType,
  }),
);

export type DeleteAccessKeyRequest = typeof DeleteAccessKeyRequest.Type;

export const GetAccessKeyLastUsedRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      AccessKeyId: AccessKeyIdType,
    }),
);

export type GetAccessKeyLastUsedRequest =
  typeof GetAccessKeyLastUsedRequest.Type;

export const DeletePolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    Schema.Struct({
      Document: Schema.optionalKey(PolicyDocumentType),
      VersionId: Schema.optionalKey(PolicyVersionIdType),
      IsDefaultVersion: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "PolicyVersion" }),
  ),
);

export type PolicyVersion = typeof PolicyVersion.Type;

export const DeleteSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
  }),
);

export type DeleteSSHPublicKeyRequest = typeof DeleteSSHPublicKeyRequest.Type;

export const DeleteServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    Schema.Struct({
      ServerCertificateName: ServerCertificateNameType,
      NewPath: Schema.optionalKey(PathType),
      NewServerCertificateName: Schema.optionalKey(ServerCertificateNameType),
    }),
);

export type UpdateServerCertificateRequest =
  typeof UpdateServerCertificateRequest.Type;

export const DeleteServiceLinkedRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DeletionTaskId: DeletionTaskIdType,
    }),
);

export type DeleteServiceLinkedRoleResponse =
  typeof DeleteServiceLinkedRoleResponse.Type;

export const GetServiceLinkedRoleDeletionStatusRequest =
  DeleteServiceLinkedRoleResponse;

export type GetServiceLinkedRoleDeletionStatusRequest =
  typeof GetServiceLinkedRoleDeletionStatusRequest.Type;

export const DeleteServiceSpecificCredentialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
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
    Schema.Struct({
      UserName: Schema.optionalKey(ExistingUserNameType),
      CertificateId: CertificateIdType,
    }),
);

export type DeleteSigningCertificateRequest =
  typeof DeleteSigningCertificateRequest.Type;

export const DisableOrganizationsRootCredentialsManagementResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OrganizationId: Schema.optionalKey(OrganizationIdType),
        EnabledFeatures: Schema.optionalKey(
          awsXmlList(Schema.Array(FeatureType), "member", true),
        ),
      }),
    ),
  );

export type DisableOrganizationsRootCredentialsManagementResponse =
  typeof DisableOrganizationsRootCredentialsManagementResponse.Type;

export const DisableOrganizationsRootSessionsResponse =
  DisableOrganizationsRootCredentialsManagementResponse;

export type DisableOrganizationsRootSessionsResponse =
  typeof DisableOrganizationsRootSessionsResponse.Type;

export const EnableOrganizationsRootCredentialsManagementResponse =
  DisableOrganizationsRootCredentialsManagementResponse;

export type EnableOrganizationsRootCredentialsManagementResponse =
  typeof EnableOrganizationsRootCredentialsManagementResponse.Type;

export const EnableOrganizationsRootSessionsResponse =
  DisableOrganizationsRootCredentialsManagementResponse;

export type EnableOrganizationsRootSessionsResponse =
  typeof EnableOrganizationsRootSessionsResponse.Type;

export const ListOrganizationsFeaturesResponse =
  DisableOrganizationsRootCredentialsManagementResponse;

export type ListOrganizationsFeaturesResponse =
  typeof ListOrganizationsFeaturesResponse.Type;

export const EnableMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
      Schema.Struct({
        State: Schema.optionalKey(ReportStateType),
        Description: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GenerateCredentialReportResponse =
  typeof GenerateCredentialReportResponse.Type;

export const GenerateOrganizationsAccessReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EntityPath: OrganizationsEntityPathType,
      OrganizationsPolicyId: Schema.optionalKey(OrganizationsPolicyIdType),
    }),
  );

export type GenerateOrganizationsAccessReportRequest =
  typeof GenerateOrganizationsAccessReportRequest.Type;

export const GenerateOrganizationsAccessReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        JobId: Schema.optionalKey(JobIDType),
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
    Schema.Struct({
      Arn: ArnType,
      Granularity: Schema.optionalKey(AccessAdvisorUsageGranularityType),
    }),
  );

export type GenerateServiceLastAccessedDetailsRequest =
  typeof GenerateServiceLastAccessedDetailsRequest.Type;

export const GetAccessKeyLastUsedResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        UserName: Schema.optionalKey(ExistingUserNameType),
        AccessKeyLastUsed: Schema.optionalKey(AccessKeyLastUsed),
      }),
    ),
);

export type GetAccessKeyLastUsedResponse =
  typeof GetAccessKeyLastUsedResponse.Type;

export const GetAccountAuthorizationDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Filter: Schema.optionalKey(
          awsXmlList(Schema.Array(EntityType), "member", true),
        ),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
        Marker: Schema.optionalKey(MarkerType),
      }),
    ),
  );

export type GetAccountAuthorizationDetailsRequest =
  typeof GetAccountAuthorizationDetailsRequest.Type;

export const GetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: GroupNameType,
    Marker: Schema.optionalKey(MarkerType),
    MaxItems: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const GetServiceLastAccessedDetailsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      JobId: JobIDType,
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(MarkerType),
    }),
  );

export type GetServiceLastAccessedDetailsRequest =
  typeof GetServiceLastAccessedDetailsRequest.Type;

export const ListAccessKeysRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UserName: Schema.optionalKey(ExistingUserNameType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      GroupName: GroupNameType,
      PathPrefix: Schema.optionalKey(PolicyPathType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      RoleName: RoleNameType,
      PathPrefix: Schema.optionalKey(PolicyPathType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      UserName: UserNameType,
      PathPrefix: Schema.optionalKey(PolicyPathType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
  Schema.Struct({
    UserName: ExistingUserNameType,
    Marker: Schema.optionalKey(MarkerType),
    MaxItems: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
    ),
  }),
);

export type ListGroupsForUserRequest = typeof ListGroupsForUserRequest.Type;

export const ListInstanceProfileTagsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceProfileName: InstanceProfileNameType,
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      RoleName: RoleNameType,
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListInstanceProfilesForRoleRequest =
  typeof ListInstanceProfilesForRoleRequest.Type;

export const ListMFADeviceTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SerialNumber: SerialNumberType,
    Marker: Schema.optionalKey(MarkerType),
    MaxItems: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      OpenIDConnectProviderArn: ArnType,
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    }),
  );

export type ListOpenIDConnectProviderTagsRequest =
  typeof ListOpenIDConnectProviderTagsRequest.Type;

export const ListPolicyTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyArn: ArnType,
    Marker: Schema.optionalKey(MarkerType),
    MaxItems: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      SAMLProviderArn: ArnType,
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      ServerCertificateName: ServerCertificateNameType,
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
      Schema.Struct({
        UserName: Schema.optionalKey(UserNameType),
        ServiceName: Schema.optionalKey(Schema.String),
        AllUsers: Schema.optionalKey(Schema.Boolean),
        Marker: Schema.optionalKey(MarkerType),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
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

export const GetAccountPasswordPolicyResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PasswordPolicy: PasswordPolicy,
    }),
  );

export type GetAccountPasswordPolicyResponse =
  typeof GetAccountPasswordPolicyResponse.Type;

export const GetAccountSummaryResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SummaryMap: Schema.optionalKey(
        awsXmlMap(SummaryMapType, "key", "value", false, true),
      ),
    }),
  ),
);

export type GetAccountSummaryResponse = typeof GetAccountSummaryResponse.Type;

export const GetContextKeysForPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        ContextKeyNames: Schema.optionalKey(
          awsXmlList(Schema.Array(ContextKeyNameType), "member", true),
        ),
      }),
    ),
);

export type GetContextKeysForPolicyResponse =
  typeof GetContextKeysForPolicyResponse.Type;

export const GetCredentialReportResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Content: Schema.optionalKey(Schema.String),
        ReportFormat: Schema.optionalKey(ReportFormatType),
        GeneratedTime: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
      }),
    ),
);

export type GetCredentialReportResponse =
  typeof GetCredentialReportResponse.Type;

export const GetHumanReadableSummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EntityArn: ArnType,
      Locale: Schema.optionalKey(LocaleType),
    }),
);

export type GetHumanReadableSummaryRequest =
  typeof GetHumanReadableSummaryRequest.Type;

export const GetHumanReadableSummaryResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        SummaryContent: Schema.optionalKey(SummaryContentType),
        Locale: Schema.optionalKey(LocaleType),
        SummaryState: Schema.optionalKey(SummaryStateType),
      }),
    ),
);

export type GetHumanReadableSummaryResponse =
  typeof GetHumanReadableSummaryResponse.Type;

export const GetOrganizationsAccessReportRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      JobId: JobIDType,
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(MarkerType),
      SortKey: Schema.optionalKey(SortKeyType),
    }),
  );

export type GetOrganizationsAccessReportRequest =
  typeof GetOrganizationsAccessReportRequest.Type;

export const UpdateSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SAMLMetadataDocument: Schema.optionalKey(SAMLMetadataDocumentType),
    SAMLProviderArn: ArnType,
    AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
    AddPrivateKey: Schema.optionalKey(PrivateKeyType),
    RemovePrivateKey: Schema.optionalKey(PrivateKeyIdType),
  }),
);

export type UpdateSAMLProviderRequest = typeof UpdateSAMLProviderRequest.Type;

export const SAMLPrivateKey = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      KeyId: Schema.optionalKey(PrivateKeyIdType),
      Timestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "SAMLPrivateKey" }),
  ),
);

export type SAMLPrivateKey = typeof SAMLPrivateKey.Type;

export const GetSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Encoding: EncodingType,
  }),
);

export type GetSSHPublicKeyRequest = typeof GetSSHPublicKeyRequest.Type;

export const GetServiceLastAccessedDetailsWithEntitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      JobId: JobIDType,
      ServiceNamespace: ServiceNamespaceType,
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(MarkerType),
    }),
  );

export type GetServiceLastAccessedDetailsWithEntitiesRequest =
  typeof GetServiceLastAccessedDetailsWithEntitiesRequest.Type;

export const ListPoliciesGrantingServiceAccessRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Marker: Schema.optionalKey(MarkerType),
      Arn: ArnType,
      ServiceNamespaces: awsXmlList(
        Schema.Array(ServiceNamespaceType).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
        "member",
        true,
      ),
    }),
  );

export type ListPoliciesGrantingServiceAccessRequest =
  typeof ListPoliciesGrantingServiceAccessRequest.Type;

export const AccessDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServiceName: Schema.String,
    ServiceNamespace: ServiceNamespaceType,
    Region: Schema.optionalKey(Schema.String),
    EntityPath: Schema.optionalKey(OrganizationsEntityPathType),
    LastAuthenticatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    TotalAuthenticatedEntities: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "AccessDetail" }),
);

export type AccessDetail = typeof AccessDetail.Type;

export const ListDelegationRequestsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        OwnerId: Schema.optionalKey(OwnerIdType),
        Marker: Schema.optionalKey(MarkerType),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      PolicyArn: ArnType,
      EntityFilter: Schema.optionalKey(EntityType),
      PathPrefix: Schema.optionalKey(PathType),
      PolicyUsageFilter: Schema.optionalKey(PolicyUsageType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      PathPrefix: Schema.optionalKey(PathPrefixType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
    Schema.Struct({
      Scope: Schema.optionalKey(PolicyScopeType),
      OnlyAttached: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      PathPrefix: Schema.optionalKey(PolicyPathType),
      PolicyUsageFilter: Schema.optionalKey(PolicyUsageType),
      Marker: Schema.optionalKey(MarkerType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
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
      Schema.Struct({
        AssignmentStatus: Schema.optionalKey(AssignmentStatusType),
        Marker: Schema.optionalKey(MarkerType),
        MaxItems: Schema.optionalKey(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      }),
    ),
);

export type ListVirtualMFADevicesRequest =
  typeof ListVirtualMFADevicesRequest.Type;

export const RejectDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      DelegationRequestId: DelegationRequestIdType,
      Notes: Schema.optionalKey(NotesType),
    }),
);

export type RejectDelegationRequestRequest =
  typeof RejectDelegationRequestRequest.Type;

export const UpdateDelegationRequestRequest = RejectDelegationRequestRequest;

export type UpdateDelegationRequestRequest =
  typeof UpdateDelegationRequestRequest.Type;

export const SetSecurityTokenServicePreferencesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      GlobalEndpointTokenVersion: GlobalEndpointTokenVersion,
    }),
  );

export type SetSecurityTokenServicePreferencesRequest =
  typeof SetSecurityTokenServicePreferencesRequest.Type;

export const UntagInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceProfileName: InstanceProfileNameType,
      TagKeys: awsXmlList(
        Schema.Array(TagKeyType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    }),
);

export type UntagInstanceProfileRequest =
  typeof UntagInstanceProfileRequest.Type;

export const UntagMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SerialNumber: SerialNumberType,
    TagKeys: awsXmlList(
      Schema.Array(TagKeyType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type UntagMFADeviceRequest = typeof UntagMFADeviceRequest.Type;

export const UntagOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      OpenIDConnectProviderArn: ArnType,
      TagKeys: awsXmlList(
        Schema.Array(TagKeyType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    }),
  );

export type UntagOpenIDConnectProviderRequest =
  typeof UntagOpenIDConnectProviderRequest.Type;

export const UntagPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyArn: ArnType,
    TagKeys: awsXmlList(
      Schema.Array(TagKeyType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type UntagPolicyRequest = typeof UntagPolicyRequest.Type;

export const UntagRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleName: RoleNameType,
    TagKeys: awsXmlList(
      Schema.Array(TagKeyType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type UntagRoleRequest = typeof UntagRoleRequest.Type;

export const UntagSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SAMLProviderArn: ArnType,
    TagKeys: awsXmlList(
      Schema.Array(TagKeyType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type UntagSAMLProviderRequest = typeof UntagSAMLProviderRequest.Type;

export const UntagServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServerCertificateName: ServerCertificateNameType,
      TagKeys: awsXmlList(
        Schema.Array(TagKeyType).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    }),
);

export type UntagServerCertificateRequest =
  typeof UntagServerCertificateRequest.Type;

export const UntagUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: ExistingUserNameType,
    TagKeys: awsXmlList(
      Schema.Array(TagKeyType).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type UntagUserRequest = typeof UntagUserRequest.Type;

export const UpdateAccessKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: Schema.optionalKey(ExistingUserNameType),
    AccessKeyId: AccessKeyIdType,
    Status: StatusType,
  }),
);

export type UpdateAccessKeyRequest = typeof UpdateAccessKeyRequest.Type;

export const UpdateSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Status: StatusType,
  }),
);

export type UpdateSSHPublicKeyRequest = typeof UpdateSSHPublicKeyRequest.Type;

export const UpdateServiceSpecificCredentialRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
      ServiceSpecificCredentialId: ServiceSpecificCredentialId,
      Status: StatusType,
    }),
  );

export type UpdateServiceSpecificCredentialRequest =
  typeof UpdateServiceSpecificCredentialRequest.Type;

export const UpdateSigningCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserName: Schema.optionalKey(ExistingUserNameType),
      CertificateId: CertificateIdType,
      Status: StatusType,
    }),
);

export type UpdateSigningCertificateRequest =
  typeof UpdateSigningCertificateRequest.Type;

export const AccessKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    AccessKeyId: AccessKeyIdType,
    Status: StatusType,
    SecretAccessKey: Schema.String.annotate({ format: "password" }),
    CreateDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "AccessKey" }),
);

export type AccessKey = typeof AccessKey.Type;

export const AccessKeyMetadata = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
      AccessKeyId: Schema.optionalKey(AccessKeyIdType),
      Status: Schema.optionalKey(StatusType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "AccessKeyMetadata" }),
  ),
);

export type AccessKeyMetadata = typeof AccessKeyMetadata.Type;

export const SSHPublicKeyMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Status: StatusType,
    UploadDate: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "SSHPublicKeyMetadata" }),
);

export type SSHPublicKeyMetadata = typeof SSHPublicKeyMetadata.Type;

export const UploadSSHPublicKeyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SSHPublicKeyBody: PublicKeyMaterialType,
  }),
);

export type UploadSSHPublicKeyRequest = typeof UploadSSHPublicKeyRequest.Type;

export const UploadSigningCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      UserName: Schema.optionalKey(ExistingUserNameType),
      CertificateBody: CertificateBodyType,
    }),
);

export type UploadSigningCertificateRequest =
  typeof UploadSigningCertificateRequest.Type;

export const SigningCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    CertificateId: CertificateIdType,
    CertificateBody: CertificateBodyType,
    Status: StatusType,
    UploadDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "SigningCertificate" }),
);

export type SigningCertificate = typeof SigningCertificate.Type;

export const MapStringReplacementValueEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Record(Schema.String, ReplacementValueEntry).check(
      Schema.isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema.isMaxProperties(30).annotate({
        expected: "a value with at most 30 entries",
      }),
      Schema.isPropertyNames(Schema.String).annotate({
        identifier: "mapStringReplacementValueEntry",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type MapStringReplacementValueEntry =
  typeof MapStringReplacementValueEntry.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PathType,
    GroupName: GroupNameType,
    GroupId: IdType,
    Arn: ArnType,
    CreateDate: Schema.String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const PolicyGroup = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      GroupName: Schema.optionalKey(GroupNameType),
      GroupId: Schema.optionalKey(IdType),
    }).annotate({ identifier: "PolicyGroup" }),
  ),
);

export type PolicyGroup = typeof PolicyGroup.Type;

export const PolicyUser = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      UserName: Schema.optionalKey(UserNameType),
      UserId: Schema.optionalKey(IdType),
    }).annotate({ identifier: "PolicyUser" }),
  ),
);

export type PolicyUser = typeof PolicyUser.Type;

export const PolicyRole = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      RoleName: Schema.optionalKey(RoleNameType),
      RoleId: Schema.optionalKey(IdType),
    }).annotate({ identifier: "PolicyRole" }),
  ),
);

export type PolicyRole = typeof PolicyRole.Type;

export const ServerCertificateMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PathType,
    ServerCertificateName: ServerCertificateNameType,
    ServerCertificateId: IdType,
    Arn: ArnType,
    UploadDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Expiration: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "ServerCertificateMetadata" }),
);

export type ServerCertificateMetadata = typeof ServerCertificateMetadata.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKeyType,
    Value: TagValueType,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ServiceSpecificCredential = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    ExpirationDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceName: Schema.String,
    ServiceUserName: Schema.optionalKey(
      Schema.String.annotate({ default: "" }).check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
        schemaPattern_13,
      ),
    ),
    ServicePassword: Schema.optionalKey(
      Schema.String.annotate({ format: "password", default: "" }),
    ),
    ServiceCredentialAlias: Schema.optionalKey(ServiceCredentialAlias),
    ServiceCredentialSecret: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    ServiceSpecificCredentialId: ServiceSpecificCredentialId,
    UserName: UserNameType,
    Status: StatusType,
  }).annotate({ identifier: "ServiceSpecificCredential" }),
);

export type ServiceSpecificCredential = typeof ServiceSpecificCredential.Type;

export const ServiceSpecificCredentialMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      UserName: UserNameType,
      Status: StatusType,
      ServiceUserName: Schema.optionalKey(
        Schema.String.annotate({ default: "" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(200).annotate({
            expected: "a string with at most 200 code points",
          }),
          schemaPattern_13,
        ),
      ),
      ServiceCredentialAlias: Schema.optionalKey(ServiceCredentialAlias),
      CreateDate: Schema.String.annotate({ format: "date-time" }),
      ExpirationDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ServiceSpecificCredentialId: ServiceSpecificCredentialId,
      ServiceName: Schema.String,
    }).annotate({ identifier: "ServiceSpecificCredentialMetadata" }),
  );

export type ServiceSpecificCredentialMetadata =
  typeof ServiceSpecificCredentialMetadata.Type;

export const AccountPropertiesMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, AccountPropertyValueType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
        schemaPattern_22,
      ),
    ).annotate({
      identifier: "accountPropertiesMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AccountPropertiesMapType = typeof AccountPropertiesMapType.Type;

export const CertificationMapType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, CertificationValueType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
        schemaPattern_21,
      ),
    ).annotate({
      identifier: "CertificationMapType",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CertificationMapType = typeof CertificationMapType.Type;

export const SSHPublicKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: UserNameType,
    SSHPublicKeyId: PublicKeyIdType,
    Fingerprint: PublicKeyFingerprintType,
    SSHPublicKeyBody: PublicKeyMaterialType,
    Status: StatusType,
    UploadDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "SSHPublicKey" }),
);

export type SSHPublicKey = typeof SSHPublicKey.Type;

export const ContextEntry = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      ContextKeyName: Schema.optionalKey(ContextKeyNameType),
      ContextKeyValues: Schema.optionalKey(
        awsXmlList(Schema.Array(Schema.String), "member", true),
      ),
      ContextKeyType: Schema.optionalKey(ContextKeyTypeEnum),
    }).annotate({ identifier: "ContextEntry" }),
  ),
);

export type ContextEntry = typeof ContextEntry.Type;

export const EvalDecisionDetailsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, PolicyEvaluationDecisionType).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(3).annotate({
          expected: "a string with at least 3 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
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
      Schema.Struct({
        PermissionsBoundaryType: Schema.optionalKey(
          PermissionsBoundaryAttachmentType,
        ),
        PermissionsBoundaryArn: Schema.optionalKey(ArnType),
      }).annotate({ identifier: "AttachedPermissionsBoundary" }),
    ),
);

export type AttachedPermissionsBoundary =
  typeof AttachedPermissionsBoundary.Type;

export const PolicyParameter = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Name: Schema.optionalKey(PolicyParameterNameType),
      Values: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyParameterValueType), "member", true),
      ),
      Type: Schema.optionalKey(PolicyParameterTypeEnum),
    }).annotate({ identifier: "PolicyParameter" }),
  ),
);

export type PolicyParameter = typeof PolicyParameter.Type;

export const ParameterDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ParameterNameType,
    Type: ParameterTypeType,
    SubType: Schema.optionalKey(ParameterSubTypeType),
    Description: Schema.optionalKey(ParameterDescriptionType),
    IsRequired: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    DefaultValue: Schema.optionalKey(ParameterDefaultValueType),
    Immutable: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }).annotate({ identifier: "ParameterDefinition" }),
);

export type ParameterDefinition = typeof ParameterDefinition.Type;

export const TagTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagTemplateKeyType,
    Value: TagTemplateValueType,
  }).annotate({ identifier: "TagTemplate" }),
);

export type TagTemplate = typeof TagTemplate.Type;

export const EntityInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: ArnType,
    Name: UserNameType,
    Type: PolicyOwnerEntityType,
    Id: IdType,
    Path: Schema.optionalKey(PathType),
  }).annotate({ identifier: "EntityInfo" }),
);

export type EntityInfo = typeof EntityInfo.Type;

export const RoleUsageType = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Region: Schema.optionalKey(RegionNameType),
      Resources: Schema.optionalKey(
        awsXmlList(Schema.Array(ArnType), "member", true),
      ),
    }).annotate({ identifier: "RoleUsageType" }),
  ),
);

export type RoleUsageType = typeof RoleUsageType.Type;

export const PolicyGrantingServiceAccess = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyName: PolicyNameType,
      PolicyType: PolicyType,
      PolicyArn: Schema.optionalKey(ArnType),
      EntityType: Schema.optionalKey(PolicyOwnerEntityType),
      EntityName: Schema.optionalKey(EntityNameType),
    }).annotate({ identifier: "PolicyGrantingServiceAccess" }),
);

export type PolicyGrantingServiceAccess =
  typeof PolicyGrantingServiceAccess.Type;

export const Statement = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SourcePolicyId: Schema.optionalKey(Schema.String),
      SourcePolicyType: Schema.optionalKey(PolicySourceType),
      StartPosition: Schema.optionalKey(Position),
      EndPosition: Schema.optionalKey(Position),
    }).annotate({ identifier: "Statement" }),
  ),
);

export type Statement = typeof Statement.Type;

export const InlinePolicyIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyName: PolicyNameType,
    AttachmentType: AttachmentType,
    AttachmentName: AttachmentName,
  }).annotate({ identifier: "InlinePolicyIdentifierType" }),
);

export type InlinePolicyIdentifierType = typeof InlinePolicyIdentifierType.Type;

export const ListOpenIDConnectProvidersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OpenIDConnectProviderList: Schema.optionalKey(
          awsXmlList(
            Schema.Array(OpenIDConnectProviderListEntry),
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
    Schema.Struct({
      SAMLProviderList: Schema.optionalKey(
        awsXmlList(Schema.Array(SAMLProviderListEntry), "member", true),
      ),
    }),
  ),
);

export type ListSAMLProvidersResponse = typeof ListSAMLProvidersResponse.Type;

export const ServiceLastAccessed = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServiceName: Schema.String,
    LastAuthenticated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    ServiceNamespace: ServiceNamespaceType,
    LastAuthenticatedEntity: Schema.optionalKey(ArnType),
    LastAuthenticatedRegion: Schema.optionalKey(Schema.String),
    TotalAuthenticatedEntities: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    TrackedActionsLastAccessed: Schema.optionalKey(
      awsXmlList(Schema.Array(TrackedActionLastAccessed), "member", true),
    ),
  }).annotate({ identifier: "ServiceLastAccessed" }),
);

export type ServiceLastAccessed = typeof ServiceLastAccessed.Type;

export const CreateLoginProfileResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    LoginProfile: LoginProfile,
  }),
);

export type CreateLoginProfileResponse = typeof CreateLoginProfileResponse.Type;

export const GetLoginProfileResponse = CreateLoginProfileResponse;

export type GetLoginProfileResponse = typeof GetLoginProfileResponse.Type;

export const ListAttachedGroupPoliciesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        AttachedPolicies: Schema.optionalKey(
          awsXmlList(Schema.Array(AttachedPolicy), "member", true),
        ),
        IsTruncated: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        Marker: Schema.optionalKey(Schema.String),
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
    Schema.Struct({
      Path: Schema.optionalKey(PathType),
      GroupName: Schema.optionalKey(GroupNameType),
      GroupId: Schema.optionalKey(IdType),
      Arn: Schema.optionalKey(ArnType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      GroupPolicyList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDetail), "member", true),
      ),
      AttachedManagedPolicies: Schema.optionalKey(
        awsXmlList(Schema.Array(AttachedPolicy), "member", true),
      ),
    }).annotate({ identifier: "GroupDetail" }),
  ),
);

export type GroupDetail = typeof GroupDetail.Type;

export const ListMFADevicesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MFADevices: awsXmlList(Schema.Array(MFADevice), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListMFADevicesResponse = typeof ListMFADevicesResponse.Type;

export const CreatePolicyVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        PolicyVersion: Schema.optionalKey(PolicyVersion),
      }),
    ),
);

export type CreatePolicyVersionResponse =
  typeof CreatePolicyVersionResponse.Type;

export const GetPolicyVersionResponse = CreatePolicyVersionResponse;

export type GetPolicyVersionResponse = typeof GetPolicyVersionResponse.Type;

export const ListPolicyVersionsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Versions: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyVersion), "member", true),
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListPolicyVersionsResponse = typeof ListPolicyVersionsResponse.Type;

export const ManagedPolicyDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      PolicyName: Schema.optionalKey(PolicyNameType),
      PolicyId: Schema.optionalKey(IdType),
      Arn: Schema.optionalKey(ArnType),
      Path: Schema.optionalKey(PolicyPathType),
      DefaultVersionId: Schema.optionalKey(PolicyVersionIdType),
      AttachmentCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PermissionsBoundaryUsageCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      IsAttachable: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Description: Schema.optionalKey(PolicyDescriptionType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UpdateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      PolicyVersionList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyVersion), "member", true),
      ),
    }).annotate({ identifier: "ManagedPolicyDetail" }),
  ),
);

export type ManagedPolicyDetail = typeof ManagedPolicyDetail.Type;

export const GetOrganizationsAccessReportResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      JobStatus: JobStatusType,
      JobCreationDate: Schema.String.annotate({ format: "date-time" }),
      JobCompletionDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      NumberOfServicesAccessible: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      NumberOfServicesNotAccessed: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      AccessDetails: Schema.optionalKey(
        awsXmlList(Schema.Array(AccessDetail), "member", true),
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(MarkerType),
      ErrorDetails: Schema.optionalKey(ErrorDetails),
    }),
  );

export type GetOrganizationsAccessReportResponse =
  typeof GetOrganizationsAccessReportResponse.Type;

export const CreateAccessKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKey: AccessKey,
  }),
);

export type CreateAccessKeyResponse = typeof CreateAccessKeyResponse.Type;

export const ListAccessKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    AccessKeyMetadata: awsXmlList(
      Schema.Array(AccessKeyMetadata),
      "member",
      true,
    ),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListAccessKeysResponse = typeof ListAccessKeysResponse.Type;

export const ListSSHPublicKeysResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SSHPublicKeys: Schema.optionalKey(
        awsXmlList(Schema.Array(SSHPublicKeyMetadata), "member", true),
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListSSHPublicKeysResponse = typeof ListSSHPublicKeysResponse.Type;

export const ListSigningCertificatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Certificates: awsXmlList(
        Schema.Array(SigningCertificate),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
);

export type ListSigningCertificatesResponse =
  typeof ListSigningCertificatesResponse.Type;

export const UploadSigningCertificateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Certificate: SigningCertificate,
    }),
  );

export type UploadSigningCertificateResponse =
  typeof UploadSigningCertificateResponse.Type;

export const AcquireRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TemplateArn: ArnType,
    TemplateMinorVersion: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplacementValues: Schema.optionalKey(
      awsXmlMap(MapStringReplacementValueEntry, "key", "value", false, true),
    ),
  }),
);

export type AcquireRoleRequest = typeof AcquireRoleRequest.Type;

export const CreateGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Group: Group,
  }),
);

export type CreateGroupResponse = typeof CreateGroupResponse.Type;

export const ListGroupsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Groups: awsXmlList(Schema.Array(Group), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListGroupsResponse = typeof ListGroupsResponse.Type;

export const ListGroupsForUserResponse = ListGroupsResponse;

export type ListGroupsForUserResponse = typeof ListGroupsForUserResponse.Type;

export const ListEntitiesForPolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        PolicyGroups: Schema.optionalKey(
          awsXmlList(Schema.Array(PolicyGroup), "member", true),
        ),
        PolicyUsers: Schema.optionalKey(
          awsXmlList(Schema.Array(PolicyUser), "member", true),
        ),
        PolicyRoles: Schema.optionalKey(
          awsXmlList(Schema.Array(PolicyRole), "member", true),
        ),
        IsTruncated: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
);

export type ListEntitiesForPolicyResponse =
  typeof ListEntitiesForPolicyResponse.Type;

export const ListServerCertificatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServerCertificateMetadataList: awsXmlList(
        Schema.Array(ServerCertificateMetadata),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
);

export type ListServerCertificatesResponse =
  typeof ListServerCertificatesResponse.Type;

export const CreateInstanceProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceProfileName: InstanceProfileNameType,
      Path: Schema.optionalKey(PathType),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
    }),
);

export type CreateInstanceProfileRequest =
  typeof CreateInstanceProfileRequest.Type;

export const CreateOpenIDConnectProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Url: OpenIDConnectProviderUrlType,
      ClientIDList: Schema.optionalKey(
        awsXmlList(Schema.Array(ClientIDType), "member", true),
      ),
      ThumbprintList: Schema.optionalKey(
        awsXmlList(Schema.Array(ThumbprintType), "member", true),
      ),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
    }),
  );

export type CreateOpenIDConnectProviderRequest =
  typeof CreateOpenIDConnectProviderRequest.Type;

export const CreateOpenIDConnectProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        OpenIDConnectProviderArn: Schema.optionalKey(ArnType),
        Tags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(50).annotate({
                expected: "a value with a length of at most 50",
              }),
            ),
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
  Schema.Struct({
    PolicyName: PolicyNameType,
    Path: Schema.optionalKey(PolicyPathType),
    PolicyDocument: PolicyDocumentType,
    Description: Schema.optionalKey(PolicyDescriptionType),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type CreatePolicyRequest = typeof CreatePolicyRequest.Type;

export const CreateRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: Schema.optionalKey(PathType),
    RoleName: RoleNameType,
    AssumeRolePolicyDocument: PolicyDocumentType,
    Description: Schema.optionalKey(RoleDescriptionType),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    PermissionsBoundary: Schema.optionalKey(ArnType),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateRoleRequest = typeof CreateRoleRequest.Type;

export const CreateSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SAMLMetadataDocument: SAMLMetadataDocumentType,
    Name: SAMLProviderNameType,
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
    AddPrivateKey: Schema.optionalKey(PrivateKeyType),
  }),
);

export type CreateSAMLProviderRequest = typeof CreateSAMLProviderRequest.Type;

export const CreateSAMLProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SAMLProviderArn: Schema.optionalKey(ArnType),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
    }),
  ),
);

export type CreateSAMLProviderResponse = typeof CreateSAMLProviderResponse.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: Schema.optionalKey(PathType),
    UserName: UserNameType,
    PermissionsBoundary: Schema.optionalKey(ArnType),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const CreateVirtualMFADeviceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Path: Schema.optionalKey(PathType),
      VirtualMFADeviceName: VirtualMFADeviceName,
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
    }),
);

export type CreateVirtualMFADeviceRequest =
  typeof CreateVirtualMFADeviceRequest.Type;

export const GetOpenIDConnectProviderResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        Url: Schema.optionalKey(OpenIDConnectProviderUrlType),
        ClientIDList: Schema.optionalKey(
          awsXmlList(Schema.Array(ClientIDType), "member", true),
        ),
        ThumbprintList: Schema.optionalKey(
          awsXmlList(Schema.Array(ThumbprintType), "member", true),
        ),
        CreateDate: Schema.optionalKey(
          Schema.String.annotate({ format: "date-time" }),
        ),
        Tags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(50).annotate({
                expected: "a value with a length of at most 50",
              }),
            ),
            "member",
            true,
          ),
        ),
      }),
    ),
  );

export type GetOpenIDConnectProviderResponse =
  typeof GetOpenIDConnectProviderResponse.Type;

export const GetSAMLProviderResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SAMLProviderUUID: Schema.optionalKey(PrivateKeyIdType),
      SAMLMetadataDocument: Schema.optionalKey(SAMLMetadataDocumentType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      ValidUntil: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
      AssertionEncryptionMode: Schema.optionalKey(AssertionEncryptionModeType),
      PrivateKeyList: Schema.optionalKey(
        awsXmlList(
          Schema.Array(SAMLPrivateKey).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(2).annotate({
              expected: "a value with a length of at most 2",
            }),
          ),
          "member",
          true,
        ),
      ),
    }),
  ),
);

export type GetSAMLProviderResponse = typeof GetSAMLProviderResponse.Type;

export const ListInstanceProfileTagsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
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

export const TagInstanceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InstanceProfileName: InstanceProfileNameType,
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type TagInstanceProfileRequest = typeof TagInstanceProfileRequest.Type;

export const TagMFADeviceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SerialNumber: SerialNumberType,
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type TagMFADeviceRequest = typeof TagMFADeviceRequest.Type;

export const TagOpenIDConnectProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OpenIDConnectProviderArn: ArnType,
      Tags: awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    }),
);

export type TagOpenIDConnectProviderRequest =
  typeof TagOpenIDConnectProviderRequest.Type;

export const TagPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PolicyArn: ArnType,
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type TagPolicyRequest = typeof TagPolicyRequest.Type;

export const TagRoleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RoleName: RoleNameType,
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type TagRoleRequest = typeof TagRoleRequest.Type;

export const TagSAMLProviderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SAMLProviderArn: ArnType,
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type TagSAMLProviderRequest = typeof TagSAMLProviderRequest.Type;

export const TagServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServerCertificateName: ServerCertificateNameType,
      Tags: awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    }),
);

export type TagServerCertificateRequest =
  typeof TagServerCertificateRequest.Type;

export const TagUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    UserName: ExistingUserNameType,
    Tags: awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
      "member",
      true,
    ),
  }),
);

export type TagUserRequest = typeof TagUserRequest.Type;

export const UploadServerCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Path: Schema.optionalKey(PathType),
      ServerCertificateName: ServerCertificateNameType,
      CertificateBody: CertificateBodyType,
      PrivateKey: PrivateKeyType,
      CertificateChain: Schema.optionalKey(CertificateChainType),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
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
      Schema.Struct({
        ServerCertificateMetadata: Schema.optionalKey(
          ServerCertificateMetadata,
        ),
        Tags: Schema.optionalKey(
          awsXmlList(
            Schema.Array(Tag).check(
              Schema.isMinLength(0).annotate({
                expected: "a value with a length of at least 0",
              }),
              Schema.isMaxLength(50).annotate({
                expected: "a value with a length of at most 50",
              }),
            ),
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
    Schema.Struct({
      PolicyName: Schema.optionalKey(PolicyNameType),
      PolicyId: Schema.optionalKey(IdType),
      Arn: Schema.optionalKey(ArnType),
      Path: Schema.optionalKey(PolicyPathType),
      DefaultVersionId: Schema.optionalKey(PolicyVersionIdType),
      AttachmentCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      PermissionsBoundaryUsageCount: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      IsAttachable: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Description: Schema.optionalKey(PolicyDescriptionType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UpdateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "Policy" }),
  ),
);

export type Policy = typeof Policy.Type;

export const ServerCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ServerCertificateMetadata: ServerCertificateMetadata,
    CertificateBody: CertificateBodyType,
    CertificateChain: Schema.optionalKey(CertificateChainType),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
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
      Schema.Struct({
        ServiceSpecificCredential: Schema.optionalKey(
          ServiceSpecificCredential,
        ),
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
      Schema.Struct({
        ServiceSpecificCredentials: Schema.optionalKey(
          awsXmlList(
            Schema.Array(ServiceSpecificCredentialMetadata),
            "member",
            true,
          ),
        ),
        Marker: Schema.optionalKey(Schema.String),
        IsTruncated: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }),
    ),
  );

export type ListServiceSpecificCredentialsResponse =
  typeof ListServiceSpecificCredentialsResponse.Type;

export const GetAccountPropertiesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Properties: Schema.optionalKey(
          awsXmlMap(AccountPropertiesMapType, "key", "value", false, true),
        ),
      }),
    ),
);

export type GetAccountPropertiesResponse =
  typeof GetAccountPropertiesResponse.Type;

export const PutAccountPropertiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    UserName: Schema.optionalKey(UserNameType),
    SerialNumber: SerialNumberType,
    EnableDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Certifications: Schema.optionalKey(
      awsXmlMap(CertificationMapType, "key", "value", false, true),
    ),
  }),
);

export type GetMFADeviceResponse = typeof GetMFADeviceResponse.Type;

export const GetSSHPublicKeyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      SSHPublicKey: Schema.optionalKey(SSHPublicKey),
    }),
  ),
);

export type GetSSHPublicKeyResponse = typeof GetSSHPublicKeyResponse.Type;

export const UploadSSHPublicKeyResponse = GetSSHPublicKeyResponse;

export type UploadSSHPublicKeyResponse = typeof UploadSSHPublicKeyResponse.Type;

export const SimulateCustomPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicyInputList: awsXmlList(
        Schema.Array(PolicyDocumentType),
        "member",
        true,
      ),
      PermissionsBoundaryPolicyInputList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDocumentType), "member", true),
      ),
      OrderedOrganizationPolicyInputList: Schema.optionalKey(
        awsXmlList(
          Schema.Array(OrderedOrganizationPolicyType).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(7).annotate({
              expected: "a value with a length of at most 7",
            }),
          ),
          "member",
          true,
        ),
      ),
      ActionNames: awsXmlList(Schema.Array(ActionNameType), "member", true),
      ResourceArns: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceNameType), "member", true),
      ),
      ResourcePolicy: Schema.optionalKey(PolicyDocumentType),
      ResourceOwner: Schema.optionalKey(ResourceNameType),
      CallerArn: Schema.optionalKey(ResourceNameType),
      ContextEntries: Schema.optionalKey(
        awsXmlList(Schema.Array(ContextEntry), "member", true),
      ),
      ResourceHandlingOption: Schema.optionalKey(ResourceHandlingOptionType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(MarkerType),
    }),
);

export type SimulateCustomPolicyRequest =
  typeof SimulateCustomPolicyRequest.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PathType,
    RoleName: RoleNameType,
    RoleId: IdType,
    Arn: ArnType,
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    AssumeRolePolicyDocument: Schema.optionalKey(PolicyDocumentType),
    Description: Schema.optionalKey(RoleDescriptionType),
    MaxSessionDuration: Schema.optionalKey(
      Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(3600).annotate({
          expected: "a value greater than or equal to 3600",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
    ),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
    RoleLastUsed: Schema.optionalKey(RoleLastUsed),
    SourceRoleTemplate: Schema.optionalKey(SourceRoleTemplate),
  }).annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PathType,
    UserName: UserNameType,
    UserId: IdType,
    Arn: ArnType,
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    PasswordLastUsed: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const UserDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Path: Schema.optionalKey(PathType),
      UserName: Schema.optionalKey(UserNameType),
      UserId: Schema.optionalKey(IdType),
      Arn: Schema.optionalKey(ArnType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UserPolicyList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDetail), "member", true),
      ),
      GroupList: Schema.optionalKey(
        awsXmlList(Schema.Array(GroupNameType), "member", true),
      ),
      AttachedManagedPolicies: Schema.optionalKey(
        awsXmlList(Schema.Array(AttachedPolicy), "member", true),
      ),
      PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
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
    Schema.Struct({
      PolicyTemplateArn: Schema.optionalKey(ArnType),
      Parameters: Schema.optionalKey(
        awsXmlList(
          Schema.Array(PolicyParameter).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
    }).annotate({ identifier: "DelegationPermission" }),
  ),
);

export type DelegationPermission = typeof DelegationPermission.Type;

export const RoleTemplateVersion = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      TemplateArn: Schema.optionalKey(ArnType),
      TemplateName: Schema.optionalKey(RoleTemplateNameType),
      TemplateVersionId: Schema.optionalKey(IdType),
      Description: Schema.optionalKey(RoleTemplateDescriptionType),
      MajorVersion: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      DefaultMinorVersion: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ManagedByType: Schema.optionalKey(ManagedByTypeType),
      ManagedByValue: Schema.optionalKey(ManagedByValueType),
      Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
      MinorVersion: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      RoleNamePattern: Schema.optionalKey(RoleNamePatternType),
      RolePathPattern: Schema.optionalKey(RolePathPatternType),
      RoleDescriptionPattern: Schema.optionalKey(RoleDescriptionPatternType),
      AssumeRolePolicyDocumentTemplate: Schema.optionalKey(PolicyDocumentType),
      InlinePolicyTemplates: Schema.optionalKey(
        awsXmlList(Schema.Array(InlinePolicy), "member", true),
      ),
      ManagedPolicyArns: Schema.optionalKey(
        awsXmlList(Schema.Array(ArnType), "member", true),
      ),
      PermissionBoundaryArn: Schema.optionalKey(ArnType),
      ParametersDefinition: Schema.optionalKey(
        awsXmlList(Schema.Array(ParameterDefinition), "member", true),
      ),
      RoleTagsTemplate: Schema.optionalKey(
        awsXmlList(
          Schema.Array(TagTemplate).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
      MaxSessionDuration: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(3600).annotate({
            expected: "a value greater than or equal to 3600",
          }),
          Schema.isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      VersionEnabled: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      CreateTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      UpdateTimestamp: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "RoleTemplateVersion" }),
  ),
);

export type RoleTemplateVersion = typeof RoleTemplateVersion.Type;

export const EntityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EntityInfo: EntityInfo,
    LastAuthenticated: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
  }).annotate({ identifier: "EntityDetails" }),
);

export type EntityDetails = typeof EntityDetails.Type;

export const DeletionTaskFailureReasonType = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Reason: Schema.optionalKey(ReasonType),
        RoleUsageList: Schema.optionalKey(
          awsXmlList(Schema.Array(RoleUsageType), "member", true),
        ),
      }).annotate({ identifier: "DeletionTaskFailureReasonType" }),
    ),
);

export type DeletionTaskFailureReasonType =
  typeof DeletionTaskFailureReasonType.Type;

export const ListPoliciesGrantingServiceAccessEntry =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        ServiceNamespace: Schema.optionalKey(ServiceNamespaceType),
        Policies: Schema.optionalKey(
          awsXmlList(Schema.Array(PolicyGrantingServiceAccess), "member", true),
        ),
      }).annotate({ identifier: "ListPoliciesGrantingServiceAccessEntry" }),
    ),
  );

export type ListPoliciesGrantingServiceAccessEntry =
  typeof ListPoliciesGrantingServiceAccessEntry.Type;

export const ResourceSpecificResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvalResourceName: ResourceNameType,
    EvalResourceDecision: PolicyEvaluationDecisionType,
    MatchedStatements: Schema.optionalKey(
      awsXmlList(Schema.Array(Statement), "member", true),
    ),
    MissingContextValues: Schema.optionalKey(
      awsXmlList(Schema.Array(ContextKeyNameType), "member", true),
    ),
    EvalDecisionDetails: Schema.optionalKey(
      awsXmlMap(EvalDecisionDetailsType, "key", "value", false, true),
    ),
    PermissionsBoundaryDecisionDetail: Schema.optionalKey(
      PermissionsBoundaryDecisionDetail,
    ),
  }).annotate({ identifier: "ResourceSpecificResult" }),
);

export type ResourceSpecificResult = typeof ResourceSpecificResult.Type;

export const PolicyIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        PolicyType: PolicyIdentifierPolicyType,
      }).annotate({ title: "PolicyType" }),
      Schema.Struct({
        PolicyArn: ArnType,
      }).annotate({ title: "PolicyArn" }),
      Schema.Struct({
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
    Schema.Struct({
      JobStatus: JobStatusType,
      JobType: Schema.optionalKey(AccessAdvisorUsageGranularityType),
      JobCreationDate: Schema.String.annotate({ format: "date-time" }),
      ServicesLastAccessed: awsXmlList(
        Schema.Array(ServiceLastAccessed),
        "member",
        true,
      ),
      JobCompletionDate: Schema.String.annotate({ format: "date-time" }),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
      Error: Schema.optionalKey(ErrorDetails),
    }),
  );

export type GetServiceLastAccessedDetailsResponse =
  typeof GetServiceLastAccessedDetailsResponse.Type;

export const CreatePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Policy: Schema.optionalKey(Policy),
    }),
  ),
);

export type CreatePolicyResponse = typeof CreatePolicyResponse.Type;

export const GetPolicyResponse = CreatePolicyResponse;

export type GetPolicyResponse = typeof GetPolicyResponse.Type;

export const ListPoliciesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Policies: Schema.optionalKey(
        awsXmlList(Schema.Array(Policy), "member", true),
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type ListPoliciesResponse = typeof ListPoliciesResponse.Type;

export const GetServerCertificateResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ServerCertificate: ServerCertificate,
    }),
);

export type GetServerCertificateResponse =
  typeof GetServerCertificateResponse.Type;

export const AcquireRoleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Role: Role,
  }),
);

export type AcquireRoleResponse = typeof AcquireRoleResponse.Type;

export const CreateRoleResponse = AcquireRoleResponse;

export type CreateRoleResponse = typeof CreateRoleResponse.Type;

export const CreateServiceLinkedRoleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        Role: Schema.optionalKey(Role),
      }),
    ),
);

export type CreateServiceLinkedRoleResponse =
  typeof CreateServiceLinkedRoleResponse.Type;

export const GetRoleResponse = AcquireRoleResponse;

export type GetRoleResponse = typeof GetRoleResponse.Type;

export const ListRolesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Roles: awsXmlList(Schema.Array(Role), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListRolesResponse = typeof ListRolesResponse.Type;

export const UpdateRoleDescriptionResponse = CreateServiceLinkedRoleResponse;

export type UpdateRoleDescriptionResponse =
  typeof UpdateRoleDescriptionResponse.Type;

export const InstanceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Path: PathType,
    InstanceProfileName: InstanceProfileNameType,
    InstanceProfileId: IdType,
    Arn: ArnType,
    CreateDate: Schema.String.annotate({ format: "date-time" }),
    Roles: awsXmlList(Schema.Array(Role), "member", true),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "InstanceProfile" }),
);

export type InstanceProfile = typeof InstanceProfile.Type;

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      User: Schema.optionalKey(User),
    }),
  ),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const GetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Group: Group,
    Users: awsXmlList(Schema.Array(User), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type GetGroupResponse = typeof GetGroupResponse.Type;

export const GetUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    User: User,
  }),
);

export type GetUserResponse = typeof GetUserResponse.Type;

export const ListUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Users: awsXmlList(Schema.Array(User), "member", true),
    IsTruncated: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListUsersResponse = typeof ListUsersResponse.Type;

export const VirtualMFADevice = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SerialNumber: SerialNumberType,
    Base32StringSeed: Schema.optionalKey(Schema.String),
    QRCodePNG: Schema.optionalKey(Schema.String),
    User: Schema.optionalKey(User),
    EnableDate: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "VirtualMFADevice" }),
);

export type VirtualMFADevice = typeof VirtualMFADevice.Type;

export const CreateDelegationRequestRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      OwnerAccountId: Schema.optionalKey(AccountIdType),
      Description: DelegationRequestDescriptionType,
      Permissions: DelegationPermission,
      RequestMessage: Schema.optionalKey(RequestMessageType),
      RequestorWorkflowId: RequestorWorkflowIdType,
      RedirectUrl: Schema.optionalKey(RedirectUrlType),
      NotificationChannel: NotificationChannelType,
      SessionDuration: Schema.Number.check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
        Schema.isGreaterThanOrEqualTo(300).annotate({
          expected: "a value greater than or equal to 300",
        }),
        Schema.isLessThanOrEqualTo(43200).annotate({
          expected: "a value less than or equal to 43200",
        }),
      ),
      OnlySendByOwner: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }),
);

export type CreateDelegationRequestRequest =
  typeof CreateDelegationRequestRequest.Type;

export const DelegationRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      DelegationRequestId: Schema.optionalKey(DelegationRequestIdType),
      OwnerAccountId: Schema.optionalKey(AccountIdType),
      Description: Schema.optionalKey(DelegationRequestDescriptionType),
      RequestMessage: Schema.optionalKey(RequestMessageType),
      Permissions: Schema.optionalKey(DelegationPermission),
      PermissionPolicy: Schema.optionalKey(Schema.String),
      RolePermissionRestrictionArns: Schema.optionalKey(
        awsXmlList(Schema.Array(ArnType), "member", true),
      ),
      OwnerId: Schema.optionalKey(OwnerIdType),
      ApproverId: Schema.optionalKey(ArnType),
      State: Schema.optionalKey(StateType),
      ExpirationTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      RequestorId: Schema.optionalKey(AccountIdType),
      RequestorName: Schema.optionalKey(RequestorNameType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      SessionDuration: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
          Schema.isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
      RedirectUrl: Schema.optionalKey(RedirectUrlType),
      Notes: Schema.optionalKey(NotesType),
      RejectionReason: Schema.optionalKey(NotesType),
      OnlySendByOwner: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      UpdatedTime: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "DelegationRequest" }),
  ),
);

export type DelegationRequest = typeof DelegationRequest.Type;

export const GetRoleTemplateVersionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RoleTemplateVersion: RoleTemplateVersion,
    }),
);

export type GetRoleTemplateVersionResponse =
  typeof GetRoleTemplateVersionResponse.Type;

export const GetServiceLastAccessedDetailsWithEntitiesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      JobStatus: JobStatusType,
      JobCreationDate: Schema.String.annotate({ format: "date-time" }),
      JobCompletionDate: Schema.String.annotate({ format: "date-time" }),
      EntityDetailsList: awsXmlList(
        Schema.Array(EntityDetails),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
      Error: Schema.optionalKey(ErrorDetails),
    }),
  );

export type GetServiceLastAccessedDetailsWithEntitiesResponse =
  typeof GetServiceLastAccessedDetailsWithEntitiesResponse.Type;

export const GetServiceLinkedRoleDeletionStatusResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Status: DeletionTaskStatusType,
      Reason: Schema.optionalKey(DeletionTaskFailureReasonType),
    }),
  );

export type GetServiceLinkedRoleDeletionStatusResponse =
  typeof GetServiceLinkedRoleDeletionStatusResponse.Type;

export const ListPoliciesGrantingServiceAccessResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PoliciesGrantingServiceAccess: awsXmlList(
        Schema.Array(ListPoliciesGrantingServiceAccessEntry),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  );

export type ListPoliciesGrantingServiceAccessResponse =
  typeof ListPoliciesGrantingServiceAccessResponse.Type;

export const EvaluationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EvalActionName: ActionNameType,
    EvalResourceName: Schema.optionalKey(ResourceNameType),
    EvalDecision: PolicyEvaluationDecisionType,
    MatchedStatements: Schema.optionalKey(
      awsXmlList(Schema.Array(Statement), "member", true),
    ),
    MissingContextValues: Schema.optionalKey(
      awsXmlList(Schema.Array(ContextKeyNameType), "member", true),
    ),
    OrganizationsDecisionDetail: Schema.optionalKey(
      OrganizationsDecisionDetail,
    ),
    PermissionsBoundaryDecisionDetail: Schema.optionalKey(
      PermissionsBoundaryDecisionDetail,
    ),
    EvalDecisionDetails: Schema.optionalKey(
      awsXmlMap(EvalDecisionDetailsType, "key", "value", false, true),
    ),
    ResourceSpecificResults: Schema.optionalKey(
      awsXmlList(Schema.Array(ResourceSpecificResult), "member", true),
    ),
  }).annotate({ identifier: "EvaluationResult" }),
);

export type EvaluationResult = typeof EvaluationResult.Type;

export const SimulatePrincipalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PolicySourceArn: ArnType,
      PolicyInputList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDocumentType), "member", true),
      ),
      PermissionsBoundaryPolicyInputList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDocumentType), "member", true),
      ),
      PolicyExclusionList: Schema.optionalKey(
        awsXmlList(
          Schema.Array(PolicyIdentifier).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(256).annotate({
              expected: "a value with a length of at most 256",
            }),
          ),
          "member",
          true,
        ),
      ),
      ActionNames: awsXmlList(Schema.Array(ActionNameType), "member", true),
      ResourceArns: Schema.optionalKey(
        awsXmlList(Schema.Array(ResourceNameType), "member", true),
      ),
      ResourcePolicy: Schema.optionalKey(PolicyDocumentType),
      ResourceOwner: Schema.optionalKey(ResourceNameType),
      CallerArn: Schema.optionalKey(ResourceNameType),
      ContextEntries: Schema.optionalKey(
        awsXmlList(Schema.Array(ContextEntry), "member", true),
      ),
      ResourceHandlingOption: Schema.optionalKey(ResourceHandlingOptionType),
      MaxItems: Schema.optionalKey(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      Marker: Schema.optionalKey(MarkerType),
    }),
);

export type SimulatePrincipalPolicyRequest =
  typeof SimulatePrincipalPolicyRequest.Type;

export const CreateInstanceProfileResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceProfile: InstanceProfile,
    }),
);

export type CreateInstanceProfileResponse =
  typeof CreateInstanceProfileResponse.Type;

export const GetInstanceProfileResponse = CreateInstanceProfileResponse;

export type GetInstanceProfileResponse = typeof GetInstanceProfileResponse.Type;

export const ListInstanceProfilesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      InstanceProfiles: awsXmlList(
        Schema.Array(InstanceProfile),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
);

export type ListInstanceProfilesResponse =
  typeof ListInstanceProfilesResponse.Type;

export const ListInstanceProfilesForRoleResponse = ListInstanceProfilesResponse;

export type ListInstanceProfilesForRoleResponse =
  typeof ListInstanceProfilesForRoleResponse.Type;

export const RoleDetail = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      Path: Schema.optionalKey(PathType),
      RoleName: Schema.optionalKey(RoleNameType),
      RoleId: Schema.optionalKey(IdType),
      Arn: Schema.optionalKey(ArnType),
      CreateDate: Schema.optionalKey(
        Schema.String.annotate({ format: "date-time" }),
      ),
      AssumeRolePolicyDocument: Schema.optionalKey(PolicyDocumentType),
      InstanceProfileList: Schema.optionalKey(
        awsXmlList(Schema.Array(InstanceProfile), "member", true),
      ),
      RolePolicyList: Schema.optionalKey(
        awsXmlList(Schema.Array(PolicyDetail), "member", true),
      ),
      AttachedManagedPolicies: Schema.optionalKey(
        awsXmlList(Schema.Array(AttachedPolicy), "member", true),
      ),
      PermissionsBoundary: Schema.optionalKey(AttachedPermissionsBoundary),
      Tags: Schema.optionalKey(
        awsXmlList(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(50).annotate({
              expected: "a value with a length of at most 50",
            }),
          ),
          "member",
          true,
        ),
      ),
      RoleLastUsed: Schema.optionalKey(RoleLastUsed),
    }).annotate({ identifier: "RoleDetail" }),
  ),
);

export type RoleDetail = typeof RoleDetail.Type;

export const CreateVirtualMFADeviceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VirtualMFADevice: VirtualMFADevice,
    }),
);

export type CreateVirtualMFADeviceResponse =
  typeof CreateVirtualMFADeviceResponse.Type;

export const ListVirtualMFADevicesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      VirtualMFADevices: awsXmlList(
        Schema.Array(VirtualMFADevice),
        "member",
        true,
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
);

export type ListVirtualMFADevicesResponse =
  typeof ListVirtualMFADevicesResponse.Type;

export const GetDelegationRequestResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DelegationRequest: Schema.optionalKey(DelegationRequest),
        PermissionCheckStatus: Schema.optionalKey(PermissionCheckStatusType),
        PermissionCheckResult: Schema.optionalKey(PermissionCheckResultType),
      }),
    ),
);

export type GetDelegationRequestResponse =
  typeof GetDelegationRequestResponse.Type;

export const ListDelegationRequestsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema.Struct({
        DelegationRequests: Schema.optionalKey(
          awsXmlList(Schema.Array(DelegationRequest), "member", true),
        ),
        Marker: Schema.optionalKey(MarkerType),
        isTruncated: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
      }),
    ),
);

export type ListDelegationRequestsResponse =
  typeof ListDelegationRequestsResponse.Type;

export const SimulatePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema.Struct({
      EvaluationResults: Schema.optionalKey(
        awsXmlList(Schema.Array(EvaluationResult), "member", true),
      ),
      IsTruncated: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
      Marker: Schema.optionalKey(Schema.String),
    }),
  ),
);

export type SimulatePolicyResponse = typeof SimulatePolicyResponse.Type;

export const GetAccountAuthorizationDetailsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema.Struct({
        UserDetailList: Schema.optionalKey(
          awsXmlList(Schema.Array(UserDetail), "member", true),
        ),
        GroupDetailList: Schema.optionalKey(
          awsXmlList(Schema.Array(GroupDetail), "member", true),
        ),
        RoleDetailList: Schema.optionalKey(
          awsXmlList(Schema.Array(RoleDetail), "member", true),
        ),
        Policies: Schema.optionalKey(
          awsXmlList(Schema.Array(ManagedPolicyDetail), "member", true),
        ),
        IsTruncated: Schema.optionalKey(
          Schema.Boolean.annotate({ default: false }),
        ),
        Marker: Schema.optionalKey(Schema.String),
      }),
    ),
  );

export type GetAccountAuthorizationDetailsResponse =
  typeof GetAccountAuthorizationDetailsResponse.Type;
