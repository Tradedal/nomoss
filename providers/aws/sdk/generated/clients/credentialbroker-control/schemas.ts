// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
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
  optionalKey,
  Array as Schema_Array,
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
      "^(arn:aws(?:-cn|-us-gov)?:credentialbroker:[a-z0-9-]+:[0-9]{12}:credentialproviderpool\\/[a-z0-9]{1,64}|[a-z0-9]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]{1,128}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):credentialbroker:[a-z0-9-]{1,64}:[0-9]{12}:credentialproviderpool\\/[a-z0-9]{1,64}\\/credentialprovider\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):credentialbroker:[a-z0-9-]{1,64}:[0-9]{12}:credentialproviderpool\\/[a-z0-9]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):sso::[0-9]{12}:application\\/ssoins-[0-9a-f]{16}\\/apl-[0-9a-f]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:aws(?:-cn|-us-gov)?:credentialbroker:[a-z0-9-]+:[0-9]{12}:credentialproviderpool\\/[a-z0-9]{1,64}\\/credentialprovider\\/[a-z0-9]{1,64}|[a-z0-9]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov|aws-iso|aws-iso-b):credentialbroker:[a-z0-9-]*:[0-9]{12}:credentialproviderpool\\/[a-z0-9]+((\\/credentialprovider\\/[a-z0-9]+)?)$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):sso:::instance\\/ssoins-[0-9a-f]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/(\\[[0-9A-Fa-f:]+\\]|[^\\s:/?#\\[\\]]+)(:[0-9]+)?(\\/[^\\s]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/[^\\s]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):kms:[a-zA-Z0-9-]+:[0-9]{12}:(key\\/[a-zA-Z0-9-]{36}|alias\\/[a-zA-Z0-9/_-]{1,250})|alias\\/[a-zA-Z0-9/_-]{1,250})$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov|aws-cn|aws-iso|aws-iso-b|aws-iso-e|aws-iso-f|aws-eusc):secretsmanager:[a-zA-Z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/[^\\s?#]+\\/\\.well-known\\/(openid-configuration|oauth-authorization-server)(\\/[^\\s?#]+)?$",
      "u",
    ),
  ),
);

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeleteCredentialProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      credentialProviderPoolIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      credentialProviderIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
    }),
);

export type DeleteCredentialProviderRequest =
  typeof DeleteCredentialProviderRequest.Type;

export const DeleteCredentialProviderPoolRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderPoolIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteCredentialProviderPoolRequest =
  typeof DeleteCredentialProviderPoolRequest.Type;

export const GetCredentialProviderRequest = DeleteCredentialProviderRequest;

export type GetCredentialProviderRequest =
  typeof GetCredentialProviderRequest.Type;

export const GetCredentialProviderPoolRequest =
  DeleteCredentialProviderPoolRequest;

export type GetCredentialProviderPoolRequest =
  typeof GetCredentialProviderPoolRequest.Type;

export const ListCredentialProviderPoolsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nameContains: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
    }),
  );

export type ListCredentialProviderPoolsRequest =
  typeof ListCredentialProviderPoolsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
      schemaPattern_9,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderType" }),
);

export type ProviderType = typeof ProviderType.Type;

export const ProviderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderStatus" }),
);

export type ProviderStatus = typeof ProviderStatus.Type;

export const AccessDeniedReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccessDeniedReason" }),
);

export type AccessDeniedReason = typeof AccessDeniedReason.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      idcInstanceArn: Schema_String.check(schemaPattern_10),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration =
  typeof IdentityCenterConfiguration.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const CustomerManagedEncryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    kmsKeyIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "CustomerManagedEncryption" }),
);

export type CustomerManagedEncryption = typeof CustomerManagedEncryption.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GrantType" }),
);

export type GrantType = typeof GrantType.Type;

export const EncryptionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionSource" }),
);

export type EncryptionSource = typeof EncryptionSource.Type;

export const SecretReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    secretId: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    jsonKey: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
  }).annotate({ identifier: "SecretReference" }),
);

export type SecretReference = typeof SecretReference.Type;

export const SecretSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SecretSource" }),
);

