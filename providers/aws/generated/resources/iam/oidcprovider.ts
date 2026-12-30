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
  new globalThis.RegExp("[0-9A-Fa-f]{40}", "u"),
);

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  ClientIdList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    ),
  ),
  Url: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  ThumbprintList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(40),
        Schema.isMaxCodePoints(40),
        resourcePattern_1,
      ),
    ).check(Schema.isMaxLength(5)),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSOIDCProviderProps = typeof AWSOIDCProviderPropsSchema.Type;

export const AWSOIDCProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "oidcprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Url"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSOIDCProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOIDCProviderResourceSchema,
);

export type AWSOIDCProviderOutputs = typeof AWSOIDCProviderOutputsSchema.Type;

export const AWSOIDCProviderOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the OIDC provider",
    }).check(Schema.isMinCodePoints(20), Schema.isMaxCodePoints(2048)),
  ),
});

export type AWSOIDCProviderRequest = typeof AWSOIDCProviderRequestSchema.Type;

export const AWSOIDCProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSOIDCProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOIDCProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("oidcprovider"),
});

/**
 * The AWSOIDCProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOIDCProviderResource<
  Props = AWSOIDCProviderProps,
> extends ResourceDeclaration<
  typeof AWSOIDCProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSOIDCProviderOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOIDCProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOIDCProviderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOIDCProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOIDCProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOIDCProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOIDCProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOIDCProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOIDCProviderResource(fields);
}

/**
 * The AWSOIDCProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOIDCProvider = Effect.fn("AWSOIDCProvider")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOIDCProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSOIDCProviderPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOIDCProviderResourceTypeSchema,
    {
      propsSchema: AWSOIDCProviderPropsSchema,
      requestSchema: AWSOIDCProviderRequestSchema,
      outputsSchema: AWSOIDCProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOIDCProviderResource = createAWSOIDCProviderDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
