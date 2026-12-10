// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface Certificate {
  readonly CertificateArn?: string;
}
const Certificate = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Certificate" });
interface ResourceInputProperties {
  readonly ListenerArn: string;
  readonly Certificates: globalThis.ReadonlyArray<Certificate>;
}
const ResourceInputProperties = Schema.Struct({
  ListenerArn: Schema.String,
  Certificates: Schema.Array(Certificate).check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  ),
});
export type AWSListenerCertificateProps = ResourceInputProperties;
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
export interface AWSListenerCertificateOutputs {
  readonly Id?: string;
}
export const AWSListenerCertificateOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export type AWSListenerCertificateRequest = ResourceInputProperties;
export const AWSListenerCertificateRequestSchema = ResourceInputProperties;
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
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
