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
  isMinProperties as Schema_isMinProperties,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{1,63}:[a-zA-Z0-9-\\.]{1,510}\\/[a-zA-Z0-9-\\.]{1,510}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:([a-z0-9-\\.]{1,63}):([a-z0-9-\\.]{1,63}):([a-z0-9-\\.]{1,63}):([a-z0-9-\\.]{1,63}):([a-z0-9-\\.]{1,510})\\/([a-z0-9-\\.]{1,510})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[a-z0-9]{8,17}", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(d|sd)-[0-9a-f]{10}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])(\\.(?!$)|$)){4}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|::[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateLicenseServerEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      LicenseServerEndpointArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type CreateLicenseServerEndpointResponseContent =
  typeof CreateLicenseServerEndpointResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_2),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_2),
    TagKeys: Schema_Array(Schema_String)
      .annotate({ format: "password" })
      .check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String)
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(0).annotate({
        expected: "a value with at least 0 entries",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "Tags",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Tags = typeof Tags.Type;

export const ServerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerType" }),
);

export type ServerType = typeof ServerType.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attribute: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Settings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subnets: Schema_Array(Schema_String.check(schemaPattern_3)).check(
      Schema_isMinLength(1),
    ),
    SecurityGroupId: Schema_String.check(
      Schema_isMinCodePoints(5),
      Schema_isMaxCodePoints(200),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "Settings" }),
);

export type Settings = typeof Settings.Type;

export const UpdateSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AddSubnets: Schema_Array(Schema_String.check(schemaPattern_3)),
    RemoveSubnets: Schema_Array(Schema_String.check(schemaPattern_3)),
    SecurityGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(200),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateSettings" }),
);

export type UpdateSettings = typeof UpdateSettings.Type;

export const ServerEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Endpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServerEndpoint" }),
);

export type ServerEndpoint = typeof ServerEndpoint.Type;

export const LicenseServerEndpointProvisioningStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "LicenseServerEndpointProvisioningStatus",
    }),
  );

export type LicenseServerEndpointProvisioningStatus =
  typeof LicenseServerEndpointProvisioningStatus.Type;

export const ActiveDirectoryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActiveDirectoryType" }),
);

export type ActiveDirectoryType = typeof ActiveDirectoryType.Type;

export const LicenseServerHealthStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LicenseServerHealthStatus" }),
);

export type LicenseServerHealthStatus = typeof LicenseServerHealthStatus.Type;

export const DomainNetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subnets: Schema_Array(Schema_String.check(schemaPattern_3)).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "DomainNetworkSettings" }),
);

export type DomainNetworkSettings = typeof DomainNetworkSettings.Type;

export const SecretsManagerCredentialsProvider =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SecretId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
    }).annotate({ identifier: "SecretsManagerCredentialsProvider" }),
  );

export type SecretsManagerCredentialsProvider =
  typeof SecretsManagerCredentialsProvider.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(schemaPattern_2),
    Tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DeleteLicenseServerEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseServerEndpointArn: Schema_String.check(schemaPattern),
      ServerType: ServerType,
    }),
  );

export type DeleteLicenseServerEndpointRequest =
  typeof DeleteLicenseServerEndpointRequest.Type;

export const ListIdentityProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListIdentityProvidersRequest =
  typeof ListIdentityProvidersRequest.Type;

export const ListInstancesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
  }),
);

export type ListInstancesRequest = typeof ListInstancesRequest.Type;

export const ListLicenseServerEndpointsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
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
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLicenseServerEndpointsRequest =
  typeof ListLicenseServerEndpointsRequest.Type;

export const LicenseServer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProvisioningStatus: Schema_optionalKey(
      optionalRestJsonMember(LicenseServerEndpointProvisioningStatus),
    ),
    HealthStatus: Schema_optionalKey(
      optionalRestJsonMember(LicenseServerHealthStatus),
    ),
    Ipv4Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Ipv6Address: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LicenseServer" }),
);

export type LicenseServer = typeof LicenseServer.Type;

export const CredentialsProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        SecretsManagerCredentialsProvider: SecretsManagerCredentialsProvider,
      }).annotate({ title: "SecretsManagerCredentialsProvider" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CredentialsProvider" }),
);

export type CredentialsProvider = typeof CredentialsProvider.Type;

export const LicenseServerEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityProviderArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ServerType: Schema_optionalKey(optionalRestJsonMember(ServerType)),
    ServerEndpoint: Schema_optionalKey(optionalRestJsonMember(ServerEndpoint)),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LicenseServerEndpointId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LicenseServerEndpointArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    LicenseServerEndpointProvisioningStatus: Schema_optionalKey(
      optionalRestJsonMember(LicenseServerEndpointProvisioningStatus),
    ),
    LicenseServers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(LicenseServer)),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "LicenseServerEndpoint" }),
);

