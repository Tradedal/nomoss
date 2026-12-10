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

interface TagsEntry {
  readonly Value: string;
  readonly Key: string;
}
const TagsEntry = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "TagsEntry" });
type ResourceInputItems = globalThis.ReadonlyArray<TagsEntry>;
const ResourceInputItems = Schema.Array(TagsEntry).annotate({
  description: "Tags associated with the resource.",
});
export interface AWSSchemaProps {
  readonly Type: string;
  readonly Description?: string;
  readonly Content: string;
  readonly RegistryName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "eventschemas";
        readonly resource: "registry";
      }>
    | string;
  readonly SchemaName?: string;
  readonly Tags?: ResourceInputItems;
}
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
export interface AWSSchemaOutputs {
  readonly SchemaArn?: string;
  readonly LastModified?: string;
  readonly VersionCreatedDate?: string;
  readonly SchemaVersion?: string;
}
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
export interface AWSSchemaRequest {
  readonly Type: string;
  readonly Description?: string;
  readonly Content: string;
  readonly RegistryName: string;
  readonly SchemaName?: string;
  readonly Tags?: ResourceInputItems;
}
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
/**
 * The AWSSchemaRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSchemaRelationshipIssues = [];
export const AWSSchemaResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("schema"),
});
/**
 * The AWSSchemaResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSSchema resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSchema = Effect.fn("AWSSchema")(function* (input: {
  logicalId: string;
  props: AWSSchemaProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSSchemaPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSSchemaResourceTypeSchema, {
    propsSchema: AWSSchemaPropsSchema,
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
