// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^g-[0-9a-f]{10}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-._~]{1,255}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateWorkspaceApiKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      keyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      keyRole: Schema_String,
      secondsToLive: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
      workspaceId: Schema_String.check(schemaPattern),
    }),
);

export type CreateWorkspaceApiKeyRequest =
  typeof CreateWorkspaceApiKeyRequest.Type;

export const CreateWorkspaceApiKeyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      keyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      key: Schema_String.annotate({ format: "password" }),
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateWorkspaceApiKeyResponseContent =
  typeof CreateWorkspaceApiKeyResponseContent.Type;

export const CreateWorkspaceServiceAccountTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      secondsToLive: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(2592000).annotate({
          expected: "a value less than or equal to 2592000",
        }),
      ),
      serviceAccountId: Schema_String,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateWorkspaceServiceAccountTokenRequest =
  typeof CreateWorkspaceServiceAccountTokenRequest.Type;

export const DeleteWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(schemaPattern),
  }),
);

export type DeleteWorkspaceRequest = typeof DeleteWorkspaceRequest.Type;

export const DeleteWorkspaceApiKeyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      keyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
      ),
      workspaceId: Schema_String.check(schemaPattern),
    }),
);

export type DeleteWorkspaceApiKeyRequest =
  typeof DeleteWorkspaceApiKeyRequest.Type;

export const DeleteWorkspaceApiKeyResponseContent =
  DeleteWorkspaceApiKeyRequest;

export type DeleteWorkspaceApiKeyResponseContent =
  typeof DeleteWorkspaceApiKeyResponseContent.Type;

export const DeleteWorkspaceServiceAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceAccountId: Schema_String,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteWorkspaceServiceAccountRequest =
  typeof DeleteWorkspaceServiceAccountRequest.Type;

export const DeleteWorkspaceServiceAccountResponseContent =
  DeleteWorkspaceServiceAccountRequest;

export type DeleteWorkspaceServiceAccountResponseContent =
  typeof DeleteWorkspaceServiceAccountResponseContent.Type;

export const DeleteWorkspaceServiceAccountTokenRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tokenId: Schema_String,
      serviceAccountId: Schema_String,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteWorkspaceServiceAccountTokenRequest =
  typeof DeleteWorkspaceServiceAccountTokenRequest.Type;

export const DeleteWorkspaceServiceAccountTokenResponseContent =
  DeleteWorkspaceServiceAccountTokenRequest;

export type DeleteWorkspaceServiceAccountTokenResponseContent =
  typeof DeleteWorkspaceServiceAccountTokenResponseContent.Type;

export const DescribeWorkspaceRequest = DeleteWorkspaceRequest;

export type DescribeWorkspaceRequest = typeof DescribeWorkspaceRequest.Type;

export const DescribeWorkspaceAuthenticationRequest = DeleteWorkspaceRequest;

export type DescribeWorkspaceAuthenticationRequest =
  typeof DescribeWorkspaceAuthenticationRequest.Type;

export const DescribeWorkspaceConfigurationRequest = DeleteWorkspaceRequest;

export type DescribeWorkspaceConfigurationRequest =
  typeof DescribeWorkspaceConfigurationRequest.Type;

export const DescribeWorkspaceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(65536),
      ),
      grafanaVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }),
  );

export type DescribeWorkspaceConfigurationResponseContent =
  typeof DescribeWorkspaceConfigurationResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    workspaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ListVersionsRequest = typeof ListVersionsRequest.Type;

export const ListVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      grafanaVersions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
    }),
);

export type ListVersionsResponseContent =
  typeof ListVersionsResponseContent.Type;

export const ListWorkspaceServiceAccountTokensRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceAccountId: Schema_String,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type ListWorkspaceServiceAccountTokensRequest =
  typeof ListWorkspaceServiceAccountTokensRequest.Type;

export const ListWorkspaceServiceAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type ListWorkspaceServiceAccountsRequest =
  typeof ListWorkspaceServiceAccountsRequest.Type;

export const ListWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListWorkspacesRequest = typeof ListWorkspacesRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateWorkspaceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(65536),
      ),
      workspaceId: Schema_String.check(schemaPattern),
      grafanaVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }),
  );

export type UpdateWorkspaceConfigurationRequest =
  typeof UpdateWorkspaceConfigurationRequest.Type;

export const LicenseType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LicenseType" }),
);

export type LicenseType = typeof LicenseType.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AccountAccessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountAccessType" }),
);

export type AccountAccessType = typeof AccountAccessType.Type;

export const PermissionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionType" }),
);

