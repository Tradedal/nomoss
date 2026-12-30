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
  Key: Schema.String.annotate({
    description:
      "The key of the tag.\n Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with ``aws:``.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value of the tag.\n Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.",
  }),
}).annotate({ description: "Describes a tag.", identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TransitGatewayId: Schema.String.annotate({
    description:
      "The ID of the transit gateway associated with the VPN concentrator.",
  }),
  Type: Schema.String.annotate({
    description: "The type of VPN concentrator.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the VPN concentrator.",
    }),
  ),
});

export type AWSVPNConcentratorProps = typeof AWSVPNConcentratorPropsSchema.Type;

export const AWSVPNConcentratorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpnconcentrator",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["TransitGatewayId"], ["Type"]],
    },
    primaryIdentifier: ["/properties/VpnConcentratorId"],
  });

export const AWSVPNConcentratorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPNConcentratorResourceSchema,
);

export type AWSVPNConcentratorOutputs =
  typeof AWSVPNConcentratorOutputsSchema.Type;

export const AWSVPNConcentratorOutputsSchema = Schema.Struct({
  VpnConcentratorId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
  TransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({ description: "" }),
  ),
});

export type AWSVPNConcentratorRequest =
  typeof AWSVPNConcentratorRequestSchema.Type;

export const AWSVPNConcentratorRequestSchema = ResourceInputProperties;

/**
 * The AWSVPNConcentratorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPNConcentratorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpnconcentrator"),
});

/**
 * The AWSVPNConcentratorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPNConcentratorResource<
  Props = AWSVPNConcentratorProps,
> extends ResourceDeclaration<
  typeof AWSVPNConcentratorResourceTypeSchema.Type,
  Props
> {
  /**
   * The VpnConcentratorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpnConcentratorId() {
    return this.readOutput(
      "VpnConcentratorId",
      Schema.requiredKey(
        AWSVPNConcentratorOutputsSchema.fields.VpnConcentratorId,
      ),
    );
  }
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      Schema.requiredKey(
        AWSVPNConcentratorOutputsSchema.fields.TransitGatewayAttachmentId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPNConcentratorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVPNConcentratorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVPNConcentratorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPNConcentratorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPNConcentratorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPNConcentratorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPNConcentratorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPNConcentratorResource(fields);
}

/**
 * The AWSVPNConcentrator function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPNConcentrator = Effect.fn("AWSVPNConcentrator")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPNConcentratorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVPNConcentratorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPNConcentratorResourceTypeSchema,
      {
        propsSchema: AWSVPNConcentratorPropsSchema,
        requestSchema: AWSVPNConcentratorRequestSchema,
        outputsSchema: AWSVPNConcentratorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPNConcentratorResource =
      createAWSVPNConcentratorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
