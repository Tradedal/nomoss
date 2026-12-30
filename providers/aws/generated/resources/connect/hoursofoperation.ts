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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^\\d{4}-\\d{2}-\\d{2}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[-a-zA-Z0-9]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/operating-hours\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const HoursOfOperationTimeSlice = Schema.Struct({
  Hours: Schema.Number.annotate({ description: "The hours." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(23),
  ),
  Minutes: Schema.Number.annotate({ description: "The minutes." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(59),
  ),
}).annotate({
  description: "The start time or end time for an hours of operation.",
  identifier: "HoursOfOperationTimeSlice",
});

const HoursOfOperationConfig = Schema.Struct({
  Day: Schema.Literals([
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ]).annotate({
    description: "The day that the hours of operation applies to.",
  }),
  StartTime: HoursOfOperationTimeSlice,
  EndTime: HoursOfOperationTimeSlice,
}).annotate({
  description: "Contains information about the hours of operation.",
  identifier: "HoursOfOperationConfig",
});

const ResourceInputItems = Schema.Array(HoursOfOperationConfig)
  .annotate({
    description:
      "Configuration information for the hours of operation: day, start time, and end time.",
  })
  .check(Schema.isMaxLength(100), Schema.isUnique());

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const OverrideName = Schema.String.annotate({
  description: "The name of the hours of operation override.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(127).annotate({
    expected: "a string with at most 127 code points",
    identifier: "OverrideName",
  }),
);

const OverrideDescription = Schema.String.annotate({
  description: "The description of the hours of operation override.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(250).annotate({
    expected: "a string with at most 250 code points",
    identifier: "OverrideDescription",
  }),
);

const EffectiveFrom = Schema.String.annotate({
  description:
    "The date from which the hours of operation override would be effective.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^\\d{4}-\\d{2}-\\d{2}$",
    identifier: "EffectiveFrom",
  }),
);

const EffectiveTill = Schema.String.annotate({
  description:
    "The date till which the hours of operation override would be effective.",
}).check(
  resourcePattern_2.annotate({
    expected: "a string matching the RegExp ^\\d{4}-\\d{2}-\\d{2}$",
    identifier: "EffectiveTill",
  }),
);

const OverrideTimeSlice = Schema.Struct({
  Hours: Schema.Number.annotate({ description: "The hours." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(23),
  ),
  Minutes: Schema.Number.annotate({ description: "The minutes." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(59),
  ),
}).annotate({
  description:
    "The start time or end time for an an hours of operation override.",
  identifier: "OverrideTimeSlice",
});

const HoursOfOperationOverrideConfig = Schema.Struct({
  Day: Schema.Literals([
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ]).annotate({
    description: "The day that the hours of operation override applies to.",
  }),
  StartTime: OverrideTimeSlice,
  EndTime: OverrideTimeSlice,
}).annotate({
  description: "Contains information about the hours of operation override.",
  identifier: "HoursOfOperationOverrideConfig",
});

const OverrideConfig = Schema.Array(HoursOfOperationOverrideConfig)
  .annotate({
    description:
      "Configuration information for the hours of operation override: day, start time, and end time.",
  })
  .check(
    Schema.isMaxLength(100),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "OverrideConfig",
    }),
  );

const HoursOfOperationOverrideId = Schema.String.annotate({
  description: "The Resource Identifier for the hours of operation override.",
}).check(
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^[-a-zA-Z0-9]*$",
    identifier: "HoursOfOperationOverrideId",
  }),
);

const RecurrenceFrequency = Schema.Literals([
  "WEEKLY",
  "MONTHLY",
  "YEARLY",
]).annotate({
  description: "The frequency of recurrence for hours of operation overrides.",
  identifier: "RecurrenceFrequency",
});

const MonthList = Schema.Array(
  Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(12),
  ),
).annotate({
  description: "List of months (1-12) for recurrence pattern.",
  identifier: "MonthList",
});

const MonthDayList = Schema.Array(
  Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(-1),
    Schema.isLessThanOrEqualTo(31),
  ),
).annotate({
  description: "List of month days (-1 to 31) for recurrence pattern.",
  identifier: "MonthDayList",
});

const RecurrencePattern = Schema.Struct({
  Frequency: Schema.optionalKey(RecurrenceFrequency),
  Interval: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(6),
    ),
  ),
  ByMonth: Schema.optionalKey(MonthList),
  ByMonthDay: Schema.optionalKey(MonthDayList),
  ByWeekdayOccurrence: Schema.optionalKey(
    Schema.Array(
      Schema.Int.check(
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(4),
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(1)),
  ),
}).annotate({
  description: "Pattern for recurring hours of operation overrides.",
  identifier: "RecurrencePattern",
});

const RecurrenceConfig = Schema.Struct({
  RecurrencePattern: RecurrencePattern,
}).annotate({
  description: "Configuration for recurring hours of operation overrides.",
  identifier: "RecurrenceConfig",
});

