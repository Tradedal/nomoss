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

const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });

const ResourceInputItems = Schema.Array(TagsEntry).annotate({
  description: "Tags associated with the resource.",
});

export type AWSSchemaProps = typeof AWSSchemaPropsSchema.Type;

export const AWSSchemaResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "eventschemas",
  resource: "schema",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["SchemaName"], ["RegistryName"]],
  },
  primaryIdentifier: ["/properties/SchemaArn"],
});

export const AWSSchemaPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.String.annotate({
      description:
        "The type of schema. Valid types include OpenApi3 and JSONSchemaDraft4.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the schema." }),
    ),
    Content: Schema.String.annotate({
      description: "The source of the schema definition.",
    }),
    RegistryName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("eventschemas"),
            resource: Schema.Literal("registry"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["RegistryName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the schema registry.",
      }),
    ]),
    SchemaName: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the schema." }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSchemaResourceSchema,
);

export type AWSSchemaOutputs = typeof AWSSchemaOutputsSchema.Type;

export const AWSSchemaOutputsSchema = Schema.Struct({
  SchemaArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the schema." }),
  ),
  LastModified: Schema.optionalKey(
    Schema.String.annotate({
      description: "The last modified time of the schema.",
    }),
  ),
  VersionCreatedDate: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date the schema version was created.",
    }),
  ),
  SchemaVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version number of the schema.",
    }),
  ),
});

export type AWSSchemaRequest = typeof AWSSchemaRequestSchema.Type;

export const AWSSchemaRequestSchema = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The type of schema. Valid types include OpenApi3 and JSONSchemaDraft4.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the schema." }),
  ),
  Content: Schema.String.annotate({
    description: "The source of the schema definition.",
  }),
  RegistryName: Schema.String.annotate({
    description: "The name of the schema registry.",
  }),
  SchemaName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the schema." }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

export const AWSSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("schema"),
});

/**
 * The AWSSchemaResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSSchemaResource<Props = AWSSchemaProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "eventschemas";
  readonly resource: "schema";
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
        resource: "schema",
      },
    });
  }
  /**
   * The SchemaArn getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SchemaArn(): Required<AWSSchemaOutputs>["SchemaArn"] {
    const value: Required<AWSSchemaOutputs>["SchemaArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SchemaArn",
        Schema.requiredKey(AWSSchemaOutputsSchema.fields.SchemaArn),
      );
    return value;
  }
  /**
   * The LastModified getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get LastModified(): Required<AWSSchemaOutputs>["LastModified"] {
    const value: Required<AWSSchemaOutputs>["LastModified"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastModified",
        Schema.requiredKey(AWSSchemaOutputsSchema.fields.LastModified),
      );
    return value;
  }
  /**
   * The VersionCreatedDate getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get VersionCreatedDate(): Required<AWSSchemaOutputs>["VersionCreatedDate"] {
    const value: Required<AWSSchemaOutputs>["VersionCreatedDate"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "VersionCreatedDate",
        Schema.requiredKey(AWSSchemaOutputsSchema.fields.VersionCreatedDate),
      );
    return value;
  }
  /**
   * The SchemaVersion getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get SchemaVersion(): Required<AWSSchemaOutputs>["SchemaVersion"] {
    const value: Required<AWSSchemaOutputs>["SchemaVersion"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "SchemaVersion",
        Schema.requiredKey(AWSSchemaOutputsSchema.fields.SchemaVersion),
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
  output<Name extends keyof typeof AWSSchemaOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSchemaOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSSchemaDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSSchemaDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSchemaResource<Props> {
  const resource: AWSSchemaResource<Props> = new AWSSchemaResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}

export const AWSSchema = Effect.fn("AWSSchema")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSSchemaProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSSchemaPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSSchemaResourceTypeSchema, {
    propsSchema: AWSSchemaPropsSchema,
    retainOnDelete: input.retainOnDelete,
    requestSchema: AWSSchemaRequestSchema,
    outputsSchema: AWSSchemaOutputsSchema,
    props,
  });
  const resource: AWSSchemaResource = createAWSSchemaDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
