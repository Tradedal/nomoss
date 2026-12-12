// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSSubscriptionProps = typeof AWSSubscriptionPropsSchema.Type;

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

export type AWSSubscriptionOutputs = typeof AWSSubscriptionOutputsSchema.Type;

export const AWSSubscriptionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Arn of the subscription" }),
  ),
});

export type AWSSubscriptionRequest = typeof AWSSubscriptionRequestSchema.Type;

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

export const AWSSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("sns"),
  resource: Schema.Literal("subscription"),
});

/**
 * The AWSSubscriptionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSSubscriptionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSSubscription = Effect.fn("AWSSubscription")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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