export type PermissionType = typeof PermissionType.Type;

export const DataSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataSourceType" }),
);

export type DataSourceType = typeof DataSourceType.Type;

export const NotificationDestinationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "NotificationDestinationType" }),
);

export type NotificationDestinationType =
  typeof NotificationDestinationType.Type;

export const AuthenticationProviderTypes = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AuthenticationProviderTypes" }),
);

export type AuthenticationProviderTypes =
  typeof AuthenticationProviderTypes.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroupIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    subnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
      ),
    ).check(Schema_isMinLength(2), Schema_isMaxLength(6)),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const NetworkAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefixListIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ),
    vpceIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ),
  }).annotate({ identifier: "NetworkAccessConfiguration" }),
);

export type NetworkAccessConfiguration = typeof NetworkAccessConfiguration.Type;

export const IPAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IPAddressType" }),
);

export type IPAddressType = typeof IPAddressType.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const ServiceAccountTokenSummaryWithKey =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String,
      name: Schema_String,
      key: Schema_String.annotate({ format: "password" }),
    }).annotate({ identifier: "ServiceAccountTokenSummaryWithKey" }),
  );

export type ServiceAccountTokenSummaryWithKey =
  typeof ServiceAccountTokenSummaryWithKey.Type;

export const UserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UserType" }),
);

export type UserType = typeof UserType.Type;

export const ServiceAccountTokenSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    name: Schema_String,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    expiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastUsedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceAccountTokenSummary" }),
);

export type ServiceAccountTokenSummary = typeof ServiceAccountTokenSummary.Type;

export const WorkspaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkspaceStatus" }),
);

export type WorkspaceStatus = typeof WorkspaceStatus.Type;

export const AwsSsoAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ssoClientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AwsSsoAuthentication" }),
);

export type AwsSsoAuthentication = typeof AwsSsoAuthentication.Type;

export const UpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateAction" }),
);

export type UpdateAction = typeof UpdateAction.Type;

export const IdpMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        url: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      }).annotate({ title: "url" }),
      Schema_Struct({
        xml: Schema_String,
      }).annotate({ title: "xml" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdpMetadata" }),
);

export type IdpMetadata = typeof IdpMetadata.Type;

export const AssertionAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    login: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    email: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    groups: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    role: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    org: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "AssertionAttributes" }),
);

export type AssertionAttributes = typeof AssertionAttributes.Type;

export const RoleValues = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    editor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).annotate({ format: "password" }),
      ),
    ),
    admin: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).annotate({ format: "password" }),
      ),
    ),
  }).annotate({ identifier: "RoleValues" }),
);

export type RoleValues = typeof RoleValues.Type;

export const SamlConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SamlConfigurationStatus" }),
);

export type SamlConfigurationStatus = typeof SamlConfigurationStatus.Type;

export const AssociateLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(schemaPattern),
    licenseType: LicenseType,
    grafanaToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
      ),
    ),
  }),
);

export type AssociateLicenseRequest = typeof AssociateLicenseRequest.Type;

export const DisassociateLicenseRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(schemaPattern),
    licenseType: LicenseType,
  }),
);

export type DisassociateLicenseRequest = typeof DisassociateLicenseRequest.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountAccessType: AccountAccessType,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    organizationRoleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    permissionType: PermissionType,
    stackSetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    workspaceDataSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataSourceType)),
    ),
    workspaceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    workspaceNotificationDestinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NotificationDestinationType)),
    ),
    workspaceOrganizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).annotate({ format: "password" }),
      ),
    ),
    workspaceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    authenticationProviders: Schema_Array(AuthenticationProviderTypes),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    vpcConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VpcConfiguration),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(65536),
        ),
      ),
    ),
    networkAccessControl: Schema_optionalKey(
      optionalRestJsonMember(NetworkAccessConfiguration),
    ),
    grafanaVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IPAddressType)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateWorkspaceRequest = typeof CreateWorkspaceRequest.Type;

export const UpdateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountAccessType: Schema_optionalKey(
      optionalRestJsonMember(AccountAccessType),
    ),
    organizationRoleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    permissionType: Schema_optionalKey(optionalRestJsonMember(PermissionType)),
    stackSetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    workspaceDataSources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataSourceType)),
    ),
    workspaceDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    workspaceId: Schema_String.check(schemaPattern),
    workspaceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    workspaceNotificationDestinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NotificationDestinationType)),
    ),
    workspaceOrganizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).annotate({ format: "password" }),
      ),
    ),
    workspaceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    vpcConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VpcConfiguration),
    ),
    removeVpcConfiguration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    networkAccessControl: Schema_optionalKey(
      optionalRestJsonMember(NetworkAccessConfiguration),
    ),
    removeNetworkAccessConfiguration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IPAddressType)),
  }),
);