export type SecretSource = typeof SecretSource.Type;

export const ClientAuthenticationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientAuthenticationMethod" }),
);

export type ClientAuthenticationMethod = typeof ClientAuthenticationMethod.Type;

export const AuthorizationServerMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      issuer: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      tokenEndpoint: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_12,
      ),
      authorizationEndpoint: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "AuthorizationServerMetadata" }),
);

export type AuthorizationServerMetadata =
  typeof AuthorizationServerMetadata.Type;

export const ClientSecretSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientSecretSource" }),
);

export type ClientSecretSource = typeof ClientSecretSource.Type;

export const CredentialBrokerSelfSubjectTokenSource =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "CredentialBrokerSelfSubjectTokenSource" }),
  );

export type CredentialBrokerSelfSubjectTokenSource =
  typeof CredentialBrokerSelfSubjectTokenSource.Type;

export const ActorTokenContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActorTokenContent" }),
);

export type ActorTokenContent = typeof ActorTokenContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1010),
      schemaPattern_9,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListCredentialProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      credentialProviderPoolIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      nameContains: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      providerTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProviderType).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListCredentialProvidersRequest =
  typeof ListCredentialProvidersRequest.Type;

export const DeleteCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderArn: Schema_String.check(schemaPattern_4),
      credentialProviderId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      providerType: ProviderType,
      status: ProviderStatus,
    }),
  );

export type DeleteCredentialProviderResponseContent =
  typeof DeleteCredentialProviderResponseContent.Type;

export const CredentialProviderSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    credentialProviderArn: Schema_String.check(schemaPattern_4),
    credentialProviderId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    credentialProviderPoolId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
    providerType: ProviderType,
    status: ProviderStatus,
    statusReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CredentialProviderSummary" }),
);

export type CredentialProviderSummary = typeof CredentialProviderSummary.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(AccessDeniedReason)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    reason: ConflictExceptionReason,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeleteCredentialProviderPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderPoolArn: Schema_String.check(schemaPattern_6),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      status: Status,
    }),
  );

export type DeleteCredentialProviderPoolResponseContent =
  typeof DeleteCredentialProviderPoolResponseContent.Type;

export const CredentialProviderPoolSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      credentialProviderPoolArn: Schema_String.check(schemaPattern_6),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      status: Status,
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "CredentialProviderPoolSummary" }),
);

export type CredentialProviderPoolSummary =
  typeof CredentialProviderPoolSummary.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        customerManaged: CustomerManagedEncryption,
      }).annotate({ title: "customerManaged" }),
      Struct({
        serviceManaged: Unit,
      }).annotate({ title: "serviceManaged" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const IdentityCenterUpdate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        associate: IdentityCenterConfiguration,
      }).annotate({ title: "associate" }),
      Struct({
        disassociate: Unit,
      }).annotate({ title: "disassociate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IdentityCenterUpdate" }),
);

export type IdentityCenterUpdate = typeof IdentityCenterUpdate.Type;

export const ProviderEncryptionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          customerManaged: CustomerManagedEncryption,
        }).annotate({ title: "customerManaged" }),
        Struct({
          inheritFromPool: Unit,
        }).annotate({ title: "inheritFromPool" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ProviderEncryptionConfiguration" }),
);

export type ProviderEncryptionConfiguration =
  typeof ProviderEncryptionConfiguration.Type;

export const ApiKeySecretInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        apiKey: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(65536),
        ),
      }).annotate({ title: "apiKey" }),
      Struct({
        apiKeySecretReference: SecretReference,
      }).annotate({ title: "apiKeySecretReference" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApiKeySecretInput" }),
);

export type ApiKeySecretInput = typeof ApiKeySecretInput.Type;

export const ClientSecretInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        clientSecret: Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      }).annotate({ title: "clientSecret" }),
      Struct({
        clientSecretReference: SecretReference,
      }).annotate({ title: "clientSecretReference" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClientSecretInput" }),
);

export type ClientSecretInput = typeof ClientSecretInput.Type;

export const ApiKeySecretOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiKeySecretArn: Schema_String.check(schemaPattern_14),
    apiKeySecretSource: SecretSource,
    apiKeySecretJsonKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "ApiKeySecretOutput" }),
);

