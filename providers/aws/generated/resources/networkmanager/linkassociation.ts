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
  DeviceId: Schema.String.annotate({ description: "The ID of the device" }),
  LinkId: Schema.String.annotate({ description: "The ID of the link" }),
});

export type AWSLinkAssociationProps = typeof AWSLinkAssociationPropsSchema.Type;

export const AWSLinkAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "linkassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GlobalNetworkId"], ["DeviceId"], ["LinkId"]],
    },
    primaryIdentifier: [
      "/properties/GlobalNetworkId",
      "/properties/DeviceId",
      "/properties/LinkId",
    ],
  });

export const AWSLinkAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLinkAssociationResourceSchema,
);

export type AWSLinkAssociationOutputs =
  typeof AWSLinkAssociationOutputsSchema.Type;

export const AWSLinkAssociationOutputsSchema = Schema.Struct({
  GlobalNetworkId: Schema.String.annotate({
    description: "The ID of the global network.",
  }),
  DeviceId: Schema.String.annotate({ description: "The ID of the device" }),
  LinkId: Schema.String.annotate({ description: "The ID of the link" }),
});

export type AWSLinkAssociationRequest =
  typeof AWSLinkAssociationRequestSchema.Type;

export const AWSLinkAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSLinkAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLinkAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("linkassociation"),
});

/**
 * The AWSLinkAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLinkAssociationResource<
  Props = AWSLinkAssociationProps,
> extends ResourceDeclaration<
  typeof AWSLinkAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The GlobalNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GlobalNetworkId() {
    return this.readOutput(
      "GlobalNetworkId",
      AWSLinkAssociationOutputsSchema.fields.GlobalNetworkId,
    );
  }
  /**
   * The DeviceId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DeviceId() {
    return this.readOutput(
      "DeviceId",
      AWSLinkAssociationOutputsSchema.fields.DeviceId,
    );
  }
  /**
   * The LinkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LinkId() {
    return this.readOutput(
      "LinkId",
      AWSLinkAssociationOutputsSchema.fields.LinkId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLinkAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSLinkAssociationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLinkAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLinkAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSLinkAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLinkAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLinkAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLinkAssociationResource(fields);
}

/**
 * The AWSLinkAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLinkAssociation = Effect.fn("AWSLinkAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSLinkAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSLinkAssociationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSLinkAssociationResourceTypeSchema,
      {
        propsSchema: AWSLinkAssociationPropsSchema,
        requestSchema: AWSLinkAssociationRequestSchema,
        outputsSchema: AWSLinkAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSLinkAssociationResource =
      createAWSLinkAssociationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
