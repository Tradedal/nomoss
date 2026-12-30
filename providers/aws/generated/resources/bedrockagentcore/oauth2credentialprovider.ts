// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\-_]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):secretsmanager:[A-Za-z0-9-]{1,64}:[0-9]{12}:secret:[a-zA-Z0-9-_/+=.@!]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-us-gov):bedrock-agentcore:[A-Za-z0-9-]{1,64}:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/oauth2credentialprovider\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const Oauth2AuthorizationServerMetadata = Schema.Struct({
  Issuer: Schema.String.annotate({
    description: "The issuer URL for the OAuth2 authorization server",
  }),
  AuthorizationEndpoint: Schema.String.annotate({
    description: "The authorization endpoint URL",
  }),
  TokenEndpoint: Schema.String.annotate({
    description: "The token endpoint URL",
  }),
  ResponseTypes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The supported response types",
    }),
  ),
}).annotate({
  description: "Authorization server metadata for the OAuth2 provider",
  identifier: "Oauth2AuthorizationServerMetadata",
});

const Oauth2Discovery = Schema.Struct({
  DiscoveryUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The discovery URL for the OAuth2 provider",
    }).check(resourcePattern_1),
  ),
  AuthorizationServerMetadata: Schema.optionalKey(
    Oauth2AuthorizationServerMetadata,
  ),
}).annotate({
  description: "Discovery information for an OAuth2 provider",
  identifier: "Oauth2Discovery",
});

const SecretReference = Schema.Struct({
  SecretId: Schema.String.annotate({
    description: "The ID or ARN of the secret in AWS Secrets Manager",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  JsonKey: Schema.String.annotate({
    description:
      "The JSON key within the secret that contains the credential value",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description:
    "A reference to a customer-provided secret stored in AWS Secrets Manager",
  identifier: "SecretReference",
});

const TokenExchangeGrantTypeConfig = Schema.Struct({
  ActorTokenContent: Schema.Literals([
    "NONE",
    "M2M",
    "AWS_IAM_ID_TOKEN_JWT",
  ]).annotate({ description: "The actor token content type" }),
  ActorTokenScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The actor token scopes. Only valid when ActorTokenContent is M2M.",
    }),
  ),
}).annotate({
  description: "Configuration for RFC 8693 Token Exchange",
  identifier: "TokenExchangeGrantTypeConfig",
});

const OnBehalfOfTokenExchangeConfig = Schema.Struct({
  GrantType: Schema.Literals([
    "TOKEN_EXCHANGE",
    "JWT_AUTHORIZATION_GRANT",
  ]).annotate({
    description: "The grant type for on-behalf-of token exchange",
  }),
  TokenExchangeGrantTypeConfig: Schema.optionalKey(
    TokenExchangeGrantTypeConfig,
  ),
}).annotate({
  description: "Configuration for on-behalf-of token exchange",
  identifier: "OnBehalfOfTokenExchangeConfig",
});

const CustomOauth2ProviderConfigInput = Schema.Struct({
  OauthDiscovery: Oauth2Discovery,
  ClientId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client ID for the custom OAuth2 provider",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client secret for the custom OAuth2 provider",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]).annotate({
      description: "The source of the client secret",
    }),
  ),
  OnBehalfOfTokenExchangeConfig: Schema.optionalKey(
    OnBehalfOfTokenExchangeConfig,
  ),
  ClientAuthenticationMethod: Schema.optionalKey(
    Schema.Literals([
      "CLIENT_SECRET_BASIC",
      "CLIENT_SECRET_POST",
      "AWS_IAM_ID_TOKEN_JWT",
    ]).annotate({
      description:
        "The client authentication method to use when authenticating with the token endpoint",
    }),
  ),
}).annotate({
  description: "Input configuration for a custom OAuth2 provider",
  identifier: "CustomOauth2ProviderConfigInput",
});

const GoogleOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
}).annotate({
  description: "Input configuration for a Google OAuth2 provider",
  identifier: "GoogleOauth2ProviderConfigInput",
});

const GithubOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
}).annotate({
  description: "Input configuration for a GitHub OAuth2 provider",
  identifier: "GithubOauth2ProviderConfigInput",
});

const SlackOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
}).annotate({
  description: "Input configuration for a Slack OAuth2 provider",
  identifier: "SlackOauth2ProviderConfigInput",
});

const SalesforceOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
}).annotate({
  description: "Input configuration for a Salesforce OAuth2 provider",
  identifier: "SalesforceOauth2ProviderConfigInput",
});

const MicrosoftOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
  TenantId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Microsoft Entra ID tenant ID",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description: "Input configuration for a Microsoft OAuth2 provider",
  identifier: "MicrosoftOauth2ProviderConfigInput",
});

const AtlassianOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
}).annotate({
  description: "Input configuration for an Atlassian OAuth2 provider",
  identifier: "AtlassianOauth2ProviderConfigInput",
});

const LinkedinOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
}).annotate({
  description: "Input configuration for a LinkedIn OAuth2 provider",
  identifier: "LinkedinOauth2ProviderConfigInput",
});

const IncludedOauth2ProviderConfigInput = Schema.Struct({
  ClientId: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
  ClientSecret: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  ClientSecretConfig: Schema.optionalKey(SecretReference),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]),
  ),
  Issuer: Schema.optionalKey(
    Schema.String.annotate({
      description: "Token issuer of your isolated OAuth2 application tenant",
    }),
  ),
  AuthorizationEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OAuth2 authorization endpoint for your isolated OAuth2 application tenant",
    }),
  ),
  TokenEndpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OAuth2 token endpoint for your isolated OAuth2 application tenant",
    }),
  ),
}).annotate({
  description: "Input configuration for a supported non-custom OAuth2 provider",
  identifier: "IncludedOauth2ProviderConfigInput",
});

const Oauth2ProviderConfigInput = Schema.Struct({
  CustomOauth2ProviderConfig: Schema.optionalKey(
    CustomOauth2ProviderConfigInput,
  ),
  GoogleOauth2ProviderConfig: Schema.optionalKey(
    GoogleOauth2ProviderConfigInput,
  ),
  GithubOauth2ProviderConfig: Schema.optionalKey(
    GithubOauth2ProviderConfigInput,
  ),
  SlackOauth2ProviderConfig: Schema.optionalKey(SlackOauth2ProviderConfigInput),
  SalesforceOauth2ProviderConfig: Schema.optionalKey(
    SalesforceOauth2ProviderConfigInput,
  ),
  MicrosoftOauth2ProviderConfig: Schema.optionalKey(
    MicrosoftOauth2ProviderConfigInput,
  ),
  AtlassianOauth2ProviderConfig: Schema.optionalKey(
    AtlassianOauth2ProviderConfigInput,
  ),
  LinkedinOauth2ProviderConfig: Schema.optionalKey(
    LinkedinOauth2ProviderConfigInput,
  ),
  IncludedOauth2ProviderConfig: Schema.optionalKey(
    IncludedOauth2ProviderConfigInput,
  ),
}).annotate({
  description: "Input configuration for an OAuth2 provider",
  identifier: "Oauth2ProviderConfigInput",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_2),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the OAuth2 credential provider",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  CredentialProviderVendor: Schema.Literals([
    "GoogleOauth2",
    "GithubOauth2",
    "SlackOauth2",
    "SalesforceOauth2",
    "MicrosoftOauth2",
    "CustomOauth2",
    "AtlassianOauth2",
    "LinkedinOauth2",
    "XOauth2",
    "OktaOauth2",
    "OneLoginOauth2",
    "PingOneOauth2",
    "FacebookOauth2",
    "YandexOauth2",
    "RedditOauth2",
    "ZoomOauth2",
    "TwitchOauth2",
    "SpotifyOauth2",
    "DropboxOauth2",
    "NotionOauth2",
    "HubspotOauth2",
    "CyberArkOauth2",
    "FusionAuthOauth2",
    "Auth0Oauth2",
    "CognitoOauth2",
  ]).annotate({ description: "The vendor of the OAuth2 credential provider" }),
  Oauth2ProviderConfigInput: Schema.optionalKey(Oauth2ProviderConfigInput),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "Tags to assign to the OAuth2 credential provider",
      })
      .check(Schema.isMaxLength(50)),
  ),
});

const ClientSecretArn = Schema.Struct({
  SecretArn: Schema.String.annotate({
    description: "The ARN of the secret in AWS Secrets Manager",
  }).check(resourcePattern_4),
}).annotate({
  description: "Contains information about a secret in AWS Secrets Manager",
  identifier: "ClientSecretArn",
});

