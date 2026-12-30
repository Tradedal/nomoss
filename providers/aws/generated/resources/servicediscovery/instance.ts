// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSInstanceProps = typeof AWSInstancePropsSchema.Type;

export const AWSInstanceResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "servicediscovery",
  resource: "instance",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["InstanceId"], ["ServiceId"]],
  },
  primaryIdentifier: ["/properties/InstanceId"],
});

export const AWSInstancePropsSchema = annotateResourceSchema(
  Schema.Struct({
    InstanceAttributes: Schema.Record(Schema.String, ResourceInputJsonSchema),
    ServiceId: Schema.String,
  }),
  AWSInstanceResourceSchema,
);

export type AWSInstanceOutputs = typeof AWSInstanceOutputsSchema.Type;

export const AWSInstanceOutputsSchema = Schema.Struct({
  InstanceId: Schema.optionalKey(Schema.String),
});

export type AWSInstanceRequest = typeof AWSInstanceRequestSchema.Type;

export const AWSInstanceRequestSchema = Schema.Struct({
  InstanceAttributes: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ),
  ServiceId: Schema.String,
});

/**
 * The AWSInstanceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("servicediscovery"),
  resource: Schema.tag("instance"),
});

/**
 * The AWSInstanceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceResource<
  Props = AWSInstanceProps,
> extends ResourceDeclaration<
  typeof AWSInstanceResourceTypeSchema.Type,
  Props
> {
  /**
   * The InstanceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceId() {
    return this.readOutput(
      "InstanceId",
      Schema.requiredKey(AWSInstanceOutputsSchema.fields.InstanceId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSInstanceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSInstanceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSInstanceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceResource(fields);
}

/**
 * The AWSInstance function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstance = Effect.fn("AWSInstance")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInstanceProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSInstancePropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInstanceResourceTypeSchema,
    {
      propsSchema: AWSInstancePropsSchema,
      requestSchema: AWSInstanceRequestSchema,
      outputsSchema: AWSInstanceOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInstanceResource = createAWSInstanceDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
