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
  new globalThis.RegExp("^[a-zA-Z0-9-_ ]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(arn:aws.*)$", "u"),
);

const resourcePattern_4 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9_]{1,32}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^([0-9a-f]{8})-([0-9a-f]{4}-){3}([0-9a-f]{12})$", "u"),
);

const ResourceInputItems = Schema.Array(Schema.String);

const ResourceInputItems_1 = Schema.Array(Schema.String);

const Dimension = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
}).annotate({ identifier: "Dimension" });

const PublishMetricAction = Schema.Struct({
  Dimensions: Schema.Array(Dimension),
}).annotate({ identifier: "PublishMetricAction" });

const ActionDefinition = Schema.Struct({
  PublishMetricAction: Schema.optionalKey(PublishMetricAction),
}).annotate({ identifier: "ActionDefinition" });

const CustomAction = Schema.Struct({
  ActionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_2,
  ),
  ActionDefinition: ActionDefinition,
}).annotate({ identifier: "CustomAction" });

const ResourceInputItems_2 = Schema.Array(CustomAction);

const ResourceArn = Schema.String.annotate({
  description: "A resource ARN.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(256),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp ^(arn:aws.*)$",
    identifier: "ResourceArn",
  }),
);

const Priority = Schema.Int.check(
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535).annotate({
    expected: "a value less than or equal to 65535",
    identifier: "Priority",
  }),
);

const StatelessRuleGroupReference = Schema.Struct({
  ResourceArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("networkfirewall"),
          resource: Schema.Literal("rulegroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RuleGroupArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    ResourceArn,
  ]),
  Priority: Priority,
}).annotate({ identifier: "StatelessRuleGroupReference" });

const OverrideAction = Schema.Literal("DROP_TO_ALERT").annotate({
  identifier: "OverrideAction",
});

const StatefulRuleGroupOverride = Schema.Struct({
  Action: Schema.optionalKey(OverrideAction),
}).annotate({ identifier: "StatefulRuleGroupOverride" });

const StatefulRuleGroupReference = Schema.Struct({
  ResourceArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("networkfirewall"),
          resource: Schema.Literal("rulegroup"),
        }),
        {
          value: null,
          outputs: [
            {
              source: ["RuleGroupArn"],
              target: [],
            },
          ],
        },
      ).annotate({ expected: "ResourceEntity" }),
    ]),
    ResourceArn,
  ]),
  Priority: Schema.optionalKey(Priority),
  Override: Schema.optionalKey(StatefulRuleGroupOverride),
  DeepThreatInspection: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "StatefulRuleGroupReference" });

const ResourceInputItems_3 = Schema.Array(Schema.String);

const RuleOrder = Schema.Literals([
  "DEFAULT_ACTION_ORDER",
  "STRICT_ORDER",
]).annotate({ identifier: "RuleOrder" });

const StreamExceptionPolicy = Schema.Literals([
  "DROP",
  "CONTINUE",
  "REJECT",
]).annotate({ identifier: "StreamExceptionPolicy" });

const StatefulEngineOptions = Schema.Struct({
  RuleOrder: Schema.optionalKey(RuleOrder),
  StreamExceptionPolicy: Schema.optionalKey(StreamExceptionPolicy),
  FlowTimeouts: Schema.optionalKey(
    Schema.Struct({
      TcpIdleTimeoutSeconds: Schema.optionalKey(
        Schema.Int.check(
          Schema.isGreaterThanOrEqualTo(60),
          Schema.isLessThanOrEqualTo(6000),
        ),
      ),
    }),
  ),
}).annotate({ identifier: "StatefulEngineOptions" });

const VariableDefinition = Schema.String.check(
  Schema.isMinLength(1),
  resourcePattern_4.annotate({
    expected: "a string matching the RegExp ^.*$",
    identifier: "VariableDefinition",
  }),
);

const IPSet = Schema.Struct({
  Definition: Schema.optionalKey(Schema.Array(VariableDefinition)),
}).annotate({ identifier: "IPSet" });

const RuleVariables = Schema.Record(
  Schema.String.check(resourcePattern_5),
  IPSet,
).annotate({ identifier: "RuleVariables" });

const ResourceInputProperties = Schema.Struct({
  RuleVariables: Schema.optionalKey(RuleVariables),
});

