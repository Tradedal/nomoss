// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

/**
 * The AWSModelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSModelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("apigateway"),
  resource: Schema.tag("model"),
});

/**
 * The AWSModelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSModelResource<
  Props = AWSModelProps,
> extends ResourceDeclaration<typeof AWSModelResourceTypeSchema.Type, Props> {
  /**
   * The RestApiId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RestApiId() {
    return this.readOutput("RestApiId", AWSModelOutputsSchema.fields.RestApiId);
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSModelOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSModelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSModelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSModelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSModelDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSModelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSModelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSModelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSModelResource(fields);
}

/**
 * The AWSModel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSModel = Effect.fn("AWSModel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSModelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSModelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSModelResourceTypeSchema, {
    propsSchema: AWSModelPropsSchema,
    requestSchema: AWSModelRequestSchema,
    outputsSchema: AWSModelOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSModelResource = createAWSModelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
