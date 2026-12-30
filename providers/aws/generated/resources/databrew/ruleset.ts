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
  new globalThis.RegExp("^[><0-9A-Za-z_.,:)(!= ]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^:[A-Za-z0-9_]+$", "u"),
);

const Disabled = Schema.Boolean.annotate({
  description: "Boolean value to disable/enable a rule",
  identifier: "Disabled",
});

const Expression = Schema.String.annotate({
  description: "Expression with rule conditions",
}).check(
  Schema.isMinCodePoints(4),
  Schema.isMaxCodePoints(1024),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[><0-9A-Za-z_.,:)(!= ]+$",
    identifier: "Expression",
  }),
);

const SubstitutionValue = Schema.Struct({
  ValueReference: Schema.String.annotate({
    description: "Variable name",
  }).check(
    Schema.isMinCodePoints(2),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  Value: Schema.String.annotate({ description: "Value or column name" }).check(
    Schema.isMaxCodePoints(1024),
  ),
}).annotate({
  description:
    "A key-value pair to associate expression's substitution variable names with their values",
  identifier: "SubstitutionValue",
});

const ValuesMap = Schema.Array(SubstitutionValue).annotate({
  identifier: "ValuesMap",
});

const ThresholdValue = Schema.Number.annotate({
  description: "Threshold value for a rule",
}).check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "ThresholdValue",
  }),
);

const ThresholdType = Schema.Literals([
  "GREATER_THAN_OR_EQUAL",
  "LESS_THAN_OR_EQUAL",
  "GREATER_THAN",
  "LESS_THAN",
]).annotate({
  description: "Threshold type for a rule",
  identifier: "ThresholdType",
});

const ThresholdUnit = Schema.Literals(["COUNT", "PERCENTAGE"]).annotate({
  description: "Threshold unit for a rule",
  identifier: "ThresholdUnit",
});

const Threshold = Schema.Struct({
  Value: ThresholdValue,
  Type: Schema.optionalKey(ThresholdType),
  Unit: Schema.optionalKey(ThresholdUnit),
}).annotate({ identifier: "Threshold" });

const ColumnSelector = Schema.Struct({
  Regex: Schema.optionalKey(
    Schema.String.annotate({
      description: "A regular expression for selecting a column from a dataset",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of a column from a dataset",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description:
    "Selector of a column from a dataset for profile job configuration. One selector includes either a column name or a regular expression",
  identifier: "ColumnSelector",
});

const Rule = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the rule" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Disabled: Schema.optionalKey(Disabled),
  CheckExpression: Expression,
  SubstitutionMap: Schema.optionalKey(ValuesMap),
  Threshold: Schema.optionalKey(Threshold),
  ColumnSelectors: Schema.optionalKey(
    Schema.Array(ColumnSelector).check(Schema.isMinLength(1)),
  ),
}).annotate({
  description: "Data quality rule for a target resource (dataset)",
  identifier: "Rule",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the Ruleset" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "Description of the Ruleset" }).check(
      Schema.isMaxCodePoints(1024),
    ),
  ),
  TargetArn: Schema.String.annotate({
    description: "Arn of the target resource (dataset) to apply the ruleset to",
  }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  Rules: Schema.Array(Rule)
    .annotate({ description: "List of the data quality rules in the ruleset" })
    .check(Schema.isMinLength(1)),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSRulesetProps = typeof AWSRulesetPropsSchema.Type;

export const AWSRulesetResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "databrew",
  resource: "ruleset",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["TargetArn"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSRulesetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRulesetResourceSchema,
);

export type AWSRulesetOutputs = typeof AWSRulesetOutputsSchema.Type;

export const AWSRulesetOutputsSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "Name of the Ruleset" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
  ),
});

export type AWSRulesetRequest = typeof AWSRulesetRequestSchema.Type;

export const AWSRulesetRequestSchema = ResourceInputProperties;

/**
 * The AWSRulesetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSRulesetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("databrew"),
  resource: Schema.tag("ruleset"),
});

/**
 * The AWSRulesetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSRulesetResource<
  Props = AWSRulesetProps,
> extends ResourceDeclaration<typeof AWSRulesetResourceTypeSchema.Type, Props> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSRulesetOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSRulesetOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSRulesetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSRulesetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSRulesetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSRulesetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRulesetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSRulesetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSRulesetResource(fields);
}

/**
 * The AWSRuleset function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSRuleset = Effect.fn("AWSRuleset")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSRulesetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSRulesetPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSRulesetResourceTypeSchema,
    {
      propsSchema: AWSRulesetPropsSchema,
      requestSchema: AWSRulesetRequestSchema,
      outputsSchema: AWSRulesetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSRulesetResource = createAWSRulesetDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