const FirewallPolicy = Schema.Struct({
  StatelessDefaultActions: ResourceInputItems,
  StatelessFragmentDefaultActions: ResourceInputItems_1,
  StatelessCustomActions: Schema.optionalKey(ResourceInputItems_2),
  StatelessRuleGroupReferences: Schema.optionalKey(
    Schema.Array(StatelessRuleGroupReference),
  ),
  StatefulRuleGroupReferences: Schema.optionalKey(
    Schema.Array(StatefulRuleGroupReference),
  ),
  StatefulDefaultActions: Schema.optionalKey(ResourceInputItems_3),
  StatefulEngineOptions: Schema.optionalKey(StatefulEngineOptions),
  PolicyVariables: Schema.optionalKey(ResourceInputProperties),
  TLSInspectionConfigurationArn: Schema.optionalKey(ResourceArn),
  EnableTLSSessionHolding: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FirewallPolicy" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(255), resourcePattern_4),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_4 = Schema.Array(Tag).check(Schema.isUnique());

const StatelessRuleGroupReference_1 = Schema.Struct({
  ResourceArn: ResourceArn,
  Priority: Priority,
}).annotate({ identifier: "StatelessRuleGroupReference_1" });

const StatefulRuleGroupReference_1 = Schema.Struct({
  ResourceArn: ResourceArn,
  Priority: Schema.optionalKey(Priority),
  Override: Schema.optionalKey(StatefulRuleGroupOverride),
  DeepThreatInspection: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "StatefulRuleGroupReference_1" });

const FirewallPolicy_1 = Schema.Struct({
  StatelessDefaultActions: ResourceInputItems,
  StatelessFragmentDefaultActions: ResourceInputItems_1,
  StatelessCustomActions: Schema.optionalKey(ResourceInputItems_2),
  StatelessRuleGroupReferences: Schema.optionalKey(
    Schema.Array(StatelessRuleGroupReference_1),
  ),
  StatefulRuleGroupReferences: Schema.optionalKey(
    Schema.Array(StatefulRuleGroupReference_1),
  ),
  StatefulDefaultActions: Schema.optionalKey(ResourceInputItems_3),
  StatefulEngineOptions: Schema.optionalKey(StatefulEngineOptions),
  PolicyVariables: Schema.optionalKey(ResourceInputProperties),
  TLSInspectionConfigurationArn: Schema.optionalKey(ResourceArn),
  EnableTLSSessionHolding: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "FirewallPolicy_1" });

export type AWSFirewallPolicyProps = typeof AWSFirewallPolicyPropsSchema.Type;

export const AWSFirewallPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkfirewall",
    resource: "firewallpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FirewallPolicyName"]],
    },
    primaryIdentifier: ["/properties/FirewallPolicyArn"],
  });

export const AWSFirewallPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    FirewallPolicyName: Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_6,
    ),
    FirewallPolicy: FirewallPolicy,
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(512),
        resourcePattern_4,
      ),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_4),
  }),
  AWSFirewallPolicyResourceSchema,
);

export type AWSFirewallPolicyOutputs =
  typeof AWSFirewallPolicyOutputsSchema.Type;

export const AWSFirewallPolicyOutputsSchema = Schema.Struct({
  FirewallPolicyArn: Schema.optionalKey(ResourceArn),
  FirewallPolicyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36),
      Schema.isMaxCodePoints(36),
      resourcePattern_7,
    ),
  ),
});

export type AWSFirewallPolicyRequest =
  typeof AWSFirewallPolicyRequestSchema.Type;

export const AWSFirewallPolicyRequestSchema = Schema.Struct({
  FirewallPolicyName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_6,
  ),
  FirewallPolicy: FirewallPolicy_1,
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_4,
    ),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_4),
});

/**
 * The AWSFirewallPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFirewallPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkfirewall"),
  resource: Schema.tag("firewallpolicy"),
});

/**
 * The AWSFirewallPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFirewallPolicyResource<
  Props = AWSFirewallPolicyProps,
> extends ResourceDeclaration<
  typeof AWSFirewallPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The FirewallPolicyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallPolicyArn() {
    return this.readOutput(
      "FirewallPolicyArn",
      Schema.requiredKey(
        AWSFirewallPolicyOutputsSchema.fields.FirewallPolicyArn,
      ),
    );
  }
  /**
   * The FirewallPolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FirewallPolicyId() {
    return this.readOutput(
      "FirewallPolicyId",
      Schema.requiredKey(
        AWSFirewallPolicyOutputsSchema.fields.FirewallPolicyId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFirewallPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFirewallPolicyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFirewallPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFirewallPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFirewallPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFirewallPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFirewallPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFirewallPolicyResource(fields);
}

/**
 * The AWSFirewallPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFirewallPolicy = Effect.fn("AWSFirewallPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFirewallPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFirewallPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFirewallPolicyResourceTypeSchema,
      {
        propsSchema: AWSFirewallPolicyPropsSchema,
        requestSchema: AWSFirewallPolicyRequestSchema,
        outputsSchema: AWSFirewallPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFirewallPolicyResource =
      createAWSFirewallPolicyDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