const OverrideType = Schema.Literals(["STANDARD", "OPEN", "CLOSED"]).annotate({
  description: "The type of hours of operation override.",
  identifier: "OverrideType",
});

const HoursOfOperationOverride = Schema.Struct({
  OverrideName: OverrideName,
  OverrideDescription: Schema.optionalKey(OverrideDescription),
  EffectiveFrom: EffectiveFrom,
  EffectiveTill: EffectiveTill,
  OverrideConfig: OverrideConfig,
  HoursOfOperationOverrideId: Schema.optionalKey(HoursOfOperationOverrideId),
  RecurrenceConfig: Schema.optionalKey(RecurrenceConfig),
  OverrideType: Schema.optionalKey(OverrideType),
}).annotate({
  description: "Overrides attached to the hours of operation.",
  identifier: "HoursOfOperationOverride",
});

const ResourceInputItems_2 = Schema.Array(HoursOfOperationOverride)
  .annotate({
    description:
      "One or more hours of operation overrides assigned to an hour of operation.",
  })
  .check(Schema.isMaxLength(50));

const HoursOfOperationsIdentifier = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the hours of operation.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  ),
  Id: Schema.String.annotate({
    description: "The identifier for the hours of operation.",
  }),
}).annotate({
  description: "Identifier for hours of operation.",
  identifier: "HoursOfOperationsIdentifier",
});

const ResourceInputItems_3 = Schema.Array(HoursOfOperationsIdentifier).annotate(
  { description: "List of child hours of operations." },
);

const ResourceInputItems_4 = Schema.Array(HoursOfOperationsIdentifier).annotate(
  { description: "List of parent hours of operations." },
);

export type AWSHoursOfOperationProps =
  typeof AWSHoursOfOperationPropsSchema.Type;

export const AWSHoursOfOperationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "hoursofoperation",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/HoursOfOperationArn"],
  });

export const AWSHoursOfOperationPropsSchema = annotateResourceSchema(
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
      }).check(resourcePattern_4),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the hours of operation.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the hours of operation.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
    ),
    TimeZone: Schema.String.annotate({
      description: "The time zone of the hours of operation.",
    }),
    Config: ResourceInputItems,
    Tags: Schema.optionalKey(ResourceInputItems_1),
    HoursOfOperationOverrides: Schema.optionalKey(ResourceInputItems_2),
    ChildHoursOfOperations: Schema.optionalKey(ResourceInputItems_3),
    ParentHoursOfOperations: Schema.optionalKey(ResourceInputItems_4),
  }),
  AWSHoursOfOperationResourceSchema,
);

export type AWSHoursOfOperationOutputs =
  typeof AWSHoursOfOperationOutputsSchema.Type;

export const AWSHoursOfOperationOutputsSchema = Schema.Struct({
  HoursOfOperationArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the hours of operation.",
    }).check(resourcePattern_5),
  ),
});

export type AWSHoursOfOperationRequest =
  typeof AWSHoursOfOperationRequestSchema.Type;

export const AWSHoursOfOperationRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_4),
  Name: Schema.String.annotate({
    description: "The name of the hours of operation.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the hours of operation.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
  ),
  TimeZone: Schema.String.annotate({
    description: "The time zone of the hours of operation.",
  }),
  Config: ResourceInputItems,
  Tags: Schema.optionalKey(ResourceInputItems_1),
  HoursOfOperationOverrides: Schema.optionalKey(ResourceInputItems_2),
  ChildHoursOfOperations: Schema.optionalKey(ResourceInputItems_3),
  ParentHoursOfOperations: Schema.optionalKey(ResourceInputItems_4),
});

/**
 * The AWSHoursOfOperationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHoursOfOperationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("hoursofoperation"),
});

/**
 * The AWSHoursOfOperationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHoursOfOperationResource<
  Props = AWSHoursOfOperationProps,
> extends ResourceDeclaration<
  typeof AWSHoursOfOperationResourceTypeSchema.Type,
  Props
> {
  /**
   * The HoursOfOperationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HoursOfOperationArn() {
    return this.readOutput(
      "HoursOfOperationArn",
      Schema.requiredKey(
        AWSHoursOfOperationOutputsSchema.fields.HoursOfOperationArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHoursOfOperationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSHoursOfOperationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHoursOfOperationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHoursOfOperationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSHoursOfOperationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHoursOfOperationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHoursOfOperationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHoursOfOperationResource(fields);
}

/**
 * The AWSHoursOfOperation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHoursOfOperation = Effect.fn("AWSHoursOfOperation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSHoursOfOperationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSHoursOfOperationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSHoursOfOperationResourceTypeSchema,
      {
        propsSchema: AWSHoursOfOperationPropsSchema,
        requestSchema: AWSHoursOfOperationRequestSchema,
        outputsSchema: AWSHoursOfOperationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSHoursOfOperationResource =
      createAWSHoursOfOperationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