export type UpdateWorkspaceRequest = typeof UpdateWorkspaceRequest.Type;

export const CreateWorkspaceServiceAccountRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      grafanaRole: Role,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateWorkspaceServiceAccountRequest =
  typeof CreateWorkspaceServiceAccountRequest.Type;

export const CreateWorkspaceServiceAccountResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String,
      name: Schema_String,
      grafanaRole: Role,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateWorkspaceServiceAccountResponseContent =
  typeof CreateWorkspaceServiceAccountResponseContent.Type;

export const ServiceAccountSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    name: Schema_String,
    isDisabled: Schema_String,
    grafanaRole: Role,
  }).annotate({ identifier: "ServiceAccountSummary" }),
);

export type ServiceAccountSummary = typeof ServiceAccountSummary.Type;

export const CreateWorkspaceServiceAccountTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceAccountToken: ServiceAccountTokenSummaryWithKey,
      serviceAccountId: Schema_String,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type CreateWorkspaceServiceAccountTokenResponseContent =
  typeof CreateWorkspaceServiceAccountTokenResponseContent.Type;

export const ListPermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userType: Schema_optionalKey(optionalRestJsonMember(UserType)),
    userId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(47)),
      ),
    ),
    groupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(47)),
      ),
    ),
    workspaceId: Schema_String.check(schemaPattern),
  }),
);

export type ListPermissionsRequest = typeof ListPermissionsRequest.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(47)),
    type: UserType,
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const ListWorkspaceServiceAccountTokensResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceAccountTokens: Schema_Array(ServiceAccountTokenSummary),
      serviceAccountId: Schema_String,
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type ListWorkspaceServiceAccountTokensResponseContent =
  typeof ListWorkspaceServiceAccountTokensResponseContent.Type;

export const SamlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    idpMetadata: IdpMetadata,
    assertionAttributes: Schema_optionalKey(
      optionalRestJsonMember(AssertionAttributes),
    ),
    roleValues: Schema_optionalKey(optionalRestJsonMember(RoleValues)),
    allowedOrganizations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    ),
    loginValidityDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SamlConfiguration" }),
);

export type SamlConfiguration = typeof SamlConfiguration.Type;

export const AuthenticationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providers: Schema_Array(AuthenticationProviderTypes),
    samlConfigurationStatus: Schema_optionalKey(
      optionalRestJsonMember(SamlConfigurationStatus),
    ),
  }).annotate({ identifier: "AuthenticationSummary" }),
);

export type AuthenticationSummary = typeof AuthenticationSummary.Type;

export const ListWorkspaceServiceAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceAccounts: Schema_Array(ServiceAccountSummary),
      workspaceId: Schema_String.check(schemaPattern),
    }),
  );

export type ListWorkspaceServiceAccountsResponseContent =
  typeof ListWorkspaceServiceAccountsResponseContent.Type;

export const PermissionEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    user: User,
    role: Role,
  }).annotate({ identifier: "PermissionEntry" }),
);

export type PermissionEntry = typeof PermissionEntry.Type;

export const UpdateInstruction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: UpdateAction,
    role: Role,
    users: Schema_Array(User),
  }).annotate({ identifier: "UpdateInstruction" }),
);

export type UpdateInstruction = typeof UpdateInstruction.Type;

export const UpdateWorkspaceAuthenticationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(schemaPattern),
      authenticationProviders: Schema_Array(AuthenticationProviderTypes),
      samlConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SamlConfiguration),
      ),
    }),
  );

export type UpdateWorkspaceAuthenticationRequest =
  typeof UpdateWorkspaceAuthenticationRequest.Type;

export const SamlAuthentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: SamlConfigurationStatus,
    configuration: Schema_optionalKey(
      optionalRestJsonMember(SamlConfiguration),
    ),
  }).annotate({ identifier: "SamlAuthentication" }),
);

export type SamlAuthentication = typeof SamlAuthentication.Type;

