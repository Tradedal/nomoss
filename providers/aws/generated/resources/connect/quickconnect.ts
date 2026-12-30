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
  new globalThis.RegExp("^\\+[1-9]\\d{1,14}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/queue\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/transfer-destination\\/[-a-zA-Z0-9]*$",
    "u",
  ),
);

const QuickConnectType = Schema.Literals([
  "PHONE_NUMBER",
  "QUEUE",
  "USER",
]).annotate({
  description:
    "The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).",
  identifier: "QuickConnectType",
});

const PhoneNumber = Schema.String.annotate({
  description: "The phone number in E.164 format.",
}).check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^\\+[1-9]\\d{1,14}$",
    identifier: "PhoneNumber",
  }),
);

const PhoneNumberQuickConnectConfig = Schema.Struct({
  PhoneNumber: PhoneNumber,
}).annotate({
  description:
    "The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.",
  identifier: "PhoneNumberQuickConnectConfig",
});

const ContactFlowArn = Schema.String.annotate({
  description: "The identifier of the contact flow.",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/contact-flow\\/[-a-zA-Z0-9]*$",
    identifier: "ContactFlowArn",
  }),
);

const QueueArn = Schema.String.annotate({
  description: "The identifier for the queue.",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/queue\\/[-a-zA-Z0-9]*$",
    identifier: "QueueArn",
  }),
);

const QueueQuickConnectConfig = Schema.Struct({
  ContactFlowArn: ContactFlowArn,
  QueueArn: QueueArn,
}).annotate({
  description:
    "The queue configuration. This is required only if QuickConnectType is QUEUE.",
  identifier: "QueueQuickConnectConfig",
});

const UserArn = Schema.String.annotate({
  description: "The identifier of the user.",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:aws[-a-z0-9]*:connect:[-a-z0-9]*:[0-9]{12}:instance\\/[-a-zA-Z0-9]*\\/agent\\/[-a-zA-Z0-9]*$",
    identifier: "UserArn",
  }),
);

const UserQuickConnectConfig = Schema.Struct({
  ContactFlowArn: ContactFlowArn,
  UserArn: UserArn,
}).annotate({
  description:
    "The user configuration. This is required only if QuickConnectType is USER.",
  identifier: "UserQuickConnectConfig",
});

const QuickConnectConfig = Schema.Struct({
  QuickConnectType: QuickConnectType,
  PhoneConfig: Schema.optionalKey(PhoneNumberQuickConnectConfig),
  QueueConfig: Schema.optionalKey(QueueQuickConnectConfig),
  UserConfig: Schema.optionalKey(UserQuickConnectConfig),
}).annotate({
  description: "Configuration settings for the quick connect.",
  identifier: "QuickConnectConfig",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_5,
  ),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is maximum of 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -. ",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag)
  .annotate({ description: "One or more tags." })
  .check(Schema.isMaxLength(200), Schema.isUnique());

export type AWSQuickConnectProps = typeof AWSQuickConnectPropsSchema.Type;

export const AWSQuickConnectResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "connect",
    resource: "quickconnect",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/QuickConnectArn"],
  });

export const AWSQuickConnectPropsSchema = annotateResourceSchema(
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
      }).check(resourcePattern_6),
    ]),
    Name: Schema.String.annotate({
      description: "The name of the quick connect.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the quick connect.",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
    ),
    QuickConnectConfig: QuickConnectConfig,
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSQuickConnectResourceSchema,
);

export type AWSQuickConnectOutputs = typeof AWSQuickConnectOutputsSchema.Type;

export const AWSQuickConnectOutputsSchema = Schema.Struct({
  QuickConnectArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) for the quick connect.",
    }).check(resourcePattern_7),
  ),
  QuickConnectType: Schema.optionalKey(
    Schema.Literals(["PHONE_NUMBER", "QUEUE", "USER"]).annotate({
      description:
        "The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE).",
    }),
  ),
});

export type AWSQuickConnectRequest = typeof AWSQuickConnectRequestSchema.Type;

export const AWSQuickConnectRequestSchema = Schema.Struct({
  InstanceArn: Schema.String.annotate({
    description: "The identifier of the Amazon Connect instance.",
  }).check(resourcePattern_6),
  Name: Schema.String.annotate({
    description: "The name of the quick connect.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the quick connect.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(250)),
  ),
  QuickConnectConfig: QuickConnectConfig,
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSQuickConnectResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQuickConnectResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("connect"),
  resource: Schema.tag("quickconnect"),
});

/**
 * The AWSQuickConnectResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQuickConnectResource<
  Props = AWSQuickConnectProps,
> extends ResourceDeclaration<
  typeof AWSQuickConnectResourceTypeSchema.Type,
  Props
> {
  /**
   * The QuickConnectArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QuickConnectArn() {
    return this.readOutput(
      "QuickConnectArn",
      Schema.requiredKey(AWSQuickConnectOutputsSchema.fields.QuickConnectArn),
    );
  }
  /**
   * The QuickConnectType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QuickConnectType() {
    return this.readOutput(
      "QuickConnectType",
      Schema.requiredKey(AWSQuickConnectOutputsSchema.fields.QuickConnectType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSQuickConnectOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSQuickConnectOutputsSchema.fields, name);
  }
}

/**
 * The createAWSQuickConnectDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQuickConnectDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQuickConnectResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQuickConnectResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQuickConnectResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQuickConnectResource(fields);
}

/**
 * The AWSQuickConnect function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQuickConnect = Effect.fn("AWSQuickConnect")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSQuickConnectProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSQuickConnectPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSQuickConnectResourceTypeSchema,
    {
      propsSchema: AWSQuickConnectPropsSchema,
      requestSchema: AWSQuickConnectRequestSchema,
      outputsSchema: AWSQuickConnectOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSQuickConnectResource = createAWSQuickConnectDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
