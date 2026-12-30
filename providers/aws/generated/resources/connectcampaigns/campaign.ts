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
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/queue\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect-campaigns:[-a-z0-9]*:[0-9]{12}:campaign\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const ProgressiveDialerConfig = Schema.Struct({
  BandwidthAllocation: Schema.Number.annotate({
    description: "The bandwidth allocation of a queue resource.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  DialingCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Allocates dialing capacity for this campaign between multiple active campaigns.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0.01),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
}).annotate({
  description: "Progressive Dialer config",
  identifier: "ProgressiveDialerConfig",
});

const PredictiveDialerConfig = Schema.Struct({
  BandwidthAllocation: Schema.Number.annotate({
    description: "The bandwidth allocation of a queue resource.",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(1),
  ),
  DialingCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Allocates dialing capacity for this campaign between multiple active campaigns.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0.01),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
}).annotate({
  description: "Predictive Dialer config",
  identifier: "PredictiveDialerConfig",
});

const AgentlessDialerConfig = Schema.Struct({
  DialingCapacity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Allocates dialing capacity for this campaign between multiple active campaigns.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0.01),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
}).annotate({
  description: "Agentless Dialer config",
  identifier: "AgentlessDialerConfig",
});

const DialerConfig = Schema.Union(
  [
    Schema.Struct({
      ProgressiveDialerConfig: ProgressiveDialerConfig,
      PredictiveDialerConfig: Schema.optionalKey(PredictiveDialerConfig),
      AgentlessDialerConfig: Schema.optionalKey(AgentlessDialerConfig),
    }).annotate({
      description: "The possible types of dialer config parameters",
    }),
    Schema.Struct({
      ProgressiveDialerConfig: Schema.optionalKey(ProgressiveDialerConfig),
      PredictiveDialerConfig: PredictiveDialerConfig,
      AgentlessDialerConfig: Schema.optionalKey(AgentlessDialerConfig),
    }).annotate({
      description: "The possible types of dialer config parameters",
    }),
    Schema.Struct({
      ProgressiveDialerConfig: Schema.optionalKey(ProgressiveDialerConfig),
      PredictiveDialerConfig: Schema.optionalKey(PredictiveDialerConfig),
      AgentlessDialerConfig: AgentlessDialerConfig,
    }).annotate({
      description: "The possible types of dialer config parameters",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DialerConfig" });

const AnswerMachineDetectionConfig = Schema.Struct({
  EnableAnswerMachineDetection: Schema.Boolean.annotate({
    description:
      "Flag to decided whether outbound calls should have answering machine detection enabled or not",
  }),
  AwaitAnswerMachinePrompt: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Enables detection of prompts (e.g., beep after after a voicemail greeting)",
    }),
  ),
}).annotate({
  description:
    "The configuration used for answering machine detection during outbound calls",
  identifier: "AnswerMachineDetectionConfig",
});

const OutboundCallConfig = Schema.Struct({
  ConnectContactFlowArn: Schema.String.annotate({
    description: "The identifier of the contact flow for the outbound call.",
  }).check(Schema.isMaxCodePoints(500), resourcePattern_1),
  ConnectSourcePhoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.",
    }).check(Schema.isMaxCodePoints(100)),
  ),
  ConnectQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the contact flow is used. If you do not specify a queue, you must specify a source phone number.",
    }).check(Schema.isMaxCodePoints(500), resourcePattern_2),
  ),
  AnswerMachineDetectionConfig: Schema.optionalKey(
    AnswerMachineDetectionConfig,
  ),
}).annotate({
  description: "The configuration used for outbound calls.",
  identifier: "OutboundCallConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_3,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that's 1 to 256 characters in length.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ConnectInstanceArn: Schema.String.annotate({
    description: "Amazon Connect Instance Arn",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_4),
  DialerConfig: DialerConfig,
  Name: Schema.String.annotate({
    description: "Amazon Connect Campaign Name",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  OutboundCallConfig: OutboundCallConfig,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "One or more tags." })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSCampaignProps = typeof AWSCampaignPropsSchema.Type;

export const AWSCampaignResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connectcampaigns",
  resource: "campaign",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ConnectInstanceArn"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSCampaignPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCampaignResourceSchema,
);

export type AWSCampaignOutputs = typeof AWSCampaignOutputsSchema.Type;

export const AWSCampaignOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Connect Campaign Arn",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_5),
  ),
});

export type AWSCampaignRequest = typeof AWSCampaignRequestSchema.Type;

export const AWSCampaignRequestSchema = ResourceInputProperties;

/**
 * The AWSCampaignResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCampaignResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connectcampaigns"),
  resource: Schema.tag("campaign"),
});

/**
 * The AWSCampaignResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCampaignResource<
  Props = AWSCampaignProps,
> extends ResourceDeclaration<
  typeof AWSCampaignResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCampaignOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCampaignOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCampaignOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCampaignDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCampaignDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCampaignResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCampaignResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCampaignResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCampaignResource(fields);
}

/**
 * The AWSCampaign function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCampaign = Effect.fn("AWSCampaign")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCampaignProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCampaignPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCampaignResourceTypeSchema,
    {
      propsSchema: AWSCampaignPropsSchema,
      requestSchema: AWSCampaignRequestSchema,
      outputsSchema: AWSCampaignOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCampaignResource = createAWSCampaignDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