export type LicenseServerEndpoint = typeof LicenseServerEndpoint.Type;

export const ActiveDirectorySettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DomainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DomainIpv4List: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    DomainIpv6List: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_7)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    DomainCredentialsProvider: Schema_optionalKey(
      optionalRestJsonMember(CredentialsProvider),
    ),
    DomainNetworkSettings: Schema_optionalKey(
      optionalRestJsonMember(DomainNetworkSettings),
    ),
  }).annotate({ identifier: "ActiveDirectorySettings" }),
);

export type ActiveDirectorySettings = typeof ActiveDirectorySettings.Type;

export const RdsSalSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RdsSalCredentialsProvider: CredentialsProvider,
  }).annotate({ identifier: "RdsSalSettings" }),
);

export type RdsSalSettings = typeof RdsSalSettings.Type;

export const DeleteLicenseServerEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseServerEndpoint: Schema_optionalKey(
        optionalRestJsonMember(LicenseServerEndpoint),
      ),
    }),
  );

export type DeleteLicenseServerEndpointResponseContent =
  typeof DeleteLicenseServerEndpointResponseContent.Type;

export const ListLicenseServerEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LicenseServerEndpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LicenseServerEndpoint)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLicenseServerEndpointsResponseContent =
  typeof ListLicenseServerEndpointsResponseContent.Type;

export const ActiveDirectoryIdentityProvider = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DirectoryId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      ActiveDirectorySettings: Schema_optionalKey(
        optionalRestJsonMember(ActiveDirectorySettings),
      ),
      ActiveDirectoryType: Schema_optionalKey(
        optionalRestJsonMember(ActiveDirectoryType),
      ),
      IsSharedActiveDirectory: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "ActiveDirectoryIdentityProvider" }),
);

export type ActiveDirectoryIdentityProvider =
  typeof ActiveDirectoryIdentityProvider.Type;

export const ServerSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        RdsSalSettings: RdsSalSettings,
      }).annotate({ title: "RdsSalSettings" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServerSettings" }),
);

export type ServerSettings = typeof ServerSettings.Type;

export const IdentityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ActiveDirectoryIdentityProvider: ActiveDirectoryIdentityProvider,
      }).annotate({ title: "ActiveDirectoryIdentityProvider" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdentityProvider" }),
);

export type IdentityProvider = typeof IdentityProvider.Type;

export const LicenseServerSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServerType: ServerType,
    ServerSettings: ServerSettings,
  }).annotate({ identifier: "LicenseServerSettings" }),
);

export type LicenseServerSettings = typeof LicenseServerSettings.Type;

export const AssociateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_String,
    InstanceId: Schema_String,
    IdentityProvider: IdentityProvider,
    Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type AssociateUserRequest = typeof AssociateUserRequest.Type;

export const DeregisterIdentityProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityProvider: Schema_optionalKey(
        optionalRestJsonMember(IdentityProvider),
      ),
      Product: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type DeregisterIdentityProviderRequest =
  typeof DeregisterIdentityProviderRequest.Type;

export const DisassociateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    InstanceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IdentityProvider: Schema_optionalKey(
      optionalRestJsonMember(IdentityProvider),
    ),
    InstanceUserArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type DisassociateUserRequest = typeof DisassociateUserRequest.Type;

export const ListProductSubscriptionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Product: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityProvider: IdentityProvider,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListProductSubscriptionsRequest =
  typeof ListProductSubscriptionsRequest.Type;

export const ListUserAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceId: Schema_String,
      IdentityProvider: IdentityProvider,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Filters: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Filter))),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListUserAssociationsRequest =
  typeof ListUserAssociationsRequest.Type;

export const RegisterIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      IdentityProvider: IdentityProvider,
      Product: Schema_String,
      Settings: Schema_optionalKey(optionalRestJsonMember(Settings)),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type RegisterIdentityProviderRequest =
  typeof RegisterIdentityProviderRequest.Type;

export const StartProductSubscriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Username: Schema_String,
      IdentityProvider: IdentityProvider,
      Product: Schema_String,
      Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type StartProductSubscriptionRequest =
  typeof StartProductSubscriptionRequest.Type;

