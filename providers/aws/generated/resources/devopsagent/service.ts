// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[a-zA-Z0-9.-]+(?::[0-9]+)?(?:\\/.*)?$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\s-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[!-~]([ \\t]*[!-~])*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[\\S]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^NRAK-[A-Z0-9]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[0-9]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[a-zA-Z0-9]([a-zA-Z0-9.-]*[a-zA-Z0-9])?(?::[0-9]{1,5})?\\/?$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^glpat-[a-zA-Z0-9._-]+$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp(
    "^https:\\/\\/[a-zA-Z0-9-]+\\.service-now\\.com\\/?$",
    "u",
  ),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$",
    "u",
  ),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws[a-zA-Z-]*:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^(\\*|[a-z]{2,4}(-[a-z]+)+-\\d+)$", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:iam::\\d{12}:role\\/[a-zA-Z0-9+=,.@_/-]+$",
    "u",
  ),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u"),
);

const resourcePattern_18 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const ServiceType = Schema.Literals([
  "dynatrace",
  "mcpserver",
  "mcpserversplunk",
  "mcpservernewrelic",
  "gitlab",
  "servicenow",
  "pagerduty",
  "azureidentity",
  "mcpserversigv4",
  "mcpservergrafana",
]).annotate({
  description: "The type of service being registered",
  identifier: "ServiceType",
});

const OAuthClientDetails = Schema.Struct({
  ClientName: Schema.optionalKey(
    Schema.String.annotate({ description: "User friendly OAuth client name" }),
  ),
  ClientId: Schema.String.annotate({ description: "OAuth client ID" }),
  ClientSecret: Schema.String.annotate({ description: "OAuth client secret" }),
  ExchangeParameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "OAuth token exchange parameters",
    }),
  ),
}).annotate({
  description: "OAuth client credentials",
  identifier: "OAuthClientDetails",
});

const DynatraceAuthorizationConfig = Schema.Struct({
  OAuthClientCredentials: Schema.optionalKey(OAuthClientDetails),
}).annotate({
  description: "Dynatrace OAuth authorization configuration",
  identifier: "DynatraceAuthorizationConfig",
});

const DynatraceServiceDetails = Schema.Struct({
  AccountUrn: Schema.String.annotate({
    description: "Dynatrace resource account URN",
  }),
  AuthorizationConfig: Schema.optionalKey(DynatraceAuthorizationConfig),
}).annotate({
  description: "Dynatrace service configuration",
  identifier: "DynatraceServiceDetails",
});

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "OAuth scopes",
});

const MCPServerOAuthClientCredentialsConfig = Schema.Struct({
  ClientName: Schema.optionalKey(
    Schema.String.annotate({ description: "User friendly OAuth client name" }),
  ),
  ClientId: Schema.String.annotate({ description: "OAuth client ID" }),
  ClientSecret: Schema.String.annotate({ description: "OAuth client secret" }),
  ExchangeUrl: Schema.String.annotate({
    description: "OAuth token exchange URL",
  }).check(resourcePattern_1),
  Scopes: Schema.optionalKey(ResourceInputItems),
  ExchangeParameters: Schema.optionalKey(
    Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description: "OAuth token exchange parameters",
    }),
  ),
}).annotate({
  description: "MCP server OAuth client credentials configuration",
  identifier: "MCPServerOAuthClientCredentialsConfig",
});

const ApiKeyDetails = Schema.Struct({
  ApiKeyName: Schema.String.annotate({
    description: "User friendly API key name",
  }).check(resourcePattern_2),
  ApiKeyValue: Schema.String.annotate({ description: "API key value" }).check(
    resourcePattern_3,
  ),
  ApiKeyHeader: Schema.String.annotate({
    description: "HTTP header name to send the API key",
  }).check(resourcePattern_4),
}).annotate({
  description: "API key authentication details",
  identifier: "ApiKeyDetails",
});

const ResourceInputProperties = Schema.Struct({
  ApiKey: ApiKeyDetails,
}).annotate({ description: "MCP server authorization configuration" });

