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
  new globalThis.RegExp("^sg-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([0-9]{12})\\.dkr\\.ecr\\.([a-z0-9-]+)\\.amazonaws\\.com(\\.cn)?|public\\.ecr\\.aws)\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)(?::([^:@]{1,300}))?(?:@(.+))?$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[\\x21\\x23-\\x5B\\x5D-\\x7E]+$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_.-]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_.-:]+$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s_.:/=+\\-@]{1,128}$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s_.:/=+\\-@]*$", "u"),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]{1,256}$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:token-vault\\/[a-zA-Z0-9-.]+\\/apikeycredentialprovider\\/[a-zA-Z0-9-.]+$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):browser(-custom)?\\/(aws\\.browser\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp("^arn:([^:]*):([^:]*):([^:]*):([0-9]{12})?:(.+)$", "u"),
);

const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp("^\\w+:(\\/?\\/?)[^\\s]+$", "u"),
);

const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(|-cn|-us-gov):bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,48}-[a-z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-[^:]+)?:bedrock-agentcore:[a-z0-9-]+:(aws|[0-9]{12}):code-interpreter(-custom)?\\/(aws\\.codeinterpreter\\.v1|[a-zA-Z][a-zA-Z0-9_]{0,47}-[a-zA-Z0-9]{10})$",
    "u",
  ),
);

const resourcePattern_24 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_25 = Schema.isPattern(
  new globalThis.RegExp("^s3:\\/\\/", "u"),
);

const resourcePattern_26 = Schema.isPattern(
  new globalThis.RegExp("^https:\\/\\/", "u"),
);

const resourcePattern_27 = Schema.isPattern(
  new globalThis.RegExp("^([^*?\\[\\]]|\\*)+$", "u"),
);

const resourcePattern_28 = Schema.isPattern(
  new globalThis.RegExp("^(\\*|@?[^/]+(\\/[^/]+)?)$", "u"),
);

const resourcePattern_29 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:memory\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_30 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}$", "u"),
);

const resourcePattern_31 = Schema.isPattern(
  new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
);

const resourcePattern_32 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:([^:]+)?:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:harness\\/[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_33 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9_]{0,39}-[a-zA-Z0-9]{10}$", "u"),
);

const resourcePattern_34 = Schema.isPattern(
  new globalThis.RegExp("^([1-9][0-9]{0,4})$", "u"),
);

const LifecycleConfiguration = Schema.Struct({
  IdleRuntimeSessionTimeout: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
  MaxLifetime: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
}).annotate({ identifier: "LifecycleConfiguration" });

const VpcConfig = Schema.Struct({
  SecurityGroups: Schema.Array(Schema.String.check(resourcePattern_1)).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(16),
  ),
  Subnets: Schema.Array(Schema.String.check(resourcePattern_2)).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(16),
  ),
}).annotate({ identifier: "VpcConfig" });

const NetworkConfiguration = Schema.Struct({
  NetworkMode: Schema.Literals(["PUBLIC", "VPC"]),
  NetworkModeConfig: Schema.optionalKey(VpcConfig),
}).annotate({ identifier: "NetworkConfiguration" });

const SessionStorageConfiguration = Schema.Struct({
  MountPath: Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(200),
    resourcePattern_3,
  ),
}).annotate({ identifier: "SessionStorageConfiguration" });

const S3FilesAccessPointConfiguration = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isMaxCodePoints(256),
    resourcePattern_4,
  ),
  MountPath: Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(200),
    resourcePattern_3,
  ),
}).annotate({
  description:
    "Configuration for an Amazon S3 Files access point to mount into the AgentCore Runtime.",
  identifier: "S3FilesAccessPointConfiguration",
});

const EfsAccessPointConfiguration = Schema.Struct({
  AccessPointArn: Schema.String.check(
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  MountPath: Schema.String.check(
    Schema.isMinCodePoints(6),
    Schema.isMaxCodePoints(200),
    resourcePattern_3,
  ),
}).annotate({
  description:
    "Configuration for an Amazon EFS access point to mount into the AgentCore Runtime.",
  identifier: "EfsAccessPointConfiguration",
});

const FilesystemConfiguration = Schema.Struct({
  SessionStorage: Schema.optionalKey(SessionStorageConfiguration),
  S3FilesAccessPoint: Schema.optionalKey(S3FilesAccessPointConfiguration),
  EfsAccessPoint: Schema.optionalKey(EfsAccessPointConfiguration),
}).annotate({ identifier: "FilesystemConfiguration" });

const HarnessAgentCoreRuntimeEnvironment = Schema.Struct({
  AgentRuntimeArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the underlying AgentCore Runtime.",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(1011)),
  ),
  AgentRuntimeName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the underlying AgentCore Runtime.",
    }),
  ),
  AgentRuntimeId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the underlying AgentCore Runtime.",
    }),
  ),
  LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  FilesystemConfigurations: Schema.optionalKey(
    Schema.Array(FilesystemConfiguration).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(5),
    ),
  ),
}).annotate({ identifier: "HarnessAgentCoreRuntimeEnvironment" });

const HarnessEnvironmentProvider = Schema.Struct({
  AgentCoreRuntimeEnvironment: Schema.optionalKey(
    HarnessAgentCoreRuntimeEnvironment,
  ),
}).annotate({ identifier: "HarnessEnvironmentProvider" });

