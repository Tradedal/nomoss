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

interface ResourceInputProperties {
  readonly Type: string;
  readonly TransitEncryptionEnabled?: boolean;
  readonly HealthMetricsConfig?: string;
  readonly AtRestEncryptionEnabled?: boolean;
  readonly ApiId: string;
  readonly ApiCachingBehavior: string;
  readonly Ttl: number;
}
const ResourceInputProperties = Schema.Struct({
  Type: Schema.String,
  TransitEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  HealthMetricsConfig: Schema.optionalKey(Schema.String),
  AtRestEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  ApiId: Schema.String,
  ApiCachingBehavior: Schema.String,
  Ttl: Schema.Finite,
});
export type AWSApiCacheProps = ResourceInputProperties;
export const AWSApiCacheResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "apicache",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ApiId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});
export const AWSApiCachePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApiCacheResourceSchema,
);
export interface AWSApiCacheOutputs {
  readonly Id?: string;
}
export const AWSApiCacheOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export type AWSApiCacheRequest = ResourceInputProperties;
export const AWSApiCacheRequestSchema = ResourceInputProperties;
/**
 * The AWSApiCacheRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSApiCacheRelationshipIssues = [];
export const AWSApiCacheResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("apicache"),
});
/**
 * The AWSApiCacheResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSApiCacheResource<
  Props = AWSApiCacheProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "appsync";
  readonly resource: "apicache";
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
        resource: "apicache",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Id(): Required<AWSApiCacheOutputs>["Id"] {
    const value: Required<AWSApiCacheOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSApiCacheOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSApiCacheOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSApiCacheOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSApiCacheDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiCacheResource<Props> {
  const resource: AWSApiCacheResource<Props> = new AWSApiCacheResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSApiCache resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSApiCache = Effect.fn("AWSApiCache")(function* (input: {
  logicalId: string;
  props: AWSApiCacheProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiCachePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiCacheResourceTypeSchema, {
    propsSchema: AWSApiCachePropsSchema,
    requestSchema: AWSApiCacheRequestSchema,
    outputsSchema: AWSApiCacheOutputsSchema,
    props,
  });
  const resource: AWSApiCacheResource = createAWSApiCacheDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
