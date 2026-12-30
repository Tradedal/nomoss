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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z][a-zA-Z0-9_]{0,47}", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^\\d{12}\\.dkr\\.ecr\\.([a-z0-9-]+)\\.amazonaws\\.com\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)([:@]\\S+)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-zA-Z]{8,17}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("[\\x21\\x23-\\x5B\\x5D-\\x7E]+", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_.-]+", "u"),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_.-:]+", "u"),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z][A-Za-z0-9_-]{0,255}$", "u"),
);

const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$", "u"),
);

const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
    "u",
  ),
);

const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
    "u",
  ),
);

const resourcePattern_16 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}", "u"),
);

const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp("([1-9][0-9]{0,4})", "u"),
);

const AgentRuntimeName = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z][a-zA-Z0-9_]{0,47}",
    identifier: "AgentRuntimeName",
  }),
);

const Description = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1200).annotate({
    expected: "a string with at most 1200 code points",
    identifier: "Description",
  }),
);

const RuntimeContainerUri = Schema.String.annotate({
  description: "The ECR URI of the container",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^\\d{12}\\.dkr\\.ecr\\.([a-z0-9-]+)\\.amazonaws\\.com\\/((?:[a-z0-9]+(?:[._-][a-z0-9]+)*\\/)*[a-z0-9]+(?:[._-][a-z0-9]+)*)([:@]\\S+)$",
    identifier: "RuntimeContainerUri",
  }),
);

const ContainerConfiguration = Schema.Struct({
  ContainerUri: RuntimeContainerUri,
}).annotate({ identifier: "ContainerConfiguration" });

const S3Location = Schema.Struct({
  Bucket: Schema.String.annotate({ description: "S3 bucket name" }).check(
    resourcePattern_3,
  ),
  Prefix: Schema.String.annotate({ description: "S3 object key prefix" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
  VersionId: Schema.optionalKey(
    Schema.String.annotate({ description: "S3 object version ID" }).check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(1024),
    ),
  ),
}).annotate({
  description: "S3 Location Configuration",
  identifier: "S3Location",
});

const Code = Schema.Struct({ S3: Schema.optionalKey(S3Location) }).annotate({
  description: "Object represents source code from zip file",
  identifier: "Code",
});

const AgentManagedRuntimeType = Schema.Literals([
  "PYTHON_3_10",
  "PYTHON_3_11",
  "PYTHON_3_12",
  "PYTHON_3_13",
  "PYTHON_3_14",
  "NODE_22",
]).annotate({
  description: "Managed runtime types",
  identifier: "AgentManagedRuntimeType",
});

const EntryPoints = Schema.Array(
  Schema.String.annotate({ description: "Entry point" }),
)
  .annotate({ description: "List of entry points" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2).annotate({
      expected: "a value with a length of at most 2",
      identifier: "EntryPoints",
    }),
  );

const CodeConfiguration = Schema.Struct({
  Code: Code,
  Runtime: AgentManagedRuntimeType,
  EntryPoint: EntryPoints,
}).annotate({
  description: "Representation of a code configuration",
  identifier: "CodeConfiguration",
});

const AgentRuntimeArtifact = Schema.Struct({
  ContainerConfiguration: Schema.optionalKey(ContainerConfiguration),
  CodeConfiguration: Schema.optionalKey(CodeConfiguration),
}).annotate({ identifier: "AgentRuntimeArtifact" });

const RoleArn = Schema.String.check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp arn:aws(-[^:]+)?:iam::([0-9]{12})?:role\\/.+",
    identifier: "RoleArn",
  }),
);

const NetworkMode = Schema.Literals(["PUBLIC", "VPC"]).annotate({
  description: "Network mode configuration type",
  identifier: "NetworkMode",
});

const SecurityGroupId = Schema.String.annotate({
  description: "Security group id",
}).check(
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]{8,17}$",
    identifier: "SecurityGroupId",
  }),
);

