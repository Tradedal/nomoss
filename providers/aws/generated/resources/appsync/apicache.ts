// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSApiCacheProps = typeof AWSApiCachePropsSchema.Type;

export const AWSApiCacheResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "appsync",
  resource: "apicache",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "destroyBeforeCreate",
    properties: [
      ["ApiId"],
      ["AtRestEncryptionEnabled"],
      ["TransitEncryptionEnabled"],
    ],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSApiCachePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Type: Schema.String,
    TransitEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
    HealthMetricsConfig: Schema.optionalKey(Schema.String),
    AtRestEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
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
      ]),
      Schema.String,
    ]),
    ApiCachingBehavior: Schema.String,
    Ttl: Schema.Finite,
  }),
  AWSApiCacheResourceSchema,
);

export type AWSApiCacheOutputs = typeof AWSApiCacheOutputsSchema.Type;

export const AWSApiCacheOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSApiCacheRequest = typeof AWSApiCacheRequestSchema.Type;

export const AWSApiCacheRequestSchema = Schema.Struct({
  Type: Schema.String,
  TransitEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  HealthMetricsConfig: Schema.optionalKey(Schema.String),
  AtRestEncryptionEnabled: Schema.optionalKey(Schema.Boolean),
  ApiId: Schema.String,
  ApiCachingBehavior: Schema.String,
  Ttl: Schema.Finite,
});

/**
 * The AWSApiCacheResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApiCacheResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appsync"),
  resource: Schema.tag("apicache"),
});

/**
 * The AWSApiCacheResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApiCacheResource<
  Props = AWSApiCacheProps,
> extends ResourceDeclaration<
  typeof AWSApiCacheResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSApiCacheOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSApiCacheOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSApiCacheOutputsSchema.fields, name);
  }
}

/**
 * The createAWSApiCacheDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApiCacheDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSApiCacheResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApiCacheResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApiCacheResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApiCacheResource(fields);
}

/**
 * The AWSApiCache function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApiCache = Effect.fn("AWSApiCache")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApiCacheProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSApiCachePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApiCacheResourceTypeSchema,
    {
      propsSchema: AWSApiCachePropsSchema,
      requestSchema: AWSApiCacheRequestSchema,
      outputsSchema: AWSApiCacheOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApiCacheResource = createAWSApiCacheDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
