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
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:phone-number\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/email-address\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/transfer-destination\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-f0-9]{8}-[-a-f0-9]{4}-[-a-f0-9]{4}-[-a-f0-9]{4}-[-a-f0-9]{12}\\/email-address\\/[-a-f0-9]{8}-[-a-f0-9]{4}-[-a-f0-9]{4}-[-a-f0-9]{4}-[-a-f0-9]{12}$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/operating-hours\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/queue\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const OutboundCallerIdName = Schema.String.annotate({
  description: "The caller ID name.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(255).annotate({
    expected: "a string with at most 255 code points",
    identifier: "OutboundCallerIdName",
  }),
);

const OutboundCallerIdNumberArn = Schema.String.annotate({
  description: "The caller ID number.",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:phone-number\\/[-a-zA-Z0-9]*$",
    identifier: "OutboundCallerIdNumberArn",
  }),
);

const OutboundFlowArn = Schema.String.annotate({
  description: "The outbound whisper flow to be used during an outbound call.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(500),
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    identifier: "OutboundFlowArn",
  }),
);

const OutboundCallerConfig = Schema.Struct({
  OutboundCallerIdName: Schema.optionalKey(OutboundCallerIdName),
  OutboundCallerIdNumberArn: Schema.optionalKey(OutboundCallerIdNumberArn),
  OutboundFlowArn: Schema.optionalKey(OutboundFlowArn),
}).annotate({
  description:
    "The outbound caller ID name, number, and outbound whisper flow.",
  identifier: "OutboundCallerConfig",
});

const OutboundEmailAddressId = Schema.String.annotate({
  description: "The email address connect resource ID.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/email-address\\/[-a-zA-Z0-9]*$",
    identifier: "OutboundEmailAddressId",
  }),
);

const OutboundEmailConfig = Schema.Struct({
  OutboundEmailAddressId: Schema.optionalKey(OutboundEmailAddressId),
}).annotate({
  description: "The outbound email address ID.",
  identifier: "OutboundEmailConfig",
});

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ description: "The status of the queue." });

const QuickConnectArn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) for the quick connect.",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/transfer-destination\\/[-a-zA-Z0-9]*$",
    identifier: "QuickConnectArn",
  }),
);

const ResourceInputItems = Schema.Array(QuickConnectArn)
  .annotate({
    description:
      "The quick connects available to agents who are working the queue.",
  })
  .check(Schema.isMinLength(1));

const Key = Schema.String.annotate({
  description:
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(128),
  resourcePattern_5.annotate({
    expected: "a string matching the RegExp ^(?!aws:)[a-zA-Z+-=._:/]+$",
    identifier: "Key",
  }),
);

const Value = Schema.String.annotate({
  description:
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
}).check(
  Schema.isMaxCodePoints(256).annotate({
    expected: "a string with at most 256 code points",
    identifier: "Value",
  }),
);

const Tag = Schema.Struct({ Key: Key, Value: Value }).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems_1 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const EmailAddress = Schema.Struct({
  EmailAddressArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the email address",
  }).check(resourcePattern_6),
}).annotate({
  description: "An email address configuration for the queue",
  identifier: "EmailAddress",
});

const ResourceInputItems_2 = Schema.Array(EmailAddress)
  .annotate({
    description:
      "The email addresses that agents can use when replying to or initiating email contacts",
  })
  .check(Schema.isMinLength(0), Schema.isMaxLength(50));

export type AWSQueueProps = typeof AWSQueuePropsSchema.Type;

export const AWSQueueResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "connect",
  resource: "queue",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/QueueArn"],
});

export const AWSQueuePropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceArn: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("connect"),
            resource: Schema.Literal("instance"),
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
        description: "The identifier of the Amazon Connect instance.",
      }).check(resourcePattern_7),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the queue.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
    ),
    HoursOfOperationArn: Schema.String.annotate({
      description: "The identifier for the hours of operation.",
    }).check(resourcePattern_8),
    MaxContacts: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The maximum number of contacts that can be in the queue before it is considered full.",
      }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
    ),
    Name: Schema.String.annotate({
      description: "The name of the queue.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    OutboundCallerConfig: Schema.optionalKey(OutboundCallerConfig),
    OutboundEmailConfig: Schema.optionalKey(OutboundEmailConfig),
    Status: Schema.optionalKey(ResourceInputAlternatives),
    QuickConnectArns: Schema.optionalKey(ResourceInputItems),
    Tags: Schema.optionalKey(ResourceInputItems_1),
    AdditionalEmailAddresses: Schema.optionalKey(ResourceInputItems_2),
  }),
  AWSQueueResourceSchema,
);

export type AWSQueueOutputs = typeof AWSQueueOutputsSchema.Type;

export const AWSQueueOutputsSchema = Schema.Struct({
  QueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the queue.",
    }).check(resourcePattern_9),
  ),
  Type: Schema.optionalKey(
    Schema.Literals(["STANDARD", "AGENT"]).annotate({
      description: "The type of queue.",
    }),
  ),
});

export type AWSQueueRequest = typeof AWSQueueRequestSchema.Type;

export const AWSQueueRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_7),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the queue.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
  ),
  HoursOfOperationArn: Schema.String.annotate({
    description: "The identifier for the hours of operation.",
  }).check(resourcePattern_8),
  MaxContacts: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of contacts that can be in the queue before it is considered full.",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  Name: Schema.String.annotate({ description: "The name of the queue." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(127),
  ),
  OutboundCallerConfig: Schema.optionalKey(OutboundCallerConfig),
  OutboundEmailConfig: Schema.optionalKey(OutboundEmailConfig),
  Status: Schema.optionalKey(ResourceInputAlternatives),
  QuickConnectArns: Schema.optionalKey(ResourceInputItems),
  Tags: Schema.optionalKey(ResourceInputItems_1),
  AdditionalEmailAddresses: Schema.optionalKey(ResourceInputItems_2),
});

/**
 * The AWSQueueResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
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
   * The QueueArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueueArn() {
    return this.readOutput(
      "QueueArn",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.QueueArn),
    );
  }
  /**
   * The Type getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Type() {
    return this.readOutput(
      "Type",
      Schema.requiredKey(AWSQueueOutputsSchema.fields.Type),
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
