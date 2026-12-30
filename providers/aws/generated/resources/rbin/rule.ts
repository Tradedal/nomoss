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
  new globalThis.RegExp("pending|available", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[0-9a-zA-Z]{11}", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("locked|pending_unlock|unlocked", "u"),
);

const ResourceTag = Schema.Struct({
  ResourceTagKey: Schema.String.annotate({
    description: "The tag key of the resource.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ResourceTagValue: Schema.String.annotate({
    description: "The tag value of the resource",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "The resource tag of the rule.",
  identifier: "ResourceTag",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "A unique identifier for the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "String which you can use to describe or define the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "Metadata of a retention rule, consisting of a key-value pair.",
  identifier: "Tag",
});

const RetentionPeriod = Schema.Struct({
  RetentionPeriodValue: Schema.Number.annotate({
    description: "The retention period value of the rule.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3650),
  ),
  RetentionPeriodUnit: Schema.Literal("DAYS").annotate({
    description: "The retention period unit of the rule",
  }),
}).annotate({
  description: "The retention period of the rule.",
  identifier: "RetentionPeriod",
});

const UnlockDelay = Schema.Struct({
  UnlockDelayValue: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The unlock delay period, measured in the unit specified for UnlockDelayUnit.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(7),
      Schema.isLessThanOrEqualTo(30),
    ),
  ),
  UnlockDelayUnit: Schema.optionalKey(
    Schema.Literal("DAYS").annotate({
      description:
        "The unit of time in which to measure the unlock delay. Currently, the unlock delay can be measure only in days.",
    }),
  ),
}).annotate({ identifier: "UnlockDelay" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the retention rule.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  ResourceTags: Schema.optionalKey(
    Schema.Array(ResourceTag)
      .annotate({
        description:
          "Information about the resource tags used to identify resources that are retained by the retention rule.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  ExcludeResourceTags: Schema.optionalKey(
    Schema.Array(ResourceTag)
      .annotate({
        description:
          "Information about the exclude resource tags used to identify resources that are excluded by the retention rule.",
      })
      .check(Schema.isMaxLength(5), Schema.isUnique()),
  ),
  ResourceType: Schema.Literals([
    "EBS_SNAPSHOT",
    "EC2_IMAGE",
    "EBS_VOLUME",
  ]).annotate({
    description: "The resource type retained by the retention rule.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Information about the tags assigned to the retention rule.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
  RetentionPeriod: RetentionPeriod,
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The state of the retention rule. Only retention rules that are in the available state retain resources.",
    }).check(resourcePattern_1),
  ),
  LockConfiguration: Schema.optionalKey(UnlockDelay),
});

export type AWSRuleProps = typeof AWSRulePropsSchema.Type;

export const AWSRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rbin",
  resource: "rule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ResourceType"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRuleResourceSchema,
);

export type AWSRuleOutputs = typeof AWSRuleOutputsSchema.Type;

export const AWSRuleOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Rule Arn is unique for each rule.",
    }).check(Schema.isMaxCodePoints(1011)),
  ),
  Identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique ID of the retention rule.",
    }).check(resourcePattern_2),
  ),
  LockState: Schema.optionalKey(
    Schema.String.annotate({
      description: "The lock state for the retention rule.",
    }).check(resourcePattern_3),
  ),
});

export type AWSRuleRequest = typeof AWSRuleRequestSchema.Type;

export const AWSRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rbin"),
  resource: Schema.tag("rule"),
});

/**
 * The AWSRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRuleResource<Props = AWSRuleProps> extends ResourceDeclaration<
  typeof AWSRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Identifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Identifier() {
    return this.readOutput(
      "Identifier",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.Identifier),
    );
  }
  /**
   * The LockState getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LockState() {
    return this.readOutput(
      "LockState",
      Schema.requiredKey(AWSRuleOutputsSchema.fields.LockState),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRuleOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRuleDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRuleResource(fields);
}

/**
 * The AWSRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRule = Effect.fn("AWSRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRulePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSRuleResourceTypeSchema, {
    propsSchema: AWSRulePropsSchema,
    requestSchema: AWSRuleRequestSchema,
    outputsSchema: AWSRuleOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSRuleResource = createAWSRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
