// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSOIDCProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("oidcprovider"),
});

/**
 * The AWSOIDCProviderResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSOIDCProviderResource<
  Props = AWSOIDCProviderProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "oidcprovider";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "iam",
        resource: "oidcprovider",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSOIDCProviderOutputs>["Arn"] {
    const value: Required<AWSOIDCProviderOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSOIDCProviderOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSOIDCProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSOIDCProviderOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSOIDCProviderDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSOIDCProviderDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOIDCProviderResource<Props> {
  const resource: AWSOIDCProviderResource<Props> =
    new AWSOIDCProviderResource<Props>(key, props, binding);
  return resource;
}

export const AWSOIDCProvider = Effect.fn("AWSOIDCProvider")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSOIDCProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSOIDCProviderPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSOIDCProviderResourceTypeSchema, {
    propsSchema: AWSOIDCProviderPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSOIDCProviderRequestSchema,
    outputsSchema: AWSOIDCProviderOutputsSchema,
    props,
  });
  const resource: AWSOIDCProviderResource = createAWSOIDCProviderDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
