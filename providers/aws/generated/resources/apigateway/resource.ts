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
export interface AWSResourceProps {
  readonly ParentId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "resource";
      }>
    | string;
  readonly PathPart: string;
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
}
export const AWSResourceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "resource",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["PathPart"], ["ParentId"], ["RestApiId"]],
  },
  primaryIdentifier: ["/properties/RestApiId", "/properties/ResourceId"],
});
export const AWSResourcePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ParentId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("resource"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ResourceId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "" }),
    ]),
    PathPart: Schema.String.annotate({ description: "" }),
    RestApiId: Schema.Union([
      Schema.Union([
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
      Schema.String.annotate({ description: "" }),
    ]),
  }),
  AWSResourceResourceSchema,
);
export interface AWSResourceOutputs {
  readonly ResourceId?: string;
  readonly RestApiId: string;
}
export const AWSResourceOutputsSchema = Schema.Struct({
  ResourceId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
});
export interface AWSResourceRequest {
  readonly ParentId: string;
  readonly PathPart: string;
  readonly RestApiId: string;
}
export const AWSResourceRequestSchema = Schema.Struct({
  ParentId: Schema.String.annotate({ description: "" }),
  PathPart: Schema.String.annotate({ description: "" }),
  RestApiId: Schema.String.annotate({ description: "" }),
});
/**
 * The AWSResourceRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSResourceRelationshipIssues = [];
export const AWSResourceResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("resource"),
});
/**
 * The AWSResourceResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSResourceResource<
  Props = AWSResourceProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "resource";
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
        service: "apigateway",
        resource: "resource",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ResourceId(): Required<AWSResourceOutputs>["ResourceId"] {
    const value: Required<AWSResourceOutputs>["ResourceId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ResourceId",
        Schema.requiredKey(AWSResourceOutputsSchema.fields.ResourceId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSResourceOutputs>["RestApiId"] {
    const value: Required<AWSResourceOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSResourceOutputsSchema.fields.RestApiId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSResourceOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSResourceOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSResourceDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSResourceResource<Props> {
  const resource: AWSResourceResource<Props> = new AWSResourceResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSResource resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSResource = Effect.fn("AWSResource")(function* (input: {
  logicalId: string;
  props: AWSResourceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSResourcePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSResourceResourceTypeSchema, {
    propsSchema: AWSResourcePropsSchema,
    requestSchema: AWSResourceRequestSchema,
    outputsSchema: AWSResourceOutputsSchema,
    props,
  });
  const resource: AWSResourceResource = createAWSResourceDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
