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

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const TagSpecification = Schema.Struct({
  ResourceType: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "TagSpecification" });

const InstanceTypeSpecification = Schema.Struct({
  InstanceType: Schema.optionalKey(Schema.String),
  InstancePlatform: Schema.optionalKey(Schema.String),
  Weight: Schema.optionalKey(Schema.Finite),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
  Priority: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(999),
    ),
  ),
}).annotate({ identifier: "InstanceTypeSpecification" });

const ResourceInputProperties = Schema.Struct({
  AllocationStrategy: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  InstanceTypeSpecifications: Schema.optionalKey(
    Schema.Array(InstanceTypeSpecification).check(
      Schema.isMaxLength(50),
      Schema.isUnique(),
    ),
  ),
  TotalTargetCapacity: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(25000),
    ),
  ),
  EndDate: Schema.optionalKey(Schema.String),
  InstanceMatchCriteria: Schema.optionalKey(Schema.Literal("open")),
  Tenancy: Schema.optionalKey(Schema.Literal("default")),
  RemoveEndDate: Schema.optionalKey(Schema.Boolean),
  NoRemoveEndDate: Schema.optionalKey(Schema.Boolean),
});

export type AWSCapacityReservationFleetProps =
  typeof AWSCapacityReservationFleetPropsSchema.Type;

export const AWSCapacityReservationFleetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "capacityreservationfleet",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["InstanceTypeSpecifications"],
        ["AllocationStrategy"],
        ["TagSpecifications"],
        ["EndDate"],
        ["Tenancy"],
        ["InstanceMatchCriteria"],
      ],
    },
    primaryIdentifier: ["/properties/CapacityReservationFleetId"],
  });

export const AWSCapacityReservationFleetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCapacityReservationFleetResourceSchema,
);

export type AWSCapacityReservationFleetOutputs =
  typeof AWSCapacityReservationFleetOutputsSchema.Type;

export const AWSCapacityReservationFleetOutputsSchema = Schema.Struct({
  CapacityReservationFleetId: Schema.optionalKey(Schema.String),
});

export type AWSCapacityReservationFleetRequest =
  typeof AWSCapacityReservationFleetRequestSchema.Type;

export const AWSCapacityReservationFleetRequestSchema = ResourceInputProperties;

/**
 * The AWSCapacityReservationFleetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCapacityReservationFleetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("capacityreservationfleet"),
});

/**
 * The AWSCapacityReservationFleetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCapacityReservationFleetResource<
  Props = AWSCapacityReservationFleetProps,
> extends ResourceDeclaration<
  typeof AWSCapacityReservationFleetResourceTypeSchema.Type,
  Props
> {
  /**
   * The CapacityReservationFleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CapacityReservationFleetId() {
    return this.readOutput(
      "CapacityReservationFleetId",
      Schema.requiredKey(
        AWSCapacityReservationFleetOutputsSchema.fields
          .CapacityReservationFleetId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCapacityReservationFleetOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCapacityReservationFleetOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCapacityReservationFleetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCapacityReservationFleetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCapacityReservationFleetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCapacityReservationFleetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCapacityReservationFleetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCapacityReservationFleetResource(fields);
}

/**
 * The AWSCapacityReservationFleet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCapacityReservationFleet = Effect.fn(
  "AWSCapacityReservationFleet",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCapacityReservationFleetProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCapacityReservationFleetPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCapacityReservationFleetResourceTypeSchema,
    {
      propsSchema: AWSCapacityReservationFleetPropsSchema,
      requestSchema: AWSCapacityReservationFleetRequestSchema,
      outputsSchema: AWSCapacityReservationFleetOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCapacityReservationFleetResource =
    createAWSCapacityReservationFleetDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
