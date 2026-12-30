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
  new globalThis.RegExp("^(CANCELLED|COMPLETED)", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[-a-zA-Z0-9._]*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "([-a-zA-Z0-9._]*)|(arn:[^:]*:[^:]*:[^:]*:[^:]*:.*)",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\S]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "([-a-zA-Z0-9._]*)|(arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*)",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "([-a-zA-Z0-9._]*)|(arn:[^:]*:[^:]*:[^:]*:[^:]*:segment\\/[-a-zA-Z0-9._]*)",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*\\/experiment\\/[-a-zA-Z0-9._]*",
    "u",
  ),
);

const RunningStatusObject = Schema.Union(
  [
    Schema.Struct({
      Status: Schema.String.annotate({
        description: "Provide START or STOP action to apply on an experiment",
      }),
      AnalysisCompleteTime: Schema.String.annotate({
        description: "Provide the analysis Completion time for an experiment",
      }),
      Reason: Schema.optionalKey(
        Schema.String.annotate({
          description: "Reason is a required input for stopping the experiment",
        }),
      ),
      DesiredState: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Provide CANCELLED or COMPLETED desired state when stopping an experiment",
        }).check(resourcePattern_1),
      ),
    }),
    Schema.Struct({
      Status: Schema.String.annotate({
        description: "Provide START or STOP action to apply on an experiment",
      }),
      AnalysisCompleteTime: Schema.optionalKey(
        Schema.String.annotate({
          description: "Provide the analysis Completion time for an experiment",
        }),
      ),
      Reason: Schema.String.annotate({
        description: "Reason is a required input for stopping the experiment",
      }),
      DesiredState: Schema.String.annotate({
        description:
          "Provide CANCELLED or COMPLETED desired state when stopping an experiment",
      }).check(resourcePattern_1),
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "RunningStatusObject" });

const TreatmentObject = Schema.Struct({
  TreatmentName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  Description: Schema.optionalKey(Schema.String),
  Feature: Schema.String.check(resourcePattern_3),
  Variation: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
}).annotate({ identifier: "TreatmentObject" });

const MetricGoalObject = Schema.Struct({
  MetricName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_4,
  ),
  EntityIdKey: Schema.String.annotate({
    description: "The JSON path to reference the entity id in the event.",
  }),
  ValueKey: Schema.String.annotate({
    description:
      "The JSON path to reference the numerical metric value in the event.",
  }),
  EventPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Event patterns have the same structure as the events they match. Rules use event patterns to select events. An event pattern either matches an event or it doesn't.",
    }),
  ),
  UnitLabel: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_5,
    ),
  ),
  DesiredChange: Schema.Literals(["INCREASE", "DECREASE"]),
}).annotate({ identifier: "MetricGoalObject" });

const TreatmentToWeight = Schema.Struct({
  Treatment: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  SplitWeight: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100000),
  ),
}).annotate({ identifier: "TreatmentToWeight" });

const OnlineAbConfigObject = Schema.Struct({
  ControlTreatmentName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_2,
    ),
  ),
  TreatmentWeights: Schema.optionalKey(
    Schema.Array(TreatmentToWeight).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "OnlineAbConfigObject" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_2,
  ),
  Project: Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_7),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(160)),
  ),
  RunningStatus: Schema.optionalKey(RunningStatusObject),
  RandomizationSalt: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(127), resourcePattern_5),
  ),
  Treatments: Schema.Array(TreatmentObject).check(
    Schema.isMinLength(2),
    Schema.isMaxLength(5),
    Schema.isUnique(),
  ),
  MetricGoals: Schema.Array(MetricGoalObject).check(
    Schema.isMinLength(1),
    Schema.isMaxLength(3),
    Schema.isUnique(),
  ),
  SamplingRate: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100000),
    ),
  ),
  OnlineAbConfig: OnlineAbConfigObject,
  Segment: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_8),
  ),
  RemoveSegment: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSExperimentProps = typeof AWSExperimentPropsSchema.Type;

export const AWSExperimentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "evidently",
  resource: "experiment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Project"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSExperimentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSExperimentResourceSchema,
);

export type AWSExperimentOutputs = typeof AWSExperimentOutputsSchema.Type;

export const AWSExperimentOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_9)),
});

export type AWSExperimentRequest = typeof AWSExperimentRequestSchema.Type;

export const AWSExperimentRequestSchema = ResourceInputProperties;

/**
 * The AWSExperimentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSExperimentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("evidently"),
  resource: Schema.tag("experiment"),
});

/**
 * The AWSExperimentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSExperimentResource<
  Props = AWSExperimentProps,
> extends ResourceDeclaration<
  typeof AWSExperimentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSExperimentOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSExperimentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSExperimentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSExperimentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSExperimentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSExperimentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSExperimentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSExperimentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSExperimentResource(fields);
}

/**
 * The AWSExperiment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSExperiment = Effect.fn("AWSExperiment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSExperimentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSExperimentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSExperimentResourceTypeSchema,
    {
      propsSchema: AWSExperimentPropsSchema,
      requestSchema: AWSExperimentRequestSchema,
      outputsSchema: AWSExperimentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSExperimentResource = createAWSExperimentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