const ContainerConfiguration = Schema.Struct({
  ContainerUri: Schema.String.annotate({
    description: "The ECR URI of the container.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
    resourcePattern_6,
  ),
}).annotate({ identifier: "ContainerConfiguration" });

const HarnessEnvironmentArtifact = Schema.Struct({
  ContainerConfiguration: Schema.optionalKey(ContainerConfiguration),
}).annotate({ identifier: "HarnessEnvironmentArtifact" });

const ResourceInputItems = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
);

const ResourceInputItems_1 = Schema.Array(Schema.String).check(
  Schema.isMinLength(1),
);

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_7,
  ),
).check(Schema.isMinLength(1));

const ClaimMatchValueType = Schema.Union(
  [
    Schema.Struct({
      MatchValueString: Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(255),
        resourcePattern_8,
      ),
      MatchValueStringList: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1),
            Schema.isMaxCodePoints(255),
            resourcePattern_8,
          ),
        ).check(Schema.isMinLength(1)),
      ),
    }),
    Schema.Struct({
      MatchValueString: Schema.optionalKey(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(255),
          resourcePattern_8,
        ),
      ),
      MatchValueStringList: Schema.Array(
        Schema.String.check(
          Schema.isMinLength(1),
          Schema.isMaxCodePoints(255),
          resourcePattern_8,
        ),
      ).check(Schema.isMinLength(1)),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ClaimMatchValueType" });

const AuthorizingClaimMatchValueType = Schema.Struct({
  ClaimMatchValue: ClaimMatchValueType,
  ClaimMatchOperator: Schema.Literals(["EQUALS", "CONTAINS", "CONTAINS_ANY"]),
}).annotate({ identifier: "AuthorizingClaimMatchValueType" });

const CustomClaimValidationType = Schema.Struct({
  InboundTokenClaimName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
  InboundTokenClaimValueType: Schema.Literals(["STRING", "STRING_ARRAY"]),
  AuthorizingClaimMatchValue: AuthorizingClaimMatchValueType,
}).annotate({ identifier: "CustomClaimValidationType" });

const ResourceInputItems_3 = Schema.Array(CustomClaimValidationType).check(
  Schema.isMinLength(1),
);

const SelfManagedLatticeResource = Schema.Struct({
  ResourceConfigurationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_10,
  ),
}).annotate({
  description:
    "Configuration for connecting to a private resource using a self-managed VPC Lattice resource configuration.",
  identifier: "SelfManagedLatticeResource",
});

const ResourceInputItems_4 = Schema.Array(
  Schema.String.check(resourcePattern_2),
);

const ResourceInputAlternatives = Schema.Literals(["IPV4", "IPV6"]);

const ResourceInputItems_5 = Schema.Array(
  Schema.String.check(resourcePattern_11),
).check(Schema.isMinLength(0), Schema.isMaxLength(5));

const ManagedVpcResource = Schema.Struct({
  VpcIdentifier: Schema.String.check(resourcePattern_12),
  SubnetIds: ResourceInputItems_4,
  EndpointIpAddressType: ResourceInputAlternatives,
  SecurityGroupIds: Schema.optionalKey(ResourceInputItems_5),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_13),
      Schema.Union([
        Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_14),
        ResourceOutputSchema(
          Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_14),
        ).annotate({ expected: "ResourceOutput" }),
      ]),
    ).check(Schema.isMaxProperties(50)),
  ),
  RoutingDomain: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description: "Configuration for a service-managed VPC endpoint.",
  identifier: "ManagedVpcResource",
});

const PrivateEndpoint = Schema.Struct({
  SelfManagedLatticeResource: Schema.optionalKey(SelfManagedLatticeResource),
  ManagedVpcResource: Schema.optionalKey(ManagedVpcResource),
}).annotate({
  description:
    "Private endpoint configuration for connecting to the OpenID Connect discovery endpoint over a private network.",
  identifier: "PrivateEndpoint",
});

const PrivateEndpoint_1 = Schema.Struct({
  SelfManagedLatticeResource: Schema.optionalKey(SelfManagedLatticeResource),
  ManagedVpcResource: Schema.optionalKey(ManagedVpcResource),
}).annotate({
  description:
    "Private endpoint configuration for connecting to the OpenID Connect discovery endpoint over a private network.",
  identifier: "PrivateEndpoint_1",
});

const PrivateEndpointOverride = Schema.Struct({
  Domain: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
  ),
  PrivateEndpoint: PrivateEndpoint_1,
}).annotate({
  description:
    "Maps a domain to a private endpoint for resolving that domain over a private network.",
  identifier: "PrivateEndpointOverride",
});

