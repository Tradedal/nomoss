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
  new globalThis.RegExp("^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2})$", "u"),
);

const HandOffTime = Schema.String.annotate({
  description:
    "Details about when an on-call rotation shift begins or ends. Time of the day in format HH:MM",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$",
    identifier: "HandOffTime",
  }),
);

const MonthlySetting = Schema.Struct({
  DayOfMonth: Schema.Number.annotate({
    description:
      "The day of the month when monthly recurring on-call rotations begin.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(31),
  ),
  HandOffTime: HandOffTime,
}).annotate({
  description:
    "DayOfWeek for Month and HandOff Time for Monthly Recurring Rotation.",
  identifier: "MonthlySetting",
});

const DayOfWeek = Schema.Literals([
  "MON",
  "TUE",
  "WED",
  "THU",
  "FRI",
  "SAT",
  "SUN",
]).annotate({
  description:
    "The day of the week when weekly recurring on-call shift rotations begin. ",
  identifier: "DayOfWeek",
});

const WeeklySetting = Schema.Struct({
  DayOfWeek: DayOfWeek,
  HandOffTime: HandOffTime,
}).annotate({
  description:
    "DayOfWeek for Rotation and HandOff Time for Weekly Recurring Rotation.",
  identifier: "WeeklySetting",
});

const CoverageTime = Schema.Struct({
  StartTime: HandOffTime,
  EndTime: HandOffTime,
}).annotate({
  description: "StartTime and EndTime for the Shift",
  identifier: "CoverageTime",
});

const ShiftCoverage = Schema.Struct({
  DayOfWeek: DayOfWeek,
  CoverageTimes: Schema.Array(CoverageTime).annotate({
    description: "Information about when an on-call shift begins and ends.",
  }),
}).annotate({
  description:
    "Information about the days of the week included in on-call rotation coverage.",
  identifier: "ShiftCoverage",
});

const RecurrenceSettings = Schema.Union(
  [
    Schema.Struct({
      MonthlySettings: Schema.optionalKey(
        Schema.Array(MonthlySetting).annotate({
          description:
            "Information about on-call rotations that recur monthly.",
        }),
      ),
      WeeklySettings: Schema.Array(WeeklySetting).annotate({
        description: "Information about on-call rotations that recur weekly.",
      }),
      DailySettings: Schema.optionalKey(
        Schema.Array(HandOffTime).annotate({
          description: "Information about on-call rotations that recur daily.",
        }),
      ),
      NumberOfOnCalls: Schema.Number.annotate({
        description: "Number of Oncalls per shift.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      RecurrenceMultiplier: Schema.Number.annotate({
        description:
          "The number of days, weeks, or months a single rotation lasts.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
      ShiftCoverages: Schema.optionalKey(
        Schema.Array(ShiftCoverage).annotate({
          description:
            "Information about the days of the week included in on-call rotation coverage.",
        }),
      ),
    }).annotate({
      description:
        "Information about when an on-call rotation is in effect and how long the rotation period lasts.",
    }),
    Schema.Struct({
      MonthlySettings: Schema.Array(MonthlySetting).annotate({
        description: "Information about on-call rotations that recur monthly.",
      }),
      WeeklySettings: Schema.optionalKey(
        Schema.Array(WeeklySetting).annotate({
          description: "Information about on-call rotations that recur weekly.",
        }),
      ),
      DailySettings: Schema.optionalKey(
        Schema.Array(HandOffTime).annotate({
          description: "Information about on-call rotations that recur daily.",
        }),
      ),
      NumberOfOnCalls: Schema.Number.annotate({
        description: "Number of Oncalls per shift.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      RecurrenceMultiplier: Schema.Number.annotate({
        description:
          "The number of days, weeks, or months a single rotation lasts.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
      ShiftCoverages: Schema.optionalKey(
        Schema.Array(ShiftCoverage).annotate({
          description:
            "Information about the days of the week included in on-call rotation coverage.",
        }),
      ),
    }).annotate({
      description:
        "Information about when an on-call rotation is in effect and how long the rotation period lasts.",
    }),
    Schema.Struct({
      MonthlySettings: Schema.optionalKey(
        Schema.Array(MonthlySetting).annotate({
          description:
            "Information about on-call rotations that recur monthly.",
        }),
      ),
      WeeklySettings: Schema.optionalKey(
        Schema.Array(WeeklySetting).annotate({
          description: "Information about on-call rotations that recur weekly.",
        }),
      ),
      DailySettings: Schema.Array(HandOffTime).annotate({
        description: "Information about on-call rotations that recur daily.",
      }),
      NumberOfOnCalls: Schema.Number.annotate({
        description: "Number of Oncalls per shift.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      RecurrenceMultiplier: Schema.Number.annotate({
        description:
          "The number of days, weeks, or months a single rotation lasts.",
      }).check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
      ShiftCoverages: Schema.optionalKey(
        Schema.Array(ShiftCoverage).annotate({
          description:
            "Information about the days of the week included in on-call rotation coverage.",
        }),
      ),
    }).annotate({
      description:
        "Information about when an on-call rotation is in effect and how long the rotation period lasts.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RecurrenceSettings" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the Rotation" }).check(
    resourcePattern_2,
  ),
  ContactIds: Schema.Array(Schema.String).annotate({
    description: "Members of the rotation",
  }),
  StartTime: Schema.String.annotate({
    description: "Start time of the first shift of Oncall Schedule",
  }).check(resourcePattern_3),
  TimeZoneId: Schema.String.annotate({
    description: "TimeZone Identifier for the Oncall Schedule",
  }),
  Recurrence: RecurrenceSettings,
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSRotationProps = typeof AWSRotationPropsSchema.Type;

export const AWSRotationResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ssmcontacts",
  resource: "rotation",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRotationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRotationResourceSchema,
);

export type AWSRotationOutputs = typeof AWSRotationOutputsSchema.Type;

export const AWSRotationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the rotation.",
    }),
  ),
});

export type AWSRotationRequest = typeof AWSRotationRequestSchema.Type;

export const AWSRotationRequestSchema = ResourceInputProperties;

/**
 * The AWSRotationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRotationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmcontacts"),
  resource: Schema.tag("rotation"),
});

/**
 * The AWSRotationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRotationResource<
  Props = AWSRotationProps,
> extends ResourceDeclaration<
  typeof AWSRotationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRotationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRotationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSRotationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRotationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRotationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRotationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRotationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRotationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRotationResource(fields);
}

/**
 * The AWSRotation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRotation = Effect.fn("AWSRotation")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRotationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRotationPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRotationResourceTypeSchema,
    {
      propsSchema: AWSRotationPropsSchema,
      requestSchema: AWSRotationRequestSchema,
      outputsSchema: AWSRotationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRotationResource = createAWSRotationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
