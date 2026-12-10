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
export interface AWSApiMappingProps {
  readonly DomainName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "domainname";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "domainname";
      }>
    | string;
  readonly Stage:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "stage";
      }>
    | string;
  readonly ApiMappingKey?: string;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
}
export const AWSApiMappingResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "apimapping",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"]],
  },
  primaryIdentifier: ["/properties/ApiMappingId", "/properties/DomainName"],
});
export const AWSApiMappingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DomainName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("domainname"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DomainName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("domainname"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DomainName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The domain name." }),
    ]),
    Stage: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("stage"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["StageName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The API stage." }),
    ]),
    ApiMappingKey: Schema.optionalKey(
      Schema.String.annotate({ description: "The API mapping key." }),
    ),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigatewayv2"),
            resource: Schema.Literal("api"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("restapi"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RestApiId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
  }),
  AWSApiMappingResourceSchema,
);
export interface AWSApiMappingOutputs {
  readonly ApiMappingId?: string;
  readonly DomainName: string;
}
export const AWSApiMappingOutputsSchema = Schema.Struct({
  ApiMappingId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  DomainName: Schema.String.annotate({ description: "The domain name." }),
});
export interface AWSApiMappingRequest {
  readonly DomainName: string;
  readonly Stage: string;
  readonly ApiMappingKey?: string;
  readonly ApiId: string;
}
export const AWSApiMappingRequestSchema = Schema.Struct({
  DomainName: Schema.String.annotate({ description: "The domain name." }),
  Stage: Schema.String.annotate({ description: "The API stage." }),
  ApiMappingKey: Schema.optionalKey(
    Schema.String.annotate({ description: "The API mapping key." }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});
/**
 * The AWSApiMappingRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSApiMappingRelationshipIssues = [];
export const AWSApiMappingResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("apimapping"),
});
/**
 * The AWSApiMappingResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSApiMappingResource<
  Props = AWSApiMappingProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "apimapping";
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
        service: "apigatewayv2",
        resource: "apimapping",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiMappingId(): Required<AWSApiMappingOutputs>["ApiMappingId"] {
    const value: Required<AWSApiMappingOutputs>["ApiMappingId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiMappingId",
        Schema.requiredKey(AWSApiMappingOutputsSchema.fields.ApiMappingId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DomainName(): Required<AWSApiMappingOutputs>["DomainName"] {
    const value: Required<AWSApiMappingOutputs>["DomainName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DomainName",
        AWSApiMappingOutputsSchema.fields.DomainName,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSApiMappingOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiMappingOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSApiMappingDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiMappingResource<Props> {
  const resource: AWSApiMappingResource<Props> =
    new AWSApiMappingResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSApiMapping resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSApiMapping = Effect.fn("AWSApiMapping")(function* (input: {
  logicalId: string;
  props: AWSApiMappingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiMappingPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSApiMappingResourceTypeSchema, {
    propsSchema: AWSApiMappingPropsSchema,
    requestSchema: AWSApiMappingRequestSchema,
    outputsSchema: AWSApiMappingOutputsSchema,
    props,
  });
  const resource: AWSApiMappingResource = createAWSApiMappingDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