const MCPServerAuthorizationConfig = Schema.Union(
  [
    Schema.Struct({
      OAuthClientCredentials: MCPServerOAuthClientCredentialsConfig,
    }).annotate({ description: "MCP server authorization configuration" }),
    ResourceInputProperties,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MCPServerAuthorizationConfig" });

const MCPServerDetails = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }).check(
    resourcePattern_5,
  ),
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  AuthorizationConfig: MCPServerAuthorizationConfig,
}).annotate({
  description: "MCP server configuration",
  identifier: "MCPServerDetails",
});

const BearerTokenDetails = Schema.Struct({
  TokenName: Schema.String.annotate({
    description: "User friendly bearer token name",
  }).check(resourcePattern_2),
  TokenValue: Schema.String.annotate({
    description: "Bearer token value",
  }).check(resourcePattern_6),
  AuthorizationHeader: Schema.optionalKey(
    Schema.String.annotate({
      description: "HTTP header name to send the bearer token",
    }).check(resourcePattern_4),
  ),
}).annotate({
  description: "Bearer token authentication details",
  identifier: "BearerTokenDetails",
});

const MCPServerSplunkAuthorizationConfig = Schema.Struct({
  BearerToken: BearerTokenDetails,
}).annotate({
  description: "MCP server splunk authorization configuration",
  identifier: "MCPServerSplunkAuthorizationConfig",
});

const MCPServerSplunkDetails = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }).check(
    resourcePattern_5,
  ),
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  AuthorizationConfig: MCPServerSplunkAuthorizationConfig,
}).annotate({
  description: "Splunk MCP server configuration",
  identifier: "MCPServerSplunkDetails",
});

const ResourceInputProperties_1 = Schema.Struct({
  MCPServerSplunk: MCPServerSplunkDetails,
}).annotate({
  description:
    "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
});

const NewRelicApiKeyConfig = Schema.Struct({
  ApiKey: Schema.String.annotate({
    description: "New Relic User API Key",
  }).check(resourcePattern_7),
  AccountId: Schema.String.annotate({
    description: "New Relic Account ID",
  }).check(resourcePattern_8),
  Region: Schema.Literals(["US", "EU"]).annotate({
    description: "New Relic region",
  }),
  ApplicationIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_8)).annotate({
      description: "List of monitored APM application IDs",
    }),
  ),
  EntityGuids: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_9)).annotate({
      description: "List of globally unique IDs for New Relic resources",
    }),
  ),
  AlertPolicyIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_8)).annotate({
      description: "List of alert policy IDs",
    }),
  ),
}).annotate({
  description: "New Relic API key configuration",
  identifier: "NewRelicApiKeyConfig",
});

const NewRelicAuthorizationConfig = Schema.Struct({
  ApiKey: NewRelicApiKeyConfig,
}).annotate({
  description: "New Relic authorization configuration",
  identifier: "NewRelicAuthorizationConfig",
});

const NewRelicServiceDetails = Schema.Struct({
  AuthorizationConfig: NewRelicAuthorizationConfig,
}).annotate({
  description: "New Relic service configuration",
  identifier: "NewRelicServiceDetails",
});

const ResourceInputProperties_2 = Schema.Struct({
  MCPServerNewRelic: NewRelicServiceDetails,
}).annotate({
  description:
    "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
});

const GitLabDetails = Schema.Struct({
  TargetUrl: Schema.String.annotate({
    description: "GitLab instance URL",
  }).check(resourcePattern_10),
  TokenType: Schema.Literals(["personal", "group"]).annotate({
    description: "Type of GitLab access token",
  }),
  TokenValue: Schema.String.annotate({
    description: "GitLab access token value",
  }).check(resourcePattern_11),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional GitLab group ID for group-level access tokens",
    }),
  ),
}).annotate({
  description: "GitLab service configuration",
  identifier: "GitLabDetails",
});