export type ApiKeySecretOutput = typeof ApiKeySecretOutput.Type;

export const OAuthDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        discoveryUrl: Schema_String.check(schemaPattern_15),
      }).annotate({ title: "discoveryUrl" }),
      Struct({
        authorizationServerMetadata: AuthorizationServerMetadata,
      }).annotate({ title: "authorizationServerMetadata" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OAuthDiscovery" }),
);

export type OAuthDiscovery = typeof OAuthDiscovery.Type;

export const ClientAuthenticationConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientAuthenticationMethod: optionalKey(
        optionalRestJsonMember(ClientAuthenticationMethod),
      ),
      clientId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      clientSecretArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
      ),
      clientSecretJsonKey: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
        ),
      ),
      clientSecretSource: optionalKey(
        optionalRestJsonMember(ClientSecretSource),
      ),
    }).annotate({ identifier: "ClientAuthenticationConfigurationOutput" }),
  );

export type ClientAuthenticationConfigurationOutput =
  typeof ClientAuthenticationConfigurationOutput.Type;

export const SubjectTokenSourceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          iamIdentityCenter: Unit,
        }).annotate({ title: "iamIdentityCenter" }),
        Struct({
          credentialProvider: Schema_String.check(schemaPattern_4),
        }).annotate({ title: "credentialProvider" }),
        Struct({
          credentialProviderSelf: CredentialBrokerSelfSubjectTokenSource,
        }).annotate({ title: "credentialProviderSelf" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "SubjectTokenSourceConfiguration" }),
);

export type SubjectTokenSourceConfiguration =
  typeof SubjectTokenSourceConfiguration.Type;

export const TokenExchangeActorConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actorTokenContent: ActorTokenContent,
      actorTokenScopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
    }).annotate({ identifier: "TokenExchangeActorConfigurationInput" }),
  );

export type TokenExchangeActorConfigurationInput =
  typeof TokenExchangeActorConfigurationInput.Type;

export const TokenExchangeActorConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      actorTokenContent: ActorTokenContent,
      actorTokenScopes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
          ).check(isMinLength(1), isMaxLength(50)),
        ),
      ),
    }).annotate({ identifier: "TokenExchangeActorConfigurationOutput" }),
  );

export type TokenExchangeActorConfigurationOutput =
  typeof TokenExchangeActorConfigurationOutput.Type;

export const ListCredentialProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(CredentialProviderSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListCredentialProvidersResponseContent =
  typeof ListCredentialProvidersResponseContent.Type;

export const ListCredentialProviderPoolsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(CredentialProviderPoolSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListCredentialProviderPoolsResponseContent =
  typeof ListCredentialProviderPoolsResponseContent.Type;

export const CreateCredentialProviderPoolRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      identityCenterConfiguration: optionalKey(
        optionalRestJsonMember(IdentityCenterConfiguration),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCredentialProviderPoolRequest =
  typeof CreateCredentialProviderPoolRequest.Type;

export const CreateCredentialProviderPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderPoolArn: Schema_String.check(schemaPattern_6),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      status: Status,
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      identityCenterConfiguration: optionalKey(
        optionalRestJsonMember(IdentityCenterConfiguration),
      ),
      identityCenterApplicationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateCredentialProviderPoolResponseContent =
  typeof CreateCredentialProviderPoolResponseContent.Type;

export const GetCredentialProviderPoolResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderPoolArn: Schema_String.check(schemaPattern_6),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      status: Status,
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      identityCenterConfiguration: optionalKey(
        optionalRestJsonMember(IdentityCenterConfiguration),
      ),
      identityCenterApplicationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetCredentialProviderPoolResponseContent =
  typeof GetCredentialProviderPoolResponseContent.Type;

export const UpdateCredentialProviderPoolResponseContent =
  CreateCredentialProviderPoolResponseContent;

export type UpdateCredentialProviderPoolResponseContent =
  typeof UpdateCredentialProviderPoolResponseContent.Type;

export const UpdateCredentialProviderPoolRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderPoolIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      identityCenterUpdate: optionalKey(
        optionalRestJsonMember(IdentityCenterUpdate),
      ),
    }),
  );

