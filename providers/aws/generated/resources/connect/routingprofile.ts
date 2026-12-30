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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/queue\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/routing-profile\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const Channel = Schema.Literals(["VOICE", "CHAT", "TASK", "EMAIL"]).annotate({
  description:
    "The channels that agents can handle in the Contact Control Panel (CCP).",
  identifier: "Channel",
});

const Concurrency = Schema.Number.annotate({
  description:
    "The number of contacts an agent can have on a channel simultaneously.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(10).annotate({
    expected: "a value less than or equal to 10",
    identifier: "Concurrency",
  }),
);

const BehaviorType = Schema.Literals([
  "ROUTE_CURRENT_CHANNEL_ONLY",
  "ROUTE_ANY_CHANNEL",
]).annotate({
  description:
    "Specifies the other channels that can be routed to an agent handling their current channel.",
  identifier: "BehaviorType",
});

const CrossChannelBehavior = Schema.Struct({
  BehaviorType: BehaviorType,
}).annotate({
  description:
    "Defines the cross-channel routing behavior that allows an agent working on a contact in one channel to be offered a contact from a different channel.",
  identifier: "CrossChannelBehavior",
});

const MediaConcurrency = Schema.Struct({
  Channel: Channel,
  Concurrency: Concurrency,
  CrossChannelBehavior: Schema.optionalKey(CrossChannelBehavior),
}).annotate({
  description:
    "Contains information about which channels are supported, and how many contacts an agent can have on a channel simultaneously.",
  identifier: "MediaConcurrency",
});

const ResourceInputItems = Schema.Array(MediaConcurrency).annotate({
  description:
    "The channels agents can handle in the Contact Control Panel (CCP) for this routing profile.",
});

const Delay = Schema.Number.annotate({
  description:
    "The delay, in seconds, a contact should wait in the queue before they are routed to an available agent.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(9999).annotate({
    expected: "a value less than or equal to 9999",
    identifier: "Delay",
  }),
);

const Priority = Schema.Number.annotate({
  description: "The order in which contacts are to be handled for the queue.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(99).annotate({
    expected: "a value less than or equal to 99",
    identifier: "Priority",
  }),
);

const QueueArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) for the queue.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/queue\\/[-a-zA-Z0-9]*$",
    identifier: "QueueArn",
  }),
);

const RoutingProfileQueueReference = Schema.Struct({
  Channel: Channel,
  QueueArn: QueueArn,
}).annotate({
  description:
    "Contains the channel and queue identifier for a routing profile.",
  identifier: "RoutingProfileQueueReference",
});

const RoutingProfileQueueConfig = Schema.Struct({
  Delay: Delay,
  Priority: Priority,
  QueueReference: RoutingProfileQueueReference,
}).annotate({
  description:
    "Contains information about the queue and channel for which priority and delay can be set.",
  identifier: "RoutingProfileQueueConfig",
});

const ResourceInputItems_1 = Schema.Array(RoutingProfileQueueConfig)
  .annotate({
    description: "The queues to associate with this routing profile.",
  })
  .check(Schema.isMinLength(1));

const RoutingProfileManualAssignmentQueueConfig = Schema.Struct({
  QueueReference: RoutingProfileQueueReference,
}).annotate({
  description:
    "Contains information about the manual assignment queue and channel",
  identifier: "RoutingProfileManualAssignmentQueueConfig",
});

const ResourceInputItems_2 = Schema.Array(
  RoutingProfileManualAssignmentQueueConfig,
)
  .annotate({
    description:
      "The manual assignment queues to associate with this routing profile.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(10));

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_3 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const ResourceInputAlternatives = Schema.Literals([
  "TIME_SINCE_LAST_ACTIVITY",
  "TIME_SINCE_LAST_INBOUND",
]).annotate({
  description:
    "Whether agents with this routing profile will have their routing order calculated based on longest idle time or time since their last inbound contact.",
});

export type AWSRoutingProfileProps = typeof AWSRoutingProfilePropsSchema.Type;

export const AWSRoutingProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "routingprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RoutingProfileArn"],
  });

export const AWSRoutingProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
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
        description: "The identifier of the Amazon Connect instance.",
      }).check(resourcePattern_3),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the routing profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    Description: Schema.String.annotate({
      description: "The description of the routing profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
    MediaConcurrencies: ResourceInputItems,
    DefaultOutboundQueueArn: Schema.String.annotate({
      description:
        "The identifier of the default outbound queue for this routing profile.",
    }).check(resourcePattern_1),
    QueueConfigs: Schema.optionalKey(ResourceInputItems_1),
    ManualAssignmentQueueConfigs: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    AgentAvailabilityTimer: Schema.optionalKey(ResourceInputAlternatives),
  }),
  AWSRoutingProfileResourceSchema,
);

export type AWSRoutingProfileOutputs =
  typeof AWSRoutingProfileOutputsSchema.Type;

export const AWSRoutingProfileOutputsSchema = Schema.Struct({
  RoutingProfileArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the routing profile.",
    }).check(resourcePattern_4),
  ),
});

export type AWSRoutingProfileRequest =
  typeof AWSRoutingProfileRequestSchema.Type;

export const AWSRoutingProfileRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_3),
  Name: Schema.String.annotate({
    description: "The name of the routing profile.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Description: Schema.String.annotate({
    description: "The description of the routing profile.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
  MediaConcurrencies: ResourceInputItems,
  DefaultOutboundQueueArn: Schema.String.annotate({
    description:
      "The identifier of the default outbound queue for this routing profile.",
  }).check(resourcePattern_1),
  QueueConfigs: Schema.optionalKey(ResourceInputItems_1),
  ManualAssignmentQueueConfigs: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  AgentAvailabilityTimer: Schema.optionalKey(ResourceInputAlternatives),
});

/**
 * The AWSRoutingProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRoutingProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("routingprofile"),
});

/**
 * The AWSRoutingProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRoutingProfileResource<
  Props = AWSRoutingProfileProps,
> extends ResourceDeclaration<
  typeof AWSRoutingProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The RoutingProfileArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RoutingProfileArn() {
    return this.readOutput(
      "RoutingProfileArn",
      Schema.requiredKey(
        AWSRoutingProfileOutputsSchema.fields.RoutingProfileArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRoutingProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRoutingProfileOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRoutingProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRoutingProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRoutingProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRoutingProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRoutingProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRoutingProfileResource(fields);
}

/**
 * The AWSRoutingProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRoutingProfile = Effect.fn("AWSRoutingProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSRoutingProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSRoutingProfilePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSRoutingProfileResourceTypeSchema,
      {
        propsSchema: AWSRoutingProfilePropsSchema,
        requestSchema: AWSRoutingProfileRequestSchema,
        outputsSchema: AWSRoutingProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSRoutingProfileResource =
      createAWSRoutingProfileDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
