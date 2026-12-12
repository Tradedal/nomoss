// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSModelProps = typeof AWSModelPropsSchema.Type;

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

export type AWSModelOutputs = typeof AWSModelOutputsSchema.Type;

export const AWSModelOutputsSchema = Schema.Struct({
  RestApiId: Schema.String.annotate({ description: "" }),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the model. If you don't specify a name, CFN generates a unique physical ID and uses that ID for the model name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
});

export type AWSModelRequest = typeof AWSModelRequestSchema.Type;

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

export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("model"),
});

/**
 * The AWSModelResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The RestApiId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The Name getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSModelDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSModel = Effect.fn("AWSModel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSModelPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSModelResourceTypeSchema, {
    propsSchema: AWSModelPropsSchema,
    retainOnDelete: input.retainOnDelete,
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
