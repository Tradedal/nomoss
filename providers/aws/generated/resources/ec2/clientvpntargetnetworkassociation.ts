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
  AvailabilityZoneId: Schema.optionalKey(Schema.String),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  ClientVpnEndpointId: Schema.String,
  SubnetId: Schema.optionalKey(Schema.String),
});

export type AWSClientVpnTargetNetworkAssociationProps =
  typeof AWSClientVpnTargetNetworkAssociationPropsSchema.Type;

export const AWSClientVpnTargetNetworkAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "clientvpntargetnetworkassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ClientVpnEndpointId"],
        ["AvailabilityZoneId"],
        ["AvailabilityZone"],
        ["SubnetId"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSClientVpnTargetNetworkAssociationPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSClientVpnTargetNetworkAssociationResourceSchema,
  );

export type AWSClientVpnTargetNetworkAssociationOutputs =
  typeof AWSClientVpnTargetNetworkAssociationOutputsSchema.Type;

export const AWSClientVpnTargetNetworkAssociationOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClientVpnTargetNetworkAssociationRequest =
  typeof AWSClientVpnTargetNetworkAssociationRequestSchema.Type;

export const AWSClientVpnTargetNetworkAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSClientVpnTargetNetworkAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClientVpnTargetNetworkAssociationResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("clientvpntargetnetworkassociation"),
  });

/**
 * The AWSClientVpnTargetNetworkAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClientVpnTargetNetworkAssociationResource<
  Props = AWSClientVpnTargetNetworkAssociationProps,
> extends ResourceDeclaration<
  typeof AWSClientVpnTargetNetworkAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(
        AWSClientVpnTargetNetworkAssociationOutputsSchema.fields.Id,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSClientVpnTargetNetworkAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSClientVpnTargetNetworkAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSClientVpnTargetNetworkAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClientVpnTargetNetworkAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSClientVpnTargetNetworkAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClientVpnTargetNetworkAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClientVpnTargetNetworkAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClientVpnTargetNetworkAssociationResource(fields);
}

/**
 * The AWSClientVpnTargetNetworkAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClientVpnTargetNetworkAssociation = Effect.fn(
  "AWSClientVpnTargetNetworkAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClientVpnTargetNetworkAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSClientVpnTargetNetworkAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClientVpnTargetNetworkAssociationResourceTypeSchema,
    {
      propsSchema: AWSClientVpnTargetNetworkAssociationPropsSchema,
      requestSchema: AWSClientVpnTargetNetworkAssociationRequestSchema,
      outputsSchema: AWSClientVpnTargetNetworkAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClientVpnTargetNetworkAssociationResource =
    createAWSClientVpnTargetNetworkAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