const SecurityGroups = Schema.Array(SecurityGroupId)
  .annotate({ description: "Security groups for VPC" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(16).annotate({
      expected: "a value with a length of at most 16",
      identifier: "SecurityGroups",
    }),
  );

const SubnetId = Schema.String.annotate({ description: "Subnet id" }).check(
  resourcePattern_6.annotate({
    expected: "a string matching the RegExp ^subnet-[0-9a-zA-Z]{8,17}$",
    identifier: "SubnetId",
  }),
);

const Subnets = Schema.Array(SubnetId)
  .annotate({ description: "Subnets for VPC" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(16).annotate({
      expected: "a value with a length of at most 16",
      identifier: "Subnets",
    }),
  );

const VpcConfig = Schema.Struct({
  SecurityGroups: SecurityGroups,
  Subnets: Subnets,
}).annotate({
  description: "Network mode configuration for VPC",
  identifier: "VpcConfig",
});

const NetworkConfiguration = Schema.Struct({
  NetworkMode: NetworkMode,
  NetworkModeConfig: Schema.optionalKey(VpcConfig),
}).annotate({ identifier: "NetworkConfiguration" });

const ProtocolConfiguration = Schema.Literals([
  "MCP",
  "HTTP",
  "A2A",
  "AGUI",
]).annotate({ identifier: "ProtocolConfiguration" });

const EnvironmentVariablesMap = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.Union([
    Schema.String.annotate({ description: "Environment variable value" }).check(
      Schema.isMaxCodePoints(2048),
    ),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "Environment variable value",
      }).check(Schema.isMaxCodePoints(2048)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({ description: "Environment variable attributes" })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "EnvironmentVariablesMap",
    }),
  );

const DiscoveryUrl = Schema.String.annotate({
  description: "OpenID Connect discovery URL",
}).check(
  resourcePattern_8.annotate({
    expected:
      "a string matching the RegExp ^.+\\/\\.well-known\\/openid-configuration$",
    identifier: "DiscoveryUrl",
  }),
);

const AllowedAudience = Schema.String.annotate({
  description: "Allowed audience value",
  identifier: "AllowedAudience",
});

const AllowedAudienceList = Schema.Array(AllowedAudience)
  .annotate({ description: "List of allowed audiences" })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "AllowedAudienceList",
    }),
  );

const AllowedClient = Schema.String.annotate({
  description: "Allowed client value",
  identifier: "AllowedClient",
});

const AllowedClientsList = Schema.Array(AllowedClient)
  .annotate({ description: "List of allowed clients" })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "AllowedClientsList",
    }),
  );

const AllowedScope = Schema.String.annotate({
  description: "Allowed scope value",
}).check(
  resourcePattern_9.annotate({
    expected: "a string matching the RegExp [\\x21\\x23-\\x5B\\x5D-\\x7E]+",
    identifier: "AllowedScope",
  }),
);

const AllowedScopesList = Schema.Array(AllowedScope)
  .annotate({ description: "List of allowed scopes" })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "AllowedScopesList",
    }),
  );

const ClaimMatchOperator = Schema.Literals([
  "EQUALS",
  "CONTAINS",
  "CONTAINS_ANY",
]).annotate({
  description:
    "The relationship between the claim field value and the value or values being matched",
  identifier: "ClaimMatchOperator",
});

const MatchValueString = Schema.String.annotate({
  description: "The string value to match for",
}).check(
  resourcePattern_10.annotate({
    expected: "a string matching the RegExp [A-Za-z0-9_.-]+",
    identifier: "MatchValueString",
  }),
);

const MatchValueStringList = Schema.Array(MatchValueString)
  .annotate({ description: "The list of strings to check for a match" })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(255).annotate({
      expected: "a value with a length of at most 255",
      identifier: "MatchValueStringList",
    }),
  );

const ClaimMatchValueType = Schema.Struct({
  MatchValueString: Schema.optionalKey(MatchValueString),
  MatchValueStringList: Schema.optionalKey(MatchValueStringList),
}).annotate({
  description: "The value or values in the custom claim to match for",
  identifier: "ClaimMatchValueType",
});

const AuthorizingClaimMatchValueType = Schema.Struct({
  ClaimMatchOperator: ClaimMatchOperator,
  ClaimMatchValue: ClaimMatchValueType,
}).annotate({
  description:
    "The value or values in the custom claim to match and relationship of match",
  identifier: "AuthorizingClaimMatchValueType",
});