export type UpdateCredentialProviderPoolRequest =
  typeof UpdateCredentialProviderPoolRequest.Type;

export const ApiKeyCredentialProviderConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      apiKeySecretInput: optionalKey(optionalRestJsonMember(ApiKeySecretInput)),
    }).annotate({ identifier: "ApiKeyCredentialProviderConfigurationInput" }),
  );

export type ApiKeyCredentialProviderConfigurationInput =
  typeof ApiKeyCredentialProviderConfigurationInput.Type;

export const ClientAuthenticationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientAuthenticationMethod: optionalKey(
        optionalRestJsonMember(ClientAuthenticationMethod),
      ),
      clientId: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
      clientSecret: optionalKey(optionalRestJsonMember(ClientSecretInput)),
    }).annotate({ identifier: "ClientAuthenticationConfigurationInput" }),
  );

export type ClientAuthenticationConfigurationInput =
  typeof ClientAuthenticationConfigurationInput.Type;

export const ApiKeyCredentialProviderConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      apiKeySecretOutput: optionalKey(
        optionalRestJsonMember(ApiKeySecretOutput),
      ),
    }).annotate({ identifier: "ApiKeyCredentialProviderConfigurationOutput" }),
  );

export type ApiKeyCredentialProviderConfigurationOutput =
  typeof ApiKeyCredentialProviderConfigurationOutput.Type;

export const GithubOAuthConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
    }).annotate({ identifier: "GithubOAuthConfigurationOutput" }),
);

export type GithubOAuthConfigurationOutput =
  typeof GithubOAuthConfigurationOutput.Type;

export const GoogleOAuthConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
    }).annotate({ identifier: "GoogleOAuthConfigurationOutput" }),
);

export type GoogleOAuthConfigurationOutput =
  typeof GoogleOAuthConfigurationOutput.Type;

export const AtlassianOAuthConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
    }).annotate({ identifier: "AtlassianOAuthConfigurationOutput" }),
  );

export type AtlassianOAuthConfigurationOutput =
  typeof AtlassianOAuthConfigurationOutput.Type;

export const SlackOAuthConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
    }).annotate({ identifier: "SlackOAuthConfigurationOutput" }),
);

export type SlackOAuthConfigurationOutput =
  typeof SlackOAuthConfigurationOutput.Type;

export const LinkedinOAuthConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
    }).annotate({ identifier: "LinkedinOAuthConfigurationOutput" }),
  );

export type LinkedinOAuthConfigurationOutput =
  typeof LinkedinOAuthConfigurationOutput.Type;

export const TokenExchangeRequesterConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          requesterClientAuthenticationConfiguration:
            ClientAuthenticationConfigurationOutput,
        }).annotate({ title: "requesterClientAuthenticationConfiguration" }),
        Struct({
          noClient: Unit,
        }).annotate({ title: "noClient" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TokenExchangeRequesterConfigurationOutput" }),
  );

export type TokenExchangeRequesterConfigurationOutput =
  typeof TokenExchangeRequesterConfigurationOutput.Type;

export const GithubOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
    }).annotate({ identifier: "GithubOAuthConfigurationInput" }),
);

export type GithubOAuthConfigurationInput =
  typeof GithubOAuthConfigurationInput.Type;

export const GoogleOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
    }).annotate({ identifier: "GoogleOAuthConfigurationInput" }),
);

export type GoogleOAuthConfigurationInput =
  typeof GoogleOAuthConfigurationInput.Type;

export const AtlassianOAuthConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
    }).annotate({ identifier: "AtlassianOAuthConfigurationInput" }),
  );

export type AtlassianOAuthConfigurationInput =
  typeof AtlassianOAuthConfigurationInput.Type;

export const SlackOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
    }).annotate({ identifier: "SlackOAuthConfigurationInput" }),
);

export type SlackOAuthConfigurationInput =
  typeof SlackOAuthConfigurationInput.Type;

export const LinkedinOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
    }).annotate({ identifier: "LinkedinOAuthConfigurationInput" }),
);