const ResourceInputProperties_3 = Schema.Struct({
  GitLab: GitLabDetails,
}).annotate({
  description:
    "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
});

const ServiceNowAuthorizationConfig = Schema.Struct({
  OAuthClientCredentials: Schema.optionalKey(OAuthClientDetails),
}).annotate({
  description: "ServiceNow OAuth authorization configuration",
  identifier: "ServiceNowAuthorizationConfig",
});

const ServiceNowServiceDetails = Schema.Struct({
  InstanceUrl: Schema.String.annotate({
    description: "ServiceNow instance URL",
  }).check(resourcePattern_12),
  AuthorizationConfig: Schema.optionalKey(ServiceNowAuthorizationConfig),
}).annotate({
  description: "ServiceNow service configuration",
  identifier: "ServiceNowServiceDetails",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description: "PagerDuty scopes",
});

const PagerDutyAuthorizationConfig = Schema.Struct({
  OAuthClientCredentials: Schema.optionalKey(OAuthClientDetails),
}).annotate({
  description: "PagerDuty OAuth authorization configuration",
  identifier: "PagerDutyAuthorizationConfig",
});

const PagerDutyDetails = Schema.Struct({
  Scopes: ResourceInputItems_1,
  AuthorizationConfig: PagerDutyAuthorizationConfig,
}).annotate({
  description: "PagerDuty service configuration",
  identifier: "PagerDutyDetails",
});

const AzureIdentityServiceDetails = Schema.Struct({
  TenantId: Schema.String.annotate({ description: "Azure AD tenant ID" }).check(
    resourcePattern_13,
  ),
  ClientId: Schema.String.annotate({
    description: "Azure AD application client ID",
  }).check(resourcePattern_13),
  WebIdentityRoleArn: Schema.String.annotate({
    description: "ARN of the IAM role for web identity token exchange",
  }).check(resourcePattern_14),
  WebIdentityTokenAudiences: Schema.Array(Schema.String)
    .annotate({ description: "List of audiences for the web identity token" })
    .check(Schema.isMinLength(1)),
}).annotate({
  description: "Azure Identity service configuration for federated identity",
  identifier: "AzureIdentityServiceDetails",
});

const ResourceInputProperties_4 = Schema.Struct({
  AzureIdentity: AzureIdentityServiceDetails,
}).annotate({
  description:
    "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
});

const MCPServerSigV4AuthorizationConfig = Schema.Struct({
  Region: Schema.String.annotate({
    description:
      "AWS region for SigV4 signing. Use '*' for SigV4a multi-region signing.",
  }).check(resourcePattern_15),
  Service: Schema.String.annotate({
    description: "AWS service name for SigV4 signing",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Deprecated - use McpRoleArn instead. IAM role ARN to assume for SigV4 signing",
    }).check(resourcePattern_16),
  ),
  McpRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IAM role ARN to assume for SigV4 signing. Optional - when omitted, credentials are resolved at runtime via a monitor account association.",
    }).check(resourcePattern_16),
  ),
  CustomHeaders: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_17),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    )
      .annotate({ description: "Custom headers for the SigV4 MCP server" })
      .check(Schema.isMaxProperties(10)),
  ),
}).annotate({
  description: "SigV4 authorization configuration for MCP server",
  identifier: "MCPServerSigV4AuthorizationConfig",
});

const MCPServerSigV4Details = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }).check(
    resourcePattern_5,
  ),
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  AuthorizationConfig: MCPServerSigV4AuthorizationConfig,
}).annotate({
  description: "SigV4-authenticated MCP server configuration",
  identifier: "MCPServerSigV4Details",
});

const MCPServerGrafanaAuthorizationConfig = Schema.Struct({
  BearerToken: BearerTokenDetails,
}).annotate({
  description: "Grafana MCP server authorization configuration",
  identifier: "MCPServerGrafanaAuthorizationConfig",
});

