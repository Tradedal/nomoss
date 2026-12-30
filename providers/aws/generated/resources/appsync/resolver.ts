// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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
  }).check(Schema.isFinite()),
}).annotate({
  description:
    "The caching configuration for a resolver that has caching activated.",
  identifier: "CachingConfig",
});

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

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Enables or disables enhanced resolver metrics for specified resolvers. Note that ``MetricsConfig`` won't be used unless the ``resolverLevelMetricsBehavior`` value is set to ``PER_RESOLVER_METRICS``. If the ``resolverLevelMetricsBehavior`` is set to ``FULL_REQUEST_RESOLVER_METRICS`` instead, ``MetricsConfig`` will be ignored. However, you can still set its value.",
});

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

export type AWSResolverProps = typeof AWSResolverPropsSchema.Type;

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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlschema"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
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
      }).check(Schema.isInt()),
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

export type AWSResolverOutputs = typeof AWSResolverOutputsSchema.Type;

export const AWSResolverOutputsSchema = Schema.Struct({
  ResolverArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSResolverRequest = typeof AWSResolverRequestSchema.Type;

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
    }).check(Schema.isInt()),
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
 * The AWSResolverResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResolverResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("resolver"),
});

/**
 * The AWSResolverResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResolverResource<
  Props = AWSResolverProps,
> extends ResourceDeclaration<
  typeof AWSResolverResourceTypeSchema.Type,
  Props
> {
  /**
   * The ResolverArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResolverArn() {
    return this.readOutput(
      "ResolverArn",
      Schema.requiredKey(AWSResolverOutputsSchema.fields.ResolverArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResolverOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResolverOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResolverDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResolverDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResolverResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResolverResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResolverResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResolverResource(fields);
}

/**
 * The AWSResolver function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResolver = Effect.fn("AWSResolver")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResolverProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSResolverPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResolverResourceTypeSchema,
    {
      propsSchema: AWSResolverPropsSchema,
      requestSchema: AWSResolverRequestSchema,
      outputsSchema: AWSResolverOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResolverResource = createAWSResolverDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