const CustomJWTAuthorizerConfiguration = Schema.Struct({
  DiscoveryUrl: Schema.String.check(resourcePattern_15),
  AllowedAudience: Schema.optionalKey(ResourceInputItems),
  AllowedClients: Schema.optionalKey(ResourceInputItems_1),
  AllowedScopes: Schema.optionalKey(ResourceInputItems_2),
  CustomClaims: Schema.optionalKey(ResourceInputItems_3),
  PrivateEndpoint: Schema.optionalKey(PrivateEndpoint),
  PrivateEndpointOverrides: Schema.optionalKey(
    Schema.Array(PrivateEndpointOverride).check(Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "CustomJWTAuthorizerConfiguration" });

const AuthorizerConfiguration = Schema.Struct({
  CustomJWTAuthorizer: Schema.optionalKey(CustomJWTAuthorizerConfiguration),
}).annotate({ identifier: "AuthorizerConfiguration" });

const ResourceInputAlternatives_1 = Schema.Literals([
  "converse_stream",
  "responses",
  "chat_completions",
]);

const ResourceInputProperties = Schema.Record(
  Schema.String.check(resourcePattern_16),
  ResourceInputJsonSchema,
).annotate({
  description:
    "Provider-specific parameters passed through to the model provider unchanged.",
});

const HarnessBedrockModelConfig = Schema.Struct({
  ModelId: Schema.String,
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  ApiFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  AdditionalParams: Schema.optionalKey(ResourceInputProperties),
}).annotate({ identifier: "HarnessBedrockModelConfig" });

const ResourceInputAlternatives_2 = Schema.Literals([
  "chat_completions",
  "responses",
]);

const ResourceInputProperties_1 = Schema.Record(
  Schema.String.check(resourcePattern_16),
  ResourceInputJsonSchema,
).annotate({
  description:
    "Provider-specific parameters passed through to the model provider unchanged.",
});

const HarnessOpenAiModelConfig = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.String.check(resourcePattern_17),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  ApiFormat: Schema.optionalKey(ResourceInputAlternatives_2),
  AdditionalParams: Schema.optionalKey(ResourceInputProperties_1),
}).annotate({ identifier: "HarnessOpenAiModelConfig" });

const HarnessGeminiModelConfig = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.String.check(resourcePattern_17),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  TopK: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(500),
    ),
  ),
}).annotate({ identifier: "HarnessGeminiModelConfig" });

const ResourceInputProperties_2 = Schema.Record(
  Schema.String.check(resourcePattern_16),
  ResourceInputJsonSchema,
).annotate({
  description:
    "Provider-specific parameters passed through to LiteLLM unchanged.",
});

const HarnessLiteLlmModelConfig = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_17)),
  ApiBase: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(16383)),
  ),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  AdditionalParams: Schema.optionalKey(ResourceInputProperties_2),
}).annotate({ identifier: "HarnessLiteLlmModelConfig" });

const HarnessBedrockModelConfig_1 = Schema.Struct({
  ModelId: Schema.String,
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  ApiFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  AdditionalParams: Schema.optionalKey(ResourceInputProperties),
}).annotate({ identifier: "HarnessBedrockModelConfig_1" });

const HarnessOpenAiModelConfig_1 = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.String.check(resourcePattern_17),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  ApiFormat: Schema.optionalKey(ResourceInputAlternatives_2),
  AdditionalParams: Schema.optionalKey(ResourceInputProperties_1),
}).annotate({ identifier: "HarnessOpenAiModelConfig_1" });

const HarnessLiteLlmModelConfig_1 = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_17)),
  ApiBase: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(16383)),
  ),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  AdditionalParams: Schema.optionalKey(ResourceInputProperties_2),
}).annotate({ identifier: "HarnessLiteLlmModelConfig_1" });

const HarnessModelConfiguration = Schema.Union(
  [
    Schema.Struct({
      BedrockModelConfig: HarnessBedrockModelConfig,
      OpenAiModelConfig: Schema.optionalKey(HarnessOpenAiModelConfig),
      GeminiModelConfig: Schema.optionalKey(HarnessGeminiModelConfig),
      LiteLlmModelConfig: Schema.optionalKey(HarnessLiteLlmModelConfig),
    }),
    Schema.Struct({
      BedrockModelConfig: Schema.optionalKey(HarnessBedrockModelConfig_1),
      OpenAiModelConfig: HarnessOpenAiModelConfig_1,
      GeminiModelConfig: Schema.optionalKey(HarnessGeminiModelConfig),
      LiteLlmModelConfig: Schema.optionalKey(HarnessLiteLlmModelConfig),
    }),
    Schema.Struct({
      BedrockModelConfig: Schema.optionalKey(HarnessBedrockModelConfig_1),
      OpenAiModelConfig: Schema.optionalKey(HarnessOpenAiModelConfig),
      GeminiModelConfig: HarnessGeminiModelConfig,
      LiteLlmModelConfig: Schema.optionalKey(HarnessLiteLlmModelConfig),
    }),
    Schema.Struct({
      BedrockModelConfig: Schema.optionalKey(HarnessBedrockModelConfig_1),
      OpenAiModelConfig: Schema.optionalKey(HarnessOpenAiModelConfig),
      GeminiModelConfig: Schema.optionalKey(HarnessGeminiModelConfig),
      LiteLlmModelConfig: HarnessLiteLlmModelConfig_1,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HarnessModelConfiguration" });

const HarnessSystemContentBlock = Schema.Struct({
  Text: Schema.String.annotate({
    description: "The text content of the system prompt block.",
  }).check(Schema.isMinLength(1)),
}).annotate({ identifier: "HarnessSystemContentBlock" });

const ResourceInputItems_6 = Schema.Array(HarnessSystemContentBlock).annotate({
  description: "The system prompt that defines the agent's behavior.",
});

const ResourceInputAlternatives_3 = Schema.Literals([
  "remote_mcp",
  "agentcore_browser",
  "agentcore_gateway",
  "inline_function",
  "agentcore_code_interpreter",
]);

const ResourceInputProperties_3 = Schema.Record(
  Schema.String.check(resourcePattern_18),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(16383)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(16383)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
);

const HarnessRemoteMcpConfig = Schema.Struct({
  Url: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16383),
  ),
  Headers: Schema.optionalKey(ResourceInputProperties_3),
}).annotate({ identifier: "HarnessRemoteMcpConfig" });

const HarnessAgentCoreBrowserConfig = Schema.Struct({
  BrowserArn: Schema.optionalKey(Schema.String.check(resourcePattern_19)),
}).annotate({ identifier: "HarnessAgentCoreBrowserConfig" });

const ResourceInputProperties_4 = Schema.Record(Schema.String, Schema.Never);

const ResourceInputProperties_5 = Schema.Record(Schema.String, Schema.Never);

const ResourceInputItems_7 = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(64)),
).check(Schema.isMaxLength(100));

