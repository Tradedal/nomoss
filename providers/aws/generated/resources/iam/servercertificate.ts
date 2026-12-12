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
  new globalThis.RegExp("[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[\\w+=,.@-]+", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("(\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F)", "u"),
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
  CertificateBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16384),
      resourcePattern_1,
    ),
  ),
  CertificateChain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(2097152),
      resourcePattern_1,
    ),
  ),
  ServerCertificateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_3,
    ),
  ),
  PrivateKey: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(16384),
      resourcePattern_1,
    ),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSServerCertificateProps =
  typeof AWSServerCertificatePropsSchema.Type;

export const AWSServerCertificateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iam",
    resource: "servercertificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ServerCertificateName"],
        ["PrivateKey"],
        ["CertificateBody"],
        ["CertificateChain"],
      ],
    },
    primaryIdentifier: ["/properties/ServerCertificateName"],
  });

export const AWSServerCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSServerCertificateResourceSchema,
);

export type AWSServerCertificateOutputs =
  typeof AWSServerCertificateOutputsSchema.Type;

export const AWSServerCertificateOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "Amazon Resource Name (ARN) of the server certificate",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1600)),
  ),
  ServerCertificateName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSServerCertificateRequest =
  typeof AWSServerCertificateRequestSchema.Type;

export const AWSServerCertificateRequestSchema = ResourceInputProperties;

export const AWSServerCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("iam"),
  resource: Schema.Literal("servercertificate"),
});

/**
 * The AWSServerCertificateResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSServerCertificateResource<
  Props = AWSServerCertificateProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "iam";
  readonly resource: "servercertificate";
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
        resource: "servercertificate",
      },
    });
  }
  /**
   * The Arn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Arn(): Required<AWSServerCertificateOutputs>["Arn"] {
    const value: Required<AWSServerCertificateOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSServerCertificateOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * The ServerCertificateName getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get ServerCertificateName(): Required<AWSServerCertificateOutputs>["ServerCertificateName"] {
    const value: Required<AWSServerCertificateOutputs>["ServerCertificateName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ServerCertificateName",
        Schema.requiredKey(
          AWSServerCertificateOutputsSchema.fields.ServerCertificateName,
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
  output<Name extends keyof typeof AWSServerCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSServerCertificateOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSServerCertificateDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSServerCertificateDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServerCertificateResource<Props> {
  const resource: AWSServerCertificateResource<Props> =
    new AWSServerCertificateResource<Props>(key, props, binding);
  return resource;
}

export const AWSServerCertificate = Effect.fn("AWSServerCertificate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSServerCertificateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSServerCertificatePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSServerCertificateResourceTypeSchema, {
      propsSchema: AWSServerCertificatePropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSServerCertificateRequestSchema,
      outputsSchema: AWSServerCertificateOutputsSchema,
      props,
    });
    const resource: AWSServerCertificateResource =
      createAWSServerCertificateDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
