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
  new globalThis.RegExp("[\\x21\\x23-\\x5B\\x5D-\\x7E]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_.-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_.-:]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^.+\\/\\.well-known\\/openid-configuration$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]{1,20}:lambda:([a-z]{2}(-gov)?-[a-z]+-\\d{1}):(\\d{12}):function:([a-zA-Z0-9-_.]+)(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]{1,20}:bedrock-agentcore:[a-z0-9-]+:[0-9]{12}:policy-engine\\/[a-zA-Z][a-zA-Z0-9-_]{0,99}-[a-zA-Z0-9_]{10}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s._:/=+@-]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]{1,20}:kms:[a-zA-Z0-9-]*:[0-9]{12}:key\\/[a-zA-Z0-9-]{36}$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-zA-Z][-]?){1,100}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]{1,20}:iam::([0-9]{12})?:role\\/.+$",
    "u",
  ),
);

const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:[a-z0-9-]{1,20}:bedrock-agentcore:[a-z0-9-]{1,20}:[0-9]{12}:gateway\\/([0-9a-z][-]?){1,100}-[a-z0-9]{10}$",
    "u",
  ),
);

const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-z][-]?){1,100}-[0-9a-z]{10}$", "u"),
);

const AllowedScope = Schema.String.annotate({
  description: "Allowed scope value",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [\\x21\\x23-\\x5B\\x5D-\\x7E]+",
    identifier: "AllowedScope",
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
  resourcePattern_2.annotate({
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

const ClaimMatchValueType = Schema.Union(
  [
    Schema.Struct({
      MatchValueString: MatchValueString,
      MatchValueStringList: Schema.optionalKey(MatchValueStringList),
    }).annotate({
      description: "The value or values in the custom claim to match for",
    }),
    Schema.Struct({
      MatchValueString: Schema.optionalKey(MatchValueString),
      MatchValueStringList: MatchValueStringList,
    }).annotate({
      description: "The value or values in the custom claim to match for",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ClaimMatchValueType" });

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
  resourcePattern_3.annotate({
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

const CustomJWTAuthorizerConfiguration = Schema.Struct({
  DiscoveryUrl: Schema.String.check(resourcePattern_4),
  AllowedAudience: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  ),
  AllowedClients: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isMinLength(1)),
  ),
  AllowedScopes: Schema.optionalKey(
    Schema.Array(AllowedScope).check(Schema.isMinLength(1)),
  ),
  CustomClaims: Schema.optionalKey(
    Schema.Array(CustomClaimValidationType).check(Schema.isMinLength(1)),
  ),
}).annotate({ identifier: "CustomJWTAuthorizerConfiguration" });

const AuthorizerConfiguration = Schema.Union(
  [
    Schema.Struct({
      CustomJWTAuthorizer: CustomJWTAuthorizerConfiguration,
    }).annotate({ title: "CustomJWTAuthorizer" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "AuthorizerConfiguration" });

const AuthorizerType = Schema.Literals([
  "CUSTOM_JWT",
  "AWS_IAM",
  "NONE",
  "AUTHENTICATE_ONLY",
]).annotate({ identifier: "AuthorizerType" });

const ExceptionLevel = Schema.Literal("DEBUG").annotate({
  identifier: "ExceptionLevel",
});

const LambdaInterceptorConfiguration = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
    resourcePattern_5,
  ),
}).annotate({ identifier: "LambdaInterceptorConfiguration" });

const InterceptorConfiguration = Schema.Union(
  [
    Schema.Struct({ Lambda: LambdaInterceptorConfiguration }).annotate({
      title: "Lambda",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "InterceptorConfiguration" });

const GatewayInterceptionPoint = Schema.Literals([
  "REQUEST",
  "RESPONSE",
]).annotate({ identifier: "GatewayInterceptionPoint" });

const InterceptorInputConfiguration = Schema.Struct({
  PassRequestHeaders: Schema.Boolean,
}).annotate({ identifier: "InterceptorInputConfiguration" });

const GatewayInterceptorConfiguration = Schema.Struct({
  Interceptor: InterceptorConfiguration,
  InterceptionPoints: Schema.Array(GatewayInterceptionPoint).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
  ),
  InputConfiguration: Schema.optionalKey(InterceptorInputConfiguration),
}).annotate({ identifier: "GatewayInterceptorConfiguration" });

const ResourceInputItems = Schema.Array(GatewayInterceptorConfiguration).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(2),
);

const GatewayPolicyEngineMode = Schema.Literals([
  "LOG_ONLY",
  "ENFORCE",
]).annotate({
  description:
    "The enforcement mode for the policy engine. LOG_ONLY - The policy engine evaluates each action against your policies and adds traces on whether tool calls would be allowed or denied, but does not enforce the decision. Use this mode to test and validate policies before enabling enforcement. ENFORCE - The policy engine evaluates actions against your policies and enforces decisions by allowing or denying agent operations. Test and validate policies in LOG_ONLY mode before enabling enforcement to avoid unintended denials or adversely affecting production traffic.",
  identifier: "GatewayPolicyEngineMode",
});

const GatewayPolicyEngineConfiguration = Schema.Struct({
  Arn: Schema.String.annotate({
    description:
      "The ARN of the policy engine. The policy engine contains Cedar policies that define fine-grained authorization rules specifying who can perform what actions on which resources as agents interact through the gateway.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(170),
    resourcePattern_6,
  ),
  Mode: GatewayPolicyEngineMode,
}).annotate({
  description:
    "The configuration for a policy engine associated with a gateway. A policy engine is a collection of policies that evaluates and authorizes agent tool calls. When associated with a gateway, the policy engine intercepts all agent requests and determines whether to allow or deny each action based on the defined policies.",
  identifier: "GatewayPolicyEngineConfiguration",
});

const SearchType = Schema.Literal("SEMANTIC").annotate({
  identifier: "SearchType",
});

const SessionConfiguration = Schema.Struct({
  SessionTimeoutInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(900),
      Schema.isLessThanOrEqualTo(28800),
    ),
  ),
}).annotate({ identifier: "SessionConfiguration" });

const StreamingConfiguration = Schema.Struct({
  EnableResponseStreaming: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "StreamingConfiguration" });

const MCPGatewayConfiguration = Schema.Struct({
  SupportedVersions: Schema.optionalKey(Schema.Array(Schema.String)),
  Instructions: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  ),
  SearchType: Schema.optionalKey(SearchType),
  SessionConfiguration: Schema.optionalKey(SessionConfiguration),
  StreamingConfiguration: Schema.optionalKey(StreamingConfiguration),
}).annotate({ identifier: "MCPGatewayConfiguration" });

const GatewayProtocolConfiguration = Schema.Union(
  [Schema.Struct({ Mcp: MCPGatewayConfiguration }).annotate({ title: "Mcp" })],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayProtocolConfiguration" });

const GatewayProtocolType = Schema.Literal("MCP").annotate({
  identifier: "GatewayProtocolType",
});

const TagsMap = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.Union([
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
    ResourceOutputSchema(
      Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "TagsMap",
  }),
);

const GatewayStatus = Schema.Literals([
  "CREATING",
  "UPDATING",
  "UPDATE_UNSUCCESSFUL",
  "DELETING",
  "READY",
  "FAILED",
]).annotate({ identifier: "GatewayStatus" });

const WorkloadIdentityDetails = Schema.Struct({
  WorkloadIdentityArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({ identifier: "WorkloadIdentityDetails" });

const TagsMap_1 = Schema.Record(
  Schema.String.check(resourcePattern_7),
  Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_7),
).check(
  Schema.isMinProperties(0),
  Schema.isMaxProperties(50).annotate({
    expected: "a value with at most 50 entries",
    identifier: "TagsMap_1",
  }),
);

export type AWSGatewayProps = typeof AWSGatewayPropsSchema.Type;

export const AWSGatewayResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "bedrockagentcore",
  resource: "gateway",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/GatewayIdentifier"],
});

export const AWSGatewayPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration),
    AuthorizerType: AuthorizerType,
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
    ),
    ExceptionLevel: Schema.optionalKey(ExceptionLevel),
    InterceptorConfigurations: Schema.optionalKey(ResourceInputItems),
    PolicyEngineConfiguration: Schema.optionalKey(
      GatewayPolicyEngineConfiguration,
    ),
    KmsKeyArn: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_8,
      ),
    ),
    Name: Schema.String.check(resourcePattern_9),
    ProtocolConfiguration: Schema.optionalKey(GatewayProtocolConfiguration),
    ProtocolType: Schema.optionalKey(GatewayProtocolType),
    RoleArn: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_10,
    ),
    Tags: Schema.optionalKey(TagsMap),
  }),
  AWSGatewayResourceSchema,
);

