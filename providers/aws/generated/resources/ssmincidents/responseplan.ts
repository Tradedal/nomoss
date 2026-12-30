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
    "^arn:aws(-(cn|us-gov))?:sns:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov))?:ssm-contacts:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws(-(cn|us-gov))?:[a-z-]+:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]*$", "u"),
);

const SnsArn = Schema.String.annotate({
  description: "The ARN of the Chatbot SNS topic.",
}).check(
  Schema.isMaxCodePoints(1000),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-(cn|us-gov))?:sns:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    identifier: "SnsArn",
  }),
);

const ChatbotSns = Schema.Array(SnsArn).check(
  Schema.isUnique().annotate({
    expected: "an array with unique items",
    identifier: "ChatbotSns",
  }),
);

const ChatChannel = Schema.Struct({
  ChatbotSns: Schema.optionalKey(ChatbotSns),
}).annotate({
  description: "The chat channel configuration.",
  identifier: "ChatChannel",
});

const SSMContact = Schema.String.annotate({
  description: "The ARN of the contact.",
}).check(
  Schema.isMaxCodePoints(1000),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws(-(cn|us-gov))?:ssm-contacts:(([a-z]+-)+[0-9])?:([0-9]{12})?:[^.]+$",
    identifier: "SSMContact",
  }),
);

const SsmParameterValue = Schema.String.annotate({
  description:
    "A value of the parameter to set when starting the SSM automation document.",
}).check(
  Schema.isMaxCodePoints(10000).annotate({
    expected: "a string with at most 10000 code points",
    identifier: "SsmParameterValue",
  }),
);

const SsmParameter = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  Values: Schema.Array(SsmParameterValue).check(
    Schema.isMaxLength(10),
    Schema.isUnique(),
  ),
}).annotate({
  description: "A parameter to set when starting the SSM automation document.",
  identifier: "SsmParameter",
});

const VariableType = Schema.Literals([
  "INCIDENT_RECORD_ARN",
  "INVOLVED_RESOURCES",
]).annotate({
  description:
    "The variable types used as dynamic parameter value when starting the SSM automation document.",
  identifier: "VariableType",
});

const DynamicSsmParameterValue = Schema.Struct({
  Variable: Schema.optionalKey(VariableType),
}).annotate({
  description:
    "Value of the dynamic parameter to set when starting the SSM automation document.",
  identifier: "DynamicSsmParameterValue",
});

const DynamicSsmParameter = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(50)),
  Value: DynamicSsmParameterValue,
}).annotate({
  description:
    "A parameter with a dynamic value to set when starting the SSM automation document.",
  identifier: "DynamicSsmParameter",
});

const SsmAutomation = Schema.Struct({
  RoleArn: Schema.String.annotate({
    description:
      "The role ARN to use when starting the SSM automation document.",
  }).check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  DocumentName: Schema.String.annotate({
    description:
      "The document name to use when starting the SSM automation document.",
  }).check(Schema.isMaxCodePoints(128)),
  DocumentVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the document to use when starting the SSM automation document.",
    }).check(Schema.isMaxCodePoints(128)),
  ),
  TargetAccount: Schema.optionalKey(
    Schema.Literals([
      "IMPACTED_ACCOUNT",
      "RESPONSE_PLAN_OWNER_ACCOUNT",
    ]).annotate({
      description:
        "The account type to use when starting the SSM automation document.",
    }),
  ),
  Parameters: Schema.optionalKey(
    Schema.Array(SsmParameter)
      .annotate({
        description:
          "The parameters to set when starting the SSM automation document.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(200), Schema.isUnique()),
  ),
  DynamicParameters: Schema.optionalKey(
    Schema.Array(DynamicSsmParameter)
      .annotate({
        description:
          "The parameters with dynamic values to set when starting the SSM automation document.",
      })
      .check(Schema.isMaxLength(200), Schema.isUnique()),
  ),
}).annotate({
  description:
    "The configuration to use when starting the SSM automation document.",
  identifier: "SsmAutomation",
});

const Action = Schema.Struct({
  SsmAutomation: Schema.optionalKey(SsmAutomation),
}).annotate({
  description: "The automation configuration to launch.",
  identifier: "Action",
});

