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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface CustomDomainConfigType {
  readonly CertificateArn?: string;
}
const CustomDomainConfigType = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CustomDomainConfigType" });
interface FailoverType {
  readonly SecondaryRegion: string;
  readonly PrimaryRoute53HealthCheckId: string;
}
const FailoverType = Schema.Struct({
  SecondaryRegion: Schema.String,
  PrimaryRoute53HealthCheckId: Schema.String,
}).annotate({ identifier: "FailoverType" });
interface RoutingType {
  readonly Failover?: FailoverType;
}
const RoutingType = Schema.Struct({
  Failover: Schema.optionalKey(FailoverType),
}).annotate({ identifier: "RoutingType" });
export interface AWSUserPoolDomainProps {
  readonly UserPoolId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "cognito";
        readonly resource: "userpool";
      }>
    | string;
  readonly Domain: string;
  readonly CustomDomainConfig?: CustomDomainConfigType;
  readonly ManagedLoginVersion?: number;
  readonly Routing?: RoutingType;
}
export const AWSUserPoolDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpooldomain",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["Domain"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/Domain"],
  });
export const AWSUserPoolDomainPropsSchema = annotateResourceSchema(
  Schema.Struct({
    UserPoolId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("cognito"),
            resource: Schema.Literal("userpool"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["UserPoolId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    Domain: Schema.String,
    CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
    ManagedLoginVersion: Schema.optionalKey(Schema.Int),
    Routing: Schema.optionalKey(RoutingType),
  }),
  AWSUserPoolDomainResourceSchema,
);
export interface AWSUserPoolDomainOutputs {
  readonly CloudFrontDistribution?: string;
  readonly UserPoolId: string;
  readonly Domain: string;
}
export const AWSUserPoolDomainOutputsSchema = Schema.Struct({
  CloudFrontDistribution: Schema.optionalKey(Schema.String),
  UserPoolId: Schema.String,
  Domain: Schema.String,
});
export interface AWSUserPoolDomainRequest {
  readonly UserPoolId: string;
  readonly Domain: string;
  readonly CustomDomainConfig?: CustomDomainConfigType;
  readonly ManagedLoginVersion?: number;
  readonly Routing?: RoutingType;
}
export const AWSUserPoolDomainRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Domain: Schema.String,
  CustomDomainConfig: Schema.optionalKey(CustomDomainConfigType),
  ManagedLoginVersion: Schema.optionalKey(Schema.Int),
  Routing: Schema.optionalKey(RoutingType),
});
/**
 * The AWSUserPoolDomainRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUserPoolDomainRelationshipIssues = [];
export const AWSUserPoolDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("cognito"),
  resource: Schema.Literal("userpooldomain"),
});
/**
 * The AWSUserPoolDomainResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUserPoolDomainResource<
  Props = AWSUserPoolDomainProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "cognito";
  readonly resource: "userpooldomain";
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
        service: "cognito",
        resource: "userpooldomain",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get CloudFrontDistribution(): Required<AWSUserPoolDomainOutputs>["CloudFrontDistribution"] {
    const value: Required<AWSUserPoolDomainOutputs>["CloudFrontDistribution"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CloudFrontDistribution",
        Schema.requiredKey(
          AWSUserPoolDomainOutputsSchema.fields.CloudFrontDistribution,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId(): Required<AWSUserPoolDomainOutputs>["UserPoolId"] {
    const value: Required<AWSUserPoolDomainOutputs>["UserPoolId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "UserPoolId",
        AWSUserPoolDomainOutputsSchema.fields.UserPoolId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Domain(): Required<AWSUserPoolDomainOutputs>["Domain"] {
    const value: Required<AWSUserPoolDomainOutputs>["Domain"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Domain",
        AWSUserPoolDomainOutputsSchema.fields.Domain,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSUserPoolDomainOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUserPoolDomainOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUserPoolDomainDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolDomainResource<Props> {
  const resource: AWSUserPoolDomainResource<Props> =
    new AWSUserPoolDomainResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSUserPoolDomain resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUserPoolDomain = Effect.fn("AWSUserPoolDomain")(
  function* (input: { logicalId: string; props: AWSUserPoolDomainProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSUserPoolDomainPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSUserPoolDomainResourceTypeSchema, {
      propsSchema: AWSUserPoolDomainPropsSchema,
      requestSchema: AWSUserPoolDomainRequestSchema,
      outputsSchema: AWSUserPoolDomainOutputsSchema,
      props,
    });
    const resource: AWSUserPoolDomainResource =
      createAWSUserPoolDomainDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
