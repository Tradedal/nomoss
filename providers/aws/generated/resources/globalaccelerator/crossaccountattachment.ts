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
  new globalThis.RegExp("^[a-zA-Z0-9_-]{0,64}$", "u"),
);

const Resource = Schema.Struct({
  EndpointId: Schema.optionalKey(Schema.String),
  Cidr: Schema.optionalKey(Schema.String),
  Region: Schema.optionalKey(Schema.String),
}).annotate({
  description: "ARN of resource to share.",
  identifier: "Resource",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "Key of the tag. Value can be 1 to 127 characters.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(127)),
  Value: Schema.String.annotate({
    description: "Value for the tag. Value can be 1 to 255 characters.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
}).annotate({
  description:
    "Tag is a key-value pair associated with Cross Account Attachment.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The Friendly identifier of the attachment.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Principals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Principals to share the resources with.",
    }),
  ),
  Resources: Schema.optionalKey(
    Schema.Array(Resource).annotate({
      description: "Resources shared using the attachment.",
    }),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSCrossAccountAttachmentProps =
  typeof AWSCrossAccountAttachmentPropsSchema.Type;

export const AWSCrossAccountAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "globalaccelerator",
    resource: "crossaccountattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AttachmentArn"],
  });

export const AWSCrossAccountAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCrossAccountAttachmentResourceSchema,
);

export type AWSCrossAccountAttachmentOutputs =
  typeof AWSCrossAccountAttachmentOutputsSchema.Type;

export const AWSCrossAccountAttachmentOutputsSchema = Schema.Struct({
  AttachmentArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the attachment.",
    }),
  ),
});

export type AWSCrossAccountAttachmentRequest =
  typeof AWSCrossAccountAttachmentRequestSchema.Type;

export const AWSCrossAccountAttachmentRequestSchema = ResourceInputProperties;

/**
 * The AWSCrossAccountAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCrossAccountAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("globalaccelerator"),
  resource: Schema.tag("crossaccountattachment"),
});

/**
 * The AWSCrossAccountAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCrossAccountAttachmentResource<
  Props = AWSCrossAccountAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSCrossAccountAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The AttachmentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentArn() {
    return this.readOutput(
      "AttachmentArn",
      Schema.requiredKey(
        AWSCrossAccountAttachmentOutputsSchema.fields.AttachmentArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCrossAccountAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCrossAccountAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCrossAccountAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCrossAccountAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCrossAccountAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCrossAccountAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCrossAccountAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCrossAccountAttachmentResource(fields);
}

/**
 * The AWSCrossAccountAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCrossAccountAttachment = Effect.fn("AWSCrossAccountAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCrossAccountAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSCrossAccountAttachmentPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCrossAccountAttachmentResourceTypeSchema,
      {
        propsSchema: AWSCrossAccountAttachmentPropsSchema,
        requestSchema: AWSCrossAccountAttachmentRequestSchema,
        outputsSchema: AWSCrossAccountAttachmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCrossAccountAttachmentResource =
      createAWSCrossAccountAttachmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
