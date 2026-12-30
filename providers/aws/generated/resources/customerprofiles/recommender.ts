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
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^arn:([a-z\\d-]+):profile:.*:.*:.+$", "u"),
);

const DomainName = Schema.String.annotate({
  description:
    "The name of the domain for which the recommender will be created",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "DomainName",
  }),
);

const RecommenderName = Schema.String.annotate({
  description: "The name of the recommender",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "RecommenderName",
  }),
);

const RecommenderRecipeName = Schema.String.annotate({
  description: "The name of the recommender recipe.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "RecommenderRecipeName",
  }),
);

const EventParameters = Schema.Struct({
  EventType: Schema.String.annotate({ description: "The type of event" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  EventValueThreshold: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The threshold of the event type. Only events with a value greater or equal to this threshold will be considered for solution creation.",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "Event parameters with type and value threshold",
  identifier: "EventParameters",
});

const EventsConfig = Schema.Struct({
  EventParametersList: Schema.Array(EventParameters)
    .annotate({
      description: "List of event parameters with their value thresholds",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({
  description: "Configuration for events used in the recommender",
  identifier: "EventsConfig",
});

const RecommenderConfig = Schema.Struct({
  EventsConfig: Schema.optionalKey(EventsConfig),
}).annotate({
  description: "Configuration for the recommender",
  identifier: "RecommenderConfig",
});

const Description = Schema.String.annotate({
  description: "The description of the recommender.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainName: DomainName,
  RecommenderName: RecommenderName,
  RecommenderRecipeName: RecommenderRecipeName,
  RecommenderConfig: Schema.optionalKey(RecommenderConfig),
  Description: Schema.optionalKey(Description),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags used to organize, track, or control access for this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

const RecommenderStatus = Schema.Literals([
  "PENDING",
  "IN_PROGRESS",
  "STOPPING",
  "STARTING",
  "ACTIVE",
  "INACTIVE",
  "FAILED",
  "DELETING",
]).annotate({
  description: "The status of the recommender",
  identifier: "RecommenderStatus",
});

const RecommenderUpdate = Schema.Struct({
  RecommenderConfig: Schema.optionalKey(RecommenderConfig),
  Status: Schema.optionalKey(RecommenderStatus),
  CreationDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the update was created",
    }),
  ),
  LastUpdatedDateTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the update was last modified",
    }),
  ),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({ description: "The reason for update failure" }),
  ),
}).annotate({
  description: "Information about the latest recommender update",
  identifier: "RecommenderUpdate",
});

const TrainingMetrics = Schema.Struct({
  Time: Schema.optionalKey(
    Schema.String.annotate({
      description: "Timestamp of the training metrics",
    }),
  ),
  Metrics: Schema.optionalKey(
    Schema.Struct({
      hit: Schema.optionalKey(Schema.Finite),
      coverage: Schema.optionalKey(Schema.Finite),
      recall: Schema.optionalKey(Schema.Finite),
      popularity: Schema.optionalKey(Schema.Finite),
      freshness: Schema.optionalKey(Schema.Finite),
      similarity: Schema.optionalKey(Schema.Finite),
    }).annotate({ description: "Training metrics by type" }),
  ),
}).annotate({ identifier: "TrainingMetrics" });

export type AWSRecommenderProps = typeof AWSRecommenderPropsSchema.Type;

export const AWSRecommenderResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "customerprofiles",
    resource: "recommender",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainName"],
        ["RecommenderName"],
        ["RecommenderRecipeName"],
      ],
    },
    primaryIdentifier: [
      "/properties/DomainName",
      "/properties/RecommenderName",
    ],
  },
);

export const AWSRecommenderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRecommenderResourceSchema,
);

export type AWSRecommenderOutputs = typeof AWSRecommenderOutputsSchema.Type;

export const AWSRecommenderOutputsSchema = Schema.Struct({
  RecommenderArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the recommender.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_3,
    ),
  ),
  Status: Schema.optionalKey(RecommenderStatus),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the recommender was created.",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the recommender was last updated.",
    }),
  ),
  FailureReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reason for recommender failure.",
    }),
  ),
  LatestRecommenderUpdate: Schema.optionalKey(RecommenderUpdate),
  TrainingMetrics: Schema.optionalKey(
    Schema.Array(TrainingMetrics).check(Schema.isMaxLength(5)),
  ),
  DomainName: DomainName,
  RecommenderName: RecommenderName,
});

export type AWSRecommenderRequest = typeof AWSRecommenderRequestSchema.Type;

export const AWSRecommenderRequestSchema = ResourceInputProperties;

/**
 * The AWSRecommenderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRecommenderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("recommender"),
});

/**
 * The AWSRecommenderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRecommenderResource<
  Props = AWSRecommenderProps,
> extends ResourceDeclaration<
  typeof AWSRecommenderResourceTypeSchema.Type,
  Props
> {
  /**
   * The RecommenderArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecommenderArn() {
    return this.readOutput(
      "RecommenderArn",
      Schema.requiredKey(AWSRecommenderOutputsSchema.fields.RecommenderArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSRecommenderOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSRecommenderOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSRecommenderOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The FailureReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FailureReason() {
    return this.readOutput(
      "FailureReason",
      Schema.requiredKey(AWSRecommenderOutputsSchema.fields.FailureReason),
    );
  }
  /**
   * The LatestRecommenderUpdate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestRecommenderUpdate() {
    return this.readOutput(
      "LatestRecommenderUpdate",
      Schema.requiredKey(
        AWSRecommenderOutputsSchema.fields.LatestRecommenderUpdate,
      ),
    );
  }
  /**
   * The TrainingMetrics getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrainingMetrics() {
    return this.readOutput(
      "TrainingMetrics",
      Schema.requiredKey(AWSRecommenderOutputsSchema.fields.TrainingMetrics),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSRecommenderOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The RecommenderName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RecommenderName() {
    return this.readOutput(
      "RecommenderName",
      AWSRecommenderOutputsSchema.fields.RecommenderName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRecommenderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRecommenderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRecommenderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRecommenderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRecommenderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRecommenderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRecommenderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRecommenderResource(fields);
}

/**
 * The AWSRecommender function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRecommender = Effect.fn("AWSRecommender")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRecommenderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRecommenderPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRecommenderResourceTypeSchema,
    {
      propsSchema: AWSRecommenderPropsSchema,
      requestSchema: AWSRecommenderRequestSchema,
      outputsSchema: AWSRecommenderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRecommenderResource = createAWSRecommenderDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