const InboundTokenClaimName = Schema.String.annotate({
  description: "The name of the custom claim to validate",
}).check(
  resourcePattern_11.annotate({
    expected: "a string matching the RegExp [A-Za-z0-9_.-:]+",
    identifier: "InboundTokenClaimName",
  }),
);

const InboundTokenClaimValueType = Schema.Literals([
  "STRING",
  "STRING_ARRAY",
]).annotate({
  description: "Token claim data type",
  identifier: "InboundTokenClaimValueType",
});

const CustomClaimValidationType = Schema.Struct({
  AuthorizingClaimMatchValue: AuthorizingClaimMatchValueType,
  InboundTokenClaimName: InboundTokenClaimName,
  InboundTokenClaimValueType: InboundTokenClaimValueType,
}).annotate({
  description: "Required custom claim",
  identifier: "CustomClaimValidationType",
});

const CustomClaimsList = Schema.Array(CustomClaimValidationType)
  .annotate({ description: "List of required custom claims" })
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
      identifier: "CustomClaimsList",
    }),
  );

const CustomJWTAuthorizerConfiguration = Schema.Struct({
  DiscoveryUrl: DiscoveryUrl,
  AllowedAudience: Schema.optionalKey(AllowedAudienceList),
  AllowedClients: Schema.optionalKey(AllowedClientsList),
  AllowedScopes: Schema.optionalKey(AllowedScopesList),
  CustomClaims: Schema.optionalKey(CustomClaimsList),
}).annotate({
  description: "Configuration for custom JWT authorizer",
  identifier: "CustomJWTAuthorizerConfiguration",
});

const AuthorizerConfiguration = Schema.Struct({
  CustomJWTAuthorizer: Schema.optionalKey(CustomJWTAuthorizerConfiguration),
}).annotate({
  description: "Configuration for the authorizer",
  identifier: "AuthorizerConfiguration",
});

const LifecycleConfiguration = Schema.Struct({
  IdleRuntimeSessionTimeout: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Timeout in seconds for idle runtime sessions",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
  MaxLifetime: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Maximum lifetime in seconds for runtime sessions",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
}).annotate({
  description:
    "Configuration for managing the lifecycle of runtime sessions and resources",
  identifier: "LifecycleConfiguration",
});

const HeaderName = Schema.String.annotate({
  description: "HTTP header name",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_12.annotate({
    expected: "a string matching the RegExp ^[A-Za-z][A-Za-z0-9_-]{0,255}$",
    identifier: "HeaderName",
  }),
);

const RequestHeaderAllowlist = Schema.Array(HeaderName)
  .annotate({
    description: "List of allowed HTTP headers for agent runtime requests",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(20),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RequestHeaderAllowlist",
    }),
  );

const RequestHeaderConfiguration = Schema.Struct({
  RequestHeaderAllowlist: Schema.optionalKey(RequestHeaderAllowlist),
}).annotate({
  description: "Configuration for HTTP request headers",
  identifier: "RequestHeaderConfiguration",
});

const MountPath = Schema.String.annotate({
  description: "Mount path for filesystem configuration",
}).check(
  Schema.isMinCodePoints(6),
  Schema.isMaxCodePoints(200),
  resourcePattern_13.annotate({
    expected: "a string matching the RegExp ^\\/mnt\\/[a-zA-Z0-9._-]+\\/?$",
    identifier: "MountPath",
  }),
);

const SessionStorageConfiguration = Schema.Struct({
  MountPath: MountPath,
}).annotate({
  description: "Configuration for session storage",
  identifier: "SessionStorageConfiguration",
});

const EfsAccessPointArn = Schema.String.annotate({
  description: "ARN of the EFS access point",
}).check(
  Schema.isMaxCodePoints(128),
  resourcePattern_14.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z]*:elasticfilesystem:[0-9a-z-:]+:access-point\\/fsap-[0-9a-f]{8,40}$",
    identifier: "EfsAccessPointArn",
  }),
);

