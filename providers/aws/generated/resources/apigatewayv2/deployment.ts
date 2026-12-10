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
export interface AWSDeploymentProps {
  readonly Description?: string;
  readonly StageName?: string;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | string;
}
export const AWSDeploymentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "deployment",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiId", "/properties/DeploymentId"],
});
export const AWSDeploymentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description for the deployment resource.",
      }),
    ),
    StageName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of an existing stage to associate with the deployment.",
      }),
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
      ]),
      Schema.String.annotate({ description: "The API identifier." }),
    ]),
  }),
  AWSDeploymentResourceSchema,
);
export interface AWSDeploymentOutputs {
  readonly DeploymentId?: string;
  readonly ApiId: string;
}
export const AWSDeploymentOutputsSchema = Schema.Struct({
  DeploymentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});
export interface AWSDeploymentRequest {
  readonly Description?: string;
  readonly StageName?: string;
  readonly ApiId: string;
}
export const AWSDeploymentRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description for the deployment resource.",
    }),
  ),
  StageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an existing stage to associate with the deployment.",
    }),
  ),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});
/**
 * The AWSDeploymentRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSDeploymentRelationshipIssues = [];
export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("deployment"),
});
/**
 * The AWSDeploymentResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSDeploymentResource<
  Props = AWSDeploymentProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "deployment";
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
        resource: "deployment",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get DeploymentId(): Required<AWSDeploymentOutputs>["DeploymentId"] {
    const value: Required<AWSDeploymentOutputs>["DeploymentId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "DeploymentId",
        Schema.requiredKey(AWSDeploymentOutputsSchema.fields.DeploymentId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiId(): Required<AWSDeploymentOutputs>["ApiId"] {
    const value: Required<AWSDeploymentOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSDeploymentOutputsSchema.fields.ApiId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSDeploymentOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSDeploymentOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSDeploymentDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDeploymentResource<Props> {
  const resource: AWSDeploymentResource<Props> =
    new AWSDeploymentResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSDeployment resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  props: AWSDeploymentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSDeploymentPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSDeploymentResourceTypeSchema, {
    propsSchema: AWSDeploymentPropsSchema,
    requestSchema: AWSDeploymentRequestSchema,
    outputsSchema: AWSDeploymentOutputsSchema,
    props,
  });
  const resource: AWSDeploymentResource = createAWSDeploymentDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
