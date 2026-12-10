// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_\\- ]+", "u"),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[A-Za-z0-9_\\- \\.]+", "u"),
);
const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u"),
);
const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u"),
);
type ApiName = string;
const ApiName = Schema.String.annotate({
  description: "The name of the AppSync API.",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
  )
  .check(
    resourcePattern_1.annotate({
      expected: "a string matching the RegExp [A-Za-z0-9_\\- ]+",
      identifier: "ApiName",
    }),
  );
type OwnerContact = string;
const OwnerContact = Schema.String.annotate({
  description: "The owner contact information for an API resource.",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(250).annotate({
      expected: "a string with at most 250 code points",
    }),
  )
  .check(
    resourcePattern_2.annotate({
      expected: "a string matching the RegExp [A-Za-z0-9_\\- \\.]+",
      identifier: "OwnerContact",
    }),
  );
type AuthenticationType =
  | "AMAZON_COGNITO_USER_POOLS"
  | "AWS_IAM"
  | "API_KEY"
  | "OPENID_CONNECT"
  | "AWS_LAMBDA";
const AuthenticationType = Schema.Literals([
  "AMAZON_COGNITO_USER_POOLS",
  "AWS_IAM",
  "API_KEY",
  "OPENID_CONNECT",
  "AWS_LAMBDA",
]).annotate({
  description: "Security configuration for your AppSync API.",
  identifier: "AuthenticationType",
});
interface OpenIDConnectConfig {
  readonly ClientId?: string;
  readonly AuthTTL?: number;
  readonly Issuer: string;
  readonly IatTTL?: number;
}
const OpenIDConnectConfig = Schema.Struct({
  ClientId: Schema.optionalKey(Schema.String),
  AuthTTL: Schema.optionalKey(Schema.Finite),
  Issuer: Schema.String,
  IatTTL: Schema.optionalKey(Schema.Finite),
}).annotate({
  description: "The OpenID Connect configuration.",
  identifier: "OpenIDConnectConfig",
});
interface CognitoConfig {
  readonly AppIdClientRegex?: string;
  readonly UserPoolId: string;
  readonly AwsRegion: string;
}
const CognitoConfig = Schema.Struct({
  AppIdClientRegex: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
  AwsRegion: Schema.String,
}).annotate({
  description:
    "Optional authorization configuration for using Amazon Cognito user pools with your API endpoint.",
  identifier: "CognitoConfig",
});
interface LambdaAuthorizerConfig {
  readonly AuthorizerResultTtlInSeconds?: number;
  readonly AuthorizerUri: string;
  readonly IdentityValidationExpression?: string;
}
const LambdaAuthorizerConfig = Schema.Struct({
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(3600).annotate({
        expected: "a value less than or equal to 3600",
      }),
    ),
  ),
  AuthorizerUri: Schema.String,
  IdentityValidationExpression: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "A LambdaAuthorizerConfig holds configuration on how to authorize AWS AppSync API access when using the AWS_LAMBDA authorizer mode. Be aware that an AWS AppSync API may have only one Lambda authorizer configured at a time.",
  identifier: "LambdaAuthorizerConfig",
});
interface AuthProvider {
  readonly AuthType: AuthenticationType;
  readonly OpenIDConnectConfig?: OpenIDConnectConfig;
  readonly CognitoConfig?: CognitoConfig;
  readonly LambdaAuthorizerConfig?: LambdaAuthorizerConfig;
}
const AuthProvider = Schema.Struct({
  AuthType: AuthenticationType,
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  CognitoConfig: Schema.optionalKey(CognitoConfig),
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig),
}).annotate({
  description: "An auth provider for the AppSync API.",
  identifier: "AuthProvider",
});
type AuthProviders = globalThis.ReadonlyArray<AuthProvider>;
const AuthProviders = Schema.Array(AuthProvider).annotate({
  description: "A list of auth providers for the AppSync API.",
  identifier: "AuthProviders",
});
interface AuthMode {
  readonly AuthType?: AuthenticationType;
}
const AuthMode = Schema.Struct({
  AuthType: Schema.optionalKey(AuthenticationType),
}).annotate({ description: "An auth mode.", identifier: "AuthMode" });
type AuthModes = globalThis.ReadonlyArray<AuthMode>;
const AuthModes = Schema.Array(AuthMode).annotate({
  description: "A list of auth modes for the AppSync API.",
  identifier: "AuthModes",
});
type EventLogLevel = "NONE" | "ERROR" | "ALL" | "INFO" | "DEBUG";
const EventLogLevel = Schema.Literals([
  "NONE",
  "ERROR",
  "ALL",
  "INFO",
  "DEBUG",
]).annotate({
  description: "Logging level for the AppSync API.",
  identifier: "EventLogLevel",
});
interface EventLogConfig {
  readonly LogLevel: EventLogLevel;
  readonly CloudWatchLogsRoleArn: string;
}
const EventLogConfig = Schema.Struct({
  LogLevel: EventLogLevel,
  CloudWatchLogsRoleArn: Schema.String,
}).annotate({
  description: "The log config for the AppSync API.",
  identifier: "EventLogConfig",
});
interface EventConfig {
  readonly AuthProviders: AuthProviders;
  readonly ConnectionAuthModes: AuthModes;
  readonly DefaultPublishAuthModes: AuthModes;
  readonly DefaultSubscribeAuthModes: AuthModes;
  readonly LogConfig?: EventLogConfig;
}
const EventConfig = Schema.Struct({
  AuthProviders: AuthProviders,
  ConnectionAuthModes: AuthModes,
  DefaultPublishAuthModes: AuthModes,
  DefaultSubscribeAuthModes: AuthModes,
  LogConfig: Schema.optionalKey(EventLogConfig),
}).annotate({
  description: "The configuration for an Event Api",
  identifier: "EventConfig",
});
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string used to identify this tag. You can specify a maximum of 128 characters for a tag key.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      resourcePattern_3.annotate({
        expected: "a string matching the RegExp ^(?!aws:)[ a-zA-Z+-=._:/]+$",
      }),
    ),
  Value: Schema.String.annotate({
    description:
      "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      resourcePattern_4.annotate({
        expected: "a string matching the RegExp ^[\\s\\w+-=\\.:/@]*$",
      }),
    ),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this AppSync API.",
  identifier: "Tag",
});
type Tags = globalThis.ReadonlyArray<Tag>;
const Tags = Schema.Array(Tag)
  .annotate({
    description:
      "An arbitrary set of tags (key-value pairs) for this AppSync API.",
  })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );
