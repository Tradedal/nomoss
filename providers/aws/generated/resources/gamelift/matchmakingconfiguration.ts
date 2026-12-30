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
  new globalThis.RegExp("[a-zA-Z0-9-\\.]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_/-]*(.fifo)?", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^arn:.*:matchmakingruleset\\/[a-zA-Z0-9-\\.]*", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:.*:matchmakingconfiguration\\/[a-zA-Z0-9-\\.]*",
    "u",
  ),
);

const GameProperty = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The game property identifier.",
  }).check(Schema.isMaxCodePoints(32)),
  Value: Schema.String.annotate({
    description: "The game property value.",
  }).check(Schema.isMaxCodePoints(96)),
}).annotate({
  description:
    "A key-value pair that contains information about a game session.",
  identifier: "GameProperty",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AcceptanceRequired: Schema.Boolean.annotate({
    description:
      "A flag that indicates whether a match that was created with this configuration must be accepted by the matched players",
  }),
  AcceptanceTimeoutSeconds: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The length of time (in seconds) to wait for players to accept a proposed match, if acceptance is required.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(600),
    ),
  ),
  AdditionalPlayerCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of player slots in a match to keep open for future players.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  BackfillMode: Schema.optionalKey(
    Schema.Literals(["AUTOMATIC", "MANUAL"]).annotate({
      description:
        "The method used to backfill game sessions created with this matchmaking configuration.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "A time stamp indicating when this data object was created.",
    }),
  ),
  CustomEventData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Information to attach to all events related to the matchmaking configuration.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A descriptive label that is associated with matchmaking configuration.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  ),
  FlexMatchMode: Schema.optionalKey(
    Schema.Literals(["STANDALONE", "WITH_QUEUE"]).annotate({
      description:
        "Indicates whether this matchmaking configuration is being used with Amazon GameLift hosting or as a standalone matchmaking solution.",
    }),
  ),
  GameProperties: Schema.optionalKey(
    Schema.Array(GameProperty)
      .annotate({
        description:
          "A set of custom properties for a game session, formatted as key:value pairs.",
      })
      .check(Schema.isMaxLength(16), Schema.isUnique()),
  ),
  GameSessionData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A set of custom game session properties, formatted as a single string value.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  ),
  GameSessionQueueArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(256),
        resourcePattern_1,
      ),
    ).annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift game session queue resource and uniquely identifies it.",
    }),
  ),
  Name: Schema.String.annotate({
    description: "A unique identifier for the matchmaking configuration.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  NotificationTarget: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An SNS topic ARN that is set up to receive matchmaking notifications.",
    }).check(Schema.isMaxCodePoints(300), resourcePattern_3),
  ),
  RequestTimeoutSeconds: Schema.Number.annotate({
    description:
      "The maximum duration, in seconds, that a matchmaking ticket can remain in process before timing out.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(43200),
  ),
  RuleSetArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) associated with the GameLift matchmaking rule set resource that this configuration uses.",
    }).check(resourcePattern_4),
  ),
  RuleSetName: Schema.String.annotate({
    description:
      "A unique identifier for the matchmaking rule set to use with this configuration.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

export type AWSMatchmakingConfigurationProps =
  typeof AWSMatchmakingConfigurationPropsSchema.Type;

export const AWSMatchmakingConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "gamelift",
    resource: "matchmakingconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Name"],
  });

export const AWSMatchmakingConfigurationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSMatchmakingConfigurationResourceSchema,
);

export type AWSMatchmakingConfigurationOutputs =
  typeof AWSMatchmakingConfigurationOutputsSchema.Type;

export const AWSMatchmakingConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) that is assigned to a Amazon GameLift matchmaking configuration resource and uniquely identifies it.",
    }).check(resourcePattern_5),
  ),
  Name: Schema.String.annotate({
    description: "A unique identifier for the matchmaking configuration.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
});

export type AWSMatchmakingConfigurationRequest =
  typeof AWSMatchmakingConfigurationRequestSchema.Type;

export const AWSMatchmakingConfigurationRequestSchema = ResourceInputProperties;

/**
 * The AWSMatchmakingConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSMatchmakingConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("gamelift"),
  resource: Schema.tag("matchmakingconfiguration"),
});

/**
 * The AWSMatchmakingConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSMatchmakingConfigurationResource<
  Props = AWSMatchmakingConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSMatchmakingConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSMatchmakingConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSMatchmakingConfigurationOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSMatchmakingConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSMatchmakingConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSMatchmakingConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSMatchmakingConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSMatchmakingConfigurationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSMatchmakingConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSMatchmakingConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSMatchmakingConfigurationResource(fields);
}

/**
 * The AWSMatchmakingConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSMatchmakingConfiguration = Effect.fn(
  "AWSMatchmakingConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSMatchmakingConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSMatchmakingConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSMatchmakingConfigurationResourceTypeSchema,
    {
      propsSchema: AWSMatchmakingConfigurationPropsSchema,
      requestSchema: AWSMatchmakingConfigurationRequestSchema,
      outputsSchema: AWSMatchmakingConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSMatchmakingConfigurationResource =
    createAWSMatchmakingConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