export type AWSGatewayOutputs = typeof AWSGatewayOutputsSchema.Type;

export const AWSGatewayOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  GatewayArn: Schema.optionalKey(Schema.String.check(resourcePattern_11)),
  GatewayIdentifier: Schema.optionalKey(
    Schema.String.check(resourcePattern_12),
  ),
  GatewayUrl: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  Status: Schema.optionalKey(GatewayStatus),
  StatusReasons: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048))).check(
      Schema.isMaxLength(100),
    ),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  WorkloadIdentityDetails: Schema.optionalKey(WorkloadIdentityDetails),
});

export type AWSGatewayRequest = typeof AWSGatewayRequestSchema.Type;

export const AWSGatewayRequestSchema = Schema.Struct({
  AuthorizerConfiguration: Schema.optionalKey(AuthorizerConfiguration),
  AuthorizerType: AuthorizerType,
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  ExceptionLevel: Schema.optionalKey(ExceptionLevel),
  InterceptorConfigurations: Schema.optionalKey(ResourceInputItems),
  PolicyEngineConfiguration: Schema.optionalKey(
    GatewayPolicyEngineConfiguration,
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_8,
    ),
  ),
  Name: Schema.String.check(resourcePattern_9),
  ProtocolConfiguration: Schema.optionalKey(GatewayProtocolConfiguration),
  ProtocolType: Schema.optionalKey(GatewayProtocolType),
  RoleArn: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_10,
  ),
  Tags: Schema.optionalKey(TagsMap_1),
});