const ResourceInputProperties_6 = Schema.Record(
  Schema.String.check(resourcePattern_18),
  Schema.Union([
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(Schema.isMinProperties(1), Schema.isMaxProperties(10));

const ResourceInputAlternatives_4 = Schema.Literals([
  "CLIENT_CREDENTIALS",
  "AUTHORIZATION_CODE",
]);

const OAuthCredentialProvider = Schema.Struct({
  ProviderArn: Schema.String.check(resourcePattern_20),
  Scopes: ResourceInputItems_7,
  CustomParameters: Schema.optionalKey(ResourceInputProperties_6),
  GrantType: Schema.optionalKey(ResourceInputAlternatives_4),
  DefaultReturnUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_21,
    ),
  ),
}).annotate({ identifier: "OAuthCredentialProvider" });

const ResourceInputProperties_7 = Schema.Record(Schema.String, Schema.Never);

const ResourceInputProperties_8 = Schema.Record(Schema.String, Schema.Never);

const ResourceInputProperties_9 = Schema.Record(Schema.String, Schema.Never);

const ResourceInputProperties_10 = Schema.Record(Schema.String, Schema.Never);

const OAuthCredentialProvider_1 = Schema.Struct({
  ProviderArn: Schema.String.check(resourcePattern_20),
  Scopes: ResourceInputItems_7,
  CustomParameters: Schema.optionalKey(ResourceInputProperties_6),
  GrantType: Schema.optionalKey(ResourceInputAlternatives_4),
  DefaultReturnUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_21,
    ),
  ),
}).annotate({ identifier: "OAuthCredentialProvider_1" });

const HarnessGatewayOutboundAuth = Schema.Union(
  [
    Schema.Struct({
      AwsIam: ResourceInputProperties_4,
      None: Schema.optionalKey(ResourceInputProperties_5),
      Oauth: Schema.optionalKey(OAuthCredentialProvider),
    }),
    Schema.Struct({
      AwsIam: Schema.optionalKey(ResourceInputProperties_7),
      None: ResourceInputProperties_8,
      Oauth: Schema.optionalKey(OAuthCredentialProvider),
    }),
    Schema.Struct({
      AwsIam: Schema.optionalKey(ResourceInputProperties_9),
      None: Schema.optionalKey(ResourceInputProperties_10),
      Oauth: OAuthCredentialProvider_1,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HarnessGatewayOutboundAuth" });

const HarnessAgentCoreGatewayConfig = Schema.Struct({
  GatewayArn: Schema.String.check(resourcePattern_22),
  OutboundAuth: Schema.optionalKey(HarnessGatewayOutboundAuth),
}).annotate({ identifier: "HarnessAgentCoreGatewayConfig" });

const ResourceInputProperties_11 = Schema.Record(
  Schema.String,
  ResourceInputJsonSchema,
).annotate({
  description: "JSON Schema describing the tool's input parameters.",
});

const HarnessInlineFunctionConfig = Schema.Struct({
  Description: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  InputSchema: ResourceInputProperties_11,
}).annotate({ identifier: "HarnessInlineFunctionConfig" });

const HarnessAgentCoreCodeInterpreterConfig = Schema.Struct({
  CodeInterpreterArn: Schema.optionalKey(
    Schema.String.check(resourcePattern_23),
  ),
}).annotate({ identifier: "HarnessAgentCoreCodeInterpreterConfig" });

const HarnessRemoteMcpConfig_1 = Schema.Struct({
  Url: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16383),
  ),
  Headers: Schema.optionalKey(ResourceInputProperties_3),
}).annotate({ identifier: "HarnessRemoteMcpConfig_1" });

const HarnessAgentCoreGatewayConfig_1 = Schema.Struct({
  GatewayArn: Schema.String.check(resourcePattern_22),
  OutboundAuth: Schema.optionalKey(HarnessGatewayOutboundAuth),
}).annotate({ identifier: "HarnessAgentCoreGatewayConfig_1" });

const HarnessInlineFunctionConfig_1 = Schema.Struct({
  Description: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  InputSchema: ResourceInputProperties_11,
}).annotate({ identifier: "HarnessInlineFunctionConfig_1" });

const HarnessToolConfiguration = Schema.Union(
  [
    Schema.Struct({
      RemoteMcp: HarnessRemoteMcpConfig,
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig),
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig),
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_1),
      AgentCoreBrowser: HarnessAgentCoreBrowserConfig,
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig),
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig),
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_1),
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: HarnessAgentCoreGatewayConfig_1,
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig),
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_1),
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig),
      InlineFunction: HarnessInlineFunctionConfig_1,
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_1),
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig),
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig),
      AgentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfig,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HarnessToolConfiguration" });