const MCPServerGrafanaDetails = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }).check(
    resourcePattern_5,
  ),
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  AuthorizationConfig: MCPServerGrafanaAuthorizationConfig,
}).annotate({
  description: "Grafana MCP server configuration",
  identifier: "MCPServerGrafanaDetails",
});

const ResourceInputProperties_5 = Schema.Struct({
  MCPServerGrafana: MCPServerGrafanaDetails,
}).annotate({
  description:
    "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
});

const ServiceDetails = Schema.Union(
  [
    Schema.Struct({ Dynatrace: DynatraceServiceDetails }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    Schema.Struct({ MCPServer: MCPServerDetails }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    Schema.Struct({ ServiceNow: ServiceNowServiceDetails }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    Schema.Struct({ PagerDuty: PagerDutyDetails }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    ResourceInputProperties_4,
    Schema.Struct({ MCPServerSigV4: MCPServerSigV4Details }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    ResourceInputProperties_5,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ServiceDetails" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isUnique());

const ServiceId = Schema.String.annotate({
  description: "The unique identifier of the service",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ServiceId",
  }),
);

const RegisteredMCPServerDetails = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }),
  Endpoint: Schema.String.annotate({ description: "MCP server endpoint URL" }),
  AuthorizationMethod: Schema.Literals([
    "oauth-client-credentials",
    "api-key",
    "bearer-token",
  ]).annotate({ description: "MCP server authorization method" }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }),
  ),
  ApiKeyHeader: Schema.optionalKey(
    Schema.String.annotate({
      description: "API key header name if using API key authentication",
    }),
  ),
}).annotate({
  description: "MCP server details returned after registration",
  identifier: "RegisteredMCPServerDetails",
});

const RegisteredGitLabServiceDetails = Schema.Struct({
  TargetUrl: Schema.String.annotate({ description: "GitLab instance URL" }),
  TokenType: Schema.Literals(["personal", "group"]).annotate({
    description: "Type of GitLab access token",
  }),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional GitLab group ID for group-level access tokens",
    }),
  ),
}).annotate({
  description: "GitLab service details returned after registration",
  identifier: "RegisteredGitLabServiceDetails",
});

const RegisteredNewRelicDetails = Schema.Struct({
  AccountId: Schema.String.annotate({ description: "New Relic account ID" }),
  Region: Schema.Literals(["US", "EU"]).annotate({
    description: "New Relic region",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Optional user description" }),
  ),
}).annotate({
  description: "New Relic service details returned after registration",
  identifier: "RegisteredNewRelicDetails",
});

const RegisteredDynatraceDetails = Schema.Struct({
  AccountUrn: Schema.String.annotate({
    description: "Dynatrace resource account URN",
  }),
}).annotate({
  description: "Dynatrace service details returned after registration",
  identifier: "RegisteredDynatraceDetails",
});

const RegisteredServiceNowDetails = Schema.Struct({
  InstanceUrl: Schema.String.annotate({
    description: "ServiceNow instance URL",
  }),
}).annotate({
  description: "ServiceNow service details returned after registration",
  identifier: "RegisteredServiceNowDetails",
});

const RegisteredPagerDutyDetails = Schema.Struct({
  Scopes: Schema.Array(Schema.String).annotate({
    description: "The scopes assigned to the service",
  }),
}).annotate({
  description: "PagerDuty service details returned after registration",
  identifier: "RegisteredPagerDutyDetails",
});

const RegisteredAzureIdentityDetails = Schema.Struct({
  TenantId: Schema.String.annotate({ description: "Azure AD tenant ID" }).check(
    resourcePattern_13,
  ),
  ClientId: Schema.String.annotate({
    description: "Azure AD application client ID",
  }).check(resourcePattern_13),
  WebIdentityRoleArn: Schema.String.annotate({
    description: "ARN of the IAM role for web identity token exchange",
  }).check(resourcePattern_14),
  WebIdentityTokenAudiences: Schema.Array(Schema.String).annotate({
    description: "List of audiences for the web identity token",
  }),
}).annotate({
  description: "Azure Identity service details returned after registration",
  identifier: "RegisteredAzureIdentityDetails",
});

const RegisteredMCPServerSigV4Details = Schema.Struct({
  Name: Schema.String.annotate({ description: "The MCP server name" }),
  Endpoint: Schema.String.annotate({
    description: "The MCP server endpoint URL",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }),
  ),
  Region: Schema.String.annotate({
    description: "AWS region for SigV4 signing",
  }),
  Service: Schema.String.annotate({
    description: "AWS service name for SigV4 signing",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "Deprecated - use McpRoleArn instead. IAM role ARN for SigV4 signing",
  }),
  McpRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IAM role ARN for SigV4 signing. Absent when no dedicated role is configured.",
    }),
  ),
  CustomHeaders: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_17),
      Schema.String,
    ).annotate({ description: "Custom headers for the SigV4 MCP server" }),
  ),
}).annotate({
  description:
    "SigV4-authenticated MCP server details returned after registration",
  identifier: "RegisteredMCPServerSigV4Details",
});

