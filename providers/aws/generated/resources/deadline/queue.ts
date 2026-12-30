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
  new globalThis.RegExp(
    "(?!^(\\d+\\.)+\\d+$)(^(([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])\\.)*([a-z0-9]|[a-z0-9][a-z0-9\\-]*[a-z0-9])$)",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?:[a-z][a-z0-9-]{0,30})?$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[^\"'/\\[\\]:;|=,+*?<>\\s]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):secretsmanager:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:secret:[a-zA-Z0-9-/_+=.@]{1,2028}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^sp-[0-9a-f]{32}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z ]*$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):iam::\\d{12}:role(\\/[!-.0-~]+)*\\/[\\w+=,.@-]+$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^queue-[0-9a-f]{32}$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^arn:*", "u"),
);

const DefaultQueueBudgetAction = Schema.Literals([
  "NONE",
  "STOP_SCHEDULING_AND_COMPLETE_TASKS",
  "STOP_SCHEDULING_AND_CANCEL_TASKS",
]).annotate({ identifier: "DefaultQueueBudgetAction" });

const JobAttachmentSettings = Schema.Struct({
  S3BucketName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  RootPrefix: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(63),
  ),
}).annotate({ identifier: "JobAttachmentSettings" });

const PosixUser = Schema.Struct({
  User: Schema.String.check(Schema.isMaxCodePoints(31), resourcePattern_2),
  Group: Schema.String.check(Schema.isMaxCodePoints(31), resourcePattern_2),
}).annotate({ identifier: "PosixUser" });

const WindowsUser = Schema.Struct({
  User: Schema.String.check(Schema.isMaxCodePoints(111), resourcePattern_3),
  PasswordArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_4,
  ),
}).annotate({ identifier: "WindowsUser" });

const RunAs = Schema.Literals([
  "QUEUE_CONFIGURED_USER",
  "WORKER_AGENT_USER",
]).annotate({ identifier: "RunAs" });

const JobRunAsUser = Schema.Struct({
  Posix: Schema.optionalKey(PosixUser),
  Windows: Schema.optionalKey(WindowsUser),
  RunAs: RunAs,
}).annotate({ identifier: "JobRunAsUser" });

const PriorityFifoSchedulingConfiguration = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "PriorityFifoSchedulingConfiguration" });

const PriorityBalancedSchedulingConfiguration = Schema.Struct({
  RenderingTaskBuffer: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
}).annotate({ identifier: "PriorityBalancedSchedulingConfiguration" });

const SchedulingMaxPriorityOverrideAlwaysScheduleFirst = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "SchedulingMaxPriorityOverrideAlwaysScheduleFirst" });

const SchedulingMaxPriorityOverride = Schema.Union(
  [
    Schema.Struct({
      AlwaysScheduleFirst: SchedulingMaxPriorityOverrideAlwaysScheduleFirst,
    }).annotate({ title: "AlwaysScheduleFirst" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SchedulingMaxPriorityOverride" });

const SchedulingMinPriorityOverrideAlwaysScheduleLast = Schema.Record(
  Schema.String,
  Schema.Never,
).annotate({ identifier: "SchedulingMinPriorityOverrideAlwaysScheduleLast" });

const SchedulingMinPriorityOverride = Schema.Union(
  [
    Schema.Struct({
      AlwaysScheduleLast: SchedulingMinPriorityOverrideAlwaysScheduleLast,
    }).annotate({ title: "AlwaysScheduleLast" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SchedulingMinPriorityOverride" });

const WeightedBalancedSchedulingConfiguration = Schema.Struct({
  PriorityWeight: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  ErrorWeight: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(-10000),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  SubmissionTimeWeight: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  RenderingTaskWeight: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(-10000),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  RenderingTaskBuffer: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1000),
    ),
  ),
  MaxPriorityOverride: Schema.optionalKey(SchedulingMaxPriorityOverride),
  MinPriorityOverride: Schema.optionalKey(SchedulingMinPriorityOverride),
}).annotate({ identifier: "WeightedBalancedSchedulingConfiguration" });

const SchedulingConfiguration = Schema.Union(
  [
    Schema.Struct({
      PriorityFifo: PriorityFifoSchedulingConfiguration,
    }).annotate({ title: "PriorityFifo" }),
    Schema.Struct({
      PriorityBalanced: PriorityBalancedSchedulingConfiguration,
    }).annotate({ title: "PriorityBalanced" }),
    Schema.Struct({
      WeightedBalanced: WeightedBalancedSchedulingConfiguration,
    }).annotate({ title: "WeightedBalanced" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SchedulingConfiguration" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AllowedStorageProfileIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_5)).check(
      Schema.isMinLength(0),
      Schema.isMaxLength(20),
      Schema.isUnique(),
    ),
  ),
  DefaultBudgetAction: Schema.optionalKey(DefaultQueueBudgetAction),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(100)),
  ),
  DisplayName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
  ),
  FarmId: Schema.String.check(resourcePattern_6),
  JobAttachmentSettings: Schema.optionalKey(JobAttachmentSettings),
  JobRunAsUser: Schema.optionalKey(JobRunAsUser),
  RequiredFileSystemLocationNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_7,
      ),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  RoleArn: Schema.optionalKey(Schema.String.check(resourcePattern_8)),
  SchedulingConfiguration: Schema.optionalKey(SchedulingConfiguration),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSQueueProps = typeof AWSQueuePropsSchema.Type;

export const AWSQueueResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "deadline",
  resource: "queue",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["FarmId"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSQueuePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSQueueResourceSchema,
);

export type AWSQueueOutputs = typeof AWSQueueOutputsSchema.Type;

export const AWSQueueOutputsSchema = Schema.Struct({
  QueueId: Schema.optionalKey(Schema.String.check(resourcePattern_9)),
  Arn: Schema.optionalKey(Schema.String.check(resourcePattern_10)),
});

export type AWSQueueRequest = typeof AWSQueueRequestSchema.Type;

export const AWSQueueRequestSchema = ResourceInputProperties;

/**
 * The AWSQueueResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("queue"),
});

/**
 * The AWSQueueResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueResource<
  Props = AWSQueueProps,
> extends ResourceDeclaration<typeof AWSQueueResourceTypeSchema.Type, Props> {
  /**
   * The QueueId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueueId() {
    return this.readOutput(
      "QueueId",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.QueueId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQueueOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSQueueOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQueueDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSQueueResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueResource(fields);
}

/**
 * The AWSQueue function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueue = Effect.fn("AWSQueue")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSQueueProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSQueuePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSQueueResourceTypeSchema, {
    propsSchema: AWSQueuePropsSchema,
    requestSchema: AWSQueueRequestSchema,
    outputsSchema: AWSQueueOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSQueueResource = createAWSQueueDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