const Oauth2ProviderConfigOutput = Schema.Struct({
  OauthDiscovery: Schema.optionalKey(Oauth2Discovery),
  ClientId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  ),
  OnBehalfOfTokenExchangeConfig: Schema.optionalKey(
    OnBehalfOfTokenExchangeConfig,
  ),
  ClientAuthenticationMethod: Schema.optionalKey(
    Schema.Literals([
      "CLIENT_SECRET_BASIC",
      "CLIENT_SECRET_POST",
      "AWS_IAM_ID_TOKEN_JWT",
    ]).annotate({
      description:
        "The client authentication method used when authenticating with the token endpoint",
    }),
  ),
}).annotate({
  description: "Output configuration for an OAuth2 provider",
  identifier: "Oauth2ProviderConfigOutput",
});

export type AWSOAuth2CredentialProviderProps =
  typeof AWSOAuth2CredentialProviderPropsSchema.Type;

export const AWSOAuth2CredentialProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "bedrockagentcore",
    resource: "oauth2credentialprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["CredentialProviderVendor"]],
    },
    primaryIdentifier: ["/properties/CredentialProviderArn"],
  });

export const AWSOAuth2CredentialProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOAuth2CredentialProviderResourceSchema,
);

export type AWSOAuth2CredentialProviderOutputs =
  typeof AWSOAuth2CredentialProviderOutputsSchema.Type;

export const AWSOAuth2CredentialProviderOutputsSchema = Schema.Struct({
  CredentialProviderArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the OAuth2 credential provider",
    }).check(resourcePattern_5),
  ),
  ClientSecretArn: Schema.optionalKey(ClientSecretArn),
  ClientSecretJsonKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The JSON key within the secret that contains the client secret value",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
  ClientSecretSource: Schema.optionalKey(
    Schema.Literals(["MANAGED", "EXTERNAL"]).annotate({
      description: "The source of the client secret",
    }),
  ),
  CallbackUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The callback URL for the OAuth2 authorization flow",
    }),
  ),
  Oauth2ProviderConfigOutput: Schema.optionalKey(Oauth2ProviderConfigOutput),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the credential provider was created",
      format: "date-time",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp when the credential provider was last updated",
      format: "date-time",
    }),
  ),
});

export type AWSOAuth2CredentialProviderRequest =
  typeof AWSOAuth2CredentialProviderRequestSchema.Type;

export const AWSOAuth2CredentialProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSOAuth2CredentialProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOAuth2CredentialProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("oauth2credentialprovider"),
});

/**
 * The AWSOAuth2CredentialProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOAuth2CredentialProviderResource<
  Props = AWSOAuth2CredentialProviderProps,
> extends ResourceDeclaration<
  typeof AWSOAuth2CredentialProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The CredentialProviderArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CredentialProviderArn() {
    return this.readOutput(
      "CredentialProviderArn",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.CredentialProviderArn,
      ),
    );
  }
  /**
   * The ClientSecretArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientSecretArn() {
    return this.readOutput(
      "ClientSecretArn",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.ClientSecretArn,
      ),
    );
  }
  /**
   * The ClientSecretJsonKey getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientSecretJsonKey() {
    return this.readOutput(
      "ClientSecretJsonKey",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.ClientSecretJsonKey,
      ),
    );
  }
  /**
   * The ClientSecretSource getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientSecretSource() {
    return this.readOutput(
      "ClientSecretSource",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.ClientSecretSource,
      ),
    );
  }
  /**
   * The CallbackUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CallbackUrl() {
    return this.readOutput(
      "CallbackUrl",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.CallbackUrl,
      ),
    );
  }
  /**
   * The Oauth2ProviderConfigOutput getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Oauth2ProviderConfigOutput() {
    return this.readOutput(
      "Oauth2ProviderConfigOutput",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields
          .Oauth2ProviderConfigOutput,
      ),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.CreatedTime,
      ),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(
        AWSOAuth2CredentialProviderOutputsSchema.fields.LastUpdatedTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSOAuth2CredentialProviderOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOAuth2CredentialProviderOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOAuth2CredentialProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOAuth2CredentialProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOAuth2CredentialProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOAuth2CredentialProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOAuth2CredentialProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOAuth2CredentialProviderResource(fields);
}

/**
 * The AWSOAuth2CredentialProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOAuth2CredentialProvider = Effect.fn(
  "AWSOAuth2CredentialProvider",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOAuth2CredentialProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSOAuth2CredentialProviderPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOAuth2CredentialProviderResourceTypeSchema,
    {
      propsSchema: AWSOAuth2CredentialProviderPropsSchema,
      requestSchema: AWSOAuth2CredentialProviderRequestSchema,
      outputsSchema: AWSOAuth2CredentialProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOAuth2CredentialProviderResource =
    createAWSOAuth2CredentialProviderDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