const PagerDutyIncidentConfiguration = Schema.Struct({
  ServiceId: Schema.String.annotate({
    description: "The pagerDuty serviceId.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
}).annotate({
  description: "The pagerDuty incident configuration.",
  identifier: "PagerDutyIncidentConfiguration",
});

const PagerDutyConfiguration = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the pagerDuty configuration.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  SecretId: Schema.String.annotate({
    description:
      "The AWS secrets manager secretId storing the pagerDuty token.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  PagerDutyIncidentConfiguration: PagerDutyIncidentConfiguration,
}).annotate({
  description: "The pagerDuty configuration to use when starting the incident.",
  identifier: "PagerDutyConfiguration",
});

const Integration = Schema.Union(
  [Schema.Struct({ PagerDutyConfiguration: PagerDutyConfiguration })],
  { mode: "oneOf" },
).annotate({ identifier: "Integration" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to tag a resource.",
  identifier: "Tag",
});

const NotificationTargetItem = Schema.Struct({
  SnsTopicArn: Schema.optionalKey(SnsArn),
}).annotate({
  description: "A notification target.",
  identifier: "NotificationTargetItem",
});

const IncidentTemplate = Schema.Struct({
  DedupeString: Schema.optionalKey(
    Schema.String.annotate({ description: "The deduplication string." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1000),
    ),
  ),
  Impact: Schema.Number.annotate({ description: "The impact value." }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(5),
  ),
  NotificationTargets: Schema.optionalKey(
    Schema.Array(NotificationTargetItem)
      .annotate({ description: "The list of notification targets." })
      .check(Schema.isMaxLength(10)),
  ),
  Summary: Schema.optionalKey(
    Schema.String.annotate({ description: "The summary string." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(4000),
    ),
  ),
  Title: Schema.String.annotate({ description: "The title string." }).check(
    Schema.isMaxCodePoints(200),
  ),
  IncidentTags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Tags that get applied to incidents created by the StartIncident API action.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
}).annotate({
  description: "The incident template configuration.",
  identifier: "IncidentTemplate",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the response plan.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(200),
    resourcePattern_5,
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The display name of the response plan.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(200)),
  ),
  ChatChannel: Schema.optionalKey(ChatChannel),
  Engagements: Schema.optionalKey(
    Schema.Array(SSMContact)
      .annotate({ description: "The list of engagements to use." })
      .check(Schema.isMaxLength(5), Schema.isUnique()),
  ),
  Actions: Schema.optionalKey(
    Schema.Array(Action)
      .annotate({ description: "The list of actions." })
      .check(Schema.isMaxLength(1), Schema.isUnique()),
  ),
  Integrations: Schema.optionalKey(
    Schema.Array(Integration)
      .annotate({ description: "The list of integrations." })
      .check(Schema.isMaxLength(1), Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to apply to the response plan." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
  IncidentTemplate: IncidentTemplate,
});

export type AWSResponsePlanProps = typeof AWSResponsePlanPropsSchema.Type;

export const AWSResponsePlanResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssmincidents",
    resource: "responseplan",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSResponsePlanPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSResponsePlanResourceSchema,
);

export type AWSResponsePlanOutputs = typeof AWSResponsePlanOutputsSchema.Type;

export const AWSResponsePlanOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the response plan.",
    }).check(Schema.isMaxCodePoints(1000), resourcePattern_3),
  ),
});

export type AWSResponsePlanRequest = typeof AWSResponsePlanRequestSchema.Type;

export const AWSResponsePlanRequestSchema = ResourceInputProperties;

/**
 * The AWSResponsePlanResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSResponsePlanResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmincidents"),
  resource: Schema.tag("responseplan"),
});

/**
 * The AWSResponsePlanResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSResponsePlanResource<
  Props = AWSResponsePlanProps,
> extends ResourceDeclaration<
  typeof AWSResponsePlanResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSResponsePlanOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSResponsePlanOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSResponsePlanOutputsSchema.fields, name);
  }
}

/**
 * The createAWSResponsePlanDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSResponsePlanDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSResponsePlanResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResponsePlanResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSResponsePlanResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSResponsePlanResource(fields);
}

/**
 * The AWSResponsePlan function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSResponsePlan = Effect.fn("AWSResponsePlan")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSResponsePlanProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSResponsePlanPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSResponsePlanResourceTypeSchema,
    {
      propsSchema: AWSResponsePlanPropsSchema,
      requestSchema: AWSResponsePlanRequestSchema,
      outputsSchema: AWSResponsePlanOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSResponsePlanResource = createAWSResponsePlanDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
