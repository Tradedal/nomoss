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
  stableOutputsOnUpdate: ["ApiId", "ApiArn"],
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

/**
 * The AWSApiResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("api"),
});

/**
 * The AWSApiResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiResource<Props = AWSApiProps> extends ResourceDeclaration<
  typeof AWSApiResourceTypeSchema.Type,
  Props
> {
  /**
   * The ApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiId() {
    return this.readOutput(
      "ApiId",
      Schema.requiredKey(AWSApiOutputsSchema.fields.ApiId),
    );
  }
  /**
   * The Dns getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Dns() {
    return this.readOutput(
      "Dns",
      Schema.requiredKey(AWSApiOutputsSchema.fields.Dns),
    );
  }
  /**
   * The ApiArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApiArn() {
    return this.readOutput(
      "ApiArn",
      Schema.requiredKey(AWSApiOutputsSchema.fields.ApiArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApiOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSApiOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApiDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSApiResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiResource(fields);
}

/**
 * The AWSApi function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApi = Effect.fn("AWSApi")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApiProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApiPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSApiResourceTypeSchema, {
    propsSchema: AWSApiPropsSchema,
    requestSchema: AWSApiRequestSchema,
    outputsSchema: AWSApiOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSApiResource = createAWSApiDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
