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
export interface AWSUsagePlanKeyProps {
  readonly KeyId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "apikey";
      }>
    | string;
  readonly KeyType: "API_KEY";
  readonly UsagePlanId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "apigateway";
        readonly resource: "usageplan";
      }>
    | string;
}
export const AWSUsagePlanKeyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "apigateway",
    resource: "usageplankey",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["KeyId"], ["UsagePlanId"], ["KeyType"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });
export const AWSUsagePlanKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    KeyId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("apikey"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["APIKeyId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Id of the UsagePlanKey resource.",
      }),
    ]),
    KeyType: Schema.Literal("API_KEY").annotate({ description: "" }),
    UsagePlanId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("apigateway"),
            resource: Schema.Literal("usageplan"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The Id of the UsagePlan resource representing the usage plan containing the UsagePlanKey resource representing a plan customer.",
      }),
    ]),
  }),
  AWSUsagePlanKeyResourceSchema,
);
export interface AWSUsagePlanKeyOutputs {
  readonly Id?: string;
}
export const AWSUsagePlanKeyOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});
export interface AWSUsagePlanKeyRequest {
  readonly KeyId: string;
  readonly KeyType: "API_KEY";
  readonly UsagePlanId: string;
}
export const AWSUsagePlanKeyRequestSchema = Schema.Struct({
  KeyId: Schema.String.annotate({
    description: "The Id of the UsagePlanKey resource.",
  }),
  KeyType: Schema.Literal("API_KEY").annotate({ description: "" }),
  UsagePlanId: Schema.String.annotate({
    description:
      "The Id of the UsagePlan resource representing the usage plan containing the UsagePlanKey resource representing a plan customer.",
  }),
});
/**
 * The AWSUsagePlanKeyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSUsagePlanKeyRelationshipIssues = [];
export const AWSUsagePlanKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("apigateway"),
  resource: Schema.Literal("usageplankey"),
});
/**
 * The AWSUsagePlanKeyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSUsagePlanKeyResource<
  Props = AWSUsagePlanKeyProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "apigateway";
  readonly resource: "usageplankey";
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
        resource: "usageplankey",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSUsagePlanKeyOutputs>["Id"] {
    const value: Required<AWSUsagePlanKeyOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSUsagePlanKeyOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSUsagePlanKeyOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSUsagePlanKeyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSUsagePlanKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUsagePlanKeyResource<Props> {
  const resource: AWSUsagePlanKeyResource<Props> =
    new AWSUsagePlanKeyResource<Props>(key, props, binding);
  return resource;
}
/**
 * The AWSUsagePlanKey resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSUsagePlanKey = Effect.fn("AWSUsagePlanKey")(function* (input: {
  logicalId: string;
  props: AWSUsagePlanKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSUsagePlanKeyPropsSchema)(
    input.props,
  );
  yield* declaration.registerEntity(AWSUsagePlanKeyResourceTypeSchema, {
    propsSchema: AWSUsagePlanKeyPropsSchema,
    requestSchema: AWSUsagePlanKeyRequestSchema,
    outputsSchema: AWSUsagePlanKeyOutputsSchema,
    props,
  });
  const resource: AWSUsagePlanKeyResource = createAWSUsagePlanKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
