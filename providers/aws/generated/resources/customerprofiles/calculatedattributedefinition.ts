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
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-\\s]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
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

const CalculatedAttributeName = Schema.String.annotate({
  description: "The unique name of the calculated attribute.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_][a-zA-Z_0-9-]*$",
    identifier: "CalculatedAttributeName",
  }),
);

const DisplayName = Schema.String.annotate({
  description: "The display name of the calculated attribute.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z_][a-zA-Z_0-9-\\s]*$",
    identifier: "DisplayName",
  }),
);

const Description = Schema.String.annotate({
  description: "The description of the calculated attribute.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(1000).annotate({
    expected: "a string with at most 1000 code points",
    identifier: "Description",
  }),
);

const AttributeName = Schema.String.annotate({
  description: "The name of an attribute defined in a profile object type.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(64),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_.-]+$",
    identifier: "AttributeName",
  }),
);

const AttributeItem = Schema.Struct({ Name: AttributeName }).annotate({
  description:
    "The details of a single attribute item specified in the mathematical expression.",
  identifier: "AttributeItem",
});

const AttributeList = Schema.Array(AttributeItem)
  .annotate({
    description:
      "A list of attribute items specified in the mathematical expression.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(2),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "AttributeList",
    }),
  );

const Expression = Schema.String.annotate({
  description:
    'Mathematical expression that is performed on attribute items provided in the attribute list. Each element in the expression should follow the structure of "{ObjectTypeName.AttributeName}".',
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "Expression",
  }),
);

const AttributeDetails = Schema.Struct({
  Attributes: AttributeList,
  Expression: Expression,
}).annotate({
  description:
    "Mathematical expression and a list of attribute items specified in that expression.",
  identifier: "AttributeDetails",
});

const RangeValue = Schema.Number.annotate({
  description: "The amount of time of the specified unit.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(2147483647).annotate({
    expected: "a value less than or equal to 2147483647",
    identifier: "RangeValue",
  }),
);

const RangeUnit = Schema.Literal("DAYS").annotate({
  description: "The unit of time.",
  identifier: "RangeUnit",
});

const ValueRange = Schema.Struct({
  Start: Schema.Number.annotate({
    description:
      "The starting point for this range. Positive numbers indicate how many days in the past data should be included, and negative numbers indicate how many days in the future.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-2147483648),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
  End: Schema.Number.annotate({
    description:
      "The ending point for this range. Positive numbers indicate how many days in the past data should be included, and negative numbers indicate how many days in the future.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-2147483648),
    Schema.isLessThanOrEqualTo(2147483647),
  ),
}).annotate({
  description:
    "A structure specifying the endpoints of the relative time period over which data is included in the aggregation.",
  identifier: "ValueRange",
});

const Range = Schema.Struct({
  Value: Schema.optionalKey(RangeValue),
  Unit: RangeUnit,
  ValueRange: Schema.optionalKey(ValueRange),
  TimestampSource: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An expression specifying the field in your JSON object from which the date should be parsed. The expression should follow the structure of \\"{ObjectTypeName.<Location of timestamp field in JSON pointer format>}\\". E.g. if your object type is MyType and source JSON is {"generatedAt": {"timestamp": "1737587945945"}}, then TimestampSource should be "{MyType.generatedAt.timestamp}".',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  TimestampFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The format the timestamp field in your JSON object is specified. This value should be one of EPOCHMILLI or ISO_8601. E.g. if your object type is MyType and source JSON is {"generatedAt": {"timestamp": "2001-07-04T12:08:56.235Z"}}, then TimestampFormat should be "ISO_8601".',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description:
    "The relative time period over which data is included in the aggregation.",
  identifier: "Range",
});

const ObjectCount = Schema.Number.annotate({
  description:
    "The number of profile objects used for the calculated attribute.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(300).annotate({
    expected: "a value less than or equal to 300",
    identifier: "ObjectCount",
  }),
);

const ThresholdValue = Schema.String.annotate({
  description: "The value of the threshold.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "ThresholdValue",
  }),
);

const ThresholdOperator = Schema.Literals([
  "EQUAL_TO",
  "GREATER_THAN",
  "LESS_THAN",
  "NOT_EQUAL_TO",
]).annotate({
  description: "The operator of the threshold.",
  identifier: "ThresholdOperator",
});

const Threshold = Schema.Struct({
  Value: ThresholdValue,
  Operator: ThresholdOperator,
}).annotate({
  description: "The threshold for the calculated attribute.",
  identifier: "Threshold",
});

const Conditions = Schema.Struct({
  Range: Schema.optionalKey(Range),
  ObjectCount: Schema.optionalKey(ObjectCount),
  Threshold: Schema.optionalKey(Threshold),
}).annotate({
  description:
    "The conditions including range, object count, and threshold for the calculated attribute.",
  identifier: "Conditions",
});

const Statistic = Schema.Literals([
  "FIRST_OCCURRENCE",
  "LAST_OCCURRENCE",
  "COUNT",
  "SUM",
  "MINIMUM",
  "MAXIMUM",
  "AVERAGE",
  "MAX_OCCURRENCE",
]).annotate({
  description:
    "The aggregation operation to perform for the calculated attribute.",
  identifier: "Statistic",
});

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
  CalculatedAttributeName: CalculatedAttributeName,
  DisplayName: Schema.optionalKey(DisplayName),
  Description: Schema.optionalKey(Description),
  AttributeDetails: AttributeDetails,
  Conditions: Schema.optionalKey(Conditions),
  Statistic: Statistic,
  UseHistoricalData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to use historical data for the calculated attribute.",
    }),
  ),
  Tags: Schema.optionalKey(Tags),
});