const EfsAccessPointConfiguration = Schema.Struct({
  AccessPointArn: EfsAccessPointArn,
  MountPath: MountPath,
}).annotate({
  description: "Configuration for EFS access point filesystem",
  identifier: "EfsAccessPointConfiguration",
});

const S3FilesAccessPointArn = Schema.String.annotate({
  description: "ARN of the S3 Files access point",
}).check(
  Schema.isMaxCodePoints(256),
  resourcePattern_15.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z]*:s3files:[0-9a-z-:]+:file-system\\/fs-[0-9a-f]{17,40}\\/access-point\\/fsap-[0-9a-f]{17,40}$",
    identifier: "S3FilesAccessPointArn",
  }),
);

const S3FilesAccessPointConfiguration = Schema.Struct({
  AccessPointArn: S3FilesAccessPointArn,
  MountPath: MountPath,
}).annotate({
  description: "Configuration for S3 Files access point filesystem",
  identifier: "S3FilesAccessPointConfiguration",
});

const FilesystemConfiguration = Schema.Struct({
  SessionStorage: Schema.optionalKey(SessionStorageConfiguration),
  EfsAccessPoint: Schema.optionalKey(EfsAccessPointConfiguration),
  S3FilesAccessPoint: Schema.optionalKey(S3FilesAccessPointConfiguration),
}).annotate({
  description: "Filesystem configuration for the runtime",
  identifier: "FilesystemConfiguration",
});

const FilesystemConfigurations = Schema.Array(FilesystemConfiguration)
  .annotate({ description: "List of filesystem configurations" })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(5).annotate({
      expected: "a value with a length of at most 5",
      identifier: "FilesystemConfigurations",
    }),
  );

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_16),
  Schema.Union([
    Schema.String.annotate({ description: "Value of a tag" }).check(
      Schema.isMaxCodePoints(256),
      resourcePattern_16,
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "Value of a tag" }).check(
        Schema.isMaxCodePoints(256),
        resourcePattern_16,
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap",
});

const AgentRuntimeArn = Schema.String.check(
  Schema.isMaxCodePoints(2048),
  resourcePattern_17.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws(?:-cn|-us-gov|-iso(?:-[bef])?)?):bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:runtime\\/[a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}$",
    identifier: "AgentRuntimeArn",
  }),
);

const AgentRuntimeId = Schema.String.check(
  resourcePattern_18.annotate({
    expected:
      "a string matching the RegExp [a-zA-Z][a-zA-Z0-9_]{0,99}-[a-zA-Z0-9]{10}",
    identifier: "AgentRuntimeId",
  }),
);

const AgentRuntimeVersion = Schema.String.check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(5),
  resourcePattern_19.annotate({
    expected: "a string matching the RegExp ([1-9][0-9]{0,4})",
    identifier: "AgentRuntimeVersion",
  }),
);

const AgentStatus = Schema.Literals([
  "CREATING",
  "CREATE_FAILED",
  "UPDATING",
  "UPDATE_FAILED",
  "READY",
  "DELETING",
]).annotate({ identifier: "AgentStatus" });

const CreatedAt = Schema.String.annotate({ identifier: "CreatedAt" });

const LastUpdatedAt = Schema.String.annotate({ identifier: "LastUpdatedAt" });

const WorkloadIdentityArn = Schema.String.annotate({
  description: "ARN of the workload identity",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1024).annotate({
    expected: "a string with at most 1024 code points",
    identifier: "WorkloadIdentityArn",
  }),
);

const WorkloadIdentityDetails = Schema.Struct({
  WorkloadIdentityArn: WorkloadIdentityArn,
}).annotate({
  description: "Configuration for workload identity",
  identifier: "WorkloadIdentityDetails",
});

const EnvironmentVariablesMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.String.annotate({ description: "Environment variable value" }).check(
    Schema.isMaxCodePoints(2048),
  ),
)
  .annotate({ description: "Environment variable attributes" })
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "EnvironmentVariablesMap_1",
    }),
  );

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_16),
  Schema.String.annotate({ description: "Value of a tag" }).check(
    Schema.isMaxCodePoints(256),
    resourcePattern_16,
  ),
).annotate({
  description: "A map of tag keys and values",
  identifier: "TagsMap_1",
});

