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
  new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "-----BEGIN PUBLIC KEY-----\\r?\\n([a-zA-Z0-9+/=\\r\\n]+)\\r?\\n-----END PUBLIC KEY-----(\\r?\\n)?",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:public-key\\/[a-zA-Z0-9-]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Name of the public key to be imported. The value does not need to be unique.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
  PublicKeyMaterial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The public portion of a customer-generated key pair. This field is required to create the AWS::IVS::PublicKey resource.",
    }).check(resourcePattern_2),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of key-value pairs that contain metadata for the asset model.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSPublicKeyProps = typeof AWSPublicKeyPropsSchema.Type;

export const AWSPublicKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ivs",
  resource: "publickey",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PublicKeyMaterial"], ["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSPublicKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublicKeyResourceSchema,
);

export type AWSPublicKeyOutputs = typeof AWSPublicKeyOutputsSchema.Type;

export const AWSPublicKeyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Key-pair identifier." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  Fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: "Key-pair identifier." }),
  ),
});

export type AWSPublicKeyRequest = typeof AWSPublicKeyRequestSchema.Type;

export const AWSPublicKeyRequestSchema = ResourceInputProperties;

/**
 * The AWSPublicKeyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPublicKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("publickey"),
});

/**
 * The AWSPublicKeyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPublicKeyResource<
  Props = AWSPublicKeyProps,
> extends ResourceDeclaration<
  typeof AWSPublicKeyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPublicKeyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Fingerprint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Fingerprint() {
    return this.readOutput(
      "Fingerprint",
      Schema.requiredKey(AWSPublicKeyOutputsSchema.fields.Fingerprint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPublicKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPublicKeyOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPublicKeyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPublicKeyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPublicKeyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPublicKeyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPublicKeyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPublicKeyResource(fields);
}

/**
 * The AWSPublicKey function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPublicKey = Effect.fn("AWSPublicKey")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPublicKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSPublicKeyPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPublicKeyResourceTypeSchema,
    {
      propsSchema: AWSPublicKeyPropsSchema,
      requestSchema: AWSPublicKeyRequestSchema,
      outputsSchema: AWSPublicKeyOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPublicKeyResource = createAWSPublicKeyDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