export type LinkedinOAuthConfigurationInput =
  typeof LinkedinOAuthConfigurationInput.Type;

export const TokenExchangeRequesterConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          requesterClientAuthenticationConfiguration:
            ClientAuthenticationConfigurationInput,
        }).annotate({ title: "requesterClientAuthenticationConfiguration" }),
        Struct({
          noClient: Unit,
        }).annotate({ title: "noClient" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "TokenExchangeRequesterConfigurationInput" }),
  );

export type TokenExchangeRequesterConfigurationInput =
  typeof TokenExchangeRequesterConfigurationInput.Type;

export const OnBehalfOfTokenExchangeConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subjectTokenSource: SubjectTokenSourceConfiguration,
      tokenExchangeActorConfiguration: optionalKey(
        optionalRestJsonMember(TokenExchangeActorConfigurationOutput),
      ),
      tokenExchangeRequesterConfiguration: optionalKey(
        optionalRestJsonMember(TokenExchangeRequesterConfigurationOutput),
      ),
    }).annotate({ identifier: "OnBehalfOfTokenExchangeConfigurationOutput" }),
  );

export type OnBehalfOfTokenExchangeConfigurationOutput =
  typeof OnBehalfOfTokenExchangeConfigurationOutput.Type;

export const OnBehalfOfTokenExchangeConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subjectTokenSource: SubjectTokenSourceConfiguration,
      tokenExchangeActorConfiguration: optionalKey(
        optionalRestJsonMember(TokenExchangeActorConfigurationInput),
      ),
      tokenExchangeRequesterConfiguration: optionalKey(
        optionalRestJsonMember(TokenExchangeRequesterConfigurationInput),
      ),
    }).annotate({ identifier: "OnBehalfOfTokenExchangeConfigurationInput" }),
  );

export type OnBehalfOfTokenExchangeConfigurationInput =
  typeof OnBehalfOfTokenExchangeConfigurationInput.Type;

export const CognitoOAuthConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationOutput),
      ),
    }).annotate({ identifier: "CognitoOAuthConfigurationOutput" }),
);

export type CognitoOAuthConfigurationOutput =
  typeof CognitoOAuthConfigurationOutput.Type;

export const MicrosoftOAuthConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationOutput),
      ),
    }).annotate({ identifier: "MicrosoftOAuthConfigurationOutput" }),
  );

export type MicrosoftOAuthConfigurationOutput =
  typeof MicrosoftOAuthConfigurationOutput.Type;

export const OktaOAuthConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationOutput),
      ),
    }).annotate({ identifier: "OktaOAuthConfigurationOutput" }),
);

export type OktaOAuthConfigurationOutput =
  typeof OktaOAuthConfigurationOutput.Type;

export const SalesforceOAuthConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationOutput),
      ),
    }).annotate({ identifier: "SalesforceOAuthConfigurationOutput" }),
  );

export type SalesforceOAuthConfigurationOutput =
  typeof SalesforceOAuthConfigurationOutput.Type;

export const CustomOAuthConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      oauthDiscovery: optionalKey(optionalRestJsonMember(OAuthDiscovery)),
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationOutput),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationOutput),
      ),
    }).annotate({ identifier: "CustomOAuthConfigurationOutput" }),
);

export type CustomOAuthConfigurationOutput =
  typeof CustomOAuthConfigurationOutput.Type;

export const CognitoOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
      userPoolId: Schema_String.check(isMinLength(1), isMaxCodePoints(55)),
      cognitoRegion: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationInput),
      ),
    }).annotate({ identifier: "CognitoOAuthConfigurationInput" }),
);

export type CognitoOAuthConfigurationInput =
  typeof CognitoOAuthConfigurationInput.Type;

export const MicrosoftOAuthConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
      tenantId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationInput),
      ),
    }).annotate({ identifier: "MicrosoftOAuthConfigurationInput" }),
  );

export type MicrosoftOAuthConfigurationInput =
  typeof MicrosoftOAuthConfigurationInput.Type;

export const OktaOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
      oktaDomain: Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationInput),
      ),
    }).annotate({ identifier: "OktaOAuthConfigurationInput" }),
);

