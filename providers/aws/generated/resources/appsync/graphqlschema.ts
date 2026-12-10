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
export interface AWSGraphQLSchemaProps {
  readonly Definition?: string;
  readonly DefinitionS3Location?: string;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | string;
}
export const AWSGraphQLSchemaResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appsync",
    resource: "graphqlschema",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["ApiId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSGraphQLSchemaPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Definition: Schema.optionalKey(Schema.String),
    DefinitionS3Location: Schema.optionalKey(Schema.String),
    ApiId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("graphqlapi"),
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
      Schema.String,
    ]),
  }),
  AWSGraphQLSchemaResourceSchema,
);
export interface AWSGraphQLSchemaOutputs {
  readonly Id?: string;
}
export const AWSGraphQLSchemaOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export interface AWSGraphQLSchemaRequest {
  readonly Definition?: string;
  readonly DefinitionS3Location?: string;
  readonly ApiId: string;
}
export const AWSGraphQLSchemaRequestSchema = Schema.Struct({
  Definition: Schema.optionalKey(Schema.String),
  DefinitionS3Location: Schema.optionalKey(Schema.String),
  ApiId: Schema.String,
});
/**
 * The AWSGraphQLSchemaRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSGraphQLSchemaRelationshipIssues = [];
export const AWSGraphQLSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("graphqlschema"),
});
/**
 * The AWSGraphQLSchemaResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSGraphQLSchemaResource<
  Props = AWSGraphQLSchemaProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "graphqlschema";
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
        service: "appsync",
        resource: "graphqlschema",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSGraphQLSchemaOutputs>["Id"] {
    const value: Required<AWSGraphQLSchemaOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSGraphQLSchemaOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSGraphQLSchemaOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSGraphQLSchemaOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSGraphQLSchemaDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGraphQLSchemaResource<Props> {
  const resource: AWSGraphQLSchemaResource<Props> =
    new AWSGraphQLSchemaResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSGraphQLSchema resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSGraphQLSchema = Effect.fn("AWSGraphQLSchema")(
  function* (input: { logicalId: string; props: AWSGraphQLSchemaProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSGraphQLSchemaPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSGraphQLSchemaResourceTypeSchema, {
      propsSchema: AWSGraphQLSchemaPropsSchema,
      requestSchema: AWSGraphQLSchemaRequestSchema,
      outputsSchema: AWSGraphQLSchemaOutputsSchema,
      props,
    });
    const resource: AWSGraphQLSchemaResource =
      createAWSGraphQLSchemaDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
