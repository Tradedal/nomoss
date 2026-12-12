// Generated from the CloudFormation Registry resource schema. Do not edit.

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

export type AWSDeploymentProps = typeof AWSDeploymentPropsSchema.Type;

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

export type AWSDeploymentOutputs = typeof AWSDeploymentOutputsSchema.Type;

export const AWSDeploymentOutputsSchema = Schema.Struct({
  DeploymentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});

export type AWSDeploymentRequest = typeof AWSDeploymentRequestSchema.Type;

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

export const AWSDeploymentResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("deployment"),
});

/**
 * The AWSDeploymentResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The DeploymentId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The ApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSDeploymentDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSDeployment = Effect.fn("AWSDeployment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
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
    retainOnDelete: input.retainOnDelete,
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
