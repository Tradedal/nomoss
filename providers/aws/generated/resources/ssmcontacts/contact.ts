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
  new globalThis.RegExp("^[a-z0-9_\\-\\.]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_\\-\\s]*$", "u"),
);

const ContactTargetInfo = Schema.Struct({
  ContactId: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the contact.",
  }),
  IsEssential: Schema.Boolean.annotate({
    description:
      "A Boolean value determining if the contact's acknowledgement stops the progress of stages in the plan.",
  }),
}).annotate({
  description:
    "The contact that SSM Incident Manager is engaging during an incident.",
  identifier: "ContactTargetInfo",
});

const ChannelTargetInfo = Schema.Struct({
  ChannelId: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the contact channel.",
  }),
  RetryIntervalInMinutes: Schema.Number.annotate({
    description:
      "The number of minutes to wait to retry sending engagement in the case the engagement initially fails.",
  }).check(Schema.isInt()),
}).annotate({
  description:
    "Information about the contact channel that SSM Incident Manager uses to engage the contact.",
  identifier: "ChannelTargetInfo",
});

const Targets = Schema.Union(
  [
    Schema.Struct({
      ContactTargetInfo: Schema.optionalKey(ContactTargetInfo),
      ChannelTargetInfo: ChannelTargetInfo,
    }).annotate({
      description:
        "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
    }),
    Schema.Struct({
      ContactTargetInfo: ContactTargetInfo,
      ChannelTargetInfo: Schema.optionalKey(ChannelTargetInfo),
    }).annotate({
      description:
        "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Targets" });

const Stage = Schema.Union(
  [
    Schema.Struct({
      DurationInMinutes: Schema.Number.annotate({
        description: "The time to wait until beginning the next stage.",
      }).check(Schema.isInt()),
      Targets: Schema.optionalKey(
        Schema.Array(Targets).annotate({
          description:
            "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
        }),
      ),
      RotationIds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: "List of Rotation Ids to associate with Contact",
        }),
      ),
    }).annotate({
      description:
        "A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.",
    }),
    Schema.Struct({
      DurationInMinutes: Schema.optionalKey(
        Schema.Number.annotate({
          description: "The time to wait until beginning the next stage.",
        }).check(Schema.isInt()),
      ),
      Targets: Schema.optionalKey(
        Schema.Array(Targets).annotate({
          description:
            "The contacts or contact methods that the escalation plan or engagement plan is engaging.",
        }),
      ),
      RotationIds: Schema.Array(Schema.String).annotate({
        description: "List of Rotation Ids to associate with Contact",
      }),
    }).annotate({
      description:
        "A set amount of time that an escalation plan or engagement plan engages the specified contacts or contact methods.",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Stage" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The key name of the tag" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Alias: Schema.String.annotate({
    description:
      "Alias of the contact. String value with 20 to 256 characters. Only alphabetical, numeric characters, dash, or underscore allowed.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_1,
  ),
  DisplayName: Schema.String.annotate({
    description:
      "Name of the contact. String value with 3 to 256 characters. Only alphabetical, space, numeric characters, dash, or underscore allowed.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_2,
  ),
  Type: Schema.Literals(["PERSONAL", "ESCALATION", "ONCALL_SCHEDULE"]).annotate(
    {
      description:
        "Contact type, which specify type of contact. Currently supported values: “PERSONAL”, “SHARED”, “OTHER“.",
    },
  ),
  Plan: Schema.optionalKey(
    Schema.Array(Stage).annotate({
      description:
        "The stages that an escalation plan or engagement plan engages contacts and contact methods in.",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSContactProps = typeof AWSContactPropsSchema.Type;

export const AWSContactResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ssmcontacts",
  resource: "contact",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Alias"], ["Type"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSContactPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContactResourceSchema,
);

export type AWSContactOutputs = typeof AWSContactOutputsSchema.Type;

export const AWSContactOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the contact.",
    }),
  ),
});

export type AWSContactRequest = typeof AWSContactRequestSchema.Type;

export const AWSContactRequestSchema = ResourceInputProperties;

/**
 * The AWSContactResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmcontacts"),
  resource: Schema.tag("contact"),
});

/**
 * The AWSContactResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactResource<
  Props = AWSContactProps,
> extends ResourceDeclaration<typeof AWSContactResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSContactOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContactOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSContactOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContactDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactResource(fields);
}

/**
 * The AWSContact function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContact = Effect.fn("AWSContact")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContactProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSContactPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContactResourceTypeSchema,
    {
      propsSchema: AWSContactPropsSchema,
      requestSchema: AWSContactRequestSchema,
      outputsSchema: AWSContactOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContactResource = createAWSContactDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
