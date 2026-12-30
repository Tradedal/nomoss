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

const PublicCertificateAuthority = Schema.Struct({
  AllowedKeyAlgorithms: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The allowed key algorithms for certificates issued via this endpoint.",
    }),
  ),
}).annotate({
  description: "Configuration for the public certificate authority.",
  identifier: "PublicCertificateAuthority",
});

const CertificateAuthority = Schema.Struct({
  PublicCertificateAuthority: PublicCertificateAuthority,
}).annotate({
  description: "The certificate authority configuration for the ACME endpoint.",
  identifier: "CertificateAuthority",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description: "The value for the tag.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AuthorizationBehavior: Schema.String.annotate({
    description: "The authorization behavior for the ACME endpoint.",
  }),
  Contact: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Whether contact information is required for the ACME endpoint.",
    }),
  ),
  CertificateAuthority: CertificateAuthority,
  CertificateTags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "Tags applied to certificates issued via this endpoint.",
      })
      .check(Schema.isMaxLength(50)),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        Key: Schema.String.annotate({
          description: "The key name of the tag.",
        }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
        Value: Schema.String.annotate({
          description: "The value for the tag.",
        }).check(Schema.isMaxCodePoints(256)),
      }),
    )
      .annotate({ description: "Tags associated with the ACME endpoint." })
      .check(Schema.isMaxLength(50)),
  ),
});

export type AWSAcmeEndpointProps = typeof AWSAcmeEndpointPropsSchema.Type;

export const AWSAcmeEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "certificatemanager",
    resource: "acmeendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CertificateTags"]],
    },
    primaryIdentifier: ["/properties/AcmeEndpointArn"],
  });

export const AWSAcmeEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAcmeEndpointResourceSchema,
);

export type AWSAcmeEndpointOutputs = typeof AWSAcmeEndpointOutputsSchema.Type;

export const AWSAcmeEndpointOutputsSchema = Schema.Struct({
  AcmeEndpointArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the ACME endpoint.",
    }),
  ),
  EndpointUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ACME directory URL for the endpoint.",
    }),
  ),
});

export type AWSAcmeEndpointRequest = typeof AWSAcmeEndpointRequestSchema.Type;

export const AWSAcmeEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSAcmeEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAcmeEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("certificatemanager"),
  resource: Schema.tag("acmeendpoint"),
});

/**
 * The AWSAcmeEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAcmeEndpointResource<
  Props = AWSAcmeEndpointProps,
> extends ResourceDeclaration<
  typeof AWSAcmeEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The AcmeEndpointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AcmeEndpointArn() {
    return this.readOutput(
      "AcmeEndpointArn",
      Schema.requiredKey(AWSAcmeEndpointOutputsSchema.fields.AcmeEndpointArn),
    );
  }
  /**
   * The EndpointUrl getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointUrl() {
    return this.readOutput(
      "EndpointUrl",
      Schema.requiredKey(AWSAcmeEndpointOutputsSchema.fields.EndpointUrl),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAcmeEndpointOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAcmeEndpointOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAcmeEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAcmeEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAcmeEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAcmeEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAcmeEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAcmeEndpointResource(fields);
}

/**
 * The AWSAcmeEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAcmeEndpoint = Effect.fn("AWSAcmeEndpoint")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAcmeEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAcmeEndpointPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSAcmeEndpointResourceTypeSchema,
    {
      propsSchema: AWSAcmeEndpointPropsSchema,
      requestSchema: AWSAcmeEndpointRequestSchema,
      outputsSchema: AWSAcmeEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSAcmeEndpointResource = createAWSAcmeEndpointDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
