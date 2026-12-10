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
export interface AWSRequestValidatorProps {
  readonly Name?: string;
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly ValidateRequestBody?: boolean;
  readonly ValidateRequestParameters?: boolean;
}
export const AWSRequestValidatorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "requestvalidator",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"], ["RestApiId"]],
    },
    primaryIdentifier: [
      "/properties/RestApiId",
      "/properties/RequestValidatorId",
    ],
  });
export const AWSRequestValidatorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String.annotate({ description: "" })),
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
    ValidateRequestBody: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
    ValidateRequestParameters: Schema.optionalKey(
      Schema.Boolean.annotate({ description: "" }),
    ),
  }),
  AWSRequestValidatorResourceSchema,
);
export interface AWSRequestValidatorOutputs {
  readonly RequestValidatorId?: string;
  readonly RestApiId: string;
}
export const AWSRequestValidatorOutputsSchema = Schema.Struct({
  RequestValidatorId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  RestApiId: Schema.String.annotate({ description: "" }),
});
export interface AWSRequestValidatorRequest {
  readonly Name?: string;
  readonly RestApiId: string;
  readonly ValidateRequestBody?: boolean;
  readonly ValidateRequestParameters?: boolean;
}
export const AWSRequestValidatorRequestSchema = Schema.Struct({
  Name: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  RestApiId: Schema.String.annotate({ description: "" }),
  ValidateRequestBody: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
  ValidateRequestParameters: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "" }),
  ),
});
/**
 * The AWSRequestValidatorRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRequestValidatorRelationshipIssues = [];
export const AWSRequestValidatorResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("requestvalidator"),
});
/**
 * The AWSRequestValidatorResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSRequestValidatorResource<
  Props = AWSRequestValidatorProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "requestvalidator";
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
        resource: "requestvalidator",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RequestValidatorId(): Required<AWSRequestValidatorOutputs>["RequestValidatorId"] {
    const value: Required<AWSRequestValidatorOutputs>["RequestValidatorId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RequestValidatorId",
        Schema.requiredKey(
          AWSRequestValidatorOutputsSchema.fields.RequestValidatorId,
        ),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSRequestValidatorOutputs>["RestApiId"] {
    const value: Required<AWSRequestValidatorOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSRequestValidatorOutputsSchema.fields.RestApiId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSRequestValidatorOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRequestValidatorOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSRequestValidatorDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRequestValidatorResource<Props> {
  const resource: AWSRequestValidatorResource<Props> =
    new AWSRequestValidatorResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSRequestValidator resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRequestValidator = Effect.fn("AWSRequestValidator")(
  function* (input: { logicalId: string; props: AWSRequestValidatorProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRequestValidatorPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRequestValidatorResourceTypeSchema, {
      propsSchema: AWSRequestValidatorPropsSchema,
      requestSchema: AWSRequestValidatorRequestSchema,
      outputsSchema: AWSRequestValidatorOutputsSchema,
      props,
    });
    const resource: AWSRequestValidatorResource =
      createAWSRequestValidatorDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
