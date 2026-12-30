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
  new globalThis.RegExp("^[0-9]{12}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@\\*\\?]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^[\\w\\s\\.\\-:\\/=\\+@]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]*$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s@\\.]*$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z]{16}$", "u"),
);

const OrganizationConfiguration = Schema.Struct({
  RuleApplyOrder: Schema.optionalKey(
    Schema.Literals(["BeforeAccountRules", "AfterAccountRules"]).annotate({
      description: "When the rule should be applied relative to account rules",
    }),
  ),
  AccountIds: Schema.optionalKey(
    Schema.Array(Schema.String.check(resourcePattern_1))
      .annotate({
        description: "List of account IDs where the organization rule applies",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
}).annotate({ identifier: "OrganizationConfiguration" });

const Schedule = Schema.Struct({
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description: "Schedule expression (e.g., cron or rate expression)",
    }),
  ),
  ScheduleExpressionTimezone: Schema.optionalKey(
    Schema.String.annotate({ description: "IANA timezone identifier" }),
  ),
  ExecutionWindowInMinutes: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Execution window duration in minutes",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(60),
      Schema.isLessThanOrEqualTo(1440),
    ),
  ),
}).annotate({ identifier: "Schedule" });

const StringCriteriaCondition = Schema.Struct({
  Comparison: Schema.optionalKey(
    Schema.Literals([
      "StringEquals",
      "StringNotEquals",
      "StringEqualsIgnoreCase",
      "StringNotEqualsIgnoreCase",
      "StringLike",
      "StringNotLike",
      "NumericEquals",
      "NumericNotEquals",
      "NumericLessThan",
      "NumericLessThanEquals",
      "NumericGreaterThan",
      "NumericGreaterThanEquals",
    ]),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_2,
      ),
    ),
  ),
}).annotate({ identifier: "StringCriteriaCondition" });

const StringCriteriaConditionList = Schema.Array(
  StringCriteriaCondition,
).annotate({ identifier: "StringCriteriaConditionList" });

const IntegerCriteriaCondition = Schema.Struct({
  Comparison: Schema.optionalKey(
    Schema.Literals([
      "StringEquals",
      "StringNotEquals",
      "StringEqualsIgnoreCase",
      "StringNotEqualsIgnoreCase",
      "StringLike",
      "StringNotLike",
      "NumericEquals",
      "NumericNotEquals",
      "NumericLessThan",
      "NumericLessThanEquals",
      "NumericGreaterThan",
      "NumericGreaterThanEquals",
    ]),
  ),
  Values: Schema.optionalKey(Schema.Array(Schema.Int)),
}).annotate({ identifier: "IntegerCriteriaCondition" });

const IntegerCriteriaConditionList = Schema.Array(
  IntegerCriteriaCondition,
).annotate({ identifier: "IntegerCriteriaConditionList" });

const DoubleCriteriaCondition = Schema.Struct({
  Comparison: Schema.optionalKey(
    Schema.Literals([
      "StringEquals",
      "StringNotEquals",
      "StringEqualsIgnoreCase",
      "StringNotEqualsIgnoreCase",
      "StringLike",
      "StringNotLike",
      "NumericEquals",
      "NumericNotEquals",
      "NumericLessThan",
      "NumericLessThanEquals",
      "NumericGreaterThan",
      "NumericGreaterThanEquals",
    ]),
  ),
  Values: Schema.optionalKey(Schema.Array(Schema.Finite)),
}).annotate({ identifier: "DoubleCriteriaCondition" });

const DoubleCriteriaConditionList = Schema.Array(
  DoubleCriteriaCondition,
).annotate({ identifier: "DoubleCriteriaConditionList" });

const ResourceTagsCriteriaCondition = Schema.Struct({
  Comparison: Schema.optionalKey(
    Schema.Literals([
      "StringEquals",
      "StringNotEquals",
      "StringEqualsIgnoreCase",
      "StringNotEqualsIgnoreCase",
      "StringLike",
      "StringNotLike",
      "NumericEquals",
      "NumericNotEquals",
      "NumericLessThan",
      "NumericLessThanEquals",
      "NumericGreaterThan",
      "NumericGreaterThanEquals",
    ]),
  ),
  Key: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_2,
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_2,
      ),
    ),
  ),
}).annotate({ identifier: "ResourceTagsCriteriaCondition" });

const ResourceTagsCriteriaConditionList = Schema.Array(
  ResourceTagsCriteriaCondition,
).annotate({ identifier: "ResourceTagsCriteriaConditionList" });

