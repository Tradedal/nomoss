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

const ResourceInputProperties = Schema.Struct({
  FleetName: Schema.String.annotate({
    description:
      "The name of the fleet. To associate a fleet with a stack, you must specify a dependency on the fleet resource.",
  }),
  StackName: Schema.String.annotate({
    description:
      "The name of the stack. To associate a fleet with a stack, you must specify a dependency on the stack resource.",
  }),
});

export type AWSStackFleetAssociationProps =
  typeof AWSStackFleetAssociationPropsSchema.Type;

export const AWSStackFleetAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "stackfleetassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FleetName"], ["StackName"]],
    },
    primaryIdentifier: ["/properties/FleetName", "/properties/StackName"],
  });

export const AWSStackFleetAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStackFleetAssociationResourceSchema,
);

export type AWSStackFleetAssociationOutputs =
  typeof AWSStackFleetAssociationOutputsSchema.Type;

export const AWSStackFleetAssociationOutputsSchema = Schema.Struct({
  FleetName: Schema.String.annotate({
    description:
      "The name of the fleet. To associate a fleet with a stack, you must specify a dependency on the fleet resource.",
  }),
  StackName: Schema.String.annotate({
    description:
      "The name of the stack. To associate a fleet with a stack, you must specify a dependency on the stack resource.",
  }),
});

export type AWSStackFleetAssociationRequest =
  typeof AWSStackFleetAssociationRequestSchema.Type;

export const AWSStackFleetAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSStackFleetAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStackFleetAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("stackfleetassociation"),
});

/**
 * The AWSStackFleetAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStackFleetAssociationResource<
  Props = AWSStackFleetAssociationProps,
> extends ResourceDeclaration<
  typeof AWSStackFleetAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The FleetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetName() {
    return this.readOutput(
      "FleetName",
      AWSStackFleetAssociationOutputsSchema.fields.FleetName,
    );
  }
  /**
   * The StackName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackName() {
    return this.readOutput(
      "StackName",
      AWSStackFleetAssociationOutputsSchema.fields.StackName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSStackFleetAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSStackFleetAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStackFleetAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStackFleetAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStackFleetAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStackFleetAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStackFleetAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStackFleetAssociationResource(fields);
}

/**
 * The AWSStackFleetAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStackFleetAssociation = Effect.fn("AWSStackFleetAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStackFleetAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStackFleetAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStackFleetAssociationResourceTypeSchema,
      {
        propsSchema: AWSStackFleetAssociationPropsSchema,
        requestSchema: AWSStackFleetAssociationRequestSchema,
        outputsSchema: AWSStackFleetAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStackFleetAssociationResource =
      createAWSStackFleetAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