const HarnessTool = Schema.Struct({
  Type: ResourceInputAlternatives_3,
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_24,
    ),
  ),
  Config: Schema.optionalKey(HarnessToolConfiguration),
}).annotate({ identifier: "HarnessTool" });

const HarnessSkillS3Source = Schema.Struct({
  Uri: Schema.String.annotate({
    description:
      "The S3 URI pointing to the skill directory (e.g., s3://bucket/skills/my-skill/).",
  }).check(Schema.isMinCodePoints(5), resourcePattern_25),
}).annotate({
  description: "An S3 source containing the skill.",
  identifier: "HarnessSkillS3Source",
});

const HarnessSkillGitAuth = Schema.Struct({
  CredentialArn: Schema.String.annotate({
    description:
      "The ARN of the credential in AgentCore Identity containing the password or personal access token.",
  }).check(resourcePattern_17),
  Username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Username for authentication. Defaults to 'oauth2' if not specified.",
    }),
  ),
}).annotate({
  description:
    "Authentication configuration for accessing a private git repository.",
  identifier: "HarnessSkillGitAuth",
});

const HarnessSkillGitSource = Schema.Struct({
  Url: Schema.String.annotate({
    description: "The HTTPS URL of the git repository.",
  }).check(Schema.isMinCodePoints(8), resourcePattern_26),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description: "Subdirectory within the repository containing the skill.",
    }),
  ),
  Auth: Schema.optionalKey(HarnessSkillGitAuth),
}).annotate({
  description: "A git repository containing the skill, cloned over HTTPS.",
  identifier: "HarnessSkillGitSource",
});

const HarnessSkillAwsSkillsSource = Schema.Struct({
  Paths: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(4096),
        resourcePattern_27,
      ),
    ).annotate({
      description:
        "Optionally filter allowed skills with glob syntax, e.g., ['core-skills/*'].",
    }),
  ),
}).annotate({
  description: "AWS Skills baked into the Harness's underlying Runtime.",
  identifier: "HarnessSkillAwsSkillsSource",
});

const HarnessSkill = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description: "The filesystem path to the skill definition.",
    }).check(Schema.isMinLength(1)),
  ),
  S3: Schema.optionalKey(HarnessSkillS3Source),
  Git: Schema.optionalKey(HarnessSkillGitSource),
  AwsSkills: Schema.optionalKey(HarnessSkillAwsSkillsSource),
}).annotate({ identifier: "HarnessSkill" });

const ResourceInputItems_8 = Schema.Array(HarnessSkill).annotate({
  description: "The skills available to the agent.",
});

const ResourceInputItems_9 = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_28,
  ),
).annotate({ description: "The tools that the agent is allowed to use." });

const HarnessAgentCoreMemoryRetrievalConfig = Schema.Struct({
  TopK: Schema.optionalKey(
    Schema.Union([Schema.Int, Schema.String]).annotate({
      description:
        "Maximum number of memory records to retrieve. Typed as both integer and string because CloudFormation marshals scalars nested in dynamic-key (patternProperties) maps as strings, while direct API/CDK callers send a JSON integer; both forms must validate.",
    }),
  ),
  RelevanceScore: Schema.optionalKey(
    Schema.Union([Schema.Finite, Schema.String]).annotate({
      description:
        "Minimum relevance score for retrieved memories. Typed as both number and string because CloudFormation marshals scalars nested in dynamic-key (patternProperties) maps as strings, while direct API/CDK callers send a JSON number; both forms must validate.",
    }),
  ),
  StrategyId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HarnessAgentCoreMemoryRetrievalConfig" });

const HarnessAgentCoreMemoryConfiguration = Schema.Struct({
  Arn: Schema.String.check(resourcePattern_29),
  ActorId: Schema.optionalKey(Schema.String),
  MessagesCount: Schema.optionalKey(Schema.Int),
  RetrievalConfig: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_18),
      HarnessAgentCoreMemoryRetrievalConfig,
    ),
  ),
}).annotate({ identifier: "HarnessAgentCoreMemoryConfiguration" });

const HarnessManagedMemoryConfiguration = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the managed memory resource. Read-only, populated by the service.",
    }).check(resourcePattern_29),
  ),
  Strategies: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        "SEMANTIC",
        "SUMMARIZATION",
        "USER_PREFERENCE",
        "EPISODIC",
      ]),
    )
      .annotate({
        description:
          "Strategy types to enable. Defaults to [SEMANTIC, SUMMARIZATION].",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(4), Schema.isUnique()),
  ),
  EventExpiryDuration: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Event retention in days. Defaults to 30.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(3),
      Schema.isLessThanOrEqualTo(365),
    ),
  ),
  EncryptionKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Customer-managed KMS key ARN. Defaults to AWS-owned key. Not updatable after creation.",
    }),
  ),
}).annotate({
  description:
    "Configuration for managed memory. The harness creates and manages a memory resource in the customer's account.",
  identifier: "HarnessManagedMemoryConfiguration",
});

const HarnessDisabledMemoryConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({
  description: "Explicitly opt out of memory.",
  identifier: "HarnessDisabledMemoryConfiguration",
});

const HarnessMemoryConfiguration = Schema.Struct({
  AgentCoreMemoryConfiguration: Schema.optionalKey(
    HarnessAgentCoreMemoryConfiguration,
  ),
  ManagedMemoryConfiguration: Schema.optionalKey(
    HarnessManagedMemoryConfiguration,
  ),
  Disabled: Schema.optionalKey(HarnessDisabledMemoryConfiguration),
}).annotate({ identifier: "HarnessMemoryConfiguration" });

