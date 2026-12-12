// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const CanarySetting = Schema.Struct({
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "" }),
  ),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``CanarySetting`` property type specifies settings for the canary deployment in this stage.\n ``CanarySetting`` is a property of the [StageDescription](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apigateway-deployment-stagedescription.html) property type.",
  identifier: "CanarySetting",
});

const MethodSetting = Schema.Struct({
  CacheTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  LoggingLevel: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ResourcePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource path for this method. Forward slashes (``/``) are encoded as ``~1`` and the initial slash must include a forward slash. For example, the path value ``/resource/subresource`` must be encoded as ``/~1resource~1subresource``. To specify the root path, use only a slash (``/``).",
    }),
  ),
  CacheDataEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  DataTraceEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  ThrottlingBurstLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  CachingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  MetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  HttpMethod: Schema.optionalKey(
    Schema.String.annotate({ description: "The HTTP method." }),
  ),
  ThrottlingRateLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
}).annotate({
  description:
    "The ``MethodSetting`` property type configures settings for all methods in a stage.\n The ``MethodSettings`` property of the [Amazon API Gateway Deployment StageDescription](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apigateway-deployment-stagedescription.html) property type contains a list of ``MethodSetting`` property types.",
  identifier: "MethodSetting",
});

const ResourceInputItems = Schema.Array(MethodSetting)
  .annotate({
    description: "Configures settings for all of the stage's methods.",
  })
  .check(Schema.isUnique());

const AccessLogSetting = Schema.Struct({
  Format: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DestinationArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``AccessLogSetting`` property type specifies settings for logging access in this stage.\n ``AccessLogSetting`` is a property of the [StageDescription](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apigateway-deployment-stagedescription.html) property type.",
  identifier: "AccessLogSetting",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }),
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description:
    "An array of arbitrary tags (key-value pairs) to associate with the stage.",
});

const StageDescription = Schema.Struct({
  CacheTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time-to-live (TTL) period, in seconds, that specifies how long API Gateway caches responses.",
    }).check(Schema.isInt()),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the purpose of the stage.",
    }),
  ),
  LoggingLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The logging level for this method. For valid values, see the ``loggingLevel`` property of the [MethodSetting](https://docs.aws.amazon.com/apigateway/latest/api/API_MethodSetting.html) resource in the *Amazon API Gateway API Reference*.",
    }),
  ),
  CanarySetting: Schema.optionalKey(CanarySetting),
  ThrottlingRateLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The target request steady-state rate limit. For more information, see [Manage API Request Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html) in the *API Gateway Developer Guide*.",
    }).check(Schema.isFinite()),
  ),
  ClientCertificateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the client certificate that API Gateway uses to call your integration endpoints in the stage.",
    }),
  ),
  Variables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description:
        "A map that defines the stage variables. Variable names must consist of alphanumeric characters, and the values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
    }),
  ),
  DocumentationVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version identifier of the API documentation snapshot.",
    }),
  ),
  CacheDataEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the cached responses are encrypted.",
    }),
  ),
  DataTraceEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether data trace logging is enabled for methods in the stage. API Gateway pushes these logs to Amazon CloudWatch Logs.",
    }),
  ),
  ThrottlingBurstLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The target request burst rate limit. This allows more requests through for a period of time than the target rate limit. For more information, see [Manage API Request Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html) in the *API Gateway Developer Guide*.",
    }).check(Schema.isInt()),
  ),
  CachingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether responses are cached and returned for requests. You must enable a cache cluster on the stage to cache responses. For more information, see [Enable API Gateway Caching in a Stage to Enhance API Performance](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html) in the *API Gateway Developer Guide*.",
    }),
  ),
  TracingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether active tracing with X-ray is enabled for this stage.\n For more information, see [Trace API Gateway API Execution with X-Ray](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-xray.html) in the *API Gateway Developer Guide*.",
    }),
  ),
  MethodSettings: Schema.optionalKey(ResourceInputItems),
  AccessLogSetting: Schema.optionalKey(AccessLogSetting),
  CacheClusterSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The size of the stage's cache cluster. For more information, see [cacheClusterSize](https://docs.aws.amazon.com/apigateway/latest/api/API_CreateStage.html#apigw-CreateStage-request-cacheClusterSize) in the *API Gateway API Reference*.",
    }),
  ),
  MetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether Amazon CloudWatch metrics are enabled for methods in the stage.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  CacheClusterEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "``StageDescription`` is a property of the [AWS::ApiGateway::Deployment](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-deployment.html) resource that configures a deployment stage.",
  identifier: "StageDescription",
});

const DeploymentCanarySettings = Schema.Struct({
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({ description: "" }),
  ),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``DeploymentCanarySettings`` property type specifies settings for the canary deployment.",
  identifier: "DeploymentCanarySettings",
});

const CanarySetting_1 = Schema.Struct({
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``CanarySetting`` property type specifies settings for the canary deployment in this stage.\n ``CanarySetting`` is a property of the [StageDescription](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-apigateway-deployment-stagedescription.html) property type.",
  identifier: "CanarySetting_1",
});

