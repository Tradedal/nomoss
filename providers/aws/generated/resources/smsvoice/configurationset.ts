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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^arn:\\S+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_:/-]+$", "u"),
);

const CloudWatchLogsDestination = Schema.Struct({
  IamRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an AWS Identity and Access Management role that is able to write event data to an Amazon CloudWatch destination.",
  }).check(resourcePattern_1),
  LogGroupArn: Schema.String.annotate({
    description:
      "The name of the Amazon CloudWatch log group that you want to record events in.",
  }).check(resourcePattern_1),
}).annotate({ identifier: "CloudWatchLogsDestination" });

const KinesisFirehoseDestination = Schema.Struct({
  IamRoleArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an AWS Identity and Access Management role that is able to write event data to an Amazon CloudWatch destination.",
  }).check(resourcePattern_1),
  DeliveryStreamArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the delivery stream.",
  }).check(resourcePattern_1),
}).annotate({ identifier: "KinesisFirehoseDestination" });

const SnsDestination = Schema.Struct({
  TopicArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the Amazon SNS topic that you want to publish events to.",
  }).check(resourcePattern_1),
}).annotate({ identifier: "SnsDestination" });

const EventDestination = Schema.Union(
  [
    Schema.Struct({
      EventDestinationName: Schema.String.annotate({
        description: "The name that identifies the event destination.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
      Enabled: Schema.Boolean.annotate({
        description:
          "When set to true events will be logged. By default this is set to true",
      }),
      MatchingEventTypes: Schema.Array(Schema.String)
        .annotate({
          description:
            "An array of event types that determine which events to log. If 'ALL' is used, then AWS End User Messaging SMS and Voice logs every event type.",
        })
        .check(Schema.isUnique()),
      CloudWatchLogsDestination: CloudWatchLogsDestination,
      KinesisFirehoseDestination: Schema.optionalKey(
        KinesisFirehoseDestination,
      ),
      SnsDestination: Schema.optionalKey(SnsDestination),
    }).annotate({
      description:
        "An event destination is a location where you send message events. The event options are Amazon CloudWatch, Amazon Data Firehose, or Amazon SNS. For example, when a message is delivered successfully, you can send information about that event to an event destination, or send notifications to endpoints that are subscribed to an Amazon SNS topic.",
    }),
    Schema.Struct({
      EventDestinationName: Schema.String.annotate({
        description: "The name that identifies the event destination.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
      Enabled: Schema.Boolean.annotate({
        description:
          "When set to true events will be logged. By default this is set to true",
      }),
      MatchingEventTypes: Schema.Array(Schema.String)
        .annotate({
          description:
            "An array of event types that determine which events to log. If 'ALL' is used, then AWS End User Messaging SMS and Voice logs every event type.",
        })
        .check(Schema.isUnique()),
      CloudWatchLogsDestination: Schema.optionalKey(CloudWatchLogsDestination),
      KinesisFirehoseDestination: KinesisFirehoseDestination,
      SnsDestination: Schema.optionalKey(SnsDestination),
    }).annotate({
      description:
        "An event destination is a location where you send message events. The event options are Amazon CloudWatch, Amazon Data Firehose, or Amazon SNS. For example, when a message is delivered successfully, you can send information about that event to an event destination, or send notifications to endpoints that are subscribed to an Amazon SNS topic.",
    }),
    Schema.Struct({
      EventDestinationName: Schema.String.annotate({
        description: "The name that identifies the event destination.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_2,
      ),
      Enabled: Schema.Boolean.annotate({
        description:
          "When set to true events will be logged. By default this is set to true",
      }),
      MatchingEventTypes: Schema.Array(Schema.String)
        .annotate({
          description:
            "An array of event types that determine which events to log. If 'ALL' is used, then AWS End User Messaging SMS and Voice logs every event type.",
        })
        .check(Schema.isUnique()),
      CloudWatchLogsDestination: Schema.optionalKey(CloudWatchLogsDestination),
      KinesisFirehoseDestination: Schema.optionalKey(
        KinesisFirehoseDestination,
      ),
      SnsDestination: SnsDestination,
    }).annotate({
      description:
        "An event destination is a location where you send message events. The event options are Amazon CloudWatch, Amazon Data Firehose, or Amazon SNS. For example, when a message is delivered successfully, you can send information about that event to an event destination, or send notifications to endpoints that are subscribed to an Amazon SNS topic.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "EventDestination" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ConfigurationSetName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name to use for the configuration set.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
  DefaultSenderId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The default sender ID to set for the ConfigurationSet.",
    }).check(resourcePattern_2),
  ),
  MessageFeedbackEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Set to true to enable message feedback.",
    }),
  ),
  ProtectConfigurationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The unique identifier for the protect configuration to be associated to the configuration set.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_3,
    ),
  ),
  EventDestinations: Schema.optionalKey(
    Schema.Array(EventDestination)
      .annotate({
        description:
          "An event destination is a location where you send message events.",
      })
      .check(Schema.isMaxLength(5)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSConfigurationSetProps =
  typeof AWSConfigurationSetPropsSchema.Type;

export const AWSConfigurationSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "smsvoice",
    resource: "configurationset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ConfigurationSetName"]],
    },
    primaryIdentifier: ["/properties/ConfigurationSetName"],
  });

export const AWSConfigurationSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConfigurationSetResourceSchema,
);

export type AWSConfigurationSetOutputs =
  typeof AWSConfigurationSetOutputsSchema.Type;

export const AWSConfigurationSetOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  ConfigurationSetName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name to use for the configuration set.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_2,
    ),
  ),
});

export type AWSConfigurationSetRequest =
  typeof AWSConfigurationSetRequestSchema.Type;

export const AWSConfigurationSetRequestSchema = ResourceInputProperties;

/**
 * The AWSConfigurationSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("smsvoice"),
  resource: Schema.tag("configurationset"),
});

/**
 * The AWSConfigurationSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationSetResource<
  Props = AWSConfigurationSetProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfigurationSetOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ConfigurationSetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationSetName() {
    return this.readOutput(
      "ConfigurationSetName",
      Schema.requiredKey(
        AWSConfigurationSetOutputsSchema.fields.ConfigurationSetName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfigurationSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigurationSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationSetResource(fields);
}

/**
 * The AWSConfigurationSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationSet = Effect.fn("AWSConfigurationSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationSetResourceTypeSchema,
      {
        propsSchema: AWSConfigurationSetPropsSchema,
        requestSchema: AWSConfigurationSetRequestSchema,
        outputsSchema: AWSConfigurationSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationSetResource =
      createAWSConfigurationSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
