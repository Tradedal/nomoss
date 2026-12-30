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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^.*[\\S]$", "u"),
);

const OperandOne = Schema.Union(
  [
    Schema.Struct({
      FieldId: Schema.String.annotate({
        description: "The field ID this operand should take the value of.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
    }).annotate({ title: "FieldId" }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The left hand operand in the condition.",
  identifier: "OperandOne",
});

const EmptyOperandValue = Schema.Record(Schema.String, Schema.Never).annotate({
  description: "An empty operand value.",
  identifier: "EmptyOperandValue",
});

const OperandTwo = Schema.Union(
  [
    Schema.Struct({
      StringValue: Schema.String.annotate({
        description:
          "A string value to compare against the field value in the condition evaluation.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1500)),
    }).annotate({ title: "StringValue" }),
    Schema.Struct({
      BooleanValue: Schema.Boolean.annotate({
        description:
          "A boolean value to compare against the field value in the condition evaluation.",
      }),
    }).annotate({ title: "BooleanValue" }),
    Schema.Struct({
      DoubleValue: Schema.Number.annotate({
        description:
          "A numeric value to compare against the field value in the condition evaluation.",
      }).check(Schema.isFinite()),
    }).annotate({ title: "DoubleValue" }),
    Schema.Struct({ EmptyValue: EmptyOperandValue }).annotate({
      title: "EmptyValue",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "The right hand operand in the condition.",
  identifier: "OperandTwo",
});

const BooleanOperands = Schema.Struct({
  OperandOne: OperandOne,
  OperandTwo: OperandTwo,
  Result: Schema.Boolean.annotate({
    description:
      "The value of the outer rule if the condition evaluates to true.",
  }),
}).annotate({
  description: "Boolean operands for a condition.",
  identifier: "BooleanOperands",
});

const BooleanCondition = Schema.Union(
  [
    Schema.Struct({ EqualTo: BooleanOperands }).annotate({ title: "EqualTo" }),
    Schema.Struct({ NotEqualTo: BooleanOperands }).annotate({
      title: "NotEqualTo",
    }),
  ],
  { mode: "oneOf" },
).annotate({
  description: "A boolean condition for a rule.",
  identifier: "BooleanCondition",
});

const RequiredCaseRule = Schema.Struct({
  DefaultValue: Schema.Boolean.annotate({
    description:
      "The default required state for the field when none of the specified conditions are met. If true, the field is required by default; if false, the field is optional by default.",
  }),
  Conditions: Schema.Array(BooleanCondition)
    .annotate({
      description:
        "An ordered list of boolean conditions that determine when the field should be required. Conditions are evaluated in order, and the first condition that evaluates to true determines whether the field is required, overriding the default value.",
    })
    .check(Schema.isMaxLength(100)),
}).annotate({
  description:
    "A required rule type, used to indicate whether a field is required.",
  identifier: "RequiredCaseRule",
});

const HiddenCaseRule = Schema.Struct({
  DefaultValue: Schema.Boolean.annotate({
    description:
      "The value of the rule (i.e. whether the field is hidden) should none of the conditions evaluate to true",
  }),
  Conditions: Schema.Array(BooleanCondition)
    .annotate({
      description:
        "List of conditions for the hidden rule; the first condition to evaluate to true dictates the value of the rule",
    })
    .check(Schema.isMaxLength(100)),
}).annotate({
  description: "Hidden rule type, used to indicate whether a field is hidden",
  identifier: "HiddenCaseRule",
});

const CaseRuleDetails = Schema.Union(
  [
    Schema.Struct({ Required: RequiredCaseRule }).annotate({
      title: "Required",
    }),
    Schema.Struct({ Hidden: HiddenCaseRule }).annotate({ title: "Hidden" }),
  ],
  { mode: "oneOf" },
).annotate({
  description:
    "Defines the rule behavior and conditions. Specifies the rule type and the conditions under which it applies. In the Amazon Connect admin website, this corresponds to case field conditions.",
  identifier: "CaseRuleDetails",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A description explaining the purpose and behavior of this case rule. Helps administrators understand when and why this rule applies to case fields.",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  DomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of the Cases domain.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  Name: Schema.String.annotate({
    description:
      "A descriptive name for the case rule. Must be unique within the domain and should clearly indicate the rule's purpose (e.g., 'Priority Field Required for Urgent Cases').",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Rule: CaseRuleDetails,
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags that you attach to this case rule.",
    }),
  ),
});

export type AWSCaseRuleProps = typeof AWSCaseRulePropsSchema.Type;

export const AWSCaseRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cases",
  resource: "caserule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainId"]],
  },
  primaryIdentifier: ["/properties/CaseRuleArn"],
});

export const AWSCaseRulePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCaseRuleResourceSchema,
);

export type AWSCaseRuleOutputs = typeof AWSCaseRuleOutputsSchema.Type;

export const AWSCaseRuleOutputsSchema = Schema.Struct({
  CaseRuleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier of a case rule.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time at which the case rule was created.",
      format: "date-time",
    }),
  ),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time at which the case rule was created or last modified.",
      format: "date-time",
    }),
  ),
  CaseRuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of a case rule.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(500)),
  ),
});

export type AWSCaseRuleRequest = typeof AWSCaseRuleRequestSchema.Type;

export const AWSCaseRuleRequestSchema = ResourceInputProperties;

/**
 * The AWSCaseRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCaseRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cases"),
  resource: Schema.tag("caserule"),
});

/**
 * The AWSCaseRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCaseRuleResource<
  Props = AWSCaseRuleProps,
> extends ResourceDeclaration<
  typeof AWSCaseRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The CaseRuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CaseRuleId() {
    return this.readOutput(
      "CaseRuleId",
      Schema.requiredKey(AWSCaseRuleOutputsSchema.fields.CaseRuleId),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSCaseRuleOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastModifiedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime() {
    return this.readOutput(
      "LastModifiedTime",
      Schema.requiredKey(AWSCaseRuleOutputsSchema.fields.LastModifiedTime),
    );
  }
  /**
   * The CaseRuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CaseRuleArn() {
    return this.readOutput(
      "CaseRuleArn",
      Schema.requiredKey(AWSCaseRuleOutputsSchema.fields.CaseRuleArn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCaseRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCaseRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCaseRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCaseRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCaseRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCaseRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCaseRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCaseRuleResource(fields);
}

/**
 * The AWSCaseRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCaseRule = Effect.fn("AWSCaseRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCaseRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCaseRulePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCaseRuleResourceTypeSchema,
    {
      propsSchema: AWSCaseRulePropsSchema,
      requestSchema: AWSCaseRuleRequestSchema,
      outputsSchema: AWSCaseRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCaseRuleResource = createAWSCaseRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
