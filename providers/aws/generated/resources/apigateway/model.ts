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
  readonly ContentType?: string;
  readonly Description?: string;
  readonly Name?: string;
  readonly RestApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "restapi";
      }>
    | string;
  readonly Schema?:
    | {
        readonly [x: string]: ResourceInputJson;
      }
    | string;
}
export const AWSModelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "apigateway",
  resource: "model",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ContentType"], ["Name"], ["RestApiId"]],
  },
  primaryIdentifier: ["/properties/RestApiId", "/properties/Name"],
});
export const AWSModelPropsSchema = annotateResourceSchema(
  Schema.Struct({
    ContentType: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "" }),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A name for the model. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the model name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
      }),
    ),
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
    Schema: Schema.optionalKey(
      Schema.Union([
        Schema.Record(Schema.String, ResourceInputJsonSchema),
        Schema.String,
      ]).annotate({ description: "" }),
    ),
  }),
  AWSModelResourceSchema,
);
export interface AWSModelOutputs {
  readonly RestApiId: string;
  readonly Name?: string;
}
export const AWSModelOutputsSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the model. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the model name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
});
export interface AWSModelRequest {
  readonly ContentType?: string;
  readonly Description?: string;
  readonly Name?: string;
  readonly RestApiId: string;
  readonly Schema?:
    | {
        readonly [x: string]: Schema.Json;
      }
    | string;
}
export const AWSModelRequestSchema = Schema.Struct({
  ContentType: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Description: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the model. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the model name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
  RestApiId: Schema.String.annotate({ description: "" }),
  Schema: Schema.optionalKey(
    Schema.Union([
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
      Schema.String,
    ]).annotate({ description: "" }),
  ),
});
/**
 * The AWSModelRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSModelRelationshipIssues = [];
export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("model"),
});
/**
 * The AWSModelResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSModelResource<Props = AWSModelProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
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
        service: "apigateway",
        resource: "model",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get RestApiId(): Required<AWSModelOutputs>["RestApiId"] {
    const value: Required<AWSModelOutputs>["RestApiId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RestApiId",
        AWSModelOutputsSchema.fields.RestApiId,
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSModelOutputs>["Name"] {
    const value: Required<AWSModelOutputs>["Name"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Name",
        Schema.requiredKey(AWSModelOutputsSchema.fields.Name),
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
