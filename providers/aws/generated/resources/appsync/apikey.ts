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
export interface AWSApiKeyProps {
  readonly Description?: string;
  readonly Expires?: number;
  readonly ApiId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "graphqlapi";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "appsync";
        readonly resource: "api";
      }>
    | string;
}
export const AWSApiKeyResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "apikey",
  operation: "create",
  stateSecretOutputKeys: ["ApiKey"],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/ApiKeyId"],
});
export const AWSApiKeyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(Schema.String),
    Expires: Schema.optionalKey(Schema.Finite),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appsync"),
            resource: Schema.Literal("api"),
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
  AWSApiKeyResourceSchema,
);
export interface AWSApiKeyOutputs {
  readonly ApiKeyId?: string;
  readonly ApiKey?: string;
  readonly Arn?: string;
}
export const AWSApiKeyOutputsSchema = Schema.Struct({
  ApiKeyId: Schema.optionalKey(Schema.String),
  ApiKey: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
});
export interface AWSApiKeyRequest {
  readonly Description?: string;
  readonly Expires?: number;
  readonly ApiId: string;
}
export const AWSApiKeyRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(Schema.String),
  Expires: Schema.optionalKey(Schema.Finite),
  ApiId: Schema.String,
});
/**
 * The AWSApiKeyRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSApiKeyRelationshipIssues = [];
export const AWSApiKeyResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("apikey"),
});
/**
 * The AWSApiKeyResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSApiKeyResource<Props = AWSApiKeyProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "apikey";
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
        resource: "apikey",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiKeyId(): Required<AWSApiKeyOutputs>["ApiKeyId"] {
    const value: Required<AWSApiKeyOutputs>["ApiKeyId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiKeyId",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.ApiKeyId),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get ApiKey(): Required<AWSApiKeyOutputs>["ApiKey"] {
    const value: Required<AWSApiKeyOutputs>["ApiKey"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "ApiKey",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.ApiKey),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSApiKeyOutputs>["Arn"] {
    const value: Required<AWSApiKeyOutputs>["Arn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Arn",
        Schema.requiredKey(AWSApiKeyOutputsSchema.fields.Arn),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSApiKeyOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiKeyOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSApiKeyDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiKeyResource<Props> {
  const resource: AWSApiKeyResource<Props> = new AWSApiKeyResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSApiKey resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSApiKey = Effect.fn("AWSApiKey")(function* (input: {
  logicalId: string;
  props: AWSApiKeyProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiKeyPropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiKeyResourceTypeSchema, {
    propsSchema: AWSApiKeyPropsSchema,
    requestSchema: AWSApiKeyRequestSchema,
    outputsSchema: AWSApiKeyOutputsSchema,
    props,
  });
  const resource: AWSApiKeyResource = createAWSApiKeyDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
