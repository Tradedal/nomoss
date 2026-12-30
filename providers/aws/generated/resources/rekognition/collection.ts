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
  new globalThis.RegExp("^[a-zA-Z0-9_\\.\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z0-9+\\-=\\._:\\/@]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9+\\-=\\._:\\/@]+$", "u"),
);

const CollectionId = Schema.String.annotate({
  description: "The name of the collection",
}).check(
  Schema.isMaxCodePoints(255),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp ^[a-zA-Z0-9_\\.\\-]+$",
    identifier: "CollectionId",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(128), resourcePattern_2),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256), resourcePattern_3),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CollectionId: CollectionId,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(200), Schema.isUnique()),
  ),
});

const Arn = Schema.String.annotate({
  format:
    "(^arn:[a-z\\d-]+:rekognition:[a-z\\d-]+:\\d{12}:collection\\/([a-zA-Z0-9_.\\-]+){1,255})",
}).check(
  Schema.isMaxCodePoints(2048).annotate({
    expected: "a string with at most 2048 code points",
    identifier: "Arn",
  }),
);

export type AWSCollectionProps = typeof AWSCollectionPropsSchema.Type;

export const AWSCollectionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "rekognition",
  resource: "collection",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["CollectionId"]],
  },
  primaryIdentifier: ["/properties/CollectionId"],
});

export const AWSCollectionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCollectionResourceSchema,
);

export type AWSCollectionOutputs = typeof AWSCollectionOutputsSchema.Type;

export const AWSCollectionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  CollectionId: CollectionId,
});

export type AWSCollectionRequest = typeof AWSCollectionRequestSchema.Type;

export const AWSCollectionRequestSchema = ResourceInputProperties;

/**
 * The AWSCollectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCollectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("rekognition"),
  resource: Schema.tag("collection"),
});

/**
 * The AWSCollectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCollectionResource<
  Props = AWSCollectionProps,
> extends ResourceDeclaration<
  typeof AWSCollectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCollectionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CollectionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CollectionId() {
    return this.readOutput(
      "CollectionId",
      AWSCollectionOutputsSchema.fields.CollectionId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCollectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCollectionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCollectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCollectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCollectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCollectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCollectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCollectionResource(fields);
}

/**
 * The AWSCollection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCollection = Effect.fn("AWSCollection")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCollectionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCollectionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCollectionResourceTypeSchema,
    {
      propsSchema: AWSCollectionPropsSchema,
      requestSchema: AWSCollectionRequestSchema,
      outputsSchema: AWSCollectionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCollectionResource = createAWSCollectionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
