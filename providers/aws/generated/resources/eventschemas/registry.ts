// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });

const ResourceInputProperties = Schema.Struct({
  RegistryName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the schema registry." }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the registry to be created.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(TagsEntry).annotate({
      description: "Tags associated with the resource.",
    }),
  ),
});

export type AWSRegistryProps = typeof AWSRegistryPropsSchema.Type;

export const AWSRegistryResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eventschemas",
  resource: "registry",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["RegistryName"]],
  },
  primaryIdentifier: ["/properties/RegistryArn"],
});

export const AWSRegistryPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSRegistryResourceSchema,
);

export type AWSRegistryOutputs = typeof AWSRegistryOutputsSchema.Type;

export const AWSRegistryOutputsSchema = Schema.Struct({
  RegistryArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the registry." }),
  ),
});

export type AWSRegistryRequest = typeof AWSRegistryRequestSchema.Type;

export const AWSRegistryRequestSchema = ResourceInputProperties;

export const AWSRegistryResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("registry"),
});

/**
 * The AWSRegistryResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSRegistryResource<
  Props = AWSRegistryProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "eventschemas";
  readonly resource: "registry";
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
        service: "eventschemas",
        resource: "registry",
      },
    });
  }
  /**
   * The RegistryArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get RegistryArn(): Required<AWSRegistryOutputs>["RegistryArn"] {
    const value: Required<AWSRegistryOutputs>["RegistryArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "RegistryArn",
        Schema.requiredKey(AWSRegistryOutputsSchema.fields.RegistryArn),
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
  output<Name extends keyof typeof AWSRegistryOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRegistryOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSRegistryDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSRegistryDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryResource<Props> {
  const resource: AWSRegistryResource<Props> = new AWSRegistryResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSRegistry = Effect.fn("AWSRegistry")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSRegistryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRegistryPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRegistryResourceTypeSchema, {
    propsSchema: AWSRegistryPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSRegistryRequestSchema,
    outputsSchema: AWSRegistryOutputsSchema,
    props,
  });
  const resource: AWSRegistryResource = createAWSRegistryDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
