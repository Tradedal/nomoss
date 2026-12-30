// Generated from the CloudFormation Registry resource schema. Do not edit.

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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag value." }).check(
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  KeyName: Schema.String.annotate({
    description:
      "A unique name for the key pair.\n Constraints: Up to 255 ASCII characters",
  }),
  KeyType: Schema.optionalKey(
    Schema.Literals(["rsa", "ed25519"]).annotate({
      description:
        "The type of key pair. Note that ED25519 keys are not supported for Windows instances.\n If the ``PublicKeyMaterial`` property is specified, the ``KeyType`` property is ignored, and the key type is inferred from the ``PublicKeyMaterial`` value.\n Default: ``rsa``",
    }),
  ),
  KeyFormat: Schema.optionalKey(
    Schema.Literals(["pem", "ppk"]).annotate({
      description: "The format of the key pair.\n Default: ``pem``",
    }),
  ),
  PublicKeyMaterial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The public key material. The ``PublicKeyMaterial`` property is used to import a key pair. If this property is not specified, then a new key pair will be created.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "The tags to apply to the key pair." })
      .check(Schema.isUnique()),
  ),
});

export type AWSKeyPairProps = typeof AWSKeyPairPropsSchema.Type;

export const AWSKeyPairResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "keypair",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["KeyName"],
      ["KeyType"],
      ["KeyFormat"],
      ["PublicKeyMaterial"],
      ["Tags"],
    ],
  },
  primaryIdentifier: ["/properties/KeyName"],
});

export const AWSKeyPairPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSKeyPairResourceSchema,
);

export type AWSKeyPairOutputs = typeof AWSKeyPairOutputsSchema.Type;

export const AWSKeyPairOutputsSchema = Schema.Struct({
  KeyPairId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  KeyFingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  KeyName: Schema.String.annotate({
    description:
      "A unique name for the key pair.\n Constraints: Up to 255 ASCII characters",
  }),
});

export type AWSKeyPairRequest = typeof AWSKeyPairRequestSchema.Type;

export const AWSKeyPairRequestSchema = ResourceInputProperties;

/**
 * The AWSKeyPairResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSKeyPairResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("keypair"),
});

/**
 * The AWSKeyPairResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSKeyPairResource<
  Props = AWSKeyPairProps,
> extends ResourceDeclaration<typeof AWSKeyPairResourceTypeSchema.Type, Props> {
  /**
   * The KeyPairId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyPairId() {
    return this.readOutput(
      "KeyPairId",
      Schema.requiredKey(AWSKeyPairOutputsSchema.fields.KeyPairId),
    );
  }
  /**
   * The KeyFingerprint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyFingerprint() {
    return this.readOutput(
      "KeyFingerprint",
      Schema.requiredKey(AWSKeyPairOutputsSchema.fields.KeyFingerprint),
    );
  }
  /**
   * The KeyName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KeyName() {
    return this.readOutput("KeyName", AWSKeyPairOutputsSchema.fields.KeyName);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSKeyPairOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSKeyPairOutputsSchema.fields, name);
  }
}

/**
 * The createAWSKeyPairDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSKeyPairDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSKeyPairResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSKeyPairResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSKeyPairResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSKeyPairResource(fields);
}

/**
 * The AWSKeyPair function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSKeyPair = Effect.fn("AWSKeyPair")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSKeyPairProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSKeyPairPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSKeyPairResourceTypeSchema,
    {
      propsSchema: AWSKeyPairPropsSchema,
      requestSchema: AWSKeyPairRequestSchema,
      outputsSchema: AWSKeyPairOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSKeyPairResource = createAWSKeyPairDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