export type AWSRuntimeProps = typeof AWSRuntimePropsSchema.Type;

export const AWSRuntimeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "runtime",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AgentRuntimeName"]],
  },
  primaryIdentifier: ["/properties/AgentRuntimeId"],
});

export const AWSRuntimePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AgentRuntimeName: AgentRuntimeName,
    Description: Schema.optionalKey(Description),
    AgentRuntimeArtifact: AgentRuntimeArtifact,
    RoleArn: RoleArn,
    NetworkConfiguration: NetworkConfiguration,
    ProtocolConfiguration: Schema.optionalKey(ProtocolConfiguration),
    EnvironmentVariables: Schema.optionalKey(EnvironmentVariablesMap),
    AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration),
    LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
    RequestHeaderConfiguration: Schema.optionalKey(RequestHeaderConfiguration),
    FilesystemConfigurations: Schema.optionalKey(FilesystemConfigurations),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSRuntimeResourceSchema,
);

export type AWSRuntimeOutputs = typeof AWSRuntimeOutputsSchema.Type;

export const AWSRuntimeOutputsSchema = Schema.Struct({
  AgentRuntimeArn: Schema.optionalKey(AgentRuntimeArn),
  AgentRuntimeId: Schema.optionalKey(AgentRuntimeId),
  AgentRuntimeVersion: Schema.optionalKey(AgentRuntimeVersion),
  Status: Schema.optionalKey(AgentStatus),
  CreatedAt: Schema.optionalKey(CreatedAt),
  LastUpdatedAt: Schema.optionalKey(LastUpdatedAt),
  WorkloadIdentityDetails: Schema.optionalKey(WorkloadIdentityDetails),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reason for failure if the agent is in a failed state.",
    }),
  ),
});

export type AWSRuntimeRequest = typeof AWSRuntimeRequestSchema.Type;

export const AWSRuntimeRequestSchema = Schema.Struct({
  AgentRuntimeName: AgentRuntimeName,
  Description: Schema.optionalKey(Description),
  AgentRuntimeArtifact: AgentRuntimeArtifact,
  RoleArn: RoleArn,
  NetworkConfiguration: NetworkConfiguration,
  ProtocolConfiguration: Schema.optionalKey(ProtocolConfiguration),
  EnvironmentVariables: Schema.optionalKey(EnvironmentVariablesMap_1),
  AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration),
  LifecycleConfiguration: Schema.optionalKey(LifecycleConfiguration),
  RequestHeaderConfiguration: Schema.optionalKey(RequestHeaderConfiguration),
  FilesystemConfigurations: Schema.optionalKey(FilesystemConfigurations),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSRuntimeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuntimeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("runtime"),
});

/**
 * The AWSRuntimeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuntimeResource<
  Props = AWSRuntimeProps,
> extends ResourceDeclaration<typeof AWSRuntimeResourceTypeSchema.Type, Props> {
  /**
   * The AgentRuntimeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentRuntimeArn() {
    return this.readOutput(
      "AgentRuntimeArn",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.AgentRuntimeArn),
    );
  }
  /**
   * The AgentRuntimeId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentRuntimeId() {
    return this.readOutput(
      "AgentRuntimeId",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.AgentRuntimeId),
    );
  }
  /**
   * The AgentRuntimeVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentRuntimeVersion() {
    return this.readOutput(
      "AgentRuntimeVersion",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.AgentRuntimeVersion),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The WorkloadIdentityDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get WorkloadIdentityDetails() {
    return this.readOutput(
      "WorkloadIdentityDetails",
      Schema.requiredKey(
        AWSRuntimeOutputsSchema.fields.WorkloadIdentityDetails,
      ),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSRuntimeOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuntimeOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRuntimeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuntimeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuntimeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRuntimeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuntimeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuntimeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuntimeResource(fields);
}

/**
 * The AWSRuntime function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRuntime = Effect.fn("AWSRuntime")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRuntimeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRuntimePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRuntimeResourceTypeSchema,
    {
      propsSchema: AWSRuntimePropsSchema,
      requestSchema: AWSRuntimeRequestSchema,
      outputsSchema: AWSRuntimeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRuntimeResource = createAWSRuntimeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
