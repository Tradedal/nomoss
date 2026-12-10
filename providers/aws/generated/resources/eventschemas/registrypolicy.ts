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
export interface AWSRegistryPolicyProps {
  readonly Policy: {
    readonly [x: string]: ResourceInputJson;
  };
  readonly RegistryName:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "eventschemas";
        readonly resource: "registry";
      }>
    | string;
  readonly RevisionId?: string;
}
export const AWSRegistryPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "eventschemas",
    resource: "registrypolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSRegistryPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Policy: Schema.Record(Schema.String, ResourceInputJsonSchema),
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
      Schema.String,
    ]),
    RevisionId: Schema.optionalKey(Schema.String),
  }),
  AWSRegistryPolicyResourceSchema,
);
export interface AWSRegistryPolicyOutputs {
  readonly Id?: string;
}
export const AWSRegistryPolicyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export interface AWSRegistryPolicyRequest {
  readonly Policy: {
    readonly [x: string]: Schema.Json;
  };
  readonly RegistryName: string;
  readonly RevisionId?: string;
}
export const AWSRegistryPolicyRequestSchema = Schema.Struct({
  Policy: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  RegistryName: Schema.String,
  RevisionId: Schema.optionalKey(Schema.String),
});
/**
 * The AWSRegistryPolicyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSRegistryPolicyRelationshipIssues = [];
export const AWSRegistryPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("eventschemas"),
  resource: Schema.Literal("registrypolicy"),
});
/**
 * The AWSRegistryPolicyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSRegistryPolicyResource<
  Props = AWSRegistryPolicyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "eventschemas";
  readonly resource: "registrypolicy";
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
        resource: "registrypolicy",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSRegistryPolicyOutputs>["Id"] {
    const value: Required<AWSRegistryPolicyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSRegistryPolicyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSRegistryPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSRegistryPolicyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSRegistryPolicyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSRegistryPolicyResource<Props> {
  const resource: AWSRegistryPolicyResource<Props> =
    new AWSRegistryPolicyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSRegistryPolicy resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSRegistryPolicy = Effect.fn("AWSRegistryPolicy")(
  function* (input: { logicalId: string; props: AWSRegistryPolicyProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSRegistryPolicyPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSRegistryPolicyResourceTypeSchema, {
      propsSchema: AWSRegistryPolicyPropsSchema,
      requestSchema: AWSRegistryPolicyRequestSchema,
      outputsSchema: AWSRegistryPolicyOutputsSchema,
      props,
    });
    const resource: AWSRegistryPolicyResource =
      createAWSRegistryPolicyDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
