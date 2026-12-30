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
  new globalThis.RegExp("^farm-[0-9a-f]{32}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^fleet-[0-9a-f]{32}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^queue-[0-9a-f]{32}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  FarmId: Schema.String.check(resourcePattern_1),
  FleetId: Schema.String.check(resourcePattern_2),
  QueueId: Schema.String.check(resourcePattern_3),
});

export type AWSQueueFleetAssociationProps =
  typeof AWSQueueFleetAssociationPropsSchema.Type;

export const AWSQueueFleetAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "deadline",
    resource: "queuefleetassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FarmId"], ["FleetId"], ["QueueId"]],
    },
    primaryIdentifier: [
      "/properties/FarmId",
      "/properties/FleetId",
      "/properties/QueueId",
    ],
  });

export const AWSQueueFleetAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSQueueFleetAssociationResourceSchema,
);

export type AWSQueueFleetAssociationOutputs =
  typeof AWSQueueFleetAssociationOutputsSchema.Type;

export const AWSQueueFleetAssociationOutputsSchema = Schema.Struct({
  FarmId: Schema.String.check(resourcePattern_1),
  FleetId: Schema.String.check(resourcePattern_2),
  QueueId: Schema.String.check(resourcePattern_3),
});

export type AWSQueueFleetAssociationRequest =
  typeof AWSQueueFleetAssociationRequestSchema.Type;

export const AWSQueueFleetAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSQueueFleetAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSQueueFleetAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("deadline"),
  resource: Schema.tag("queuefleetassociation"),
});

/**
 * The AWSQueueFleetAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSQueueFleetAssociationResource<
  Props = AWSQueueFleetAssociationProps,
> extends ResourceDeclaration<
  typeof AWSQueueFleetAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The FarmId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FarmId() {
    return this.readOutput(
      "FarmId",
      AWSQueueFleetAssociationOutputsSchema.fields.FarmId,
    );
  }
  /**
   * The FleetId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetId() {
    return this.readOutput(
      "FleetId",
      AWSQueueFleetAssociationOutputsSchema.fields.FleetId,
    );
  }
  /**
   * The QueueId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get QueueId() {
    return this.readOutput(
      "QueueId",
      AWSQueueFleetAssociationOutputsSchema.fields.QueueId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSQueueFleetAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSQueueFleetAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSQueueFleetAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSQueueFleetAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSQueueFleetAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSQueueFleetAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSQueueFleetAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSQueueFleetAssociationResource(fields);
}

/**
 * The AWSQueueFleetAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSQueueFleetAssociation = Effect.fn("AWSQueueFleetAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSQueueFleetAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSQueueFleetAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSQueueFleetAssociationResourceTypeSchema,
      {
        propsSchema: AWSQueueFleetAssociationPropsSchema,
        requestSchema: AWSQueueFleetAssociationRequestSchema,
        outputsSchema: AWSQueueFleetAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSQueueFleetAssociationResource =
      createAWSQueueFleetAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
