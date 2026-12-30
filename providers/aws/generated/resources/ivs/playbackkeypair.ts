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
    "^arn:aws:ivs:[a-z0-9-]+:[0-9]+:playback-key\\/[a-zA-Z0-9-]+$",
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
        "An arbitrary string (a nickname) assigned to a playback key pair that helps the customer identify that resource. The value does not need to be unique.",
    }).check(Schema.isMaxCodePoints(128), resourcePattern_1),
  ),
  PublicKeyMaterial: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The public portion of a customer-generated key pair. This field is required to create the AWS::IVS::PlaybackKeyPair resource.",
    }),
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

export type AWSPlaybackKeyPairProps = typeof AWSPlaybackKeyPairPropsSchema.Type;

export const AWSPlaybackKeyPairResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ivs",
    resource: "playbackkeypair",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PublicKeyMaterial"], ["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSPlaybackKeyPairPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPlaybackKeyPairResourceSchema,
);

export type AWSPlaybackKeyPairOutputs =
  typeof AWSPlaybackKeyPairOutputsSchema.Type;

export const AWSPlaybackKeyPairOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "Key-pair identifier." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Fingerprint: Schema.optionalKey(
    Schema.String.annotate({ description: "Key-pair identifier." }),
  ),
});

export type AWSPlaybackKeyPairRequest =
  typeof AWSPlaybackKeyPairRequestSchema.Type;

export const AWSPlaybackKeyPairRequestSchema = ResourceInputProperties;

/**
 * The AWSPlaybackKeyPairResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPlaybackKeyPairResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ivs"),
  resource: Schema.tag("playbackkeypair"),
});

/**
 * The AWSPlaybackKeyPairResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPlaybackKeyPairResource<
  Props = AWSPlaybackKeyPairProps,
> extends ResourceDeclaration<
  typeof AWSPlaybackKeyPairResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSPlaybackKeyPairOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Fingerprint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Fingerprint() {
    return this.readOutput(
      "Fingerprint",
      Schema.requiredKey(AWSPlaybackKeyPairOutputsSchema.fields.Fingerprint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSPlaybackKeyPairOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSPlaybackKeyPairOutputsSchema.fields, name);
  }
}

/**
 * The createAWSPlaybackKeyPairDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPlaybackKeyPairDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSPlaybackKeyPairResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPlaybackKeyPairResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPlaybackKeyPairResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPlaybackKeyPairResource(fields);
}

/**
 * The AWSPlaybackKeyPair function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPlaybackKeyPair = Effect.fn("AWSPlaybackKeyPair")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSPlaybackKeyPairProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSPlaybackKeyPairPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSPlaybackKeyPairResourceTypeSchema,
      {
        propsSchema: AWSPlaybackKeyPairPropsSchema,
        requestSchema: AWSPlaybackKeyPairRequestSchema,
        outputsSchema: AWSPlaybackKeyPairOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSPlaybackKeyPairResource =
      createAWSPlaybackKeyPairDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
