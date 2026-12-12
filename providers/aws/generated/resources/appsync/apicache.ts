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

const ResourceInputProperties = Schema.Struct({
  Type: Schema.String,
  TransitEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  HealthMetricsConfig: Schema.optionalKey(Schema.String),
  AtRestEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  ApiId: Schema.String,
  ApiCachingBehavior: Schema.String,
  Ttl: Schema.Finite,
});

export type AWSApiCacheProps = typeof AWSApiCachePropsSchema.Type;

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

export type AWSApiCacheOutputs = typeof AWSApiCacheOutputsSchema.Type;

export const AWSApiCacheOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApiCacheRequest = typeof AWSApiCacheRequestSchema.Type;

export const AWSApiCacheRequestSchema = ResourceInputProperties;

export const AWSApiCacheResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("appsync"),
  resource: Schema.Literal("apicache"),
});

/**
 * The AWSApiCacheResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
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
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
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
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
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
 * The createAWSApiCacheDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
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

export const AWSApiCache = Effect.fn("AWSApiCache")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  props: AWSApiCacheProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSApiCachePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSApiCacheResourceTypeSchema, {
    propsSchema: AWSApiCachePropsSchema,
    retainOnDelete: input.retainOnDelete,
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
