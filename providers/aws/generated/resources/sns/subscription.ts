// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
export interface AWSSubscriptionProps {
  readonly ReplayPolicy?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly RawMessageDelivery?: boolean;
  readonly Endpoint?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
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
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "version";
      }>
    | string;
  readonly FilterPolicy?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly TopicArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string;
  readonly RedrivePolicy?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly DeliveryPolicy?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
  readonly Region?: string;
  readonly SubscriptionRoleArn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly FilterPolicyScope?: string;
  readonly Protocol: string;
}
export const AWSSubscriptionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "sns",
    resource: "subscription",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Endpoint"], ["Protocol"], ["TopicArn"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });
export const AWSSubscriptionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ReplayPolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "Specifies whether Amazon SNS resends the notification to the subscription when a message's attribute changes.",
      }),
    ),
    RawMessageDelivery: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "When set to true, enables raw message delivery. Raw messages don't contain any JSON formatting and can be sent to Amazon SQS and HTTP/S endpoints.",
      }),
    ),
    Endpoint: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sqs"),
              resource: Schema.Literal("queue"),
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
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("lambda"),
              resource: Schema.Literal("version"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["FunctionArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The subscription's endpoint. The endpoint value depends on the protocol that you specify. ",
        }),
      ]),
    ),
    FilterPolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "The filter policy JSON assigned to the subscription. Enables the subscriber to filter out unwanted messages.",
      }),
    ),
    TopicArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sns"),
            resource: Schema.Literal("topic"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The ARN of the topic to subscribe to.",
      }),
    ]),
    RedrivePolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors are held in the dead-letter queue for further analysis or reprocessing.",
      }),
    ),
    DeliveryPolicy: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({
        description:
          "The delivery policy JSON assigned to the subscription. Enables the subscriber to define the message delivery retry strategy in the case of an HTTP/S endpoint subscribed to the topic.",
      }),
    ),
    Region: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "For cross-region subscriptions, the region in which the topic resides.If no region is specified, AWS CloudFormation uses the region of the caller as the default.",
      }),
    ),
    SubscriptionRoleArn: Schema.optionalKey(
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
            "This property applies only to Amazon Data Firehose delivery stream subscriptions.",
        }),
      ]),
    ),
    FilterPolicyScope: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "This attribute lets you choose the filtering scope by using one of the following string value types: MessageAttributes (default) and MessageBody.",
      }),
    ),
    Protocol: Schema.String.annotate({
      description: "The subscription's protocol.",
    }),
  }),
  AWSSubscriptionResourceSchema,
);
export interface AWSSubscriptionOutputs {
  readonly Arn?: string;
}
export const AWSSubscriptionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn of the subscription" }),
  ),
});
export interface AWSSubscriptionRequest {
  readonly ReplayPolicy?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly RawMessageDelivery?: boolean;
  readonly Endpoint?: string;
  readonly FilterPolicy?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly TopicArn: string;
  readonly RedrivePolicy?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly DeliveryPolicy?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
  readonly Region?: string;
  readonly SubscriptionRoleArn?: string;
  readonly FilterPolicyScope?: string;
  readonly Protocol: string;
}
export const AWSSubscriptionRequestSchema = Schema.Struct({
  ReplayPolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "Specifies whether Amazon SNS resends the notification to the subscription when a message's attribute changes.",
    }),
  ),
  RawMessageDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "When set to true, enables raw message delivery. Raw messages don't contain any JSON formatting and can be sent to Amazon SQS and HTTP/S endpoints.",
    }),
  ),
  Endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The subscription's endpoint. The endpoint value depends on the protocol that you specify. ",
    }),
  ),
  FilterPolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "The filter policy JSON assigned to the subscription. Enables the subscriber to filter out unwanted messages.",
    }),
  ),
  TopicArn: Schema.String.annotate({
    description: "The ARN of the topic to subscribe to.",
  }),
  RedrivePolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "When specified, sends undeliverable messages to the specified Amazon SQS dead-letter queue. Messages that can't be delivered due to client errors are held in the dead-letter queue for further analysis or reprocessing.",
    }),
  ),
  DeliveryPolicy: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({
      description:
        "The delivery policy JSON assigned to the subscription. Enables the subscriber to define the message delivery retry strategy in the case of an HTTP/S endpoint subscribed to the topic.",
    }),
  ),
  Region: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For cross-region subscriptions, the region in which the topic resides.If no region is specified, AWS CloudFormation uses the region of the caller as the default.",
    }),
  ),
  SubscriptionRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This property applies only to Amazon Data Firehose delivery stream subscriptions.",
    }),
  ),
  FilterPolicyScope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This attribute lets you choose the filtering scope by using one of the following string value types: MessageAttributes (default) and MessageBody.",
    }),
  ),
  Protocol: Schema.String.annotate({
    description: "The subscription's protocol.",
  }),
});
/**
 * The AWSSubscriptionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSubscriptionRelationshipIssues = [];
export const AWSSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sns"),
  resource: Schema.Literal("subscription"),
});
/**
 * The AWSSubscriptionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSSubscriptionResource<
  Props = AWSSubscriptionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "sns";
  readonly resource: "subscription";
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
        service: "sns",
        resource: "subscription",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSSubscriptionOutputs>["Arn"] {
    const value: Required<AWSSubscriptionOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSSubscriptionOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSSubscriptionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSubscriptionOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSSubscriptionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionResource<Props> {
  const resource: AWSSubscriptionResource<Props> =
    new AWSSubscriptionResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSSubscription resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSubscription = Effect.fn("AWSSubscription")(function* (input: {
  logicalId: string;
  props: AWSSubscriptionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSSubscriptionPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSSubscriptionResourceTypeSchema, {
    propsSchema: AWSSubscriptionPropsSchema,
    requestSchema: AWSSubscriptionRequestSchema,
    outputsSchema: AWSSubscriptionOutputsSchema,
    props,
  });
  const resource: AWSSubscriptionResource = createAWSSubscriptionDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