const RegisteredMCPServerGrafanaDetails = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "MCP server name" }),
  ),
  Endpoint: Schema.String.annotate({ description: "MCP server endpoint URL" }),
  AuthorizationMethod: Schema.Literal("bearer-token").annotate({
    description: "MCP server authorization method",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }),
  ),
}).annotate({
  description: "Grafana MCP server details returned after registration",
  identifier: "RegisteredMCPServerGrafanaDetails",
});

const AdditionalServiceDetails = Schema.Union(
  [
    Schema.Struct({ MCPServer: RegisteredMCPServerDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ GitLab: RegisteredGitLabServiceDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ MCPServerSplunk: RegisteredMCPServerDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ MCPServerNewRelic: RegisteredNewRelicDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ Dynatrace: RegisteredDynatraceDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ ServiceNow: RegisteredServiceNowDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ PagerDuty: RegisteredPagerDutyDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ AzureIdentity: RegisteredAzureIdentityDetails }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
    Schema.Struct({ MCPServerSigV4: RegisteredMCPServerSigV4Details }).annotate(
      {
        description:
          "Additional details specific to the service type returned after registration",
      },
    ),
    Schema.Struct({
      MCPServerGrafana: RegisteredMCPServerGrafanaDetails,
    }).annotate({
      description:
        "Additional details specific to the service type returned after registration",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AdditionalServiceDetails" });

const OAuthClientDetails_1 = Schema.Struct({
  ClientName: Schema.optionalKey(
    Schema.String.annotate({ description: "User friendly OAuth client name" }),
  ),
  ClientId: Schema.String.annotate({ description: "OAuth client ID" }),
  ClientSecret: Schema.String.annotate({ description: "OAuth client secret" }),
  ExchangeParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "OAuth token exchange parameters" }),
  ),
}).annotate({
  description: "OAuth client credentials",
  identifier: "OAuthClientDetails_1",
});

const DynatraceAuthorizationConfig_1 = Schema.Struct({
  OAuthClientCredentials: Schema.optionalKey(OAuthClientDetails_1),
}).annotate({
  description: "Dynatrace OAuth authorization configuration",
  identifier: "DynatraceAuthorizationConfig_1",
});

const DynatraceServiceDetails_1 = Schema.Struct({
  AccountUrn: Schema.String.annotate({
    description: "Dynatrace resource account URN",
  }),
  AuthorizationConfig: Schema.optionalKey(DynatraceAuthorizationConfig_1),
}).annotate({
  description: "Dynatrace service configuration",
  identifier: "DynatraceServiceDetails_1",
});

const MCPServerOAuthClientCredentialsConfig_1 = Schema.Struct({
  ClientName: Schema.optionalKey(
    Schema.String.annotate({ description: "User friendly OAuth client name" }),
  ),
  ClientId: Schema.String.annotate({ description: "OAuth client ID" }),
  ClientSecret: Schema.String.annotate({ description: "OAuth client secret" }),
  ExchangeUrl: Schema.String.annotate({
    description: "OAuth token exchange URL",
  }).check(resourcePattern_1),
  Scopes: Schema.optionalKey(ResourceInputItems),
  ExchangeParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "OAuth token exchange parameters" }),
  ),
}).annotate({
  description: "MCP server OAuth client credentials configuration",
  identifier: "MCPServerOAuthClientCredentialsConfig_1",
});