const StageDescription_1 = Schema.Struct({
  CacheTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The time-to-live (TTL) period, in seconds, that specifies how long API Gateway caches responses.",
    }).check(Schema.isInt()),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the purpose of the stage.",
    }),
  ),
  LoggingLevel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The logging level for this method. For valid values, see the ``loggingLevel`` property of the [MethodSetting](https://docs.aws.amazon.com/apigateway/latest/api/API_MethodSetting.html) resource in the *Amazon API Gateway API Reference*.",
    }),
  ),
  CanarySetting: Schema.optionalKey(CanarySetting_1),
  ThrottlingRateLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The target request steady-state rate limit. For more information, see [Manage API Request Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html) in the *API Gateway Developer Guide*.",
    }).check(Schema.isFinite()),
  ),
  ClientCertificateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The identifier of the client certificate that API Gateway uses to call your integration endpoints in the stage.",
    }),
  ),
  Variables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "A map that defines the stage variables. Variable names must consist of alphanumeric characters, and the values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
    }),
  ),
  DocumentationVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version identifier of the API documentation snapshot.",
    }),
  ),
  CacheDataEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether the cached responses are encrypted.",
    }),
  ),
  DataTraceEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether data trace logging is enabled for methods in the stage. API Gateway pushes these logs to Amazon CloudWatch Logs.",
    }),
  ),
  ThrottlingBurstLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The target request burst rate limit. This allows more requests through for a period of time than the target rate limit. For more information, see [Manage API Request Throttling](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-request-throttling.html) in the *API Gateway Developer Guide*.",
    }).check(Schema.isInt()),
  ),
  CachingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether responses are cached and returned for requests. You must enable a cache cluster on the stage to cache responses. For more information, see [Enable API Gateway Caching in a Stage to Enhance API Performance](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-caching.html) in the *API Gateway Developer Guide*.",
    }),
  ),
  TracingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether active tracing with X-ray is enabled for this stage.\n For more information, see [Trace API Gateway API Execution with X-Ray](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-xray.html) in the *API Gateway Developer Guide*.",
    }),
  ),
  MethodSettings: Schema.optionalKey(ResourceInputItems),
  AccessLogSetting: Schema.optionalKey(AccessLogSetting),
  CacheClusterSize: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The size of the stage's cache cluster. For more information, see [cacheClusterSize](https://docs.aws.amazon.com/apigateway/latest/api/API_CreateStage.html#apigw-CreateStage-request-cacheClusterSize) in the *API Gateway API Reference*.",
    }),
  ),
  MetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether Amazon CloudWatch metrics are enabled for methods in the stage.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  CacheClusterEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "``StageDescription`` is a property of the [AWS::ApiGateway::Deployment](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-deployment.html) resource that configures a deployment stage.",
  identifier: "StageDescription_1",
});

const DeploymentCanarySettings_1 = Schema.Struct({
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isFinite()),
  ),
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({
  description:
    "The ``DeploymentCanarySettings`` property type specifies settings for the canary deployment.",
  identifier: "DeploymentCanarySettings_1",
});

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DeploymentCanarySettings"], ["RestApiId"]],
  },
  primaryIdentifier: ["/properties/DeploymentId", "/properties/RestApiId"],
});

export const AWSDeploymentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    StageDescription: Schema.optionalKey(StageDescription),
    StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    RestApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    DeploymentCanarySettings: Schema.optionalKey(DeploymentCanarySettings),
  }),
  AWSDeploymentResourceSchema,
);

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  DeploymentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
});

export type AWSDeploymentRequest = typeof AWSDeploymentRequestSchema.Type;

export const AWSDeploymentRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  StageDescription: Schema.optionalKey(StageDescription_1),
  StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
  DeploymentCanarySettings: Schema.optionalKey(DeploymentCanarySettings_1),
});

export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("deployment"),
});

/**
 * The AWSDeploymentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSDeploymentResource<
  Props = AWSDeploymentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "deployment";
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
        service: "apigateway",
        resource: "deployment",
      },
    });
  }
  /**
   * The DeploymentId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get DeploymentId(): Required<AWSDeploymentOutputs>["DeploymentId"] {
    const value: Required<AWSDeploymentOutputs>["DeploymentId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DeploymentId",
        Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeploymentId),
      );
    return value;
  }
  /**
   * The RestApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RestApiId(): Required<AWSDeploymentOutputs>["RestApiId"] {
    const value: Required<AWSDeploymentOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSDeploymentOutputsSchema.fields.RestApiId,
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
  output<Name extends keyof typeof AWSDeploymentOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDeploymentOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSDeploymentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSDeploymentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentResource<Props> {
  const resource: AWSDeploymentResource<Props> =
    new AWSDeploymentResource<Props>(key, props, binding);
  return resource;
}

export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSDeploymentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDeploymentPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDeploymentResourceTypeSchema, {
    propsSchema: AWSDeploymentPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSDeploymentRequestSchema,
    outputsSchema: AWSDeploymentOutputsSchema,
    props,
  });
  const resource: AWSDeploymentResource = createAWSDeploymentDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