const HarnessSlidingWindowConfiguration = Schema.Struct({
  MessagesCount: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "HarnessSlidingWindowConfiguration" });

const HarnessSummarizationConfiguration = Schema.Struct({
  SummaryRatio: Schema.optionalKey(Schema.Finite),
  PreserveRecentMessages: Schema.optionalKey(Schema.Int),
  SummarizationSystemPrompt: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "HarnessSummarizationConfiguration" });

const HarnessTruncationStrategyConfiguration = Schema.Struct({
  SlidingWindow: Schema.optionalKey(HarnessSlidingWindowConfiguration),
  Summarization: Schema.optionalKey(HarnessSummarizationConfiguration),
}).annotate({ identifier: "HarnessTruncationStrategyConfiguration" });

const HarnessTruncationConfiguration = Schema.Struct({
  Strategy: Schema.Literals(["sliding_window", "summarization", "none"]),
  Config: Schema.optionalKey(HarnessTruncationStrategyConfiguration),
}).annotate({ identifier: "HarnessTruncationConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_14,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_14),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_10 = Schema.Array(Tag)
  .annotate({ description: "Tags to apply to the harness resource." })
  .check(Schema.isMaxLength(50));

const HarnessStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
  "READY",
  "DELETING",
  "DELETE_FAILED",
]).annotate({ identifier: "HarnessStatus" });

const ManagedVpcResource_1 = Schema.Struct({
  VpcIdentifier: Schema.String.check(resourcePattern_12),
  SubnetIds: ResourceInputItems_4,
  EndpointIpAddressType: ResourceInputAlternatives,
  SecurityGroupIds: Schema.optionalKey(ResourceInputItems_5),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_13),
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_14),
    ).check(Schema.isMaxProperties(50)),
  ),
  RoutingDomain: Schema.optionalKey(
    Schema.String.check(Schema.isMinCodePoints(3), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description: "Configuration for a service-managed VPC endpoint.",
  identifier: "ManagedVpcResource_1",
});

const PrivateEndpoint_2 = Schema.Struct({
  SelfManagedLatticeResource: Schema.optionalKey(SelfManagedLatticeResource),
  ManagedVpcResource: Schema.optionalKey(ManagedVpcResource_1),
}).annotate({
  description:
    "Private endpoint configuration for connecting to the OpenID Connect discovery endpoint over a private network.",
  identifier: "PrivateEndpoint_2",
});

const PrivateEndpointOverride_1 = Schema.Struct({
  Domain: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(253),
  ),
  PrivateEndpoint: PrivateEndpoint_2,
}).annotate({
  description:
    "Maps a domain to a private endpoint for resolving that domain over a private network.",
  identifier: "PrivateEndpointOverride_1",
});

const CustomJWTAuthorizerConfiguration_1 = Schema.Struct({
  DiscoveryUrl: Schema.String.check(resourcePattern_15),
  AllowedAudience: Schema.optionalKey(ResourceInputItems),
  AllowedClients: Schema.optionalKey(ResourceInputItems_1),
  AllowedScopes: Schema.optionalKey(ResourceInputItems_2),
  CustomClaims: Schema.optionalKey(ResourceInputItems_3),
  PrivateEndpoint: Schema.optionalKey(PrivateEndpoint_2),
  PrivateEndpointOverrides: Schema.optionalKey(
    Schema.Array(PrivateEndpointOverride_1).check(Schema.isMaxLength(5)),
  ),
}).annotate({ identifier: "CustomJWTAuthorizerConfiguration_1" });

const AuthorizerConfiguration_1 = Schema.Struct({
  CustomJWTAuthorizer: Schema.optionalKey(CustomJWTAuthorizerConfiguration_1),
}).annotate({ identifier: "AuthorizerConfiguration_1" });

const HarnessBedrockModelConfig_2 = Schema.Struct({
  ModelId: Schema.String,
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  ApiFormat: Schema.optionalKey(ResourceInputAlternatives_1),
  AdditionalParams: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_16),
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Provider-specific parameters passed through to the model provider unchanged.",
    }),
  ),
}).annotate({ identifier: "HarnessBedrockModelConfig_2" });

const HarnessOpenAiModelConfig_2 = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.String.check(resourcePattern_17),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  ApiFormat: Schema.optionalKey(ResourceInputAlternatives_2),
  AdditionalParams: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_16),
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Provider-specific parameters passed through to the model provider unchanged.",
    }),
  ),
}).annotate({ identifier: "HarnessOpenAiModelConfig_2" });

const HarnessLiteLlmModelConfig_2 = Schema.Struct({
  ModelId: Schema.String,
  ApiKeyArn: Schema.optionalKey(Schema.String.check(resourcePattern_17)),
  ApiBase: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(16383)),
  ),
  MaxTokens: Schema.optionalKey(
    Schema.Int.check(Schema.isGreaterThanOrEqualTo(1)),
  ),
  Temperature: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2),
    ),
  ),
  TopP: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
  AdditionalParams: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_16),
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({
      description:
        "Provider-specific parameters passed through to LiteLLM unchanged.",
    }),
  ),
}).annotate({ identifier: "HarnessLiteLlmModelConfig_2" });

