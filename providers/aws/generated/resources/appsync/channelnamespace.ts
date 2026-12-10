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
type Namespace = string;
const Namespace = Schema.String.annotate({
  description: "Namespace indentifier.",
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
      expected:
        "a string matching the RegExp ([A-Za-z0-9](?:[A-Za-z0-9\\-]{0,48}[A-Za-z0-9])?)",
      identifier: "Namespace",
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
interface AuthMode {
  readonly AuthType?: AuthenticationType;
}
const AuthMode = Schema.Struct({
  AuthType: Schema.optionalKey(AuthenticationType),
}).annotate({ description: "An auth mode.", identifier: "AuthMode" });
type AuthModes = globalThis.ReadonlyArray<AuthMode>;
const AuthModes = Schema.Array(AuthMode).annotate({ identifier: "AuthModes" });
type Code = string;
const Code = Schema.String.annotate({
  description: "String of APPSYNC_JS code to be used by the handlers.",
})
  .check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
  .check(
    Schema.isMaxCodePoints(32768).annotate({
      expected: "a string with at most 32768 code points",
      identifier: "Code",
    }),
  );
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
      resourcePattern_2.annotate({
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
      resourcePattern_3.annotate({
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
type HandlerBehavior = "CODE" | "DIRECT";
const HandlerBehavior = Schema.Literals(["CODE", "DIRECT"]).annotate({
  description: "Integration behavior for a handler configuration.",
  identifier: "HandlerBehavior",
});
type InvokeType = "REQUEST_RESPONSE" | "EVENT";
const InvokeType = Schema.Literals(["REQUEST_RESPONSE", "EVENT"]).annotate({
  description: "Invocation type for direct lambda integrations.",
  identifier: "InvokeType",
});
interface LambdaConfig {
  readonly InvokeType: InvokeType;
}
const LambdaConfig = Schema.Struct({ InvokeType: InvokeType }).annotate({
  identifier: "LambdaConfig",
});
interface Integration {
  readonly DataSourceName: string;
  readonly LambdaConfig?: LambdaConfig;
}
const Integration = Schema.Struct({
  DataSourceName: Schema.String.annotate({
    description: "Data source to invoke for this integration.",
  })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      resourcePattern_4.annotate({
        expected:
          "a string matching the RegExp ([_A-Za-z][_0-9A-Za-z]{0,511})?",
      }),
    ),
  LambdaConfig: Schema.optionalKey(LambdaConfig),
}).annotate({ identifier: "Integration" });
interface HandlerConfig {
  readonly Behavior: HandlerBehavior;
  readonly Integration: Integration;
}
const HandlerConfig = Schema.Struct({
  Behavior: HandlerBehavior,
  Integration: Integration,
}).annotate({ identifier: "HandlerConfig" });
interface HandlerConfigs {
  readonly OnPublish?: HandlerConfig;
  readonly OnSubscribe?: HandlerConfig;
}
const HandlerConfigs = Schema.Struct({
  OnPublish: Schema.optionalKey(HandlerConfig),
  OnSubscribe: Schema.optionalKey(HandlerConfig),
}).annotate({ identifier: "HandlerConfigs" });
type ChannelNamespaceArn = string;
const ChannelNamespaceArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) for the Channel Namespace.",
  identifier: "ChannelNamespaceArn",
});
export interface AWSChannelNamespaceProps {
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "api";
      }>
    | string;
  readonly Name: Namespace;
  readonly SubscribeAuthModes?: AuthModes;
  readonly PublishAuthModes?: AuthModes;
  readonly CodeHandlers?: Code;
  readonly CodeS3Location?: string;
  readonly Tags?: Tags;
  readonly HandlerConfigs?: HandlerConfigs;
}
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
export interface AWSChannelNamespaceOutputs {
  readonly ChannelNamespaceArn?: ChannelNamespaceArn;
}
export const AWSChannelNamespaceOutputsSchema = Schema.Struct({
  ChannelNamespaceArn: Schema.optionalKey(ChannelNamespaceArn),
});
export interface AWSChannelNamespaceRequest {
  readonly ApiId: string;
  readonly Name: Namespace;
  readonly SubscribeAuthModes?: AuthModes;
  readonly PublishAuthModes?: AuthModes;
  readonly CodeHandlers?: Code;
  readonly CodeS3Location?: string;
  readonly Tags?: Tags;
  readonly HandlerConfigs?: HandlerConfigs;
}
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
/**
 * The AWSChannelNamespaceRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSChannelNamespaceRelationshipIssues = [];
export const AWSChannelNamespaceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("channelnamespace"),
});
/**
 * The AWSChannelNamespaceResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSChannelNamespace resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSChannelNamespace = Effect.fn("AWSChannelNamespace")(
  function* (input: { logicalId: string; props: AWSChannelNamespaceProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSChannelNamespacePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSChannelNamespaceResourceTypeSchema, {
      propsSchema: AWSChannelNamespacePropsSchema,
      requestSchema: AWSChannelNamespaceRequestSchema,
      outputsSchema: AWSChannelNamespaceOutputsSchema,
      props,
    });
    const resource: AWSChannelNamespaceResource =
      createAWSChannelNamespaceDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
