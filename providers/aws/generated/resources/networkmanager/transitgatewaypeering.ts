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
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  CoreNetworkId: Schema.String.annotate({
    description:
      "The Id of the core network that you want to peer a transit gateway to.",
  }),
  TransitGatewayArn: Schema.String.annotate({
    description:
      "The ARN (Amazon Resource Name) of the transit gateway that you will peer to a core network",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSTransitGatewayPeeringProps =
  typeof AWSTransitGatewayPeeringPropsSchema.Type;

export const AWSTransitGatewayPeeringResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "transitgatewaypeering",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CoreNetworkId"], ["TransitGatewayArn"]],
    },
    primaryIdentifier: ["/properties/PeeringId"],
  });

export const AWSTransitGatewayPeeringPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTransitGatewayPeeringResourceSchema,
);

export type AWSTransitGatewayPeeringOutputs =
  typeof AWSTransitGatewayPeeringOutputsSchema.Type;

export const AWSTransitGatewayPeeringOutputsSchema = Schema.Struct({
  CoreNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN (Amazon Resource Name) of the core network that you want to peer a transit gateway to.",
    }),
  ),
  PeeringId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Id of the transit gateway peering",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the transit gateway peering",
    }),
  ),
  PeeringType: Schema.optionalKey(
    Schema.String.annotate({
      description: "Peering type (TransitGatewayPeering)",
    }),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: "Peering owner account Id" }),
  ),
  EdgeLocation: Schema.optionalKey(
    Schema.String.annotate({
      description: "The location of the transit gateway peering",
    }),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN (Amazon Resource Name) of the resource that you will peer to a core network",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The creation time of the transit gateway peering",
    }),
  ),
  TransitGatewayPeeringAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the TransitGatewayPeeringAttachment",
    }),
  ),
  LastModificationErrors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Errors from the last modification of the transit gateway peering.",
    }),
  ),
});

export type AWSTransitGatewayPeeringRequest =
  typeof AWSTransitGatewayPeeringRequestSchema.Type;

export const AWSTransitGatewayPeeringRequestSchema = ResourceInputProperties;

/**
 * The AWSTransitGatewayPeeringResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayPeeringResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("transitgatewaypeering"),
});

/**
 * The AWSTransitGatewayPeeringResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayPeeringResource<
  Props = AWSTransitGatewayPeeringProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayPeeringResourceTypeSchema.Type,
  Props
> {
  /**
   * The CoreNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkArn() {
    return this.readOutput(
      "CoreNetworkArn",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.CoreNetworkArn,
      ),
    );
  }
  /**
   * The PeeringId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PeeringId() {
    return this.readOutput(
      "PeeringId",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.PeeringId,
      ),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSTransitGatewayPeeringOutputsSchema.fields.State),
    );
  }
  /**
   * The PeeringType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PeeringType() {
    return this.readOutput(
      "PeeringType",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.PeeringType,
      ),
    );
  }
  /**
   * The OwnerAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccountId() {
    return this.readOutput(
      "OwnerAccountId",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.OwnerAccountId,
      ),
    );
  }
  /**
   * The EdgeLocation getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EdgeLocation() {
    return this.readOutput(
      "EdgeLocation",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.EdgeLocation,
      ),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.ResourceArn,
      ),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The TransitGatewayPeeringAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayPeeringAttachmentId() {
    return this.readOutput(
      "TransitGatewayPeeringAttachmentId",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields
          .TransitGatewayPeeringAttachmentId,
      ),
    );
  }
  /**
   * The LastModificationErrors getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastModificationErrors() {
    return this.readOutput(
      "LastModificationErrors",
      Schema.requiredKey(
        AWSTransitGatewayPeeringOutputsSchema.fields.LastModificationErrors,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSTransitGatewayPeeringOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayPeeringOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayPeeringDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayPeeringDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTransitGatewayPeeringResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayPeeringResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayPeeringResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayPeeringResource(fields);
}

/**
 * The AWSTransitGatewayPeering function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayPeering = Effect.fn("AWSTransitGatewayPeering")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTransitGatewayPeeringProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSTransitGatewayPeeringPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTransitGatewayPeeringResourceTypeSchema,
      {
        propsSchema: AWSTransitGatewayPeeringPropsSchema,
        requestSchema: AWSTransitGatewayPeeringRequestSchema,
        outputsSchema: AWSTransitGatewayPeeringOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTransitGatewayPeeringResource =
      createAWSTransitGatewayPeeringDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
