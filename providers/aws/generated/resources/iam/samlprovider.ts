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

export const AWSSAMLProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("samlprovider"),
});

/**
 * The AWSSAMLProviderResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSSAMLProviderResource<
  Props = AWSSAMLProviderProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "samlprovider";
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
        resource: "samlprovider",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSSAMLProviderOutputs>["Arn"] {
    const value: Required<AWSSAMLProviderOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSSAMLProviderOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The SamlProviderUUID getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SamlProviderUUID(): Required<AWSSAMLProviderOutputs>["SamlProviderUUID"] {
    const value: Required<AWSSAMLProviderOutputs>["SamlProviderUUID"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SamlProviderUUID",
        Schema.requiredKey(
          AWSSAMLProviderOutputsSchema.fields.SamlProviderUUID,
        ),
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
  output<Name extends keyof typeof AWSSAMLProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSAMLProviderOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSSAMLProviderDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSSAMLProviderDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSAMLProviderResource<Props> {
  const resource: AWSSAMLProviderResource<Props> =
    new AWSSAMLProviderResource<Props>(key, props, binding);
  return resource;
}

export const AWSSAMLProvider = Effect.fn("AWSSAMLProvider")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSSAMLProviderProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSSAMLProviderPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSSAMLProviderResourceTypeSchema, {
    propsSchema: AWSSAMLProviderPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSSAMLProviderRequestSchema,
    outputsSchema: AWSSAMLProviderOutputsSchema,
    props,
  });
  const resource: AWSSAMLProviderResource = createAWSSAMLProviderDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