const MCPServerAuthorizationConfig_1 = Schema.Union(
  [
    Schema.Struct({
      OAuthClientCredentials: MCPServerOAuthClientCredentialsConfig_1,
    }).annotate({ description: "MCP server authorization configuration" }),
    ResourceInputProperties,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MCPServerAuthorizationConfig_1" });

const MCPServerDetails_1 = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }).check(
    resourcePattern_5,
  ),
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  AuthorizationConfig: MCPServerAuthorizationConfig_1,
}).annotate({
  description: "MCP server configuration",
  identifier: "MCPServerDetails_1",
});

const ServiceNowAuthorizationConfig_1 = Schema.Struct({
  OAuthClientCredentials: Schema.optionalKey(OAuthClientDetails_1),
}).annotate({
  description: "ServiceNow OAuth authorization configuration",
  identifier: "ServiceNowAuthorizationConfig_1",
});

const ServiceNowServiceDetails_1 = Schema.Struct({
  InstanceUrl: Schema.String.annotate({
    description: "ServiceNow instance URL",
  }).check(resourcePattern_12),
  AuthorizationConfig: Schema.optionalKey(ServiceNowAuthorizationConfig_1),
}).annotate({
  description: "ServiceNow service configuration",
  identifier: "ServiceNowServiceDetails_1",
});

const PagerDutyAuthorizationConfig_1 = Schema.Struct({
  OAuthClientCredentials: Schema.optionalKey(OAuthClientDetails_1),
}).annotate({
  description: "PagerDuty OAuth authorization configuration",
  identifier: "PagerDutyAuthorizationConfig_1",
});

const PagerDutyDetails_1 = Schema.Struct({
  Scopes: ResourceInputItems_1,
  AuthorizationConfig: PagerDutyAuthorizationConfig_1,
}).annotate({
  description: "PagerDuty service configuration",
  identifier: "PagerDutyDetails_1",
});

const MCPServerSigV4AuthorizationConfig_1 = Schema.Struct({
  Region: Schema.String.annotate({
    description:
      "AWS region for SigV4 signing. Use '*' for SigV4a multi-region signing.",
  }).check(resourcePattern_15),
  Service: Schema.String.annotate({
    description: "AWS service name for SigV4 signing",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(100)),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Deprecated - use McpRoleArn instead. IAM role ARN to assume for SigV4 signing",
    }).check(resourcePattern_16),
  ),
  McpRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IAM role ARN to assume for SigV4 signing. Optional - when omitted, credentials are resolved at runtime via a monitor account association.",
    }).check(resourcePattern_16),
  ),
  CustomHeaders: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_17), Schema.String)
      .annotate({ description: "Custom headers for the SigV4 MCP server" })
      .check(Schema.isMaxProperties(10)),
  ),
}).annotate({
  description: "SigV4 authorization configuration for MCP server",
  identifier: "MCPServerSigV4AuthorizationConfig_1",
});

const MCPServerSigV4Details_1 = Schema.Struct({
  Name: Schema.String.annotate({ description: "MCP server name" }).check(
    resourcePattern_5,
  ),
  Endpoint: Schema.String.annotate({
    description: "MCP server endpoint URL",
  }).check(resourcePattern_1),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Optional description for the MCP server",
    }).check(Schema.isMaxCodePoints(500)),
  ),
  AuthorizationConfig: MCPServerSigV4AuthorizationConfig_1,
}).annotate({
  description: "SigV4-authenticated MCP server configuration",
  identifier: "MCPServerSigV4Details_1",
});

