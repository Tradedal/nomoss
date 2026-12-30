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
    "arn:[-\\w+=\\/,.@]+:[-\\w+=\\/,.@]+:[-\\w+=\\/,.@]*:[0-9]+:([\\w+=\\/,.@:-]+)*",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "[a-zA-Z 0-9_\\-+'&amp;\\uD83C-\\uDBFF\\uDC00-\\uDFFF\\u2000-\\u3300]+",
    "u",
  ),
);

const ResourceInputProperties = Schema.Struct({
  ContactId: Schema.optionalKey(
    Schema.String.annotate({
      description: "ARN of the contact resource",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  ChannelName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device name. String of 6 to 50 alphabetical, numeric, dash, and underscore characters.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_2,
    ),
  ),
  ChannelType: Schema.optionalKey(
    Schema.Literals(["SMS", "VOICE", "EMAIL"]).annotate({
      description:
        "Device type, which specify notification channel. Currently supported values: “SMS”, “VOICE”, “EMAIL”, “CHATBOT.",
    }),
  ),
  DeferActivation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "If you want to activate the channel at a later time, you can choose to defer activation. SSM Incident Manager can't engage your contact channel until it has been activated.",
    }),
  ),
  ChannelAddress: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The details that SSM Incident Manager uses when trying to engage the contact channel.",
    }),
  ),
});

export type AWSContactChannelProps = typeof AWSContactChannelPropsSchema.Type;

export const AWSContactChannelResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ssmcontacts",
    resource: "contactchannel",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ContactId"], ["ChannelType"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSContactChannelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContactChannelResourceSchema,
);

export type AWSContactChannelOutputs =
  typeof AWSContactChannelOutputsSchema.Type;

export const AWSContactChannelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the engagement to a contact channel.",
    }),
  ),
});

export type AWSContactChannelRequest =
  typeof AWSContactChannelRequestSchema.Type;

export const AWSContactChannelRequestSchema = ResourceInputProperties;

/**
 * The AWSContactChannelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContactChannelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ssmcontacts"),
  resource: Schema.tag("contactchannel"),
});

/**
 * The AWSContactChannelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContactChannelResource<
  Props = AWSContactChannelProps,
> extends ResourceDeclaration<
  typeof AWSContactChannelResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSContactChannelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContactChannelOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContactChannelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContactChannelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContactChannelDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContactChannelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContactChannelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContactChannelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContactChannelResource(fields);
}

/**
 * The AWSContactChannel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContactChannel = Effect.fn("AWSContactChannel")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSContactChannelProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSContactChannelPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSContactChannelResourceTypeSchema,
      {
        propsSchema: AWSContactChannelPropsSchema,
        requestSchema: AWSContactChannelRequestSchema,
        outputsSchema: AWSContactChannelOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSContactChannelResource =
      createAWSContactChannelDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
