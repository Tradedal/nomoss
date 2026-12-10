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
interface ResourceInputProperties {
  readonly RegistryName?: string;
  readonly Description?: string;
  readonly Tags?: globalThis.ReadonlyArray<TagsEntry>;
}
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
export type AWSRegistryProps = ResourceInputProperties;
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
export interface AWSRegistryOutputs {
  readonly RegistryArn?: string;
}
export const AWSRegistryOutputsSchema = Schema.Struct({
  RegistryArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the registry." }),
  ),
});
export type AWSRegistryRequest = ResourceInputProperties;
export const AWSRegistryRequestSchema = ResourceInputProperties;
/**
 * The AWSRegistryRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRegistryRelationshipIssues = [];
export const AWSRegistryResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("registry"),
});
/**
 * The AWSRegistryResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSRegistry resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRegistry = Effect.fn("AWSRegistry")(function* (input: {
  logicalId: string;
  props: AWSRegistryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSRegistryPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSRegistryResourceTypeSchema, {
    propsSchema: AWSRegistryPropsSchema,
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
