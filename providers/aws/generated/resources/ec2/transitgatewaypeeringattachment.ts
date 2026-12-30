// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const Tag = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the tag. Constraints: Tag values are case-sensitive and accept a maximum of 255 Unicode characters.",
    }),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the tag. Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with aws:.",
    }),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags for the transit gateway peering attachment.",
});

const PeeringAttachmentStatus = Schema.Struct({
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description: "The status message, if applicable.",
    }),
  ),
  Code: Schema.optionalKey(
    Schema.String.annotate({ description: "The status code." }),
  ),
}).annotate({ identifier: "PeeringAttachmentStatus" });

export type AWSTransitGatewayPeeringAttachmentProps =
  typeof AWSTransitGatewayPeeringAttachmentPropsSchema.Type;

export const AWSTransitGatewayPeeringAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaypeeringattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TransitGatewayId"],
        ["PeerTransitGatewayId"],
        ["PeerRegion"],
        ["PeerAccountId"],
      ],
    },
    primaryIdentifier: ["/properties/TransitGatewayAttachmentId"],
  });

export const AWSTransitGatewayPeeringAttachmentPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      TransitGatewayId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("ec2"),
              resource: Schema.Literal("transitgateway"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description: "The ID of the transit gateway.",
        }),
      ]),
      PeerTransitGatewayId: Schema.String.annotate({
        description: "The ID of the peer transit gateway.",
      }),
      PeerAccountId: Schema.String.annotate({
        description: "The ID of the peer account",
      }),
      PeerRegion: Schema.String.annotate({ description: "Peer Region" }),
      Tags: Schema.optionalKey(ResourceInputItems),
    }),
    AWSTransitGatewayPeeringAttachmentResourceSchema,
  );

export type AWSTransitGatewayPeeringAttachmentOutputs =
  typeof AWSTransitGatewayPeeringAttachmentOutputsSchema.Type;

export const AWSTransitGatewayPeeringAttachmentOutputsSchema = Schema.Struct({
  TransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the transit gateway peering attachment.",
    }),
  ),
  Status: Schema.optionalKey(PeeringAttachmentStatus),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The state of the transit gateway peering attachment. Note that the initiating state has been deprecated.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The time the transit gateway peering attachment was created.",
      format: "date-time",
    }),
  ),
});

export type AWSTransitGatewayPeeringAttachmentRequest =
  typeof AWSTransitGatewayPeeringAttachmentRequestSchema.Type;

export const AWSTransitGatewayPeeringAttachmentRequestSchema = Schema.Struct({
  TransitGatewayId: Schema.String.annotate({
    description: "The ID of the transit gateway.",
  }),
  PeerTransitGatewayId: Schema.String.annotate({
    description: "The ID of the peer transit gateway.",
  }),
  PeerAccountId: Schema.String.annotate({
    description: "The ID of the peer account",
  }),
  PeerRegion: Schema.String.annotate({ description: "Peer Region" }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSTransitGatewayPeeringAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayPeeringAttachmentResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewaypeeringattachment"),
  });

/**
 * The AWSTransitGatewayPeeringAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayPeeringAttachmentResource<
  Props = AWSTransitGatewayPeeringAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayPeeringAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayAttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayAttachmentId() {
    return this.readOutput(
      "TransitGatewayAttachmentId",
      Schema.requiredKey(
        AWSTransitGatewayPeeringAttachmentOutputsSchema.fields
          .TransitGatewayAttachmentId,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(
        AWSTransitGatewayPeeringAttachmentOutputsSchema.fields.Status,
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
      Schema.requiredKey(
        AWSTransitGatewayPeeringAttachmentOutputsSchema.fields.State,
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
        AWSTransitGatewayPeeringAttachmentOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayPeeringAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayPeeringAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayPeeringAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayPeeringAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayPeeringAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayPeeringAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayPeeringAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayPeeringAttachmentResource(fields);
}

/**
 * The AWSTransitGatewayPeeringAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayPeeringAttachment = Effect.fn(
  "AWSTransitGatewayPeeringAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayPeeringAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayPeeringAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayPeeringAttachmentResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayPeeringAttachmentPropsSchema,
      requestSchema: AWSTransitGatewayPeeringAttachmentRequestSchema,
      outputsSchema: AWSTransitGatewayPeeringAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayPeeringAttachmentResource =
    createAWSTransitGatewayPeeringAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
