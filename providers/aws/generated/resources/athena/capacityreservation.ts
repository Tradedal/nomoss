// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9._-]{1,128}", "u"),
);

const WorkgroupName = Schema.String.check(
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp [a-zA-Z0-9._-]{1,128}",
    identifier: "WorkgroupName",
  }),
);

const WorkgroupNames = Schema.Array(WorkgroupName).annotate({
  identifier: "WorkgroupNames",
});

const CapacityAssignment = Schema.Struct({
  WorkgroupNames: WorkgroupNames,
}).annotate({ identifier: "CapacityAssignment" });

const CapacityAssignments = Schema.Array(CapacityAssignment).annotate({
  description: "List of capacity assignments",
  identifier: "CapacityAssignments",
});

const CapacityAssignmentConfiguration = Schema.Struct({
  CapacityAssignments: CapacityAssignments,
}).annotate({
  description: "Assignment configuration to assign workgroups to a reservation",
  identifier: "CapacityAssignmentConfiguration",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The reservation name." }).check(
    resourcePattern_1,
  ),
  TargetDpus: Schema.Number.annotate({
    description:
      "The number of DPUs to request to be allocated to the reservation.",
    format: "int64",
  }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  CapacityAssignmentConfiguration: Schema.optionalKey(
    CapacityAssignmentConfiguration,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

const Arn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the specified capacity reservation",
  identifier: "Arn",
});

const CapacityReservationStatus = Schema.Literals([
  "PENDING",
  "ACTIVE",
  "CANCELLING",
  "CANCELLED",
  "FAILED",
  "UPDATE_PENDING",
]).annotate({ identifier: "CapacityReservationStatus" });

export type AWSCapacityReservationProps =
  typeof AWSCapacityReservationPropsSchema.Type;

export const AWSCapacityReservationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "athena",
    resource: "capacityreservation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSCapacityReservationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCapacityReservationResourceSchema,
);

export type AWSCapacityReservationOutputs =
  typeof AWSCapacityReservationOutputsSchema.Type;

export const AWSCapacityReservationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  Status: Schema.optionalKey(CapacityReservationStatus),
  AllocatedDpus: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of DPUs Athena has provisioned and allocated for the reservation",
      format: "int64",
    }).check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time the reservation was created.",
    }),
  ),
  LastSuccessfulAllocationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the last successful allocated was made",
    }),
  ),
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
  service: Schema.tag("athena"),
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
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSCapacityReservationOutputsSchema.fields.Status),
    );
  }
  /**
   * The AllocatedDpus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AllocatedDpus() {
    return this.readOutput(
      "AllocatedDpus",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.AllocatedDpus,
      ),
    );
  }
  /**
   * The CreationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreationTime() {
    return this.readOutput(
      "CreationTime",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The LastSuccessfulAllocationTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastSuccessfulAllocationTime() {
    return this.readOutput(
      "LastSuccessfulAllocationTime",
      Schema.requiredKey(
        AWSCapacityReservationOutputsSchema.fields.LastSuccessfulAllocationTime,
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
