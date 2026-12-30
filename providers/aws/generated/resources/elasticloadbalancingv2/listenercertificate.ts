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

const Certificate = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Certificate" });

const ResourceInputProperties = Schema.Struct({
  ListenerArn: Schema.String,
  Certificates: Schema.Array(Certificate).check(Schema.isUnique()),
});

export type AWSListenerCertificateProps =
  typeof AWSListenerCertificatePropsSchema.Type;

export const AWSListenerCertificateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticloadbalancingv2",
    resource: "listenercertificate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ListenerArn"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSListenerCertificatePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSListenerCertificateResourceSchema,
);

export type AWSListenerCertificateOutputs =
  typeof AWSListenerCertificateOutputsSchema.Type;

export const AWSListenerCertificateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSListenerCertificateRequest =
  typeof AWSListenerCertificateRequestSchema.Type;

export const AWSListenerCertificateRequestSchema = ResourceInputProperties;

/**
 * The AWSListenerCertificateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSListenerCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticloadbalancingv2"),
  resource: Schema.tag("listenercertificate"),
});

/**
 * The AWSListenerCertificateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSListenerCertificateResource<
  Props = AWSListenerCertificateProps,
> extends ResourceDeclaration<
  typeof AWSListenerCertificateResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSListenerCertificateOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSListenerCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSListenerCertificateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSListenerCertificateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSListenerCertificateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSListenerCertificateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListenerCertificateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSListenerCertificateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSListenerCertificateResource(fields);
}

/**
 * The AWSListenerCertificate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSListenerCertificate = Effect.fn("AWSListenerCertificate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSListenerCertificateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSListenerCertificatePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSListenerCertificateResourceTypeSchema,
      {
        propsSchema: AWSListenerCertificatePropsSchema,
        requestSchema: AWSListenerCertificateRequestSchema,
        outputsSchema: AWSListenerCertificateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSListenerCertificateResource =
      createAWSListenerCertificateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
