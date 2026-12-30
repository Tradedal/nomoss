// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "The resource types of only those AWS resources that you want to trigger an evaluation for the rule. You can only specify one type if you also specify a resource ID for ``ComplianceResourceId``.",
  })
  .check(Schema.isUnique());

const Scope = Schema.Struct({
  TagKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tag key that is applied to only those AWS resources that you want to trigger an evaluation for the rule.",
    }),
  ),
  ComplianceResourceTypes: Schema.optionalKey(ResourceInputItems),
  TagValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tag value applied to only those AWS resources that you want to trigger an evaluation for the rule. If you specify a value for ``TagValue``, you must also specify a value for ``TagKey``.",
    }),
  ),
  ComplianceResourceId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("volume"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VolumeId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the only AWS resource that you want to trigger an evaluation for the rule. If you specify a resource ID, you must specify one resource type for ``ComplianceResourceTypes``.",
      }),
    ]),
  ),
}).annotate({
  description:
    "Defines which resources trigger an evaluation for an CC rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.",
  identifier: "Scope",
});

const ResourceInputProperties = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: "Compliance type determined by the Config rule",
    }),
  ),
}).annotate({
  description:
    "Indicates whether an AWS resource or CC rule is compliant and provides the number of contributors that affect the compliance.",
});

const CustomPolicyDetails = Schema.Struct({
  EnableDebugLogDelivery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The boolean expression for enabling debug logging for your CC Custom Policy rule. The default value is ``false``.",
    }),
  ),
  PolicyText: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The policy definition containing the logic for your CC Custom Policy rule.",
    }),
  ),
  PolicyRuntime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The runtime system for your CC Custom Policy rule. Guard is a policy-as-code language that allows you to write policies that are enforced by CC Custom Policy rules. For more information about Guard, see the [Guard GitHub Repository](https://docs.aws.amazon.com/https://github.com/aws-cloudformation/cloudformation-guard).",
    }),
  ),
}).annotate({
  description:
    "Provides the CustomPolicyDetails, the rule owner (```` for managed rules, ``CUSTOM_POLICY`` for Custom Policy rules, and ``CUSTOM_LAMBDA`` for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your AWS resources.",
  identifier: "CustomPolicyDetails",
});

const SourceDetail = Schema.Struct({
  EventSource: Schema.String.annotate({
    description:
      "The source of the event, such as an AWS service, that triggers CC to evaluate your AWS resources.",
  }),
  MaximumExecutionFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The frequency at which you want CC to run evaluations for a custom rule with a periodic trigger. If you specify a value for ``MaximumExecutionFrequency``, then ``MessageType`` must use the ``ScheduledNotification`` value.\n  By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the ``MaximumExecutionFrequency`` parameter.\n Based on the valid value you choose, CC runs evaluations once for each valid value. For example, if you choose ``Three_Hours``, CC runs evaluations once every three hours. In this case, ``Three_Hours`` is the frequency of this rule.",
    }),
  ),
  MessageType: Schema.String.annotate({
    description:
      "The type of notification that triggers CC to run an evaluation for a rule. You can specify the following notification types:\n  +   ``ConfigurationItemChangeNotification`` - Triggers an evaluation when CC delivers a configuration item as a result of a resource change.\n  +   ``OversizedConfigurationItemChangeNotification`` - Triggers an evaluation when CC delivers an oversized configuration item. CC may generate this notification type when a resource changes and the notification exceeds the maximum size allowed by Amazon SNS.\n  +   ``ScheduledNotification`` - Triggers a periodic evaluation at the frequency specified for ``MaximumExecutionFrequency``.\n  +   ``ConfigurationSnapshotDeliveryCompleted`` - Triggers a periodic evaluation when CC delivers a configuration snapshot.\n\n If you want your custom rule to be triggered by configuration changes, specify two SourceDetail objects, one for ``ConfigurationItemChangeNotification`` and one for ``OversizedConfigurationItemChangeNotification``.",
  }),
}).annotate({
  description:
    "Provides the source and the message types that trigger CC to evaluate your AWS resources against a rule. It also provides the frequency with which you want CC to run evaluations for the rule if the trigger type is periodic. You can specify the parameter values for ``SourceDetail`` only for custom rules.",
  identifier: "SourceDetail",
});

