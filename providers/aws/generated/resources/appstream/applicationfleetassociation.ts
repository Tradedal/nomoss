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

const Arn = Schema.String.annotate({ identifier: "Arn" });

const ResourceInputProperties = Schema.Struct({
  FleetName: Schema.String,
  ApplicationArn: Arn,
});

export type AWSApplicationFleetAssociationProps =
  typeof AWSApplicationFleetAssociationPropsSchema.Type;

export const AWSApplicationFleetAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "applicationfleetassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FleetName"], ["ApplicationArn"]],
    },
    primaryIdentifier: ["/properties/FleetName", "/properties/ApplicationArn"],
  });

export const AWSApplicationFleetAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSApplicationFleetAssociationResourceSchema,
);

export type AWSApplicationFleetAssociationOutputs =
  typeof AWSApplicationFleetAssociationOutputsSchema.Type;

export const AWSApplicationFleetAssociationOutputsSchema = Schema.Struct({
  FleetName: Schema.String,
  ApplicationArn: Arn,
});

export type AWSApplicationFleetAssociationRequest =
  typeof AWSApplicationFleetAssociationRequestSchema.Type;

export const AWSApplicationFleetAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSApplicationFleetAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationFleetAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("applicationfleetassociation"),
});

/**
 * The AWSApplicationFleetAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationFleetAssociationResource<
  Props = AWSApplicationFleetAssociationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationFleetAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The FleetName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FleetName() {
    return this.readOutput(
      "FleetName",
      AWSApplicationFleetAssociationOutputsSchema.fields.FleetName,
    );
  }
  /**
   * The ApplicationArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationArn() {
    return this.readOutput(
      "ApplicationArn",
      AWSApplicationFleetAssociationOutputsSchema.fields.ApplicationArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSApplicationFleetAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApplicationFleetAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationFleetAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationFleetAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSApplicationFleetAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationFleetAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationFleetAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationFleetAssociationResource(fields);
}

/**
 * The AWSApplicationFleetAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationFleetAssociation = Effect.fn(
  "AWSApplicationFleetAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationFleetAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApplicationFleetAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationFleetAssociationResourceTypeSchema,
    {
      propsSchema: AWSApplicationFleetAssociationPropsSchema,
      requestSchema: AWSApplicationFleetAssociationRequestSchema,
      outputsSchema: AWSApplicationFleetAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationFleetAssociationResource =
    createAWSApplicationFleetAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