const HarnessModelConfiguration_1 = Schema.Union(
  [
    Schema.Struct({
      BedrockModelConfig: HarnessBedrockModelConfig_2,
      OpenAiModelConfig: Schema.optionalKey(HarnessOpenAiModelConfig_2),
      GeminiModelConfig: Schema.optionalKey(HarnessGeminiModelConfig),
      LiteLlmModelConfig: Schema.optionalKey(HarnessLiteLlmModelConfig_2),
    }),
    Schema.Struct({
      BedrockModelConfig: Schema.optionalKey(HarnessBedrockModelConfig_2),
      OpenAiModelConfig: HarnessOpenAiModelConfig_2,
      GeminiModelConfig: Schema.optionalKey(HarnessGeminiModelConfig),
      LiteLlmModelConfig: Schema.optionalKey(HarnessLiteLlmModelConfig_2),
    }),
    Schema.Struct({
      BedrockModelConfig: Schema.optionalKey(HarnessBedrockModelConfig_2),
      OpenAiModelConfig: Schema.optionalKey(HarnessOpenAiModelConfig_2),
      GeminiModelConfig: HarnessGeminiModelConfig,
      LiteLlmModelConfig: Schema.optionalKey(HarnessLiteLlmModelConfig_2),
    }),
    Schema.Struct({
      BedrockModelConfig: Schema.optionalKey(HarnessBedrockModelConfig_2),
      OpenAiModelConfig: Schema.optionalKey(HarnessOpenAiModelConfig_2),
      GeminiModelConfig: Schema.optionalKey(HarnessGeminiModelConfig),
      LiteLlmModelConfig: HarnessLiteLlmModelConfig_2,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HarnessModelConfiguration_1" });

const HarnessRemoteMcpConfig_2 = Schema.Struct({
  Url: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(16383),
  ),
  Headers: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_18),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(16383)),
    ),
  ),
}).annotate({ identifier: "HarnessRemoteMcpConfig_2" });

const OAuthCredentialProvider_2 = Schema.Struct({
  ProviderArn: Schema.String.check(resourcePattern_20),
  Scopes: ResourceInputItems_7,
  CustomParameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_18),
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    ).check(Schema.isMinProperties(1), Schema.isMaxProperties(10)),
  ),
  GrantType: Schema.optionalKey(ResourceInputAlternatives_4),
  DefaultReturnUrl: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_21,
    ),
  ),
}).annotate({ identifier: "OAuthCredentialProvider_2" });

const HarnessGatewayOutboundAuth_1 = Schema.Union(
  [
    Schema.Struct({
      AwsIam: ResourceInputProperties_4,
      None: Schema.optionalKey(ResourceInputProperties_5),
      Oauth: Schema.optionalKey(OAuthCredentialProvider_2),
    }),
    Schema.Struct({
      AwsIam: Schema.optionalKey(ResourceInputProperties_7),
      None: ResourceInputProperties_8,
      Oauth: Schema.optionalKey(OAuthCredentialProvider_2),
    }),
    Schema.Struct({
      AwsIam: Schema.optionalKey(ResourceInputProperties_9),
      None: Schema.optionalKey(ResourceInputProperties_10),
      Oauth: OAuthCredentialProvider_2,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HarnessGatewayOutboundAuth_1" });

const HarnessAgentCoreGatewayConfig_2 = Schema.Struct({
  GatewayArn: Schema.String.check(resourcePattern_22),
  OutboundAuth: Schema.optionalKey(HarnessGatewayOutboundAuth_1),
}).annotate({ identifier: "HarnessAgentCoreGatewayConfig_2" });

const HarnessInlineFunctionConfig_2 = Schema.Struct({
  Description: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(4096),
  ),
  InputSchema: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description: "JSON Schema describing the tool's input parameters.",
  }),
}).annotate({ identifier: "HarnessInlineFunctionConfig_2" });

const HarnessToolConfiguration_1 = Schema.Union(
  [
    Schema.Struct({
      RemoteMcp: HarnessRemoteMcpConfig_2,
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig_2),
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig_2),
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_2),
      AgentCoreBrowser: HarnessAgentCoreBrowserConfig,
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig_2),
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig_2),
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_2),
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: HarnessAgentCoreGatewayConfig_2,
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig_2),
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_2),
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig_2),
      InlineFunction: HarnessInlineFunctionConfig_2,
      AgentCoreCodeInterpreter: Schema.optionalKey(
        HarnessAgentCoreCodeInterpreterConfig,
      ),
    }),
    Schema.Struct({
      RemoteMcp: Schema.optionalKey(HarnessRemoteMcpConfig_2),
      AgentCoreBrowser: Schema.optionalKey(HarnessAgentCoreBrowserConfig),
      AgentCoreGateway: Schema.optionalKey(HarnessAgentCoreGatewayConfig_2),
      InlineFunction: Schema.optionalKey(HarnessInlineFunctionConfig_2),
      AgentCoreCodeInterpreter: HarnessAgentCoreCodeInterpreterConfig,
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "HarnessToolConfiguration_1" });

const HarnessTool_1 = Schema.Struct({
  Type: ResourceInputAlternatives_3,
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_24,
    ),
  ),
  Config: Schema.optionalKey(HarnessToolConfiguration_1),
}).annotate({ identifier: "HarnessTool_1" });

export type AWSHarnessProps = typeof AWSHarnessPropsSchema.Type;