const ResourceInputItems_1 = Schema.Array(SourceDetail)
  .annotate({
    description:
      "Provides the source and the message types that cause CC to evaluate your AWS resources against a rule. It also provides the frequency with which you want CC to run evaluations for the rule if the trigger type is periodic.\n If the owner is set to ``CUSTOM_POLICY``, the only acceptable values for the CC rule trigger message type are ``ConfigurationItemChangeNotification`` and ``OversizedConfigurationItemChangeNotification``.",
  })
  .check(Schema.isUnique());

const Source = Schema.Struct({
  CustomPolicyDetails: Schema.optionalKey(CustomPolicyDetails),
  SourceIdentifier: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
      Schema.String.annotate({
        description:
          "For CC Managed rules, a predefined identifier from a list. For example, ``IAM_PASSWORD_POLICY`` is a managed rule. To reference a managed rule, see [List of Managed Rules](https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html).\n For CC Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule's LAMlong function, such as ``arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name``.\n For CC Custom Policy rules, this field will be ignored.",
      }),
    ]),
  ),
  Owner: Schema.String.annotate({
    description:
      "Indicates whether AWS or the customer owns and manages the CC rule.\n  CC Managed Rules are predefined rules owned by AWS. For more information, see [Managed Rules](https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html) in the *developer guide*.\n  CC Custom Rules are rules that you can develop either with Guard (``CUSTOM_POLICY``) or LAMlong (``CUSTOM_LAMBDA``). For more information, see [Custom Rules](https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html) in the *developer guide*.",
  }),
  SourceDetails: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "Provides the CustomPolicyDetails, the rule owner (```` for managed rules, ``CUSTOM_POLICY`` for Custom Policy rules, and ``CUSTOM_LAMBDA`` for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your AWS resources.",
  identifier: "Source",
});

const EvaluationModeConfiguration = Schema.Struct({
  Mode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The mode of an evaluation. The valid values are Detective or Proactive.",
    }),
  ),
}).annotate({
  description:
    "The configuration object for CC rule evaluation mode. The supported valid values are Detective or Proactive.",
  identifier: "EvaluationModeConfiguration",
});

const ResourceInputItems_2 = Schema.Array(EvaluationModeConfiguration).annotate(
  {
    description:
      "The modes the CC rule can be evaluated in. The valid values are distinct objects. By default, the value is Detective evaluation mode only.",
  },
);

const Scope_1 = Schema.Struct({
  TagKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tag key that is applied to only those AWS resources that you want to trigger an evaluation for the rule.",
    }),
  ),
  ComplianceResourceTypes: Schema.optionalKey(ResourceInputItems),
  TagValue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tag value applied to only those AWS resources that you want to trigger an evaluation for the rule. If you specify a value for ``TagValue``, you must also specify a value for ``TagKey``.",
    }),
  ),
  ComplianceResourceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the only AWS resource that you want to trigger an evaluation for the rule. If you specify a resource ID, you must specify one resource type for ``ComplianceResourceTypes``.",
    }),
  ),
}).annotate({
  description:
    "Defines which resources trigger an evaluation for an CC rule. The scope can include one or more resource types, a combination of a tag key and value, or a combination of one resource type and one resource ID. Specify a scope to constrain which resources trigger an evaluation for a rule. Otherwise, evaluations for the rule are triggered when any resource in your recording group changes in configuration.",
  identifier: "Scope_1",
});

const Source_1 = Schema.Struct({
  CustomPolicyDetails: Schema.optionalKey(CustomPolicyDetails),
  SourceIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "For CC Managed rules, a predefined identifier from a list. For example, ``IAM_PASSWORD_POLICY`` is a managed rule. To reference a managed rule, see [List of Managed Rules](https://docs.aws.amazon.com/config/latest/developerguide/managed-rules-by-aws-config.html).\n For CC Custom Lambda rules, the identifier is the Amazon Resource Name (ARN) of the rule's LAMlong function, such as ``arn:aws:lambda:us-east-2:123456789012:function:custom_rule_name``.\n For CC Custom Policy rules, this field will be ignored.",
    }),
  ),
  Owner: Schema.String.annotate({
    description:
      "Indicates whether AWS or the customer owns and manages the CC rule.\n  CC Managed Rules are predefined rules owned by AWS. For more information, see [Managed Rules](https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_use-managed-rules.html) in the *developer guide*.\n  CC Custom Rules are rules that you can develop either with Guard (``CUSTOM_POLICY``) or LAMlong (``CUSTOM_LAMBDA``). For more information, see [Custom Rules](https://docs.aws.amazon.com/config/latest/developerguide/evaluate-config_develop-rules.html) in the *developer guide*.",
  }),
  SourceDetails: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "Provides the CustomPolicyDetails, the rule owner (```` for managed rules, ``CUSTOM_POLICY`` for Custom Policy rules, and ``CUSTOM_LAMBDA`` for Custom Lambda rules), the rule identifier, and the events that cause the evaluation of your AWS resources.",
  identifier: "Source_1",
});