interface ResourceInputProperties {
  readonly Name: ApiName;
  readonly OwnerContact?: OwnerContact;
  readonly EventConfig?: EventConfig;
  readonly Tags?: Tags;
}
const ResourceInputProperties = Schema.Struct({
  Name: ApiName,
  OwnerContact: Schema.optionalKey(OwnerContact),
  EventConfig: Schema.optionalKey(EventConfig),
  Tags: Schema.optionalKey(Tags),
});
interface DnsMap {
  readonly Realtime?: string;
  readonly Http?: string;
}
const DnsMap = Schema.Struct({
  Realtime: Schema.optionalKey(Schema.String),
  Http: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A map of DNS names for the AppSync API.",
  identifier: "DnsMap",
});
export type AWSApiProps = ResourceInputProperties;
export const AWSApiResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "api",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/ApiArn"],
});
export const AWSApiPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApiResourceSchema,
);
export interface AWSApiOutputs {
  readonly ApiId?: string;
  readonly Dns?: DnsMap;
  readonly ApiArn?: string;
}
export const AWSApiOutputsSchema = Schema.Struct({
  ApiId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier for the AppSync Api generated by the service",
    }),
  ),
  Dns: Schema.optionalKey(DnsMap),
  ApiArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the AppSync Api",
    }),
  ),
});
export type AWSApiRequest = ResourceInputProperties;
export const AWSApiRequestSchema = ResourceInputProperties;
/**
 * The AWSApiRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSApiRelationshipIssues = [];
export const AWSApiResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("api"),
});
/**
 * The AWSApiResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSApiResource<Props = AWSApiProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "api";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "appsync",
        resource: "api",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiId(): Required<AWSApiOutputs>["ApiId"] {
    const value: Required<AWSApiOutputs>["ApiId"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "ApiId",
      Schema.requiredKey(AWSApiOutputsSchema.fields.ApiId),
    );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Dns(): Required<AWSApiOutputs>["Dns"] {
    const value: Required<AWSApiOutputs>["Dns"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Dns",
      Schema.requiredKey(AWSApiOutputsSchema.fields.Dns),
    );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiArn(): Required<AWSApiOutputs>["ApiArn"] {
    const value: Required<AWSApiOutputs>["ApiArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiArn",
        Schema.requiredKey(AWSApiOutputsSchema.fields.ApiArn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSApiOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSApiDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiResource<Props> {
  const resource: AWSApiResource<Props> = new AWSApiResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSApi resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSApi = Effect.fn("AWSApi")(function* (input: {
  logicalId: string;
  props: AWSApiProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiResourceTypeSchema, {
    propsSchema: AWSApiPropsSchema,
    requestSchema: AWSApiRequestSchema,
    outputsSchema: AWSApiOutputsSchema,
    props,
  });
  const resource: AWSApiResource = createAWSApiDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
