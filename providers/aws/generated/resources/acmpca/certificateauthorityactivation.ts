// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSCertificateAuthorityActivationProps =
  typeof AWSCertificateAuthorityActivationPropsSchema.Type;

export const AWSCertificateAuthorityActivationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "acmpca",
    resource: "certificateauthorityactivation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CertificateAuthorityArn"]],
    },
    primaryIdentifier: ["/properties/CertificateAuthorityArn"],
  });

export const AWSCertificateAuthorityActivationPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      CertificateAuthorityArn: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("acmpca"),
              resource: Schema.Literal("certificateauthority"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Arn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "Arn of the Certificate Authority.",
        }),
      ]),
      Certificate: Schema.String.annotate({
        description:
          "Certificate Authority certificate that will be installed in the Certificate Authority.",
      }),
      CertificateChain: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Certificate chain for the Certificate Authority certificate.",
        }),
      ),
      Status: Schema.optionalKey(
        Schema.String.annotate({
          description: "The status of the Certificate Authority.",
        }),
      ),
    }),
    AWSCertificateAuthorityActivationResourceSchema,
  );

export type AWSCertificateAuthorityActivationOutputs =
  typeof AWSCertificateAuthorityActivationOutputsSchema.Type;

export const AWSCertificateAuthorityActivationOutputsSchema = Schema.Struct({
  CompleteCertificateChain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The complete certificate chain, including the Certificate Authority certificate.",
    }),
  ),
  CertificateAuthorityArn: Schema.String.annotate({
    description: "Arn of the Certificate Authority.",
  }),
});

export type AWSCertificateAuthorityActivationRequest =
  typeof AWSCertificateAuthorityActivationRequestSchema.Type;

export const AWSCertificateAuthorityActivationRequestSchema = Schema.Struct({
  CertificateAuthorityArn: Schema.String.annotate({
    description: "Arn of the Certificate Authority.",
  }),
  Certificate: Schema.String.annotate({
    description:
      "Certificate Authority certificate that will be installed in the Certificate Authority.",
  }),
  CertificateChain: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Certificate chain for the Certificate Authority certificate.",
    }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status of the Certificate Authority.",
    }),
  ),
});

/**
 * The AWSCertificateAuthorityActivationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCertificateAuthorityActivationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("acmpca"),
    resource: Schema.tag("certificateauthorityactivation"),
  });

/**
 * The AWSCertificateAuthorityActivationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCertificateAuthorityActivationResource<
  Props = AWSCertificateAuthorityActivationProps,
> extends ResourceDeclaration<
  typeof AWSCertificateAuthorityActivationResourceTypeSchema.Type,
  Props
> {
  /**
   * The CompleteCertificateChain getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CompleteCertificateChain() {
    return this.readOutput(
      "CompleteCertificateChain",
      Schema.requiredKey(
        AWSCertificateAuthorityActivationOutputsSchema.fields
          .CompleteCertificateChain,
      ),
    );
  }
  /**
   * The CertificateAuthorityArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CertificateAuthorityArn() {
    return this.readOutput(
      "CertificateAuthorityArn",
      AWSCertificateAuthorityActivationOutputsSchema.fields
        .CertificateAuthorityArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSCertificateAuthorityActivationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCertificateAuthorityActivationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCertificateAuthorityActivationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCertificateAuthorityActivationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCertificateAuthorityActivationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCertificateAuthorityActivationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCertificateAuthorityActivationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCertificateAuthorityActivationResource(fields);
}

/**
 * The AWSCertificateAuthorityActivation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCertificateAuthorityActivation = Effect.fn(
  "AWSCertificateAuthorityActivation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCertificateAuthorityActivationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCertificateAuthorityActivationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCertificateAuthorityActivationResourceTypeSchema,
    {
      propsSchema: AWSCertificateAuthorityActivationPropsSchema,
      requestSchema: AWSCertificateAuthorityActivationRequestSchema,
      outputsSchema: AWSCertificateAuthorityActivationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCertificateAuthorityActivationResource =
    createAWSCertificateAuthorityActivationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