const Readiness = Schema.Struct({
  ProgressPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The progress percentage for including historical data in your calculated attribute.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Any information pertaining to the status of the calculated attribute if required.",
    }),
  ),
}).annotate({
  description: "The readiness status of the calculated attribute.",
  identifier: "Readiness",
});

export type AWSCalculatedAttributeDefinitionProps =
  typeof AWSCalculatedAttributeDefinitionPropsSchema.Type;

export const AWSCalculatedAttributeDefinitionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "customerprofiles",
    resource: "calculatedattributedefinition",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["DomainName"],
        ["CalculatedAttributeName"],
        ["UseHistoricalData"],
        ["Conditions", "Range", "TimestampSource"],
        ["Conditions", "Range", "TimestampFormat"],
      ],
    },
    primaryIdentifier: [
      "/properties/DomainName",
      "/properties/CalculatedAttributeName",
    ],
  });

export const AWSCalculatedAttributeDefinitionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSCalculatedAttributeDefinitionResourceSchema,
  );

export type AWSCalculatedAttributeDefinitionOutputs =
  typeof AWSCalculatedAttributeDefinitionOutputsSchema.Type;

export const AWSCalculatedAttributeDefinitionOutputsSchema = Schema.Struct({
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when the calculated attribute definition was created.",
    }),
  ),
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp of when the calculated attribute definition was most recently edited.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals([
      "IN_PROGRESS",
      "PREPARING",
      "COMPLETED",
      "FAILED",
    ]).annotate({
      description: "The status of the calculated attribute definition.",
    }),
  ),
  Readiness: Schema.optionalKey(Readiness),
  DomainName: DomainName,
  CalculatedAttributeName: CalculatedAttributeName,
});

export type AWSCalculatedAttributeDefinitionRequest =
  typeof AWSCalculatedAttributeDefinitionRequestSchema.Type;

export const AWSCalculatedAttributeDefinitionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCalculatedAttributeDefinitionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCalculatedAttributeDefinitionResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("customerprofiles"),
    resource: Schema.tag("calculatedattributedefinition"),
  },
);

/**
 * The AWSCalculatedAttributeDefinitionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCalculatedAttributeDefinitionResource<
  Props = AWSCalculatedAttributeDefinitionProps,
> extends ResourceDeclaration<
  typeof AWSCalculatedAttributeDefinitionResourceTypeSchema.Type,
  Props
> {
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSCalculatedAttributeDefinitionOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(
        AWSCalculatedAttributeDefinitionOutputsSchema.fields.LastUpdatedAt,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSCalculatedAttributeDefinitionOutputsSchema.fields.Status,
      ),
    );
  }
  /**
   * The Readiness getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Readiness() {
    return this.readOutput(
      "Readiness",
      Schema.requiredKey(
        AWSCalculatedAttributeDefinitionOutputsSchema.fields.Readiness,
      ),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSCalculatedAttributeDefinitionOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The CalculatedAttributeName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CalculatedAttributeName() {
    return this.readOutput(
      "CalculatedAttributeName",
      AWSCalculatedAttributeDefinitionOutputsSchema.fields
        .CalculatedAttributeName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCalculatedAttributeDefinitionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCalculatedAttributeDefinitionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCalculatedAttributeDefinitionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCalculatedAttributeDefinitionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCalculatedAttributeDefinitionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCalculatedAttributeDefinitionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCalculatedAttributeDefinitionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCalculatedAttributeDefinitionResource(fields);
}

/**
 * The AWSCalculatedAttributeDefinition function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCalculatedAttributeDefinition = Effect.fn(
  "AWSCalculatedAttributeDefinition",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCalculatedAttributeDefinitionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCalculatedAttributeDefinitionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCalculatedAttributeDefinitionResourceTypeSchema,
    {
      propsSchema: AWSCalculatedAttributeDefinitionPropsSchema,
      requestSchema: AWSCalculatedAttributeDefinitionRequestSchema,
      outputsSchema: AWSCalculatedAttributeDefinitionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCalculatedAttributeDefinitionResource =
    createAWSCalculatedAttributeDefinitionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