export const StopProductSubscriptionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Username: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityProvider: Schema_optionalKey(
        optionalRestJsonMember(IdentityProvider),
      ),
      Product: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ProductUserArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type StopProductSubscriptionRequest =
  typeof StopProductSubscriptionRequest.Type;

export const UpdateIdentityProviderSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityProvider: Schema_optionalKey(
        optionalRestJsonMember(IdentityProvider),
      ),
      Product: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      IdentityProviderArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      UpdateSettings: UpdateSettings,
    }),
  );

export type UpdateIdentityProviderSettingsRequest =
  typeof UpdateIdentityProviderSettingsRequest.Type;

export const InstanceUserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_String,
    InstanceId: Schema_String,
    IdentityProvider: IdentityProvider,
    Status: Schema_String,
    InstanceUserArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AssociationDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DisassociationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "InstanceUserSummary" }),
);

export type InstanceUserSummary = typeof InstanceUserSummary.Type;

export const IdentityProviderSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IdentityProvider: IdentityProvider,
    Settings: Settings,
    Product: Schema_String,
    Status: Schema_String,
    IdentityProviderArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    FailureMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OwnerAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IdentityProviderSummary" }),
);

export type IdentityProviderSummary = typeof IdentityProviderSummary.Type;

export const InstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceId: Schema_String,
    Status: Schema_String,
    Products: Schema_Array(Schema_String),
    LastStatusCheckDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    OwnerAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IdentityProvider: Schema_optionalKey(
      optionalRestJsonMember(IdentityProvider),
    ),
  }).annotate({ identifier: "InstanceSummary" }),
);

export type InstanceSummary = typeof InstanceSummary.Type;

export const ProductUserSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_String,
    Product: Schema_String,
    IdentityProvider: IdentityProvider,
    Status: Schema_String,
    ProductUserArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Domain: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubscriptionStartDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    SubscriptionEndDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LicenseExpirationDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ProductUserSummary" }),
);

export type ProductUserSummary = typeof ProductUserSummary.Type;

export const CreateLicenseServerEndpointRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityProviderArn: Schema_String.check(schemaPattern),
      LicenseServerSettings: LicenseServerSettings,
      Tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateLicenseServerEndpointRequest =
  typeof CreateLicenseServerEndpointRequest.Type;

export const AssociateUserResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceUserSummary: InstanceUserSummary,
    }),
);

export type AssociateUserResponseContent =
  typeof AssociateUserResponseContent.Type;

export const DisassociateUserResponseContent = AssociateUserResponseContent;

export type DisassociateUserResponseContent =
  typeof DisassociateUserResponseContent.Type;

export const ListUserAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstanceUserSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceUserSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListUserAssociationsResponseContent =
  typeof ListUserAssociationsResponseContent.Type;

export const DeregisterIdentityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityProviderSummary: IdentityProviderSummary,
    }),
  );

export type DeregisterIdentityProviderResponseContent =
  typeof DeregisterIdentityProviderResponseContent.Type;

export const ListIdentityProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      IdentityProviderSummaries: Schema_Array(IdentityProviderSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListIdentityProvidersResponseContent =
  typeof ListIdentityProvidersResponseContent.Type;

export const RegisterIdentityProviderResponseContent =
  DeregisterIdentityProviderResponseContent;

export type RegisterIdentityProviderResponseContent =
  typeof RegisterIdentityProviderResponseContent.Type;

export const UpdateIdentityProviderSettingsResponseContent =
  DeregisterIdentityProviderResponseContent;

export type UpdateIdentityProviderSettingsResponseContent =
  typeof UpdateIdentityProviderSettingsResponseContent.Type;

export const ListInstancesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstanceSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(InstanceSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListInstancesResponseContent =
  typeof ListInstancesResponseContent.Type;

export const ListProductSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductUserSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProductUserSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProductSubscriptionsResponseContent =
  typeof ListProductSubscriptionsResponseContent.Type;

export const StartProductSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductUserSummary: ProductUserSummary,
    }),
  );

export type StartProductSubscriptionResponseContent =
  typeof StartProductSubscriptionResponseContent.Type;

export const StopProductSubscriptionResponseContent =
  StartProductSubscriptionResponseContent;

export type StopProductSubscriptionResponseContent =
  typeof StopProductSubscriptionResponseContent.Type;
