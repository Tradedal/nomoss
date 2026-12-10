// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";
export interface AWSModelProps {
  readonly Description?: string;
  readonly ContentType?: string;
  readonly Schema: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigatewayv2";
        readonly resource: "api";
      }>
    | string;
  readonly Name: string;
}
export const AWSModelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigatewayv2",
  resource: "model",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiId", "/properties/ModelId"],
});
export const AWSModelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "The description of the model." }),
    ),
    ContentType: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The content-type for the model, for example, "application/json".',
      }),
    ),
    Schema: Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
      description:
        "The schema for the model. For application/json models, this should be JSON schema draft 4 model.",
    }),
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
    Name: Schema.String.annotate({ description: "The name of the model." }),
  }),
  AWSModelResourceSchema,
);
export interface AWSModelOutputs {
  readonly ModelId?: string;
  readonly ApiId: string;
}
export const AWSModelOutputsSchema = Schema.Struct({
  ModelId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
});
export interface AWSModelRequest {
  readonly Description?: string;
  readonly ContentType?: string;
  readonly Schema: {
    readonly [x: string]: Schema.Json;
  };
  readonly ApiId: string;
  readonly Name: string;
}
export const AWSModelRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The description of the model." }),
  ),
  ContentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The content-type for the model, for example, "application/json".',
    }),
  ),
  Schema: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "The schema for the model. For application/json models, this should be JSON schema draft 4 model.",
  }),
  ApiId: Schema.String.annotate({ description: "The API identifier." }),
  Name: Schema.String.annotate({ description: "The name of the model." }),
});
/**
 * The AWSModelRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSModelRelationshipIssues = [];
export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigatewayv2"),
  resource: Schema.Literal("model"),
});
/**
 * The AWSModelResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSModelResource<Props = AWSModelProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigatewayv2";
  readonly resource: "model";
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
        resource: "model",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ModelId(): Required<AWSModelOutputs>["ModelId"] {
    const value: Required<AWSModelOutputs>["ModelId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ModelId",
        Schema.requiredKey(AWSModelOutputsSchema.fields.ModelId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiId(): Required<AWSModelOutputs>["ApiId"] {
    const value: Required<AWSModelOutputs>["ApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiId",
        AWSModelOutputsSchema.fields.ApiId,
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSModelOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSModelOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSModelDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelResource<Props> {
  const resource: AWSModelResource<Props> = new AWSModelResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSModel resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSModel = Effect.fn("AWSModel")(function* (input: {
  logicalId: string;
  props: AWSModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSModelPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSModelResourceTypeSchema, {
    propsSchema: AWSModelPropsSchema,
    requestSchema: AWSModelRequestSchema,
    outputsSchema: AWSModelOutputsSchema,
    props,
  });
  const resource: AWSModelResource = createAWSModelDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