export const AWSHarnessResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "harness",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["HarnessName"],
      ["Memory", "ManagedMemoryConfiguration", "EncryptionKeyArn"],
    ],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSHarnessPropsSchema = annotateResourceSchema(
  Schema.Struct({
    HarnessName: Schema.String.annotate({
      description: "The name of the harness.",
    }).check(resourcePattern_30),
    ExecutionRoleArn: Schema.String.annotate({
      description:
        "The ARN of the IAM role that the harness assumes when running.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_31,
    ),
    Environment: Schema.optionalKey(HarnessEnvironmentProvider),
    EnvironmentArtifact: Schema.optionalKey(HarnessEnvironmentArtifact),
    EnvironmentVariables: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_18),
        Schema.Union([
          Schema.String.check(Schema.isMaxCodePoints(5000)),
          ResourceOutputSchema(
            Schema.String.check(Schema.isMaxCodePoints(5000)),
          ).annotate({ expected: "ResourceOutput" }),
        ]),
      )
        .annotate({
          description:
            "Environment variables to set in the harness runtime environment.",
        })
        .check(Schema.isMaxProperties(50)),
    ),
    AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration),
    Model: HarnessModelConfiguration,
    SystemPrompt: Schema.optionalKey(ResourceInputItems_6),
    Tools: Schema.optionalKey(
      Schema.Array(HarnessTool).annotate({
        description: "The tools available to the agent.",
      }),
    ),
    Skills: Schema.optionalKey(ResourceInputItems_8),
    AllowedTools: Schema.optionalKey(ResourceInputItems_9),
    Memory: Schema.optionalKey(HarnessMemoryConfiguration),
    Truncation: Schema.optionalKey(HarnessTruncationConfiguration),
    MaxIterations: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of iterations the agent loop can execute per invocation.",
      }).check(Schema.isInt()),
    ),
    MaxTokens: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of tokens the agent can generate per iteration.",
      }).check(Schema.isInt()),
    ),
    TimeoutSeconds: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum duration in seconds for the agent loop execution per invocation.",
      }).check(Schema.isInt()),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_10),
  }),
  AWSHarnessResourceSchema,
);

export type AWSHarnessOutputs = typeof AWSHarnessOutputsSchema.Type;

export const AWSHarnessOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the harness.",
    }).check(resourcePattern_32),
  ),
  HarnessId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the harness.",
    }).check(resourcePattern_33),
  ),
  Status: Schema.optionalKey(HarnessStatus),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the harness. Incremented on every successful update.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(5),
      resourcePattern_34,
    ),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the harness was created.",
      format: "date-time",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the harness was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSHarnessRequest = typeof AWSHarnessRequestSchema.Type;

export const AWSHarnessRequestSchema = Schema.Struct({
  HarnessName: Schema.String.annotate({
    description: "The name of the harness.",
  }).check(resourcePattern_30),
  ExecutionRoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role that the harness assumes when running.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_31,
  ),
  Environment: Schema.optionalKey(HarnessEnvironmentProvider),
  EnvironmentArtifact: Schema.optionalKey(HarnessEnvironmentArtifact),
  EnvironmentVariables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_18),
      Schema.String.check(Schema.isMaxCodePoints(5000)),
    )
      .annotate({
        description:
          "Environment variables to set in the harness runtime environment.",
      })
      .check(Schema.isMaxProperties(50)),
  ),
  AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration_1),
  Model: HarnessModelConfiguration_1,
  SystemPrompt: Schema.optionalKey(ResourceInputItems_6),
  Tools: Schema.optionalKey(
    Schema.Array(HarnessTool_1).annotate({
      description: "The tools available to the agent.",
    }),
  ),
  Skills: Schema.optionalKey(ResourceInputItems_8),
  AllowedTools: Schema.optionalKey(ResourceInputItems_9),
  Memory: Schema.optionalKey(HarnessMemoryConfiguration),
  Truncation: Schema.optionalKey(HarnessTruncationConfiguration),
  MaxIterations: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of iterations the agent loop can execute per invocation.",
    }).check(Schema.isInt()),
  ),
  MaxTokens: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of tokens the agent can generate per iteration.",
    }).check(Schema.isInt()),
  ),
  TimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum duration in seconds for the agent loop execution per invocation.",
    }).check(Schema.isInt()),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_10),
});

/**
 * The AWSHarnessResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHarnessResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("harness"),
});

/**
 * The AWSHarnessResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHarnessResource<
  Props = AWSHarnessProps,
> extends ResourceDeclaration<typeof AWSHarnessResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSHarnessOutputsSchema.fields.Arn),
    );
  }
  /**
   * The HarnessId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HarnessId() {
    return this.readOutput(
      "HarnessId",
      Schema.requiredKey(AWSHarnessOutputsSchema.fields.HarnessId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSHarnessOutputsSchema.fields.Status),
    );
  }
  /**
   * The Version getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Version() {
    return this.readOutput(
      "Version",
      Schema.requiredKey(AWSHarnessOutputsSchema.fields.Version),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSHarnessOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSHarnessOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHarnessOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSHarnessOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHarnessDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHarnessDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHarnessResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHarnessResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHarnessResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHarnessResource(fields);
}

/**
 * The AWSHarness function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHarness = Effect.fn("AWSHarness")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHarnessProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHarnessPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSHarnessResourceTypeSchema,
    {
      propsSchema: AWSHarnessPropsSchema,
      requestSchema: AWSHarnessRequestSchema,
      outputsSchema: AWSHarnessOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSHarnessResource = createAWSHarnessDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