export type OktaOAuthConfigurationInput =
  typeof OktaOAuthConfigurationInput.Type;

export const SalesforceOAuthConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
      instanceUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationInput),
      ),
    }).annotate({ identifier: "SalesforceOAuthConfigurationInput" }),
  );

export type SalesforceOAuthConfigurationInput =
  typeof SalesforceOAuthConfigurationInput.Type;

export const CustomOAuthConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientAuthenticationConfiguration: optionalKey(
        optionalRestJsonMember(ClientAuthenticationConfigurationInput),
      ),
      oauthDiscovery: OAuthDiscovery,
      onBehalfOfTokenExchangeConfiguration: optionalKey(
        optionalRestJsonMember(OnBehalfOfTokenExchangeConfigurationInput),
      ),
    }).annotate({ identifier: "CustomOAuthConfigurationInput" }),
);

export type CustomOAuthConfigurationInput =
  typeof CustomOAuthConfigurationInput.Type;

export const OAuthVendorConfigurationOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          githubConfiguration: GithubOAuthConfigurationOutput,
        }).annotate({ title: "githubConfiguration" }),
        Struct({
          googleConfiguration: GoogleOAuthConfigurationOutput,
        }).annotate({ title: "googleConfiguration" }),
        Struct({
          cognitoConfiguration: CognitoOAuthConfigurationOutput,
        }).annotate({ title: "cognitoConfiguration" }),
        Struct({
          microsoftConfiguration: MicrosoftOAuthConfigurationOutput,
        }).annotate({ title: "microsoftConfiguration" }),
        Struct({
          atlassianConfiguration: AtlassianOAuthConfigurationOutput,
        }).annotate({ title: "atlassianConfiguration" }),
        Struct({
          oktaConfiguration: OktaOAuthConfigurationOutput,
        }).annotate({ title: "oktaConfiguration" }),
        Struct({
          slackConfiguration: SlackOAuthConfigurationOutput,
        }).annotate({ title: "slackConfiguration" }),
        Struct({
          salesforceConfiguration: SalesforceOAuthConfigurationOutput,
        }).annotate({ title: "salesforceConfiguration" }),
        Struct({
          linkedinConfiguration: LinkedinOAuthConfigurationOutput,
        }).annotate({ title: "linkedinConfiguration" }),
        Struct({
          customConfiguration: CustomOAuthConfigurationOutput,
        }).annotate({ title: "customConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OAuthVendorConfigurationOutput" }),
);

export type OAuthVendorConfigurationOutput =
  typeof OAuthVendorConfigurationOutput.Type;

export const OAuthVendorConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          githubConfiguration: GithubOAuthConfigurationInput,
        }).annotate({ title: "githubConfiguration" }),
        Struct({
          googleConfiguration: GoogleOAuthConfigurationInput,
        }).annotate({ title: "googleConfiguration" }),
        Struct({
          cognitoConfiguration: CognitoOAuthConfigurationInput,
        }).annotate({ title: "cognitoConfiguration" }),
        Struct({
          microsoftConfiguration: MicrosoftOAuthConfigurationInput,
        }).annotate({ title: "microsoftConfiguration" }),
        Struct({
          atlassianConfiguration: AtlassianOAuthConfigurationInput,
        }).annotate({ title: "atlassianConfiguration" }),
        Struct({
          oktaConfiguration: OktaOAuthConfigurationInput,
        }).annotate({ title: "oktaConfiguration" }),
        Struct({
          slackConfiguration: SlackOAuthConfigurationInput,
        }).annotate({ title: "slackConfiguration" }),
        Struct({
          salesforceConfiguration: SalesforceOAuthConfigurationInput,
        }).annotate({ title: "salesforceConfiguration" }),
        Struct({
          linkedinConfiguration: LinkedinOAuthConfigurationInput,
        }).annotate({ title: "linkedinConfiguration" }),
        Struct({
          customConfiguration: CustomOAuthConfigurationInput,
        }).annotate({ title: "customConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OAuthVendorConfigurationInput" }),
);

export type OAuthVendorConfigurationInput =
  typeof OAuthVendorConfigurationInput.Type;

