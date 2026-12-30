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

const InstanceReusePolicy = Schema.Struct({
  ReuseOnScaleIn: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "InstanceReusePolicy" });

export type AWSWarmPoolProps = typeof AWSWarmPoolPropsSchema.Type;

export const AWSWarmPoolResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "autoscaling",
  resource: "warmpool",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["AutoScalingGroupName"]],
  },
  primaryIdentifier: ["/properties/AutoScalingGroupName"],
});

export const AWSWarmPoolPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AutoScalingGroupName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("autoscaling"),
            resource: Schema.Literal("autoscalinggroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["AutoScalingGroupName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String,
    ]),
    MaxGroupPreparedCapacity: Schema.optionalKey(Schema.Int),
    MinSize: Schema.optionalKey(Schema.Int),
    PoolState: Schema.optionalKey(Schema.String),
    InstanceReusePolicy: Schema.optionalKey(InstanceReusePolicy),
  }),
  AWSWarmPoolResourceSchema,
);

export type AWSWarmPoolOutputs = typeof AWSWarmPoolOutputsSchema.Type;

export const AWSWarmPoolOutputsSchema = Schema.Struct({
  AutoScalingGroupName: Schema.String,
});

export type AWSWarmPoolRequest = typeof AWSWarmPoolRequestSchema.Type;

export const AWSWarmPoolRequestSchema = Schema.Struct({
  AutoScalingGroupName: Schema.String,
  MaxGroupPreparedCapacity: Schema.optionalKey(Schema.Int),
  MinSize: Schema.optionalKey(Schema.Int),
  PoolState: Schema.optionalKey(Schema.String),
  InstanceReusePolicy: Schema.optionalKey(InstanceReusePolicy),
});

/**
 * The AWSWarmPoolResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSWarmPoolResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("autoscaling"),
  resource: Schema.tag("warmpool"),
});

/**
 * The AWSWarmPoolResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSWarmPoolResource<
  Props = AWSWarmPoolProps,
> extends ResourceDeclaration<
  typeof AWSWarmPoolResourceTypeSchema.Type,
  Props
> {
  /**
   * The AutoScalingGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AutoScalingGroupName() {
    return this.readOutput(
      "AutoScalingGroupName",
      AWSWarmPoolOutputsSchema.fields.AutoScalingGroupName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSWarmPoolOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSWarmPoolOutputsSchema.fields, name);
  }
}

/**
 * The createAWSWarmPoolDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSWarmPoolDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSWarmPoolResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSWarmPoolResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSWarmPoolResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSWarmPoolResource(fields);
}

/**
 * The AWSWarmPool function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSWarmPool = Effect.fn("AWSWarmPool")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSWarmPoolProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSWarmPoolPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSWarmPoolResourceTypeSchema,
    {
      propsSchema: AWSWarmPoolPropsSchema,
      requestSchema: AWSWarmPoolRequestSchema,
      outputsSchema: AWSWarmPoolOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSWarmPoolResource = createAWSWarmPoolDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
