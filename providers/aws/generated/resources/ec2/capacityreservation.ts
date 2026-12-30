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

const ResourceInputProperties = Schema.Struct({
  Tenancy: Schema.optionalKey(Schema.String),
  EndDateType: Schema.optionalKey(Schema.String),
  TagSpecifications: Schema.optionalKey(Schema.Array(TagSpecification)),
  UnusedReservationBillingOwnerId: Schema.optionalKey(Schema.String),
  EbsOptimized: Schema.optionalKey(Schema.Boolean),
  OutPostArn: Schema.optionalKey(Schema.String),
  InstanceType: Schema.String,
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  EndDate: Schema.optionalKey(Schema.String),
  InstanceCount: Schema.Int,
  PlacementGroupArn: Schema.optionalKey(Schema.String),
  InstancePlatform: Schema.String,
  EphemeralStorage: Schema.optionalKey(Schema.Boolean),
  InstanceMatchCriteria: Schema.optionalKey(Schema.String),
});

const CapacityAllocation = Schema.Struct({
  AllocationType: Schema.optionalKey(Schema.String),
  Count: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "CapacityAllocation" });

export type AWSCapacityReservationProps =
  typeof AWSCapacityReservationPropsSchema.Type;

export const AWSCapacityReservationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "capacityreservation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Tenancy"],
        ["InstancePlatform"],
        ["InstanceType"],
        ["AvailabilityZone"],
        ["TagSpecifications"],
        ["OutPostArn"],
        ["EphemeralStorage"],
        ["EbsOptimized"],
        ["PlacementGroupArn"],
        ["AvailabilityZoneId"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSCapacityReservationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCapacityReservationResourceSchema,
);

export type AWSCapacityReservationOutputs =
  typeof AWSCapacityReservationOutputsSchema.Type;

export const AWSCapacityReservationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  AvailableInstanceCount: Schema.optionalKey(Schema.Int),
  TotalInstanceCount: Schema.optionalKey(Schema.Int),
  StartDate: Schema.optionalKey(Schema.String),
  CapacityReservationArn: Schema.optionalKey(Schema.String),
  CreateDate: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  OwnerId: Schema.optionalKey(Schema.String),
  ReservationType: Schema.optionalKey(Schema.String),
  CapacityAllocationSet: Schema.optionalKey(Schema.Array(CapacityAllocation)),
  CommitmentInfo: Schema.optionalKey(
    Schema.Struct({
      CommittedInstanceCount: Schema.optionalKey(Schema.Int),
      CommitmentEndDate: Schema.optionalKey(Schema.String),
    }),
  ),
  DeliveryPreference: Schema.optionalKey(Schema.String),
  CapacityReservationFleetId: Schema.optionalKey(Schema.String),
});

export type AWSCapacityReservationRequest =
  typeof AWSCapacityReservationRequestSchema.Type;

export const AWSCapacityReservationRequestSchema = ResourceInputProperties;

/**
 * The AWSCapacityReservationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCapacityReservationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("capacityreservation"),
});

/**
 * The AWSCapacityReservationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCapacityReservationResource<
  Props = AWSCapacityReservationProps,
> extends ResourceDeclaration<
  typeof AWSCapacityReservationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.Id),
    );
  }
  /**
   * The AvailableInstanceCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailableInstanceCount() {
    return this.readOutput(
      "AvailableInstanceCount",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.AvailableInstanceCount,
      ),
    );
  }
  /**
   * The TotalInstanceCount getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TotalInstanceCount() {
    return this.readOutput(
      "TotalInstanceCount",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.TotalInstanceCount,
      ),
    );
  }
  /**
   * The StartDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StartDate() {
    return this.readOutput(
      "StartDate",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.StartDate),
    );
  }
  /**
   * The CapacityReservationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CapacityReservationArn() {
    return this.readOutput(
      "CapacityReservationArn",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.CapacityReservationArn,
      ),
    );
  }
  /**
   * The CreateDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreateDate() {
    return this.readOutput(
      "CreateDate",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.CreateDate),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.State),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.OwnerId),
    );
  }
  /**
   * The ReservationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReservationType() {
    return this.readOutput(
      "ReservationType",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.ReservationType,
      ),
    );
  }
  /**
   * The CapacityAllocationSet getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CapacityAllocationSet() {
    return this.readOutput(
      "CapacityAllocationSet",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.CapacityAllocationSet,
      ),
    );
  }
  /**
   * The CommitmentInfo getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CommitmentInfo() {
    return this.readOutput(
      "CommitmentInfo",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.CommitmentInfo,
      ),
    );
  }
  /**
   * The DeliveryPreference getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeliveryPreference() {
    return this.readOutput(
      "DeliveryPreference",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.DeliveryPreference,
      ),
    );
  }
  /**
   * The CapacityReservationFleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CapacityReservationFleetId() {
    return this.readOutput(
      "CapacityReservationFleetId",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.CapacityReservationFleetId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCapacityReservationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSCapacityReservationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCapacityReservationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCapacityReservationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCapacityReservationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCapacityReservationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCapacityReservationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCapacityReservationResource(fields);
}

/**
 * The AWSCapacityReservation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCapacityReservation = Effect.fn("AWSCapacityReservation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCapacityReservationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCapacityReservationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCapacityReservationResourceTypeSchema,
      {
        propsSchema: AWSCapacityReservationPropsSchema,
        requestSchema: AWSCapacityReservationRequestSchema,
        outputsSchema: AWSCapacityReservationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCapacityReservationResource =
      createAWSCapacityReservationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
