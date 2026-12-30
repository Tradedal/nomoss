// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSSubscriptionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSubscriptionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("sns"),
  resource: Schema.tag("subscription"),
});

/**
 * The AWSSubscriptionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSubscriptionResource<
  Props = AWSSubscriptionProps,
> extends ResourceDeclaration<
  typeof AWSSubscriptionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSubscriptionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSubscriptionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSubscriptionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSubscriptionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSubscriptionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSubscriptionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSubscriptionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSubscriptionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSubscriptionResource(fields);
}

/**
 * The AWSSubscription function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSubscription = Effect.fn("AWSSubscription")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSubscriptionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSubscriptionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSubscriptionResourceTypeSchema,
    {
      propsSchema: AWSSubscriptionPropsSchema,
      requestSchema: AWSSubscriptionRequestSchema,
      outputsSchema: AWSSubscriptionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSubscriptionResource = createAWSSubscriptionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
