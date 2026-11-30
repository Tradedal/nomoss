// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "../../../../../src/core/resource/resourceOutputBinding.js";

interface Certificate {
  readonly CertificateArn?: string;
}

const Certificate = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Certificate" });

export interface AWSListenerCertificateProps {
  readonly ListenerArn: string;
  readonly Certificates: ReadonlyArray<Certificate>;
}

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
  Schema.Struct({
    ListenerArn: Schema.String,
    Certificates: Schema.Array(Certificate).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
  AWSListenerCertificateResourceSchema,
);

export interface AWSListenerCertificateOutputs {
  readonly Id?: string;
}

export const AWSListenerCertificateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export interface AWSListenerCertificateRequest {
  readonly ListenerArn: string;
  readonly Certificates: ReadonlyArray<Certificate>;
}

export const AWSListenerCertificateRequestSchema = Schema.Struct({
  ListenerArn: Schema.String,
  Certificates: Schema.Array(Certificate).check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  ),
});

/**
 * The AWSListenerCertificateRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSListenerCertificateRelationshipIssues = [];

export const AWSListenerCertificateResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("elasticloadbalancingv2"),
  resource: Schema.Literal("listenercertificate"),
});

/**
 * The AWSListenerCertificateResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
}

/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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

/**
 * The AWSListenerCertificate resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSListenerCertificate = Effect.fn("AWSListenerCertificate")(
  function* (input: { logicalId: string; props: AWSListenerCertificateProps }) {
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
