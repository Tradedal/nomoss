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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CertificateName: Schema.String.annotate({
    description: "The name for the certificate.",
  }),
  DomainName: Schema.String.annotate({
    description: "The domain name (e.g., example.com ) for the certificate.",
  }),
  SubjectAlternativeNames: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "An array of strings that specify the alternate domains (e.g., example2.com) and subdomains (e.g., blog.example.com) for the certificate.",
      })
      .check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSCertificateProps = typeof AWSCertificatePropsSchema.Type;

export const AWSCertificateResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "lightsail",
    resource: "certificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CertificateName"],
        ["DomainName"],
        ["SubjectAlternativeNames"],
      ],
    },
    primaryIdentifier: ["/properties/CertificateName"],
  },
);

export const AWSCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCertificateResourceSchema,
);

export type AWSCertificateOutputs = typeof AWSCertificateOutputsSchema.Type;

export const AWSCertificateOutputsSchema = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The validation status of the certificate.",
    }),
  ),
  CertificateName: Schema.String.annotate({
    description: "The name for the certificate.",
  }),
});

export type AWSCertificateRequest = typeof AWSCertificateRequestSchema.Type;

export const AWSCertificateRequestSchema = ResourceInputProperties;

/**
 * The AWSCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lightsail"),
  resource: Schema.tag("certificate"),
});

/**
 * The AWSCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateResource<
  Props = AWSCertificateProps,
> extends ResourceDeclaration<
  typeof AWSCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The CertificateArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateArn() {
    return this.readOutput(
      "CertificateArn",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.CertificateArn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCertificateOutputsSchema.fields.Status),
    );
  }
  /**
   * The CertificateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateName() {
    return this.readOutput(
      "CertificateName",
      AWSCertificateOutputsSchema.fields.CertificateName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCertificateOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateResource(fields);
}

/**
 * The AWSCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificate = Effect.fn("AWSCertificate")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCertificateProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCertificatePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCertificateResourceTypeSchema,
    {
      propsSchema: AWSCertificatePropsSchema,
      requestSchema: AWSCertificateRequestSchema,
      outputsSchema: AWSCertificateOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCertificateResource = createAWSCertificateDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