const Criteria = Schema.Struct({
  Region: Schema.optionalKey(StringCriteriaConditionList),
  ResourceArn: Schema.optionalKey(StringCriteriaConditionList),
  EbsVolumeType: Schema.optionalKey(StringCriteriaConditionList),
  EbsVolumeSizeInGib: Schema.optionalKey(IntegerCriteriaConditionList),
  EstimatedMonthlySavings: Schema.optionalKey(DoubleCriteriaConditionList),
  ResourceTag: Schema.optionalKey(ResourceTagsCriteriaConditionList),
  LookBackPeriodInDays: Schema.optionalKey(IntegerCriteriaConditionList),
  RestartNeeded: Schema.optionalKey(StringCriteriaConditionList),
}).annotate({ identifier: "Criteria" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_4),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the automation rule.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the automation rule.",
    }).check(Schema.isMaxCodePoints(1024), resourcePattern_6),
  ),
  RuleType: Schema.Literals(["AccountRule", "OrganizationRule"]).annotate({
    description: "The type of automation rule.",
  }),
  OrganizationConfiguration: Schema.optionalKey(OrganizationConfiguration),
  RecommendedActionTypes: Schema.Array(
    Schema.Literals([
      "SnapshotAndDeleteUnattachedEbsVolume",
      "UpgradeEbsVolumeType",
    ]),
  )
    .annotate({
      description: "The types of recommended actions this rule will implement.",
    })
    .check(Schema.isMinLength(1)),
  Priority: Schema.optionalKey(
    Schema.String.annotate({ description: "Rule priority within its group" }),
  ),
  Schedule: Schedule,
  Criteria: Schema.optionalKey(Criteria),
  Status: Schema.Literals(["Active", "Inactive"]).annotate({
    description: "The status of the automation rule.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with the automation rule." })
      .check(Schema.isMaxLength(200)),
  ),
});

export type AWSAutomationRuleProps = typeof AWSAutomationRulePropsSchema.Type;

export const AWSAutomationRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "computeoptimizer",
    resource: "automationrule",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RuleArn"],
  });

export const AWSAutomationRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAutomationRuleResourceSchema,
);

export type AWSAutomationRuleOutputs =
  typeof AWSAutomationRuleOutputsSchema.Type;

export const AWSAutomationRuleOutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the automation rule.",
    }),
  ),
  RuleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the automation rule.",
    }).check(resourcePattern_7),
  ),
  RuleRevision: Schema.optionalKey(
    Schema.String.annotate({
      description: "The revision number of the automation rule.",
    }),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS account ID that owns the automation rule.",
    }).check(resourcePattern_1),
  ),
  CreatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the automation rule was created.",
      format: "date-time",
    }),
  ),
  LastUpdatedTimestamp: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the automation rule was last updated.",
      format: "date-time",
    }),
  ),
});

export type AWSAutomationRuleRequest =
  typeof AWSAutomationRuleRequestSchema.Type;

export const AWSAutomationRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSAutomationRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutomationRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("computeoptimizer"),
  resource: Schema.tag("automationrule"),
});

/**
 * The AWSAutomationRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutomationRuleResource<
  Props = AWSAutomationRuleProps,
> extends ResourceDeclaration<
  typeof AWSAutomationRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleArn() {
    return this.readOutput(
      "RuleArn",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.RuleArn),
    );
  }
  /**
   * The RuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleId() {
    return this.readOutput(
      "RuleId",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.RuleId),
    );
  }
  /**
   * The RuleRevision getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleRevision() {
    return this.readOutput(
      "RuleRevision",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.RuleRevision),
    );
  }
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The CreatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTimestamp() {
    return this.readOutput(
      "CreatedTimestamp",
      Schema.requiredKey(
        AWSAutomationRuleOutputsSchema.fields.CreatedTimestamp,
      ),
    );
  }
  /**
   * The LastUpdatedTimestamp getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTimestamp() {
    return this.readOutput(
      "LastUpdatedTimestamp",
      Schema.requiredKey(
        AWSAutomationRuleOutputsSchema.fields.LastUpdatedTimestamp,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAutomationRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAutomationRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAutomationRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutomationRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAutomationRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutomationRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutomationRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutomationRuleResource(fields);
}

/**
 * The AWSAutomationRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutomationRule = Effect.fn("AWSAutomationRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAutomationRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAutomationRulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAutomationRuleResourceTypeSchema,
      {
        propsSchema: AWSAutomationRulePropsSchema,
        requestSchema: AWSAutomationRuleRequestSchema,
        outputsSchema: AWSAutomationRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAutomationRuleResource =
      createAWSAutomationRuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