const ServiceDetails_1 = Schema.Union(
  [
    Schema.Struct({ Dynatrace: DynatraceServiceDetails_1 }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    Schema.Struct({ MCPServer: MCPServerDetails_1 }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    ResourceInputProperties_1,
    ResourceInputProperties_2,
    ResourceInputProperties_3,
    Schema.Struct({ ServiceNow: ServiceNowServiceDetails_1 }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    Schema.Struct({ PagerDuty: PagerDutyDetails_1 }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    ResourceInputProperties_4,
    Schema.Struct({ MCPServerSigV4: MCPServerSigV4Details_1 }).annotate({
      description:
        "Service-specific configuration details - only MCPServerSigV4 supports in-place updates, all other service types require replacement when modified",
    }),
    ResourceInputProperties_5,
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ServiceDetails_1" });

export type AWSServiceProps = typeof AWSServicePropsSchema.Type;

export const AWSServiceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "devopsagent",
  resource: "service",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ServiceType"],
      ["ServiceDetails", "Dynatrace"],
      ["ServiceDetails", "MCPServer"],
      ["ServiceDetails", "MCPServerSplunk"],
      ["ServiceDetails", "MCPServerNewRelic"],
      ["ServiceDetails", "GitLab"],
      ["ServiceDetails", "ServiceNow"],
      ["ServiceDetails", "PagerDuty"],
      ["ServiceDetails", "AzureIdentity"],
      ["ServiceDetails", "MCPServerGrafana"],
      ["KmsKeyArn"],
    ],
  },
  primaryIdentifier: ["/properties/ServiceId"],
});

export const AWSServicePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ServiceType: ServiceType,
    ServiceDetails: Schema.optionalKey(ServiceDetails),
    KmsKeyArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ARN of the KMS key to use for encryption.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSServiceResourceSchema,
);

export type AWSServiceOutputs = typeof AWSServiceOutputsSchema.Type;

export const AWSServiceOutputsSchema = Schema.Struct({
  ServiceId: Schema.optionalKey(ServiceId),
  AccessibleResources: Schema.optionalKey(
    Schema.Array(
      Schema.StructWithRest(Schema.Struct({}), [
        Schema.Record(Schema.String, Schema.Json),
        Schema.Record(Schema.String.check(resourcePattern_18), Schema.String),
      ]),
    ).annotate({
      description: "List of accessible resources for this service",
    }),
  ),
  AdditionalServiceDetails: Schema.optionalKey(AdditionalServiceDetails),
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the Service.",
    }),
  ),
});

export type AWSServiceRequest = typeof AWSServiceRequestSchema.Type;

export const AWSServiceRequestSchema = Schema.Struct({
  ServiceType: ServiceType,
  ServiceDetails: Schema.optionalKey(ServiceDetails_1),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the KMS key to use for encryption.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSServiceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServiceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("devopsagent"),
  resource: Schema.tag("service"),
});

/**
 * The AWSServiceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServiceResource<
  Props = AWSServiceProps,
> extends ResourceDeclaration<typeof AWSServiceResourceTypeSchema.Type, Props> {
  /**
   * The ServiceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceId() {
    return this.readOutput(
      "ServiceId",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.ServiceId),
    );
  }
  /**
   * The AccessibleResources getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccessibleResources() {
    return this.readOutput(
      "AccessibleResources",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.AccessibleResources),
    );
  }
  /**
   * The AdditionalServiceDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AdditionalServiceDetails() {
    return this.readOutput(
      "AdditionalServiceDetails",
      Schema.requiredKey(
        AWSServiceOutputsSchema.fields.AdditionalServiceDetails,
      ),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServiceOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServiceOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSServiceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServiceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServiceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServiceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServiceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServiceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServiceResource(fields);
}

/**
 * The AWSService function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSService = Effect.fn("AWSService")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSServiceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSServicePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSServiceResourceTypeSchema,
    {
      propsSchema: AWSServicePropsSchema,
      requestSchema: AWSServiceRequestSchema,
      outputsSchema: AWSServiceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSServiceResource = createAWSServiceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
