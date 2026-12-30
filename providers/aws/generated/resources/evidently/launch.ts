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
  new globalThis.RegExp("[-a-zA-Z0-9._]*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "([-a-zA-Z0-9._]*)|(arn:[^:]*:[^:]*:[^:]*:[^:]*:segment\\/[-a-zA-Z0-9._]*)",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\S]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "([-a-zA-Z0-9._]*)|(arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*)",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:[^:]*:[^:]*:[^:]*:[^:]*:project\\/[-a-zA-Z0-9._]*\\/launch\\/[-a-zA-Z0-9._]*",
    "u",
  ),
);

const GroupToWeight = Schema.Struct({
  GroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
  SplitWeight: Schema.Int,
}).annotate({ identifier: "GroupToWeight" });

const SegmentOverride = Schema.Struct({
  Segment: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
  EvaluationOrder: Schema.Int,
  Weights: Schema.Array(GroupToWeight).check(Schema.isUnique()),
}).annotate({ identifier: "SegmentOverride" });

const StepConfig = Schema.Struct({
  StartTime: Schema.String,
  GroupWeights: Schema.Array(GroupToWeight).check(Schema.isUnique()),
  SegmentOverrides: Schema.optionalKey(
    Schema.Array(SegmentOverride).check(Schema.isUnique()),
  ),
}).annotate({ identifier: "StepConfig" });

const ResourceInputItems = Schema.Array(StepConfig).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(6),
  Schema.isUnique(),
);

const LaunchGroupObject = Schema.Struct({
  GroupName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(160)),
  ),
  Feature: Schema.String,
  Variation: Schema.String,
}).annotate({ identifier: "LaunchGroupObject" });

const ResourceInputItems_1 = Schema.Array(LaunchGroupObject).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(5),
  Schema.isUnique(),
);

const MetricDefinitionObject = Schema.Struct({
  MetricName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_3,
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
      resourcePattern_4,
    ),
  ),
}).annotate({ identifier: "MetricDefinitionObject" });

const ResourceInputItems_2 = Schema.Array(MetricDefinitionObject).check(
  Schema.isMinLength(0),
  Schema.isMaxLength(3),
  Schema.isUnique(),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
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
  .check(Schema.isUnique());

const ExecutionStatusObject = Schema.Struct({
  Status: Schema.String.annotate({
    description: "Provide START or STOP action to apply on a launch",
  }),
  DesiredState: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provide CANCELLED or COMPLETED as the launch desired state. Defaults to Completed if not provided.",
    }),
  ),
  Reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Provide a reason for stopping the launch. Defaults to empty if not provided.",
    }),
  ),
}).annotate({ identifier: "ExecutionStatusObject" });

export type AWSLaunchProps = typeof AWSLaunchPropsSchema.Type;

export const AWSLaunchResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "evidently",
  resource: "launch",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Project"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSLaunchPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(127),
      resourcePattern_1,
    ),
    Project: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("evidently"),
            resource: Schema.Literal("project"),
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
      Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_6),
    ]),
    Description: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(160)),
    ),
    RandomizationSalt: Schema.optionalKey(
      Schema.String.check(Schema.isMaxCodePoints(127), resourcePattern_4),
    ),
    ScheduledSplitsConfig: ResourceInputItems,
    Groups: ResourceInputItems_1,
    MetricMonitors: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(ResourceInputItems_3),
    ExecutionStatus: Schema.optionalKey(ExecutionStatusObject),
  }),
  AWSLaunchResourceSchema,
);

export type AWSLaunchOutputs = typeof AWSLaunchOutputsSchema.Type;

export const AWSLaunchOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_7)),
});

export type AWSLaunchRequest = typeof AWSLaunchRequestSchema.Type;

export const AWSLaunchRequestSchema = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
    resourcePattern_1,
  ),
  Project: Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(160)),
  ),
  RandomizationSalt: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(127), resourcePattern_4),
  ),
  ScheduledSplitsConfig: ResourceInputItems,
  Groups: ResourceInputItems_1,
  MetricMonitors: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(ResourceInputItems_3),
  ExecutionStatus: Schema.optionalKey(ExecutionStatusObject),
});

/**
 * The AWSLaunchResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLaunchResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("evidently"),
  resource: Schema.tag("launch"),
});

/**
 * The AWSLaunchResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLaunchResource<
  Props = AWSLaunchProps,
> extends ResourceDeclaration<typeof AWSLaunchResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLaunchOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLaunchOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLaunchOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLaunchDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLaunchDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLaunchResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLaunchResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLaunchResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLaunchResource(fields);
}

/**
 * The AWSLaunch function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLaunch = Effect.fn("AWSLaunch")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLaunchProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLaunchPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSLaunchResourceTypeSchema,
    {
      propsSchema: AWSLaunchPropsSchema,
      requestSchema: AWSLaunchRequestSchema,
      outputsSchema: AWSLaunchOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSLaunchResource = createAWSLaunchDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
