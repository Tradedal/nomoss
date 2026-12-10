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

type ResourceInputAlternatives = "Random" | "ByLogStream";
const ResourceInputAlternatives = Schema.Literals([
  "Random",
  "ByLogStream",
]).annotate({
  description:
    "The method used to distribute log data to the destination, which can be either random or grouped by log stream.",
});
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The list of system fields that are included in the log events sent to the subscription destination. Returns the ``emitSystemFields`` value if it was specified when the subscription filter was created.",
});
export interface AWSSubscriptionFilterProps {
  readonly FilterName?: string;
  readonly DestinationArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesisfirehose";
        readonly resource: "deliverystream";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | string;
  readonly FilterPattern: string;
  readonly LogGroupName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | string;
  readonly RoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly Distribution?: ResourceInputAlternatives;
  readonly ApplyOnTransformedLogs?: boolean;
  readonly FieldSelectionCriteria?: string;
  readonly EmitSystemFields?: ResourceInputItems;
}
export const AWSSubscriptionFilterResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "logs",
    resource: "subscriptionfilter",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["FilterName"], ["LogGroupName"]],
    },
    primaryIdentifier: ["/properties/FilterName", "/properties/LogGroupName"],
  });
export const AWSSubscriptionFilterPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FilterName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the subscription filter.",
      }),
    ),
    DestinationArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesis"),
            resource: Schema.Literal("stream"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("kinesisfirehose"),
            resource: Schema.Literal("deliverystream"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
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
        description: "The Amazon Resource Name (ARN) of the destination.",
      }),
    ]),
    FilterPattern: Schema.String.annotate({
      description:
        "The filtering expressions that restrict what gets delivered to the destination AWS resource. For more information about the filter pattern syntax, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
    }),
    LogGroupName: Schema.Union([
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
                source: ["LogGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The log group to associate with the subscription filter. All log events that are uploaded to this log group are filtered and delivered to the specified AWS resource if the filter pattern matches the log events.",
      }),
    ]),
    RoleArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
            "The ARN of an IAM role that grants CWL permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
        }),
      ]),
    ),
    Distribution: Schema.optionalKey(ResourceInputAlternatives),
    ApplyOnTransformedLogs: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the subscription filter is applied on the transformed version of the log events instead of the original ingested log events.",
      }),
    ),
    FieldSelectionCriteria: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The filter expression that specifies which log events are processed by this subscription filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the subscription filter was created.",
      })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        ),
    ),
    EmitSystemFields: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSubscriptionFilterResourceSchema,
);
export interface AWSSubscriptionFilterOutputs {
  readonly FilterName?: string;
  readonly LogGroupName: string;
}
export const AWSSubscriptionFilterOutputsSchema = Schema.Struct({
  FilterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the subscription filter.",
    }),
  ),
  LogGroupName: Schema.String.annotate({
    description:
      "The log group to associate with the subscription filter. All log events that are uploaded to this log group are filtered and delivered to the specified AWS resource if the filter pattern matches the log events.",
  }),
});
export interface AWSSubscriptionFilterRequest {
  readonly FilterName?: string;
  readonly DestinationArn: string;
  readonly FilterPattern: string;
  readonly LogGroupName: string;
  readonly RoleArn?: string;
  readonly Distribution?: ResourceInputAlternatives;
  readonly ApplyOnTransformedLogs?: boolean;
  readonly FieldSelectionCriteria?: string;
  readonly EmitSystemFields?: ResourceInputItems;
}
export const AWSSubscriptionFilterRequestSchema = Schema.Struct({
  FilterName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the subscription filter.",
    }),
  ),
  DestinationArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the destination.",
  }),
  FilterPattern: Schema.String.annotate({
    description:
      "The filtering expressions that restrict what gets delivered to the destination AWS resource. For more information about the filter pattern syntax, see [Filter and Pattern Syntax](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).",
  }),
  LogGroupName: Schema.String.annotate({
    description:
      "The log group to associate with the subscription filter. All log events that are uploaded to this log group are filtered and delivered to the specified AWS resource if the filter pattern matches the log events.",
  }),
  RoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an IAM role that grants CWL permissions to deliver ingested log events to the destination stream. You don't need to provide the ARN when you are working with a logical destination for cross-account delivery.",
    }),
  ),
  Distribution: Schema.optionalKey(ResourceInputAlternatives),
  ApplyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "This parameter is valid only for log groups that have an active log transformer. For more information about log transformers, see [PutTransformer](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutTransformer.html).\n If this value is ``true``, the subscription filter is applied on the transformed version of the log events instead of the original ingested log events.",
    }),
  ),
  FieldSelectionCriteria: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The filter expression that specifies which log events are processed by this subscription filter based on system fields. Returns the ``fieldSelectionCriteria`` value if it was specified when the subscription filter was created.",
    })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(2000).annotate({
          expected: "a string with at most 2000 code points",
        }),
      ),
  ),
  EmitSystemFields: Schema.optionalKey(ResourceInputItems),
});
/**
 * The AWSSubscriptionFilterRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSubscriptionFilterRelationshipIssues = [];
export const AWSSubscriptionFilterResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("logs"),
  resource: Schema.Literal("subscriptionfilter"),
});
/**
 * The AWSSubscriptionFilterResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSubscriptionFilterResource<
  Props = AWSSubscriptionFilterProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "logs";
  readonly resource: "subscriptionfilter";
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
        service: "logs",
        resource: "subscriptionfilter",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get FilterName(): Required<AWSSubscriptionFilterOutputs>["FilterName"] {
    const value: Required<AWSSubscriptionFilterOutputs>["FilterName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "FilterName",
        Schema.requiredKey(
          AWSSubscriptionFilterOutputsSchema.fields.FilterName,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LogGroupName(): Required<AWSSubscriptionFilterOutputs>["LogGroupName"] {
    const value: Required<AWSSubscriptionFilterOutputs>["LogGroupName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LogGroupName",
        AWSSubscriptionFilterOutputsSchema.fields.LogGroupName,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSSubscriptionFilterOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSubscriptionFilterOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSubscriptionFilterDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionFilterResource<Props> {
  const resource: AWSSubscriptionFilterResource<Props> =
    new AWSSubscriptionFilterResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSSubscriptionFilter resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSubscriptionFilter = Effect.fn("AWSSubscriptionFilter")(
  function* (input: { logicalId: string; props: AWSSubscriptionFilterProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSSubscriptionFilterPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSSubscriptionFilterResourceTypeSchema, {
      propsSchema: AWSSubscriptionFilterPropsSchema,
      requestSchema: AWSSubscriptionFilterRequestSchema,
      outputsSchema: AWSSubscriptionFilterOutputsSchema,
      props,
    });
    const resource: AWSSubscriptionFilterResource =
      createAWSSubscriptionFilterDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
