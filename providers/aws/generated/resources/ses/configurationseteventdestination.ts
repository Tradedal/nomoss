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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{1,256}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_:-]{1,256}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z0-9-]*:sns:[a-z0-9-]+:\\d{12}:[^:]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-z0-9-]*:events:[a-z0-9-]+:\\d{12}:event-bus\\/[^:]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]{0,64}$", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "The type of email sending events, send, reject, bounce, complaint, delivery, open, click, renderingFailure, deliveryDelay, and subscription.",
});

const DimensionConfiguration = Schema.Struct({
  DimensionValueSource: Schema.String.annotate({
    description:
      "The place where Amazon SES finds the value of a dimension to publish to Amazon CloudWatch. To use the message tags that you specify using an X-SES-MESSAGE-TAGS header or a parameter to the SendEmail/SendRawEmail API, specify messageTag. To use your own email headers, specify emailHeader. To put a custom tag on any link included in your email, specify linkTag.",
  }),
  DefaultDimensionValue: Schema.String.annotate({
    description:
      "The default value of the dimension that is published to Amazon CloudWatch if you do not provide the value of the dimension when you send an email.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  DimensionName: Schema.String.annotate({
    description:
      "The name of an Amazon CloudWatch dimension associated with an email sending metric.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description:
    "A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.",
  identifier: "DimensionConfiguration",
});

const CloudWatchDestination = Schema.Struct({
  DimensionConfigurations: Schema.optionalKey(
    Schema.Array(DimensionConfiguration).annotate({
      description:
        "A list of dimensions upon which to categorize your emails when you publish email sending events to Amazon CloudWatch.",
    }),
  ),
}).annotate({
  description:
    "An object that contains the names, default values, and sources of the dimensions associated with an Amazon CloudWatch event destination.",
  identifier: "CloudWatchDestination",
});

const KinesisFirehoseDestination = Schema.Struct({
  IAMRoleARN: Schema.Union([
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
        "The ARN of the IAM role under which Amazon SES publishes email sending events to the Amazon Kinesis Firehose stream.",
    }),
  ]),
  DeliveryStreamARN: Schema.Union([
    Schema.Union([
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
    ]),
    Schema.String.annotate({
      description:
        "The ARN of the Amazon Kinesis Firehose stream that email sending events should be published to.",
    }),
  ]),
}).annotate({
  description:
    "An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.",
  identifier: "KinesisFirehoseDestination",
});

const SnsDestination = Schema.Struct({
  TopicARN: Schema.Union([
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
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(1024),
      resourcePattern_3,
    ),
  ]),
}).annotate({
  description:
    "An object that contains SNS topic ARN associated event destination.",
  identifier: "SnsDestination",
});

const EventBridgeDestination = Schema.Struct({
  EventBusArn: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(1024),
    resourcePattern_4,
  ),
}).annotate({
  description:
    "An object that contains Event bus ARN associated with the event bridge destination.",
  identifier: "EventBridgeDestination",
});

const EventDestination = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the event destination set.",
    }).check(resourcePattern_5),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to true to enable publishing to this destination; set to false to prevent publishing to this destination. The default value is false.   ",
    }),
  ),
  MatchingEventTypes: ResourceInputItems,
  CloudWatchDestination: Schema.optionalKey(CloudWatchDestination),
  KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestination),
  SnsDestination: Schema.optionalKey(SnsDestination),
  EventBridgeDestination: Schema.optionalKey(EventBridgeDestination),
}).annotate({ identifier: "EventDestination" });

const KinesisFirehoseDestination_1 = Schema.Struct({
  IAMRoleARN: Schema.String.annotate({
    description:
      "The ARN of the IAM role under which Amazon SES publishes email sending events to the Amazon Kinesis Firehose stream.",
  }),
  DeliveryStreamARN: Schema.String.annotate({
    description:
      "The ARN of the Amazon Kinesis Firehose stream that email sending events should be published to.",
  }),
}).annotate({
  description:
    "An object that contains the delivery stream ARN and the IAM role ARN associated with an Amazon Kinesis Firehose event destination.",
  identifier: "KinesisFirehoseDestination_1",
});

const SnsDestination_1 = Schema.Struct({
  TopicARN: Schema.String.check(
    Schema.isMinCodePoints(36),
    Schema.isMaxCodePoints(1024),
    resourcePattern_3,
  ),
}).annotate({
  description:
    "An object that contains SNS topic ARN associated event destination.",
  identifier: "SnsDestination_1",
});

const EventDestination_1 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the event destination set.",
    }).check(resourcePattern_5),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Sets whether Amazon SES publishes events to this destination when you send an email with the associated configuration set. Set to true to enable publishing to this destination; set to false to prevent publishing to this destination. The default value is false.   ",
    }),
  ),
  MatchingEventTypes: ResourceInputItems,
  CloudWatchDestination: Schema.optionalKey(CloudWatchDestination),
  KinesisFirehoseDestination: Schema.optionalKey(KinesisFirehoseDestination_1),
  SnsDestination: Schema.optionalKey(SnsDestination_1),
  EventBridgeDestination: Schema.optionalKey(EventBridgeDestination),
}).annotate({ identifier: "EventDestination_1" });

export type AWSConfigurationSetEventDestinationProps =
  typeof AWSConfigurationSetEventDestinationPropsSchema.Type;

export const AWSConfigurationSetEventDestinationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ses",
    resource: "configurationseteventdestination",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConfigurationSetName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSConfigurationSetEventDestinationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      ConfigurationSetName: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ses"),
              resource: Schema.Literal("configurationset"),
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
          description:
            "The name of the configuration set that contains the event destination.",
        }),
      ]),
      EventDestination: EventDestination,
    }),
    AWSConfigurationSetEventDestinationResourceSchema,
  );

export type AWSConfigurationSetEventDestinationOutputs =
  typeof AWSConfigurationSetEventDestinationOutputsSchema.Type;

export const AWSConfigurationSetEventDestinationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSConfigurationSetEventDestinationRequest =
  typeof AWSConfigurationSetEventDestinationRequestSchema.Type;

export const AWSConfigurationSetEventDestinationRequestSchema = Schema.Struct({
  ConfigurationSetName: Schema.String.annotate({
    description:
      "The name of the configuration set that contains the event destination.",
  }),
  EventDestination: EventDestination_1,
});

/**
 * The AWSConfigurationSetEventDestinationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationSetEventDestinationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ses"),
    resource: Schema.tag("configurationseteventdestination"),
  });

/**
 * The AWSConfigurationSetEventDestinationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationSetEventDestinationResource<
  Props = AWSConfigurationSetEventDestinationProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationSetEventDestinationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSConfigurationSetEventDestinationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSConfigurationSetEventDestinationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfigurationSetEventDestinationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationSetEventDestinationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationSetEventDestinationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSConfigurationSetEventDestinationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationSetEventDestinationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationSetEventDestinationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationSetEventDestinationResource(fields);
}

/**
 * The AWSConfigurationSetEventDestination function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationSetEventDestination = Effect.fn(
  "AWSConfigurationSetEventDestination",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfigurationSetEventDestinationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSConfigurationSetEventDestinationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfigurationSetEventDestinationResourceTypeSchema,
    {
      propsSchema: AWSConfigurationSetEventDestinationPropsSchema,
      requestSchema: AWSConfigurationSetEventDestinationRequestSchema,
      outputsSchema: AWSConfigurationSetEventDestinationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfigurationSetEventDestinationResource =
    createAWSConfigurationSetEventDestinationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
