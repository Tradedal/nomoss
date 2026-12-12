// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[ a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("([_A-Za-z][_0-9A-Za-z]{0,511})?", "u"),
);

const Namespace = Schema.String.annotate({
  description: "Namespace indentifier.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(50),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)",
    identifier: "Namespace",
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

const AuthMode = Schema.Struct({
  AuthType: Schema.optionalKey(AuthenticationType),
}).annotate({ description: "An auth mode.", identifier: "AuthMode" });

const AuthModes = Schema.Array(AuthMode).annotate({ identifier: "AuthModes" });

const Code = Schema.String.annotate({
  description: "String of APPSYNC_JS code to be used by the handlers.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(32768).annotate({
    expected: "a string with at most 32768 code points",
    identifier: "Code",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string used to identify this tag. You can specify a maximum of 128 characters for a tag key.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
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

const HandlerBehavior = Schema.Literals(["CODE", "DIRECT"]).annotate({
  description: "Integration behavior for a handler configuration.",
  identifier: "HandlerBehavior",
});

const InvokeType = Schema.Literals(["REQUEST_RESPONSE", "EVENT"]).annotate({
  description: "Invocation type for direct lambda integrations.",
  identifier: "InvokeType",
});

const LambdaConfig = Schema.Struct({ InvokeType: InvokeType }).annotate({
  identifier: "LambdaConfig",
});

const Integration = Schema.Struct({
  DataSourceName: Schema.String.annotate({
    description: "Data source to invoke for this integration.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
    resourcePattern_4,
  ),
  LambdaConfig: Schema.optionalKey(LambdaConfig),
}).annotate({ identifier: "Integration" });

const HandlerConfig = Schema.Struct({
  Behavior: HandlerBehavior,
  Integration: Integration,
}).annotate({ identifier: "HandlerConfig" });

const HandlerConfigs = Schema.Struct({
  OnPublish: Schema.optionalKey(HandlerConfig),
  OnSubscribe: Schema.optionalKey(HandlerConfig),
}).annotate({ identifier: "HandlerConfigs" });

const ChannelNamespaceArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) for the Channel Namespace.",
  identifier: "ChannelNamespaceArn",
});

export type AWSChannelNamespaceProps =
  typeof AWSChannelNamespacePropsSchema.Type;

export const AWSChannelNamespaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "channelnamespace",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"], ["Name"]],
    },
    primaryIdentifier: ["/properties/ChannelNamespaceArn"],
  });

export const AWSChannelNamespacePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "AppSync Api Id that this Channel Namespace belongs to.",
      }),
    ]),
    Name: Namespace,
    SubscribeAuthModes: Schema.optionalKey(AuthModes),
    PublishAuthModes: Schema.optionalKey(AuthModes),
    CodeHandlers: Schema.optionalKey(Code),
    CodeS3Location: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Amazon S3 endpoint where the code is located.",
      }),
    ),
    Tags: Schema.optionalKey(Tags),
    HandlerConfigs: Schema.optionalKey(HandlerConfigs),
  }),
  AWSChannelNamespaceResourceSchema,
);

export type AWSChannelNamespaceOutputs =
  typeof AWSChannelNamespaceOutputsSchema.Type;

export const AWSChannelNamespaceOutputsSchema = Schema.Struct({
  ChannelNamespaceArn: Schema.optionalKey(ChannelNamespaceArn),
});

export type AWSChannelNamespaceRequest =
  typeof AWSChannelNamespaceRequestSchema.Type;

export const AWSChannelNamespaceRequestSchema = Schema.Struct({
  ApiId: Schema.String.annotate({
    description: "AppSync Api Id that this Channel Namespace belongs to.",
  }),
  Name: Namespace,
  SubscribeAuthModes: Schema.optionalKey(AuthModes),
  PublishAuthModes: Schema.optionalKey(AuthModes),
  CodeHandlers: Schema.optionalKey(Code),
  CodeS3Location: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon S3 endpoint where the code is located.",
    }),
  ),
  Tags: Schema.optionalKey(Tags),
  HandlerConfigs: Schema.optionalKey(HandlerConfigs),
});

export const AWSChannelNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("channelnamespace"),
});

/**
 * The AWSChannelNamespaceResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSChannelNamespaceResource<
  Props = AWSChannelNamespaceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "channelnamespace";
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
        resource: "channelnamespace",
      },
    });
  }
  /**
   * The ChannelNamespaceArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ChannelNamespaceArn(): Required<AWSChannelNamespaceOutputs>["ChannelNamespaceArn"] {
    const value: Required<AWSChannelNamespaceOutputs>["ChannelNamespaceArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ChannelNamespaceArn",
        Schema.requiredKey(
          AWSChannelNamespaceOutputsSchema.fields.ChannelNamespaceArn,
        ),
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
  output<Name extends keyof typeof AWSChannelNamespaceOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSChannelNamespaceOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSChannelNamespaceDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSChannelNamespaceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSChannelNamespaceResource<Props> {
  const resource: AWSChannelNamespaceResource<Props> =
    new AWSChannelNamespaceResource<Props>(key, props, binding);
  return resource;
}

export const AWSChannelNamespace = Effect.fn("AWSChannelNamespace")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSChannelNamespaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSChannelNamespacePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSChannelNamespaceResourceTypeSchema, {
      propsSchema: AWSChannelNamespacePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSChannelNamespaceRequestSchema,
      outputsSchema: AWSChannelNamespaceOutputsSchema,
      props,
    });
    const resource: AWSChannelNamespaceResource =
      createAWSChannelNamespaceDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
