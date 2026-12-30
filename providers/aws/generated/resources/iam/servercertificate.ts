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
    stateSecretInputKeys: ["PrivateKey"],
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

/**
 * The AWSServerCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSServerCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iam"),
  resource: Schema.tag("servercertificate"),
});

/**
 * The AWSServerCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSServerCertificateResource<
  Props = AWSServerCertificateProps,
> extends ResourceDeclaration<
  typeof AWSServerCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSServerCertificateOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ServerCertificateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServerCertificateName() {
    return this.readOutput(
      "ServerCertificateName",
      Schema.requiredKey(
        AWSServerCertificateOutputsSchema.fields.ServerCertificateName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSServerCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSServerCertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSServerCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSServerCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSServerCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSServerCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSServerCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSServerCertificateResource(fields);
}

/**
 * The AWSServerCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSServerCertificate = Effect.fn("AWSServerCertificate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSServerCertificateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSServerCertificatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSServerCertificateResourceTypeSchema,
      {
        propsSchema: AWSServerCertificatePropsSchema,
        requestSchema: AWSServerCertificateRequestSchema,
        outputsSchema: AWSServerCertificateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSServerCertificateResource =
      createAWSServerCertificateDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
