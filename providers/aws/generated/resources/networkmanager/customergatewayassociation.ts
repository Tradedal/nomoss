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
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  CustomerGatewayArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the customer gateway.",
  }),
  DeviceId: Schema.String.annotate({ description: "The ID of the device" }),
  LinkId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the link" }),
  ),
});

export type AWSCustomerGatewayAssociationProps =
  typeof AWSCustomerGatewayAssociationPropsSchema.Type;

export const AWSCustomerGatewayAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "customergatewayassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["GlobalNetworkId"],
        ["CustomerGatewayArn"],
        ["DeviceId"],
        ["LinkId"],
      ],
    },
    primaryIdentifier: [
      "/properties/GlobalNetworkId",
      "/properties/CustomerGatewayArn",
    ],
  });

export const AWSCustomerGatewayAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCustomerGatewayAssociationResourceSchema,
);

export type AWSCustomerGatewayAssociationOutputs =
  typeof AWSCustomerGatewayAssociationOutputsSchema.Type;

export const AWSCustomerGatewayAssociationOutputsSchema = Schema.Struct({
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  CustomerGatewayArn: Schema.String.annotate({
    description: "The Amazon Resource Name (ARN) of the customer gateway.",
  }),
});

export type AWSCustomerGatewayAssociationRequest =
  typeof AWSCustomerGatewayAssociationRequestSchema.Type;

export const AWSCustomerGatewayAssociationRequestSchema =
  ResourceInputProperties;

/**
 * The AWSCustomerGatewayAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCustomerGatewayAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("customergatewayassociation"),
});

/**
 * The AWSCustomerGatewayAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCustomerGatewayAssociationResource<
  Props = AWSCustomerGatewayAssociationProps,
> extends ResourceDeclaration<
  typeof AWSCustomerGatewayAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The GlobalNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalNetworkId() {
    return this.readOutput(
      "GlobalNetworkId",
      AWSCustomerGatewayAssociationOutputsSchema.fields.GlobalNetworkId,
    );
  }
  /**
   * The CustomerGatewayArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CustomerGatewayArn() {
    return this.readOutput(
      "CustomerGatewayArn",
      AWSCustomerGatewayAssociationOutputsSchema.fields.CustomerGatewayArn,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSCustomerGatewayAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSCustomerGatewayAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSCustomerGatewayAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCustomerGatewayAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSCustomerGatewayAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCustomerGatewayAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCustomerGatewayAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCustomerGatewayAssociationResource(fields);
}

/**
 * The AWSCustomerGatewayAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCustomerGatewayAssociation = Effect.fn(
  "AWSCustomerGatewayAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCustomerGatewayAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSCustomerGatewayAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCustomerGatewayAssociationResourceTypeSchema,
    {
      propsSchema: AWSCustomerGatewayAssociationPropsSchema,
      requestSchema: AWSCustomerGatewayAssociationRequestSchema,
      outputsSchema: AWSCustomerGatewayAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCustomerGatewayAssociationResource =
    createAWSCustomerGatewayAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
