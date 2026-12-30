// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const MetricPolicyRule = Schema.Struct({
  ObjectGroupName: Schema.String,
  ObjectGroup: Schema.String,
}).annotate({ identifier: "MetricPolicyRule" });

const MetricPolicy = Schema.Struct({
  ContainerLevelMetrics: Schema.String,
  MetricPolicyRules: Schema.optionalKey(Schema.Array(MetricPolicyRule)),
}).annotate({ identifier: "MetricPolicy" });

const CorsRule = Schema.Struct({
  AllowedMethods: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowedOrigins: Schema.optionalKey(Schema.Array(Schema.String)),
  ExposeHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
  MaxAgeSeconds: Schema.optionalKey(Schema.Int),
  AllowedHeaders: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "CorsRule" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Policy: Schema.optionalKey(Schema.String),
  MetricPolicy: Schema.optionalKey(MetricPolicy),
  ContainerName: Schema.String,
  CorsPolicy: Schema.optionalKey(Schema.Array(CorsRule)),
  LifecyclePolicy: Schema.optionalKey(Schema.String),
  AccessLoggingEnabled: Schema.optionalKey(Schema.Boolean),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
});

export type AWSContainerProps = typeof AWSContainerPropsSchema.Type;

export const AWSContainerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "mediastore",
  resource: "container",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ContainerName"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSContainerPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSContainerResourceSchema,
);

export type AWSContainerOutputs = typeof AWSContainerOutputsSchema.Type;

export const AWSContainerOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Endpoint: Schema.optionalKey(Schema.String),
});

export type AWSContainerRequest = typeof AWSContainerRequestSchema.Type;

export const AWSContainerRequestSchema = ResourceInputProperties;

/**
 * The AWSContainerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSContainerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediastore"),
  resource: Schema.tag("container"),
});

/**
 * The AWSContainerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSContainerResource<
  Props = AWSContainerProps,
> extends ResourceDeclaration<
  typeof AWSContainerResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSContainerOutputsSchema.fields.Id),
    );
  }
  /**
   * The Endpoint getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Endpoint() {
    return this.readOutput(
      "Endpoint",
      Schema.requiredKey(AWSContainerOutputsSchema.fields.Endpoint),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSContainerOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSContainerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSContainerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSContainerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSContainerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSContainerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSContainerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSContainerResource(fields);
}

/**
 * The AWSContainer function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSContainer = Effect.fn("AWSContainer")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSContainerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSContainerPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSContainerResourceTypeSchema,
    {
      propsSchema: AWSContainerPropsSchema,
      requestSchema: AWSContainerRequestSchema,
      outputsSchema: AWSContainerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSContainerResource = createAWSContainerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
