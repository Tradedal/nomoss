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
  StackName: Schema.String,
  EntitlementName: Schema.String,
  ApplicationIdentifier: Schema.String,
});

export type AWSApplicationEntitlementAssociationProps =
  typeof AWSApplicationEntitlementAssociationPropsSchema.Type;

export const AWSApplicationEntitlementAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "applicationentitlementassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["StackName"],
        ["EntitlementName"],
        ["ApplicationIdentifier"],
      ],
    },
    primaryIdentifier: [
      "/properties/StackName",
      "/properties/EntitlementName",
      "/properties/ApplicationIdentifier",
    ],
  });

export const AWSApplicationEntitlementAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSApplicationEntitlementAssociationResourceSchema,
  );

export type AWSApplicationEntitlementAssociationOutputs =
  typeof AWSApplicationEntitlementAssociationOutputsSchema.Type;

export const AWSApplicationEntitlementAssociationOutputsSchema = Schema.Struct({
  StackName: Schema.String,
  EntitlementName: Schema.String,
  ApplicationIdentifier: Schema.String,
});

export type AWSApplicationEntitlementAssociationRequest =
  typeof AWSApplicationEntitlementAssociationRequestSchema.Type;

export const AWSApplicationEntitlementAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSApplicationEntitlementAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSApplicationEntitlementAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("appstream"),
    resource: Schema.tag("applicationentitlementassociation"),
  });

/**
 * The AWSApplicationEntitlementAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSApplicationEntitlementAssociationResource<
  Props = AWSApplicationEntitlementAssociationProps,
> extends ResourceDeclaration<
  typeof AWSApplicationEntitlementAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The StackName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackName() {
    return this.readOutput(
      "StackName",
      AWSApplicationEntitlementAssociationOutputsSchema.fields.StackName,
    );
  }
  /**
   * The EntitlementName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EntitlementName() {
    return this.readOutput(
      "EntitlementName",
      AWSApplicationEntitlementAssociationOutputsSchema.fields.EntitlementName,
    );
  }
  /**
   * The ApplicationIdentifier getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationIdentifier() {
    return this.readOutput(
      "ApplicationIdentifier",
      AWSApplicationEntitlementAssociationOutputsSchema.fields
        .ApplicationIdentifier,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSApplicationEntitlementAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSApplicationEntitlementAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSApplicationEntitlementAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSApplicationEntitlementAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSApplicationEntitlementAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSApplicationEntitlementAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSApplicationEntitlementAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSApplicationEntitlementAssociationResource(fields);
}

/**
 * The AWSApplicationEntitlementAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSApplicationEntitlementAssociation = Effect.fn(
  "AWSApplicationEntitlementAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSApplicationEntitlementAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSApplicationEntitlementAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSApplicationEntitlementAssociationResourceTypeSchema,
    {
      propsSchema: AWSApplicationEntitlementAssociationPropsSchema,
      requestSchema: AWSApplicationEntitlementAssociationRequestSchema,
      outputsSchema: AWSApplicationEntitlementAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSApplicationEntitlementAssociationResource =
    createAWSApplicationEntitlementAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
