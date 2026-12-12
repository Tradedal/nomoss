// Generated from the CloudFormation Registry resource schema. Do not edit.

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

export const AWSListenerCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("elasticloadbalancingv2"),
  resource: Schema.Literal("listenercertificate"),
});

/**
 * The AWSListenerCertificateResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSListenerCertificateResource<
  Props = AWSListenerCertificateProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "elasticloadbalancingv2";
  readonly resource: "listenercertificate";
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
        service: "elasticloadbalancingv2",
        resource: "listenercertificate",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSListenerCertificateOutputs>["Id"] {
    const value: Required<AWSListenerCertificateOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSListenerCertificateOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSListenerCertificateOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSListenerCertificateOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSListenerCertificateDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSListenerCertificateDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSListenerCertificateResource<Props> {
  const resource: AWSListenerCertificateResource<Props> =
    new AWSListenerCertificateResource<Props>(key, props, binding);
  return resource;
}

export const AWSListenerCertificate = Effect.fn("AWSListenerCertificate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSListenerCertificateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSListenerCertificatePropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(
      AWSListenerCertificateResourceTypeSchema,
      {
        propsSchema: AWSListenerCertificatePropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSListenerCertificateRequestSchema,
        outputsSchema: AWSListenerCertificateOutputsSchema,
        props,
      },
    );
    const resource: AWSListenerCertificateResource =
      createAWSListenerCertificateDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
