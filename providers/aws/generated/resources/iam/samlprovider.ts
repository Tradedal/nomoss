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
  new globalThis.RegExp("[A-Z0-9]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w._-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+", "u"),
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

const SAMLPrivateKey = Schema.Struct({
  KeyId: Schema.String.annotate({
    description: "The unique identifier for the SAML private key.",
  }).check(
    Schema.isMinCodePoints(22),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Timestamp: Schema.String.annotate({
    description:
      'The date and time, in <a href=\\"http://www.iso.org/iso/iso8601\\">ISO 8601 date-time </a> format, when the private key was uploaded.',
    format: "date-time",
  }),
}).annotate({
  description: "The private key metadata for the SAML provider",
  identifier: "SAMLPrivateKey",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  SamlMetadataDocument: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(1000),
      Schema.isMaxCodePoints(10000000),
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
  AssertionEncryptionMode: Schema.optionalKey(
    Schema.Literals(["Allowed", "Required"]).annotate({
      description: "The encryption setting for the SAML provider",
    }),
  ),
  AddPrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "The private key from your external identity provider",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16384),
      resourcePattern_3,
    ),
  ),
  RemovePrivateKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Key ID of the private key to remove",
    }).check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
  PrivateKeyList: Schema.optionalKey(
    Schema.Array(SAMLPrivateKey).check(Schema.isMaxLength(2)),
  ),
});

export type AWSSAMLProviderProps = typeof AWSSAMLProviderPropsSchema.Type;

export const AWSSAMLProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "samlprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    stateSecretInputKeys: ["AddPrivateKey"],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["AddPrivateKey"], ["RemovePrivateKey"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSSAMLProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSAMLProviderResourceSchema,
);

export type AWSSAMLProviderOutputs = typeof AWSSAMLProviderOutputsSchema.Type;

export const AWSSAMLProviderOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the SAML provider",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1600)),
  ),
  SamlProviderUUID: Schema.optionalKey(
    Schema.String.annotate({
      description: "The unique identifier assigned to the SAML provider",
    }).check(
      Schema.isMinCodePoints(22),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
  ),
});

export type AWSSAMLProviderRequest = typeof AWSSAMLProviderRequestSchema.Type;

export const AWSSAMLProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSSAMLProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSAMLProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("samlprovider"),
});

/**
 * The AWSSAMLProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSAMLProviderResource<
  Props = AWSSAMLProviderProps,
> extends ResourceDeclaration<
  typeof AWSSAMLProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSSAMLProviderOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SamlProviderUUID getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SamlProviderUUID() {
    return this.readOutput(
      "SamlProviderUUID",
      Schema.requiredKey(AWSSAMLProviderOutputsSchema.fields.SamlProviderUUID),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSAMLProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSAMLProviderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSAMLProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSAMLProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSAMLProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSAMLProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSAMLProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSAMLProviderResource(fields);
}

/**
 * The AWSSAMLProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSAMLProvider = Effect.fn("AWSSAMLProvider")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSAMLProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSSAMLProviderPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSAMLProviderResourceTypeSchema,
    {
      propsSchema: AWSSAMLProviderPropsSchema,
      requestSchema: AWSSAMLProviderRequestSchema,
      outputsSchema: AWSSAMLProviderOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSAMLProviderResource = createAWSSAMLProviderDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
