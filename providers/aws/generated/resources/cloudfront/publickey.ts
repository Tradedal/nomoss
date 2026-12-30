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

const PublicKeyConfig = Schema.Struct({
  CallerReference: Schema.String.annotate({
    description:
      "A string included in the request to help make sure that the request can't be replayed.",
  }),
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A comment to describe the public key. The comment cannot be longer than 128 characters.",
    }),
  ),
  EncodedKey: Schema.String.annotate({
    description:
      "The public key that you can use with [signed URLs and signed cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html), or with [field-level encryption](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html).",
  }),
  Name: Schema.String.annotate({
    description: "A name to help identify the public key.",
  }),
}).annotate({
  description:
    "Configuration information about a public key that you can use with [signed URLs and signed cookies](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html), or with [field-level encryption](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html).\n CloudFront supports signed URLs and signed cookies with RSA 2048 or ECDSA 256 key signatures. Field-level encryption is only compatible with RSA 2048 key signatures.",
  identifier: "PublicKeyConfig",
});

const ResourceInputProperties = Schema.Struct({
  PublicKeyConfig: PublicKeyConfig,
});

export type AWSPublicKeyProps = typeof AWSPublicKeyPropsSchema.Type;

export const AWSPublicKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudfront",
  resource: "publickey",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSPublicKeyPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPublicKeyResourceSchema,
);

export type AWSPublicKeyOutputs = typeof AWSPublicKeyOutputsSchema.Type;

export const AWSPublicKeyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  CreatedTime: Schema.optionalKey(Schema.String.annotate({ description: "" })),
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
  service: Schema.tag("cloudfront"),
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
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPublicKeyOutputsSchema.fields.Id),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSPublicKeyOutputsSchema.fields.CreatedTime),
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
