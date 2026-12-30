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
  new globalThis.RegExp("[a-zA-Z0-9:/-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-z]+(-([a-z]+|\\d))*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-]+", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9-]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\s\\S]*", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]*(\\.fifo)?", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:gamesessionqueue\\/[a-zA-Z0-9-]+", "u"),
);

const GameSessionQueueDestination = Schema.Struct({
  DestinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_1,
    ),
  ),
}).annotate({
  description: "A fleet or alias designated in a game session queue.",
  identifier: "GameSessionQueueDestination",
});

const PlayerLatencyPolicy = Schema.Struct({
  MaximumIndividualPlayerLatencyMilliseconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum latency value that is allowed for any player, in milliseconds. All policies must have a value set for this property.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  PolicyDurationSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The length of time, in seconds, that the policy is enforced while placing a new game session.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
}).annotate({
  description:
    "Sets a latency cap for individual players when placing a game session.",
  identifier: "PlayerLatencyPolicy",
});

const AllowedLocations = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_2,
  ),
)
  .annotate({
    description:
      "A list of locations to allow game session placement in, in the form of AWS Region codes such as us-west-2.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "AllowedLocations",
    }),
  );

const FilterConfiguration = Schema.Struct({
  AllowedLocations: Schema.optionalKey(AllowedLocations),
}).annotate({ identifier: "FilterConfiguration" });

const LocationOrder = Schema.Array(
  Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_3,
  ),
)
  .annotate({
    description:
      "The prioritization order to use for fleet locations, when the PriorityOrder property includes LOCATION.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(100).annotate({
      expected: "a value with a length of at most 100",
      identifier: "LocationOrder",
    }),
  );

const PriorityOrder = Schema.Array(
  Schema.Literals(["LATENCY", "COST", "DESTINATION", "LOCATION"]),
)
  .annotate({
    description:
      "The recommended sequence to use when prioritizing where to place new game sessions.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(4).annotate({
      expected: "a value with a length of at most 4",
      identifier: "PriorityOrder",
    }),
  );

const PriorityConfiguration = Schema.Struct({
  LocationOrder: Schema.optionalKey(LocationOrder),
  PriorityOrder: Schema.optionalKey(PriorityOrder),
}).annotate({ identifier: "PriorityConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 256 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description:
      "A descriptive label that is associated with game session queue. Queue names must be unique within each Region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  TimeoutInSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time, in seconds, that a new game session placement request remains in the queue.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  Destinations: Schema.optionalKey(
    Schema.Array(GameSessionQueueDestination).annotate({
      description:
        "A list of fleets and/or fleet aliases that can be used to fulfill game session placement requests in the queue.",
    }),
  ),
  PlayerLatencyPolicies: Schema.optionalKey(
    Schema.Array(PlayerLatencyPolicy).annotate({
      description:
        "A set of policies that act as a sliding cap on player latency.",
    }),
  ),
  CustomEventData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information that is added to all events that are related to this game session queue.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  NotificationTarget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An SNS topic ARN that is set up to receive game session placement notifications.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(300),
      resourcePattern_6,
    ),
  ),
  FilterConfiguration: Schema.optionalKey(FilterConfiguration),
  PriorityConfiguration: Schema.optionalKey(PriorityConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSGameSessionQueueProps =
  typeof AWSGameSessionQueuePropsSchema.Type;

export const AWSGameSessionQueueResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "gamelift",
    resource: "gamesessionqueue",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSGameSessionQueuePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGameSessionQueueResourceSchema,
);

export type AWSGameSessionQueueOutputs =
  typeof AWSGameSessionQueueOutputsSchema.Type;

export const AWSGameSessionQueueOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_7,
    ),
  ),
  Name: Schema.String.annotate({
    description:
      "A descriptive label that is associated with game session queue. Queue names must be unique within each Region.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
});

export type AWSGameSessionQueueRequest =
  typeof AWSGameSessionQueueRequestSchema.Type;

export const AWSGameSessionQueueRequestSchema = ResourceInputProperties;

/**
 * The AWSGameSessionQueueResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGameSessionQueueResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("gamesessionqueue"),
});

/**
 * The AWSGameSessionQueueResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGameSessionQueueResource<
  Props = AWSGameSessionQueueProps,
> extends ResourceDeclaration<
  typeof AWSGameSessionQueueResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSGameSessionQueueOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSGameSessionQueueOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGameSessionQueueOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSGameSessionQueueOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGameSessionQueueDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGameSessionQueueDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGameSessionQueueResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGameSessionQueueResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGameSessionQueueResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGameSessionQueueResource(fields);
}

/**
 * The AWSGameSessionQueue function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGameSessionQueue = Effect.fn("AWSGameSessionQueue")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSGameSessionQueueProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSGameSessionQueuePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSGameSessionQueueResourceTypeSchema,
      {
        propsSchema: AWSGameSessionQueuePropsSchema,
        requestSchema: AWSGameSessionQueueRequestSchema,
        outputsSchema: AWSGameSessionQueueOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSGameSessionQueueResource =
      createAWSGameSessionQueueDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