export const WorkspaceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountAccessType: Schema_optionalKey(
      optionalRestJsonMember(AccountAccessType),
    ),
    created: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    dataSources: Schema_Array(DataSourceType),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    endpoint: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    grafanaVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    id: Schema_String.check(schemaPattern),
    modified: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    organizationRoleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    notificationDestinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NotificationDestinationType)),
    ),
    organizationalUnits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).annotate({ format: "password" }),
      ),
    ),
    permissionType: Schema_optionalKey(optionalRestJsonMember(PermissionType)),
    stackSetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: WorkspaceStatus,
    workspaceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    licenseType: Schema_optionalKey(optionalRestJsonMember(LicenseType)),
    freeTrialConsumed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    licenseExpiration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    freeTrialExpiration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    authentication: AuthenticationSummary,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    vpcConfiguration: Schema_optionalKey(
      optionalRestJsonMember(VpcConfiguration),
    ),
    networkAccessControl: Schema_optionalKey(
      optionalRestJsonMember(NetworkAccessConfiguration),
    ),
    grafanaToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
      ),
    ),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IPAddressType)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    degradedWorkspaceReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "WorkspaceDescription" }),
);

export type WorkspaceDescription = typeof WorkspaceDescription.Type;

export const WorkspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    created: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    endpoint: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    grafanaVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    id: Schema_String.check(schemaPattern),
    modified: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    notificationDestinations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(NotificationDestinationType)),
    ),
    status: WorkspaceStatus,
    authentication: AuthenticationSummary,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    licenseType: Schema_optionalKey(optionalRestJsonMember(LicenseType)),
    grafanaToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(36)),
      ),
    ),
  }).annotate({ identifier: "WorkspaceSummary" }),
);

export type WorkspaceSummary = typeof WorkspaceSummary.Type;

export const ListPermissionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      permissions: Schema_Array(PermissionEntry),
    }),
);

export type ListPermissionsResponseContent =
  typeof ListPermissionsResponseContent.Type;

export const UpdatePermissionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updateInstructionBatch: Schema_Array(UpdateInstruction).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
    workspaceId: Schema_String.check(schemaPattern),
  }),
);

export type UpdatePermissionsRequest = typeof UpdatePermissionsRequest.Type;

export const UpdateError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(100).annotate({
        expected: "a value greater than or equal to 100",
      }),
      Schema_isLessThanOrEqualTo(999).annotate({
        expected: "a value less than or equal to 999",
      }),
    ),
    message: Schema_String,
    causedBy: UpdateInstruction,
  }).annotate({ identifier: "UpdateError" }),
);

export type UpdateError = typeof UpdateError.Type;

export const AuthenticationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    providers: Schema_Array(AuthenticationProviderTypes),
    saml: Schema_optionalKey(optionalRestJsonMember(SamlAuthentication)),
    awsSso: Schema_optionalKey(optionalRestJsonMember(AwsSsoAuthentication)),
  }).annotate({ identifier: "AuthenticationDescription" }),
);

export type AuthenticationDescription = typeof AuthenticationDescription.Type;

export const AssociateLicenseResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspace: WorkspaceDescription,
    }),
);

export type AssociateLicenseResponseContent =
  typeof AssociateLicenseResponseContent.Type;

export const CreateWorkspaceResponseContent = AssociateLicenseResponseContent;

export type CreateWorkspaceResponseContent =
  typeof CreateWorkspaceResponseContent.Type;

export const DeleteWorkspaceResponseContent = AssociateLicenseResponseContent;

export type DeleteWorkspaceResponseContent =
  typeof DeleteWorkspaceResponseContent.Type;

export const DescribeWorkspaceResponseContent = AssociateLicenseResponseContent;

export type DescribeWorkspaceResponseContent =
  typeof DescribeWorkspaceResponseContent.Type;

export const DisassociateLicenseResponseContent =
  AssociateLicenseResponseContent;

export type DisassociateLicenseResponseContent =
  typeof DisassociateLicenseResponseContent.Type;

export const UpdateWorkspaceResponseContent = AssociateLicenseResponseContent;

export type UpdateWorkspaceResponseContent =
  typeof UpdateWorkspaceResponseContent.Type;

export const ListWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaces: Schema_Array(WorkspaceSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListWorkspacesResponseContent =
  typeof ListWorkspacesResponseContent.Type;

export const UpdatePermissionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      errors: Schema_Array(UpdateError),
    }),
  );

export type UpdatePermissionsResponseContent =
  typeof UpdatePermissionsResponseContent.Type;

export const DescribeWorkspaceAuthenticationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authentication: AuthenticationDescription,
    }),
  );

export type DescribeWorkspaceAuthenticationResponseContent =
  typeof DescribeWorkspaceAuthenticationResponseContent.Type;

export const UpdateWorkspaceAuthenticationResponseContent =
  DescribeWorkspaceAuthenticationResponseContent;

export type UpdateWorkspaceAuthenticationResponseContent =
  typeof UpdateWorkspaceAuthenticationResponseContent.Type;
