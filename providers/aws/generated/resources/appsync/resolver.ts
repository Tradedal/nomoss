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

interface CachingConfig {
  readonly CachingKeys?: globalThis.ReadonlyArray<string>;
  readonly Ttl: number;
}
const CachingConfig = Schema.Struct({
  CachingKeys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The caching keys for a resolver that has caching activated.\n Valid values are entries from the ``$context.arguments``, ``$context.source``, and ``$context.identity`` maps.",
    }),
  ),
  Ttl: Schema.Number.annotate({
    description:
      "The TTL in seconds for a resolver that has caching activated.\n Valid values are 1–3,600 seconds.",
  }).check(Schema.isFinite().annotate({ expected: "a finite number" })),
}).annotate({
  description:
    "The caching configuration for a resolver that has caching activated.",
  identifier: "CachingConfig",
});
interface PipelineConfig {
  readonly Functions?: globalThis.ReadonlyArray<
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "functionconfiguration";
      }>
    | string
  >;
}
const PipelineConfig = Schema.Struct({
  Functions: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("appsync"),
              resource: Schema.Literal("functionconfiguration"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["FunctionId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    ).annotate({ description: "A list of ``Function`` objects." }),
  ),
}).annotate({
  description:
    "Use the ``PipelineConfig`` property type to specify ``PipelineConfig`` for an APSYlong resolver.\n ``PipelineConfig`` is a property of the [AWS::AppSync::Resolver](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-appsync-resolver.html) resource.",
  identifier: "PipelineConfig",
});
interface AppSyncRuntime {
  readonly RuntimeVersion: string;
  readonly Name: string;
}
const AppSyncRuntime = Schema.Struct({
  RuntimeVersion: Schema.String.annotate({
    description:
      "The ``version`` of the runtime to use. Currently, the only allowed version is ``1.0.0``.",
  }),
  Name: Schema.String.annotate({
    description:
      "The ``name`` of the runtime to use. Currently, the only allowed value is ``APPSYNC_JS``.",
  }),
}).annotate({
  description:
    "Describes a runtime used by an APSYlong resolver or APSYlong function. Specifies the name and version of the runtime to use. Note that if a runtime is specified, code must also be specified.",
  identifier: "AppSyncRuntime",
});
interface LambdaConflictHandlerConfig {
  readonly LambdaConflictHandlerArn?: string;
}
const LambdaConflictHandlerConfig = Schema.Struct({
  LambdaConflictHandlerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) for the Lambda function to use as the Conflict Handler.",
    }),
  ),
}).annotate({
  description:
    "The ``LambdaConflictHandlerConfig`` when configuring LAMBDA as the Conflict Handler.",
  identifier: "LambdaConflictHandlerConfig",
});
interface SyncConfig {
  readonly ConflictHandler?: string;
  readonly ConflictDetection: string;
  readonly LambdaConflictHandlerConfig?: LambdaConflictHandlerConfig;
}
const SyncConfig = Schema.Struct({
  ConflictHandler: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Conflict Resolution strategy to perform in the event of a conflict.\n  +  *OPTIMISTIC_CONCURRENCY*: Resolve conflicts by rejecting mutations when versions don't match the latest version at the server.\n  +  *AUTOMERGE*: Resolve conflicts with the Automerge conflict resolution strategy.\n  +  *LAMBDA*: Resolve conflicts with an LAMlong function supplied in the ``LambdaConflictHandlerConfig``.",
    }),
  ),
  ConflictDetection: Schema.String.annotate({
    description:
      "The Conflict Detection strategy to use.\n  +  *VERSION*: Detect conflicts based on object versions for this resolver.\n  +  *NONE*: Do not detect conflicts when invoking this resolver.",
  }),
  LambdaConflictHandlerConfig: Schema.optionalKey(LambdaConflictHandlerConfig),
}).annotate({
  description:
    "Describes a Sync configuration for a resolver.\n Specifies which Conflict Detection strategy and Resolution strategy to use when the resolver is invoked.",
  identifier: "SyncConfig",
});
type ResourceInputAlternatives = "ENABLED" | "DISABLED";
const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Enables or disables enhanced resolver metrics for specified resolvers. Note that ``MetricsConfig`` won't be used unless the ``resolverLevelMetricsBehavior`` value is set to ``PER_RESOLVER_METRICS``. If the ``resolverLevelMetricsBehavior`` is set to ``FULL_REQUEST_RESOLVER_METRICS`` instead, ``MetricsConfig`` will be ignored. However, you can still set its value.",
});
interface PipelineConfig_1 {
  readonly Functions?: globalThis.ReadonlyArray<string>;
}
const PipelineConfig_1 = Schema.Struct({
  Functions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of ``Function`` objects.",
    }),
  ),
}).annotate({
  description:
    "Use the ``PipelineConfig`` property type to specify ``PipelineConfig`` for an APSYlong resolver.\n ``PipelineConfig`` is a property of the [AWS::AppSync::Resolver](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-appsync-resolver.html) resource.",
  identifier: "PipelineConfig_1",
});
export interface AWSResolverProps {
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | string;
  readonly CachingConfig?: CachingConfig;
  readonly Code?: string;
  readonly CodeS3Location?: string;
  readonly DataSourceName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "datasource";
      }>
    | string;
  readonly FieldName: string;
  readonly Kind?: string;
  readonly MaxBatchSize?: number;
  readonly PipelineConfig?: PipelineConfig;
  readonly RequestMappingTemplate?: string;
  readonly RequestMappingTemplateS3Location?: string;
  readonly ResponseMappingTemplate?: string;
  readonly ResponseMappingTemplateS3Location?: string;
  readonly Runtime?: AppSyncRuntime;
  readonly SyncConfig?: SyncConfig;
  readonly TypeName: string;
  readonly MetricsConfig?: ResourceInputAlternatives;
}
export const AWSResolverResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "resolver",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"], ["FieldName"], ["TypeName"]],
  },
  primaryIdentifier: ["/properties/ResolverArn"],
});
export const AWSResolverPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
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
        description:
          "The APSYlong GraphQL API to which you want to attach this resolver.",
      }),
    ]),
    CachingConfig: Schema.optionalKey(CachingConfig),
    Code: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ``resolver`` code that contains the request and response functions. When code is used, the ``runtime`` is required. The runtime value must be ``APPSYNC_JS``.",
      }),
    ),
    CodeS3Location: Schema.optionalKey(
      Schema.String.annotate({ description: "The Amazon S3 endpoint." }),
    ),
    DataSourceName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("appsync"),
              resource: Schema.Literal("datasource"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Name"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The resolver data source name.",
        }),
      ]),
    ),
    FieldName: Schema.String.annotate({
      description: "The GraphQL field on a type that invokes the resolver.",
    }),
    Kind: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The resolver type.\n  +  *UNIT*: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.\n  +  *PIPELINE*: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of ``Function`` objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.",
      }),
    ),
    MaxBatchSize: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of resolver request inputs that will be sent to a single LAMlong function in a ``BatchInvoke`` operation.",
      }).check(Schema.isInt().annotate({ expected: "an integer" })),
    ),
    PipelineConfig: Schema.optionalKey(PipelineConfig),
    RequestMappingTemplate: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The request mapping template.\n Request mapping templates are optional when using a Lambda data source. For all other data sources, a request mapping template is required.",
      }),
    ),
    RequestMappingTemplateS3Location: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The location of a request mapping template in an S3 bucket. Use this if you want to provision with a template file in S3 rather than embedding it in your CFNshort template.",
      }),
    ),
    ResponseMappingTemplate: Schema.optionalKey(
      Schema.String.annotate({ description: "The response mapping template." }),
    ),
    ResponseMappingTemplateS3Location: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The location of a response mapping template in an S3 bucket. Use this if you want to provision with a template file in S3 rather than embedding it in your CFNshort template.",
      }),
    ),
    Runtime: Schema.optionalKey(AppSyncRuntime),
    SyncConfig: Schema.optionalKey(SyncConfig),
    TypeName: Schema.String.annotate({
      description: "The GraphQL type that invokes this resolver.",
    }),
    MetricsConfig: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSResolverResourceSchema,
);
export interface AWSResolverOutputs {
  readonly ResolverArn?: string;
}
export const AWSResolverOutputsSchema = Schema.Struct({
  ResolverArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSResolverRequest {
  readonly ApiId: string;
  readonly CachingConfig?: CachingConfig;
  readonly Code?: string;
  readonly CodeS3Location?: string;
  readonly DataSourceName?: string;
  readonly FieldName: string;
  readonly Kind?: string;
  readonly MaxBatchSize?: number;
  readonly PipelineConfig?: PipelineConfig_1;
  readonly RequestMappingTemplate?: string;
  readonly RequestMappingTemplateS3Location?: string;
  readonly ResponseMappingTemplate?: string;
  readonly ResponseMappingTemplateS3Location?: string;
  readonly Runtime?: AppSyncRuntime;
  readonly SyncConfig?: SyncConfig;
  readonly TypeName: string;
  readonly MetricsConfig?: ResourceInputAlternatives;
}
export const AWSResolverRequestSchema = Schema.Struct({
  ApiId: Schema.String.annotate({
    description:
      "The APSYlong GraphQL API to which you want to attach this resolver.",
  }),
  CachingConfig: Schema.optionalKey(CachingConfig),
  Code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ``resolver`` code that contains the request and response functions. When code is used, the ``runtime`` is required. The runtime value must be ``APPSYNC_JS``.",
    }),
  ),
  CodeS3Location: Schema.optionalKey(
    Schema.String.annotate({ description: "The Amazon S3 endpoint." }),
  ),
  DataSourceName: Schema.optionalKey(
    Schema.String.annotate({ description: "The resolver data source name." }),
  ),
  FieldName: Schema.String.annotate({
    description: "The GraphQL field on a type that invokes the resolver.",
  }),
  Kind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resolver type.\n  +  *UNIT*: A UNIT resolver type. A UNIT resolver is the default resolver type. You can use a UNIT resolver to run a GraphQL query against a single data source.\n  +  *PIPELINE*: A PIPELINE resolver type. You can use a PIPELINE resolver to invoke a series of ``Function`` objects in a serial manner. You can use a pipeline resolver to run a GraphQL query against multiple data sources.",
    }),
  ),
  MaxBatchSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of resolver request inputs that will be sent to a single LAMlong function in a ``BatchInvoke`` operation.",
    }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ),
  PipelineConfig: Schema.optionalKey(PipelineConfig_1),
  RequestMappingTemplate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The request mapping template.\n Request mapping templates are optional when using a Lambda data source. For all other data sources, a request mapping template is required.",
    }),
  ),
  RequestMappingTemplateS3Location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location of a request mapping template in an S3 bucket. Use this if you want to provision with a template file in S3 rather than embedding it in your CFNshort template.",
    }),
  ),
  ResponseMappingTemplate: Schema.optionalKey(
    Schema.String.annotate({ description: "The response mapping template." }),
  ),
  ResponseMappingTemplateS3Location: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The location of a response mapping template in an S3 bucket. Use this if you want to provision with a template file in S3 rather than embedding it in your CFNshort template.",
    }),
  ),
  Runtime: Schema.optionalKey(AppSyncRuntime),
  SyncConfig: Schema.optionalKey(SyncConfig),
  TypeName: Schema.String.annotate({
    description: "The GraphQL type that invokes this resolver.",
  }),
  MetricsConfig: Schema.optionalKey(ResourceInputAlternatives),
});
/**
 * The AWSResolverRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResolverRelationshipIssues = [];
export const AWSResolverResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("resolver"),
});
/**
 * The AWSResolverResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSResolverResource<
  Props = AWSResolverProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "resolver";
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
        resource: "resolver",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ResolverArn(): Required<AWSResolverOutputs>["ResolverArn"] {
    const value: Required<AWSResolverOutputs>["ResolverArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ResolverArn",
        Schema.requiredKey(AWSResolverOutputsSchema.fields.ResolverArn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSResolverOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResolverOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSResolverDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverResource<Props> {
  const resource: AWSResolverResource<Props> = new AWSResolverResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSResolver resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSResolver = Effect.fn("AWSResolver")(function* (input: {
  logicalId: string;
  props: AWSResolverProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSResolverPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSResolverResourceTypeSchema, {
    propsSchema: AWSResolverPropsSchema,
    requestSchema: AWSResolverRequestSchema,
    outputsSchema: AWSResolverOutputsSchema,
    props,
  });
  const resource: AWSResolverResource = createAWSResolverDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
