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
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u"),
);

const DomainName = Schema.String.annotate({
  description: "The unique name of the domain.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "DomainName",
  }),
);

const EventTriggerName = Schema.String.annotate({
  description: "The unique name of the event trigger.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "EventTriggerName",
  }),
);

const ObjectTypeName = Schema.String.annotate({
  description: "The unique name of the object type.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_][a-zA-Z_0-9-]*$",
    identifier: "ObjectTypeName",
  }),
);

const Description = Schema.String.annotate({
  description: "The description of the event trigger.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const ObjectAttribute = Schema.Struct({
  Source: Schema.optionalKey(
    Schema.String.annotate({
      description: "An attribute contained within a source object.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  FieldName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A field defined within an object type.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_3,
    ),
  ),
  ComparisonOperator: Schema.Literals([
    "INCLUSIVE",
    "EXCLUSIVE",
    "CONTAINS",
    "BEGINS_WITH",
    "ENDS_WITH",
    "GREATER_THAN",
    "LESS_THAN",
    "GREATER_THAN_OR_EQUAL",
    "LESS_THAN_OR_EQUAL",
    "EQUAL",
    "BEFORE",
    "AFTER",
    "ON",
    "BETWEEN",
    "NOT_BETWEEN",
  ]).annotate({
    description:
      "The operator used to compare an attribute against a list of values.",
  }),
  Values: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  )
    .annotate({
      description: "A list of attribute values used for comparison.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({
  description:
    "The criteria that a specific object attribute must meet to trigger the destination.",
  identifier: "ObjectAttribute",
});

const ObjectAttributes = Schema.Array(ObjectAttribute)
  .annotate({ description: "A list of object attributes to be evaluated." })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "ObjectAttributes",
    }),
  );

const EventTriggerDimension = Schema.Struct({
  ObjectAttributes: ObjectAttributes,
}).annotate({
  description: "A specific event dimension to be assessed.",
  identifier: "EventTriggerDimension",
});

const EventTriggerDimensions = Schema.Array(EventTriggerDimension)
  .annotate({
    description: "A list of dimensions to be evaluated for the event.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(10).annotate({
      expected: "a value with a length of at most 10",
      identifier: "EventTriggerDimensions",
    }),
  );

const EventTriggerLogicalOperator = Schema.Literals([
  "ANY",
  "ALL",
  "NONE",
]).annotate({
  description: "The operator used to combine multiple dimensions.",
  identifier: "EventTriggerLogicalOperator",
});

const EventTriggerCondition = Schema.Struct({
  EventTriggerDimensions: EventTriggerDimensions,
  LogicalOperator: EventTriggerLogicalOperator,
}).annotate({
  description:
    "Specifies the circumstances under which the event should trigger the destination.",
  identifier: "EventTriggerCondition",
});

const EventTriggerConditions = Schema.Array(EventTriggerCondition)
  .annotate({
    description:
      "A list of conditions that determine when an event should trigger the destination.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(5).annotate({
      expected: "a value with a length of at most 5",
      identifier: "EventTriggerConditions",
    }),
  );

const EventExpiration = Schema.Number.annotate({
  description:
    "Specifies that an event will only trigger the destination if it is processed within a certain latency period.",
  format: "int64",
}).check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "EventExpiration",
  }),
);

const Period = Schema.Struct({
  Unit: Schema.Literals([
    "MINUTES",
    "HOURS",
    "DAYS",
    "WEEKS",
    "MONTHS",
  ]).annotate({ description: "The unit of time." }),
  Value: Schema.Number.annotate({
    description: "The amount of time of the specified unit.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(60),
  ),
  MaxInvocationsPerProfile: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum allowed number of destination invocations per profile.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  Unlimited: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If set to true, there is no limit on the number of destination invocations per profile. The default is false.",
    }),
  ),
}).annotate({
  description:
    "Defines a limit and the time period during which it is enforced.",
  identifier: "Period",
});

const Periods = Schema.Array(Period)
  .annotate({
    description: "A list of time periods during which the limits apply.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(4).annotate({
      expected: "a value with a length of at most 4",
      identifier: "Periods",
    }),
  );

const EventTriggerLimits = Schema.Struct({
  EventExpiration: Schema.optionalKey(EventExpiration),
  Periods: Schema.optionalKey(Periods),
}).annotate({
  description:
    "Defines limits controlling whether an event triggers the destination, based on ingestion latency and the number of invocations per profile over specific time periods.",
  identifier: "EventTriggerLimits",
});

const SegmentFilter = Schema.String.annotate({
  description:
    "The destination is triggered only for profiles that meet the criteria of a segment definition.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_-]+$",
    identifier: "SegmentFilter",
  }),
);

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

const Tags = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(
    Schema.isMinLength(0),
    Schema.isMaxLength(50),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Tags",
    }),
  );

const ResourceInputProperties = Schema.Struct({
  DomainName: DomainName,
  EventTriggerName: EventTriggerName,
  ObjectTypeName: ObjectTypeName,
  Description: Schema.optionalKey(Description),
  EventTriggerConditions: EventTriggerConditions,
  EventTriggerLimits: Schema.optionalKey(EventTriggerLimits),
  SegmentFilter: Schema.optionalKey(SegmentFilter),
  Tags: Schema.optionalKey(Tags),
});

export type AWSEventTriggerProps = typeof AWSEventTriggerPropsSchema.Type;

export const AWSEventTriggerResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "customerprofiles",
    resource: "eventtrigger",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["EventTriggerName"]],
    },
    primaryIdentifier: [
      "/properties/DomainName",
      "/properties/EventTriggerName",
    ],
  });

export const AWSEventTriggerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEventTriggerResourceSchema,
);

export type AWSEventTriggerOutputs = typeof AWSEventTriggerOutputsSchema.Type;

export const AWSEventTriggerOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp of when the event trigger was created.",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when the event trigger was most recently updated.",
    }),
  ),
  DomainName: DomainName,
  EventTriggerName: EventTriggerName,
});

export type AWSEventTriggerRequest = typeof AWSEventTriggerRequestSchema.Type;

export const AWSEventTriggerRequestSchema = ResourceInputProperties;

/**
 * The AWSEventTriggerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEventTriggerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("eventtrigger"),
});

/**
 * The AWSEventTriggerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEventTriggerResource<
  Props = AWSEventTriggerProps,
> extends ResourceDeclaration<
  typeof AWSEventTriggerResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSEventTriggerOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSEventTriggerOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSEventTriggerOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The EventTriggerName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EventTriggerName() {
    return this.readOutput(
      "EventTriggerName",
      AWSEventTriggerOutputsSchema.fields.EventTriggerName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEventTriggerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEventTriggerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEventTriggerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEventTriggerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEventTriggerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEventTriggerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEventTriggerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEventTriggerResource(fields);
}

/**
 * The AWSEventTrigger function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEventTrigger = Effect.fn("AWSEventTrigger")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEventTriggerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEventTriggerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEventTriggerResourceTypeSchema,
    {
      propsSchema: AWSEventTriggerPropsSchema,
      requestSchema: AWSEventTriggerRequestSchema,
      outputsSchema: AWSEventTriggerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEventTriggerResource = createAWSEventTriggerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
