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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);

const AccessLogSetting = Schema.Struct({
  DestinationArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with ``amazon-apigateway-``. This parameter is required to enable access logging.",
      }),
    ]),
  ),
  Format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A single line format of the access logs of data, as specified by selected [$context variables](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html#context-variable-reference). The format must include at least ``$context.requestId``. This parameter is required to enable access logging.",
    }),
  ),
}).annotate({
  description:
    "The ``AccessLogSetting`` property type specifies settings for logging access in this stage.\n ``AccessLogSetting`` is a property of the [AWS::ApiGateway::Stage](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-stage.html) resource.",
  identifier: "AccessLogSetting",
});

const CanarySetting = Schema.Struct({
  DeploymentId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("deployment"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DeploymentId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
  ),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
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
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "CanarySetting" });

const MethodSetting = Schema.Struct({
  CacheDataEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  CacheTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(Schema.isInt()),
  ),
  CachingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  DataTraceEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  HttpMethod: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The HTTP method. To apply settings to multiple resources and methods, specify an asterisk (``*``) for the ``HttpMethod`` and ``/*`` for the ``ResourcePath``. This parameter is required when you specify a ``MethodSetting``.",
    }),
  ),
  LoggingLevel: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  MetricsEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  ResourcePath: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The resource path for this method. Forward slashes (``/``) are encoded as ``~1`` and the initial slash must include a forward slash. For example, the path value ``/resource/subresource`` must be encoded as ``/~1resource~1subresource``. To specify the root path, use only a slash (``/``). To apply settings to multiple resources and methods, specify an asterisk (``*``) for the ``HttpMethod`` and ``/*`` for the ``ResourcePath``. This parameter is required when you specify a ``MethodSetting``.",
    }),
  ),
  ThrottlingBurstLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
  ThrottlingRateLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
    ),
  ),
}).annotate({
  description:
    "The ``MethodSetting`` property type configures settings for all methods in a stage.\n The ``MethodSettings`` property of the ``AWS::ApiGateway::Stage`` resource contains a list of ``MethodSetting`` property types.",
  identifier: "MethodSetting",
});

const ResourceInputItems = Schema.Array(MethodSetting)
  .annotate({ description: "" })
  .check(Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag).annotate({ description: "" });

const AccessLogSetting_1 = Schema.Struct({
  DestinationArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the CloudWatch Logs log group or Kinesis Data Firehose delivery stream to receive access logs. If you specify a Kinesis Data Firehose delivery stream, the stream name must begin with ``amazon-apigateway-``. This parameter is required to enable access logging.",
    }),
  ),
  Format: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A single line format of the access logs of data, as specified by selected [$context variables](https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-mapping-template-reference.html#context-variable-reference). The format must include at least ``$context.requestId``. This parameter is required to enable access logging.",
    }),
  ),
}).annotate({
  description:
    "The ``AccessLogSetting`` property type specifies settings for logging access in this stage.\n ``AccessLogSetting`` is a property of the [AWS::ApiGateway::Stage](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-apigateway-stage.html) resource.",
  identifier: "AccessLogSetting_1",
});

const CanarySetting_1 = Schema.Struct({
  DeploymentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "CanarySetting_1" });

export type AWSStageProps = typeof AWSStagePropsSchema.Type;

export const AWSStageResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "stage",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RestApiId"], ["StageName"]],
  },
  primaryIdentifier: ["/properties/RestApiId", "/properties/StageName"],
});

export const AWSStagePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AccessLogSetting: Schema.optionalKey(AccessLogSetting),
    CacheClusterEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    CacheClusterSize: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    CanarySetting: Schema.optionalKey(CanarySetting),
    ClientCertificateId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("clientcertificate"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ClientCertificateId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    DeploymentId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("apigateway"),
              resource: Schema.Literal("deployment"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["DeploymentId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({ description: "" }),
      ]),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    DocumentationVersion: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    MethodSettings: Schema.optionalKey(ResourceInputItems),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("logs"),
            resource: Schema.Literal("loggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    TracingEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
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
          "A map (string-to-string map) that defines the stage variables, where the variable name is the key and the variable value is the value. Variable names are limited to alphanumeric characters. Values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
      }),
    ),
  }),
  AWSStageResourceSchema,
);

export type AWSStageOutputs = typeof AWSStageOutputsSchema.Type;

export const AWSStageOutputsSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSStageRequest = typeof AWSStageRequestSchema.Type;

export const AWSStageRequestSchema = Schema.Struct({
  AccessLogSetting: Schema.optionalKey(AccessLogSetting_1),
  CacheClusterEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  CacheClusterSize: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  CanarySetting: Schema.optionalKey(CanarySetting_1),
  ClientCertificateId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  DeploymentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DocumentationVersion: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  MethodSettings: Schema.optionalKey(ResourceInputItems),
  RestApiId: Schema.String.annotate({ description: "" }),
  StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  TracingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  Variables: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "A map (string-to-string map) that defines the stage variables, where the variable name is the key and the variable value is the value. Variable names are limited to alphanumeric characters. Values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
    }),
  ),
});

/**
 * The AWSStageResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStageResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("stage"),
});

/**
 * The AWSStageResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStageResource<
  Props = AWSStageProps,
> extends ResourceDeclaration<typeof AWSStageResourceTypeSchema.Type, Props> {
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput("RestApiId", AWSStageOutputsSchema.fields.RestApiId);
  }
  /**
   * The StageName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StageName() {
    return this.readOutput(
      "StageName",
      Schema.requiredKey(AWSStageOutputsSchema.fields.StageName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStageOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSStageOutputsSchema.fields, name);
  }
}

/**
 * The createAWSStageDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStageDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSStageResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStageResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStageResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStageResource(fields);
}

/**
 * The AWSStage function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStage = Effect.fn("AWSStage")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSStageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSStagePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSStageResourceTypeSchema, {
    propsSchema: AWSStagePropsSchema,
    requestSchema: AWSStageRequestSchema,
    outputsSchema: AWSStageOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSStageResource = createAWSStageDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