export const OAuthCredentialProviderConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      allowedGrantTypes: Schema_Array(GrantType).check(
        isMinLength(1),
        isMaxLength(4),
      ),
      vendorConfigurationOutput: optionalKey(
        optionalRestJsonMember(OAuthVendorConfigurationOutput),
      ),
      encryptionConfiguration: optionalKey(
        optionalRestJsonMember(EncryptionConfiguration),
      ),
      encryptionSource: optionalKey(optionalRestJsonMember(EncryptionSource)),
      identityCenterApplicationArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      idcInstanceArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      allowedSessionBindingUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_11,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      callbackUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_12,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OAuthCredentialProviderConfigurationOutput" }),
  );

export type OAuthCredentialProviderConfigurationOutput =
  typeof OAuthCredentialProviderConfigurationOutput.Type;

export const OAuthCredentialProviderConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      allowedGrantTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GrantType).check(isMinLength(1), isMaxLength(4)),
        ),
      ),
      vendorConfigurationInput: optionalKey(
        optionalRestJsonMember(OAuthVendorConfigurationInput),
      ),
      allowedSessionBindingUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(2048),
              schemaPattern_11,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      providerEncryptionConfiguration: optionalKey(
        optionalRestJsonMember(ProviderEncryptionConfiguration),
      ),
    }).annotate({ identifier: "OAuthCredentialProviderConfigurationInput" }),
  );

export type OAuthCredentialProviderConfigurationInput =
  typeof OAuthCredentialProviderConfigurationInput.Type;

export const CredentialProviderConfigurationOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oauthConfiguration: OAuthCredentialProviderConfigurationOutput,
        }).annotate({ title: "oauthConfiguration" }),
        Struct({
          apiKeyConfiguration: ApiKeyCredentialProviderConfigurationOutput,
        }).annotate({ title: "apiKeyConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CredentialProviderConfigurationOutput" }),
  );

export type CredentialProviderConfigurationOutput =
  typeof CredentialProviderConfigurationOutput.Type;

export const CredentialProviderConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          oauthConfiguration: OAuthCredentialProviderConfigurationInput,
        }).annotate({ title: "oauthConfiguration" }),
        Struct({
          apiKeyConfiguration: ApiKeyCredentialProviderConfigurationInput,
        }).annotate({ title: "apiKeyConfiguration" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "CredentialProviderConfigurationInput" }),
  );

export type CredentialProviderConfigurationInput =
  typeof CredentialProviderConfigurationInput.Type;

export const CreateCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderArn: Schema_String.check(schemaPattern_4),
      credentialProviderId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      providerType: ProviderType,
      status: ProviderStatus,
      providerConfiguration: optionalKey(
        optionalRestJsonMember(CredentialProviderConfigurationOutput),
      ),
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateCredentialProviderResponseContent =
  typeof CreateCredentialProviderResponseContent.Type;

export const GetCredentialProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      credentialProviderArn: Schema_String.check(schemaPattern_4),
      credentialProviderId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      credentialProviderPoolId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      providerType: ProviderType,
      status: ProviderStatus,
      providerConfiguration: optionalKey(
        optionalRestJsonMember(CredentialProviderConfigurationOutput),
      ),
      statusReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetCredentialProviderResponseContent =
  typeof GetCredentialProviderResponseContent.Type;

export const UpdateCredentialProviderResponseContent =
  GetCredentialProviderResponseContent;

export type UpdateCredentialProviderResponseContent =
  typeof UpdateCredentialProviderResponseContent.Type;

export const CreateCredentialProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      credentialProviderPoolIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_2,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      providerConfigurationInput: CredentialProviderConfigurationInput,
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateCredentialProviderRequest =
  typeof CreateCredentialProviderRequest.Type;

export const UpdateCredentialProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      credentialProviderPoolIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      credentialProviderIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      providerConfigurationInput: optionalKey(
        optionalRestJsonMember(CredentialProviderConfigurationInput),
      ),
    }),
);

export type UpdateCredentialProviderRequest =
  typeof UpdateCredentialProviderRequest.Type;
