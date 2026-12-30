// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const AssertionRule = Schema.Struct({
  WaitPeriodMs: Schema.Number.annotate({
    description:
      'An evaluation period, in milliseconds (ms), during which any request against the target routing controls will fail. This helps prevent "flapping" of state. The wait period is 5000 ms by default, but you can choose a custom value.',
  }).check(Schema.isInt()),
  AssertedControls: Schema.Array(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("route53recoverycontrol"),
            resource: Schema.Literal("routingcontrol"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RoutingControlArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
  ).annotate({
    description:
      "The routing controls that are part of transactions that are evaluated to determine if a request to change a routing control state is allowed. For example, you might include three routing controls, one for each of three AWS Regions.",
  }),
}).annotate({
  description:
    "An assertion rule enforces that, when a routing control state is changed, that the criteria set by the rule configuration is met. Otherwise, the change to the routing control is not accepted.",
  identifier: "AssertionRule",
});

const GatingRule = Schema.Struct({
  GatingControls: Schema.Array(Schema.String).annotate({
    description:
      "The gating controls for the gating rule. That is, routing controls that are evaluated by the rule configuration that you specify.",
  }),
  TargetControls: Schema.Array(Schema.String).annotate({
    description:
      "Routing controls that can only be set or unset if the specified RuleConfig evaluates to true for the specified GatingControls. For example, say you have three gating controls, one for each of three AWS Regions. Now you specify AtLeast 2 as your RuleConfig. With these settings, you can only change (set or unset) the routing controls that you have specified as TargetControls if that rule evaluates to true.\nIn other words, your ability to change the routing controls that you have specified as TargetControls is gated by the rule that you set for the routing controls in GatingControls.",
  }),
  WaitPeriodMs: Schema.Number.annotate({
    description:
      'An evaluation period, in milliseconds (ms), during which any request against the target routing controls will fail. This helps prevent "flapping" of state. The wait period is 5000 ms by default, but you can choose a custom value.',
  }).check(Schema.isInt()),
}).annotate({
  description:
    "A gating rule verifies that a set of gating controls evaluates as true, based on a rule configuration that you specify. If the gating rule evaluates to true, Amazon Route 53 Application Recovery Controller allows a set of routing control state changes to run and complete against the set of target controls.",
  identifier: "GatingRule",
});

const SafetyRuleName = Schema.String.annotate({
  description: "The name for the safety rule.",
  identifier: "SafetyRuleName",
});

const RuleType = Schema.Literals(["AND", "OR", "ATLEAST"]).annotate({
  description: "A rule can be one of the following: ATLEAST, AND, or OR.",
  identifier: "RuleType",
});

const RuleConfig = Schema.Struct({
  Type: RuleType,
  Threshold: Schema.Number.annotate({
    description:
      "The value of N, when you specify an ATLEAST rule type. That is, Threshold is the number of controls that must be set when you specify an ATLEAST type.",
  }).check(Schema.isInt()),
  Inverted: Schema.Boolean.annotate({
    description:
      "Logical negation of the rule. If the rule would usually evaluate true, it's evaluated as false, and vice versa.",
  }),
}).annotate({
  description:
    "The rule configuration for an assertion rule or gating rule. This is the criteria that you set for specific assertion controls (routing controls) or gating controls. This configuration specifies how many controls must be enabled after a transaction completes.",
  identifier: "RuleConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "A collection of tags associated with a resource",
});

const AssertionRule_1 = Schema.Struct({
  WaitPeriodMs: Schema.Number.annotate({
    description:
      'An evaluation period, in milliseconds (ms), during which any request against the target routing controls will fail. This helps prevent "flapping" of state. The wait period is 5000 ms by default, but you can choose a custom value.',
  }).check(Schema.isInt()),
  AssertedControls: Schema.Array(Schema.String).annotate({
    description:
      "The routing controls that are part of transactions that are evaluated to determine if a request to change a routing control state is allowed. For example, you might include three routing controls, one for each of three AWS Regions.",
  }),
}).annotate({
  description:
    "An assertion rule enforces that, when a routing control state is changed, that the criteria set by the rule configuration is met. Otherwise, the change to the routing control is not accepted.",
  identifier: "AssertionRule_1",
});

export type AWSSafetyRuleProps = typeof AWSSafetyRulePropsSchema.Type;

export const AWSSafetyRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53recoverycontrol",
  resource: "safetyrule",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/SafetyRuleArn"],
});

export const AWSSafetyRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    AssertionRule: Schema.optionalKey(AssertionRule),
    GatingRule: Schema.optionalKey(GatingRule),
    Name: Schema.optionalKey(SafetyRuleName),
    ControlPanelArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("route53recoverycontrol"),
              resource: Schema.Literal("controlpanel"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["ControlPanelArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The Amazon Resource Name (ARN) of the control panel.",
        }),
      ]),
    ),
    RuleConfig: Schema.optionalKey(RuleConfig),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSafetyRuleResourceSchema,
);

export type AWSSafetyRuleOutputs = typeof AWSSafetyRuleOutputsSchema.Type;

export const AWSSafetyRuleOutputsSchema = Schema.Struct({
  SafetyRuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the safety rule.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "DEPLOYED", "PENDING_DELETION"]).annotate({
      description:
        "The deployment status of the routing control. Status can be one of the following: PENDING, DEPLOYED, PENDING_DELETION.",
    }),
  ),
});

export type AWSSafetyRuleRequest = typeof AWSSafetyRuleRequestSchema.Type;

export const AWSSafetyRuleRequestSchema = Schema.Struct({
  AssertionRule: Schema.optionalKey(AssertionRule_1),
  GatingRule: Schema.optionalKey(GatingRule),
  Name: Schema.optionalKey(SafetyRuleName),
  ControlPanelArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the control panel.",
    }),
  ),
  RuleConfig: Schema.optionalKey(RuleConfig),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSafetyRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSafetyRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53recoverycontrol"),
  resource: Schema.tag("safetyrule"),
});

/**
 * The AWSSafetyRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSafetyRuleResource<
  Props = AWSSafetyRuleProps,
> extends ResourceDeclaration<
  typeof AWSSafetyRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The SafetyRuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SafetyRuleArn() {
    return this.readOutput(
      "SafetyRuleArn",
      Schema.requiredKey(AWSSafetyRuleOutputsSchema.fields.SafetyRuleArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSSafetyRuleOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSafetyRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSafetyRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSafetyRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSafetyRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSafetyRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSafetyRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSafetyRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSafetyRuleResource(fields);
}

/**
 * The AWSSafetyRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSafetyRule = Effect.fn("AWSSafetyRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSafetyRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSafetyRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSafetyRuleResourceTypeSchema,
    {
      propsSchema: AWSSafetyRulePropsSchema,
      requestSchema: AWSSafetyRuleRequestSchema,
      outputsSchema: AWSSafetyRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSafetyRuleResource = createAWSSafetyRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