export type AWSConfigRuleProps = typeof AWSConfigRulePropsSchema.Type;

export const AWSConfigRuleResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "config",
  resource: "configrule",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConfigRuleName"]],
  },
  primaryIdentifier: ["/properties/ConfigRuleName"],
});

export const AWSConfigRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description that you provide for the CC rule.",
      }),
    ),
    Scope: Schema.optionalKey(Scope),
    ConfigRuleName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A name for the CC rule. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the rule name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).",
      }),
    ),
    Compliance: Schema.optionalKey(ResourceInputProperties),
    MaximumExecutionFrequency: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The maximum frequency with which CC runs evaluations for a rule. You can specify a value for ``MaximumExecutionFrequency`` when:\n  +  You are using an AWS managed rule that is triggered at a periodic frequency.\n  +  Your custom rule is triggered when CC delivers the configuration snapshot. For more information, see [ConfigSnapshotDeliveryProperties](https://docs.aws.amazon.com/config/latest/APIReference/API_ConfigSnapshotDeliveryProperties.html).\n\n  By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the ``MaximumExecutionFrequency`` parameter.",
      }),
    ),
    Source: Source,
    InputParameters: Schema.optionalKey(
      Schema.Union([
        Schema.String,
        Schema.Record(Schema.String, ResourceInputJsonSchema),
      ]).annotate({
        description:
          "A string, in JSON format, that is passed to the CC rule Lambda function.",
      }),
    ),
    EvaluationModes: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSConfigRuleResourceSchema,
);

export type AWSConfigRuleOutputs = typeof AWSConfigRuleOutputsSchema.Type;

export const AWSConfigRuleOutputsSchema = Schema.Struct({
  ConfigRuleId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ConfigRuleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the CC rule. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the rule name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).",
    }),
  ),
});

export type AWSConfigRuleRequest = typeof AWSConfigRuleRequestSchema.Type;

export const AWSConfigRuleRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description that you provide for the CC rule.",
    }),
  ),
  Scope: Schema.optionalKey(Scope_1),
  ConfigRuleName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the CC rule. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the rule name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).",
    }),
  ),
  Compliance: Schema.optionalKey(ResourceInputProperties),
  MaximumExecutionFrequency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The maximum frequency with which CC runs evaluations for a rule. You can specify a value for ``MaximumExecutionFrequency`` when:\n  +  You are using an AWS managed rule that is triggered at a periodic frequency.\n  +  Your custom rule is triggered when CC delivers the configuration snapshot. For more information, see [ConfigSnapshotDeliveryProperties](https://docs.aws.amazon.com/config/latest/APIReference/API_ConfigSnapshotDeliveryProperties.html).\n\n  By default, rules with a periodic trigger are evaluated every 24 hours. To change the frequency, specify a valid value for the ``MaximumExecutionFrequency`` parameter.",
    }),
  ),
  Source: Source_1,
  InputParameters: Schema.optionalKey(
    Schema.Union([
      Schema.String,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ]).annotate({
      description:
        "A string, in JSON format, that is passed to the CC rule Lambda function.",
    }),
  ),
  EvaluationModes: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSConfigRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("config"),
  resource: Schema.tag("configrule"),
});

/**
 * The AWSConfigRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigRuleResource<
  Props = AWSConfigRuleProps,
> extends ResourceDeclaration<
  typeof AWSConfigRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigRuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigRuleId() {
    return this.readOutput(
      "ConfigRuleId",
      Schema.requiredKey(AWSConfigRuleOutputsSchema.fields.ConfigRuleId),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfigRuleOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ConfigRuleName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigRuleName() {
    return this.readOutput(
      "ConfigRuleName",
      Schema.requiredKey(AWSConfigRuleOutputsSchema.fields.ConfigRuleName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConfigRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConfigRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigRuleResource(fields);
}

/**
 * The AWSConfigRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigRule = Effect.fn("AWSConfigRule")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConfigRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConfigRulePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConfigRuleResourceTypeSchema,
    {
      propsSchema: AWSConfigRulePropsSchema,
      requestSchema: AWSConfigRuleRequestSchema,
      outputsSchema: AWSConfigRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConfigRuleResource = createAWSConfigRuleDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
