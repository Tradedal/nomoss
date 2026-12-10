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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9]+", "u"),
);
interface AccessLogSetting {
  readonly DestinationArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
  readonly Format?: string;
}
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
interface CanarySetting {
  readonly DeploymentId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "deployment";
      }>
    | string;
  readonly PercentTraffic?: number;
  readonly StageVariableOverrides?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
  readonly UseStageCache?: boolean;
}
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
    Schema.Number.annotate({ description: "" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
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
interface MethodSetting {
  readonly CacheDataEncrypted?: boolean;
  readonly CacheTtlInSeconds?: number;
  readonly CachingEnabled?: boolean;
  readonly DataTraceEnabled?: boolean;
  readonly HttpMethod?: string;
  readonly LoggingLevel?: string;
  readonly MetricsEnabled?: boolean;
  readonly ResourcePath?: string;
  readonly ThrottlingBurstLimit?: number;
  readonly ThrottlingRateLimit?: number;
}
const MethodSetting = Schema.Struct({
  CacheDataEncrypted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  CacheTtlInSeconds: Schema.optionalKey(
    Schema.Number.annotate({ description: "" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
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
    Schema.Number.annotate({ description: "" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ThrottlingRateLimit: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({
  description:
    "The ``MethodSetting`` property type configures settings for all methods in a stage.\n The ``MethodSettings`` property of the ``AWS::ApiGateway::Stage`` resource contains a list of ``MethodSetting`` property types.",
  identifier: "MethodSetting",
});
type ResourceInputItems = globalThis.ReadonlyArray<MethodSetting>;
const ResourceInputItems = Schema.Array(MethodSetting)
  .annotate({ description: "" })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "A string you can use to assign a value. The combination of tag keys and values can help you organize and categorize your resources.",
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
    ),
  Value: Schema.String.annotate({
    description: "The value for the specified tag key.",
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
    ),
}).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});
type ResourceInputItems_1 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_1 = Schema.Array(Tag).annotate({ description: "" });
interface AccessLogSetting_1 {
  readonly DestinationArn?: string;
  readonly Format?: string;
}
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
interface CanarySetting_1 {
  readonly DeploymentId?: string;
  readonly PercentTraffic?: number;
  readonly StageVariableOverrides?: {
    readonly [x: string]: string;
  };
  readonly UseStageCache?: boolean;
}
const CanarySetting_1 = Schema.Struct({
  DeploymentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  PercentTraffic: Schema.optionalKey(
    Schema.Number.annotate({ description: "" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  StageVariableOverrides: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({ description: "" }),
  ),
  UseStageCache: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "CanarySetting_1" });
export interface AWSStageProps {
  readonly AccessLogSetting?: AccessLogSetting;
  readonly CacheClusterEnabled?: boolean;
  readonly CacheClusterSize?: string;
  readonly CanarySetting?: CanarySetting;
  readonly ClientCertificateId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "clientcertificate";
      }>
    | string;
  readonly DeploymentId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "deployment";
      }>
    | string;
  readonly Description?: string;
  readonly DocumentationVersion?: string;
  readonly MethodSettings?: ResourceInputItems;
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
  readonly StageName?: string;
  readonly Tags?: ResourceInputItems_1;
  readonly TracingEnabled?: boolean;
  readonly Variables?: {
    readonly [x: string]: string | ResourceOutput<string>;
  };
}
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
        Schema.String.check(
          resourcePattern_1.annotate({
            expected: "a string matching the RegExp [a-zA-Z0-9]+",
          }),
        ),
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
export interface AWSStageOutputs {
  readonly RestApiId: string;
  readonly StageName?: string;
}
export const AWSStageOutputsSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  StageName: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSStageRequest {
  readonly AccessLogSetting?: AccessLogSetting_1;
  readonly CacheClusterEnabled?: boolean;
  readonly CacheClusterSize?: string;
  readonly CanarySetting?: CanarySetting_1;
  readonly ClientCertificateId?: string;
  readonly DeploymentId?: string;
  readonly Description?: string;
  readonly DocumentationVersion?: string;
  readonly MethodSettings?: ResourceInputItems;
  readonly RestApiId: string;
  readonly StageName?: string;
  readonly Tags?: ResourceInputItems_1;
  readonly TracingEnabled?: boolean;
  readonly Variables?: {
    readonly [x: string]: string;
  };
}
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
      Schema.String.check(
        resourcePattern_1.annotate({
          expected: "a string matching the RegExp [a-zA-Z0-9]+",
        }),
      ),
      Schema.String,
    ).annotate({
      description:
        "A map (string-to-string map) that defines the stage variables, where the variable name is the key and the variable value is the value. Variable names are limited to alphanumeric characters. Values must match the following regular expression: ``[A-Za-z0-9-._~:/?#&=,]+``.",
    }),
  ),
});
/**
 * The AWSStageRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSStageRelationshipIssues = [];
export const AWSStageResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("stage"),
});
/**
 * The AWSStageResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSStageResource<Props = AWSStageProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "stage";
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
        resource: "stage",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSStageOutputs>["RestApiId"] {
    const value: Required<AWSStageOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSStageOutputsSchema.fields.RestApiId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get StageName(): Required<AWSStageOutputs>["StageName"] {
    const value: Required<AWSStageOutputs>["StageName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StageName",
        Schema.requiredKey(AWSStageOutputsSchema.fields.StageName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSStageOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSStageOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSStageDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStageResource<Props> {
  const resource: AWSStageResource<Props> = new AWSStageResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSStage resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSStage = Effect.fn("AWSStage")(function* (input: {
  logicalId: string;
  props: AWSStageProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSStagePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSStageResourceTypeSchema, {
    propsSchema: AWSStagePropsSchema,
    requestSchema: AWSStageRequestSchema,
    outputsSchema: AWSStageOutputsSchema,
    props,
  });
  const resource: AWSStageResource = createAWSStageDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
