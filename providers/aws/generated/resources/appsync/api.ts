// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const ApiName = Schema.String.annotate({
  description: "The name of the AppSync API.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [A-Za-z0-9_\\- ]+",
    identifier: "ApiName",
  }),
);

const OwnerContact = Schema.String.annotate({
  description: "The owner contact information for an API resource.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(250),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp [A-Za-z0-9_\\- \\.]+",
    identifier: "OwnerContact",
  }),
);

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

const OpenIDConnectConfig = Schema.Struct({
  ClientId: Schema.optionalKey(Schema.String),
  AuthTTL: Schema.optionalKey(Schema.Finite),
  Issuer: Schema.String,
  IatTTL: Schema.optionalKey(Schema.Finite),
}).annotate({
  description: "The OpenID Connect configuration.",
  identifier: "OpenIDConnectConfig",
});

const CognitoConfig = Schema.Struct({
  AppIdClientRegex: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
  AwsRegion: Schema.String,
}).annotate({
  description:
    "Optional authorization configuration for using Amazon Cognito user pools with your API endpoint.",
  identifier: "CognitoConfig",
});

const LambdaAuthorizerConfig = Schema.Struct({
  AuthorizerResultTtlInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(3600),
    ),
  ),
  AuthorizerUri: Schema.String,
  IdentityValidationExpression: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    "A LambdaAuthorizerConfig holds configuration on how to authorize AWS AppSync API access when using the AWS_LAMBDA authorizer mode. Be aware that an AWS AppSync API may have only one Lambda authorizer configured at a time.",
  identifier: "LambdaAuthorizerConfig",
});

const AuthProvider = Schema.Struct({
  AuthType: AuthenticationType,
  OpenIDConnectConfig: Schema.optionalKey(OpenIDConnectConfig),
  CognitoConfig: Schema.optionalKey(CognitoConfig),
  LambdaAuthorizerConfig: Schema.optionalKey(LambdaAuthorizerConfig),
}).annotate({
  description: "An auth provider for the AppSync API.",
  identifier: "AuthProvider",
});

const AuthProviders = Schema.Array(AuthProvider).annotate({
  description: "A list of auth providers for the AppSync API.",
  identifier: "AuthProviders",
});

const AuthMode = Schema.Struct({
  AuthType: Schema.optionalKey(AuthenticationType),
}).annotate({ description: "An auth mode.", identifier: "AuthMode" });

const AuthModes = Schema.Array(AuthMode).annotate({
  description: "A list of auth modes for the AppSync API.",
  identifier: "AuthModes",
});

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

const EventLogConfig = Schema.Struct({
  LogLevel: EventLogLevel,
  CloudWatchLogsRoleArn: Schema.String,
}).annotate({
  description: "The log config for the AppSync API.",
  identifier: "EventLogConfig",
});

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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string used to identify this tag. You can specify a maximum of 128 characters for a tag key.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({
  description:
    "An arbitrary set of tags (key-value pairs) for this AppSync API.",
  identifier: "Tag",
});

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

const ResourceInputProperties = Schema.Struct({
  Name: ApiName,
  OwnerContact: Schema.optionalKey(OwnerContact),
  EventConfig: Schema.optionalKey(EventConfig),
  Tags: Schema.optionalKey(Tags),
});

const DnsMap = Schema.Struct({
  Realtime: Schema.optionalKey(Schema.String),
  Http: Schema.optionalKey(Schema.String),
}).annotate({
  description: "A map of DNS names for the AppSync API.",
  identifier: "DnsMap",
});

export type AWSApiProps = typeof AWSApiPropsSchema.Type;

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

export type AWSApiOutputs = typeof AWSApiOutputsSchema.Type;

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

export type AWSApiRequest = typeof AWSApiRequestSchema.Type;

export const AWSApiRequestSchema = ResourceInputProperties;

export const AWSApiResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("api"),
});

/**
 * The AWSApiResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The Dns getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The ApiArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSApiDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSApi = Effect.fn("AWSApi")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSApiProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiResourceTypeSchema, {
    propsSchema: AWSApiPropsSchema,
    retainOnDelete: input.retainOnDelete,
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