/**
 * The AWSGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("bedrockagentcore"),
  resource: Schema.tag("gateway"),
});

/**
 * The AWSGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayResource<
  Props = AWSGatewayProps,
> extends ResourceDeclaration<typeof AWSGatewayResourceTypeSchema.Type, Props> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The GatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayArn() {
    return this.readOutput(
      "GatewayArn",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.GatewayArn),
    );
  }
  /**
   * The GatewayIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayIdentifier() {
    return this.readOutput(
      "GatewayIdentifier",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.GatewayIdentifier),
    );
  }
  /**
   * The GatewayUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayUrl() {
    return this.readOutput(
      "GatewayUrl",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.GatewayUrl),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusReasons getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusReasons() {
    return this.readOutput(
      "StatusReasons",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.StatusReasons),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.UpdatedAt),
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
        AWSGatewayOutputsSchema.fields.WorkloadIdentityDetails,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGatewayOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayResource(fields);
}

/**
 * The AWSGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGateway = Effect.fn("AWSGateway")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGatewayPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGatewayResourceTypeSchema,
    {
      propsSchema: AWSGatewayPropsSchema,
      requestSchema: AWSGatewayRequestSchema,
      outputsSchema: AWSGatewayOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGatewayResource = createAWSGatewayDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
