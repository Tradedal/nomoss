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
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ProposedSegmentChange = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The key-value tags that changed for the segment.",
      })
      .check(Schema.isUnique()),
  ),
  AttachmentPolicyRuleNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The rule number in the policy document that applies to this change.",
    }).check(Schema.isInt()),
  ),
  SegmentName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the segment to change.",
    }),
  ),
}).annotate({
  description: "The attachment to move from one segment to another.",
  identifier: "ProposedSegmentChange",
});

const ProposedNetworkFunctionGroupChange = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The key-value tags that changed for the network function group.",
      })
      .check(Schema.isUnique()),
  ),
  AttachmentPolicyRuleNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The rule number in the policy document that applies to this change.",
    }).check(Schema.isInt()),
  ),
  NetworkFunctionGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the network function group to change.",
    }),
  ),
}).annotate({
  description:
    "The attachment to move from one network function group to another.",
  identifier: "ProposedNetworkFunctionGroupChange",
});

const ResourceInputProperties = Schema.Struct({
  PeeringId: Schema.String.annotate({
    description: "The Id of peering between transit gateway and core network.",
  }),
  TransitGatewayRouteTableArn: Schema.String.annotate({
    description: "The Arn of transit gateway route table.",
  }),
  ProposedSegmentChange: Schema.optionalKey(ProposedSegmentChange),
  NetworkFunctionGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the network function group attachment.",
    }),
  ),
  ProposedNetworkFunctionGroupChange: Schema.optionalKey(
    ProposedNetworkFunctionGroupChange,
  ),
  RoutingPolicyLabel: Schema.optionalKey(
    Schema.String.annotate({ description: "Routing policy label" }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSTransitGatewayRouteTableAttachmentProps =
  typeof AWSTransitGatewayRouteTableAttachmentPropsSchema.Type;

export const AWSTransitGatewayRouteTableAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "transitgatewayroutetableattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["PeeringId"],
        ["TransitGatewayRouteTableArn"],
        ["RoutingPolicyLabel"],
      ],
    },
    primaryIdentifier: ["/properties/AttachmentId"],
  });

export const AWSTransitGatewayRouteTableAttachmentPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayRouteTableAttachmentResourceSchema,
  );

export type AWSTransitGatewayRouteTableAttachmentOutputs =
  typeof AWSTransitGatewayRouteTableAttachmentOutputsSchema.Type;

export const AWSTransitGatewayRouteTableAttachmentOutputsSchema = Schema.Struct(
  {
    CoreNetworkArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ARN of a core network for the VPC attachment.",
      }),
    ),
    CoreNetworkId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of a core network where you're creating a site-to-site VPN attachment.",
      }),
    ),
    CreatedAt: Schema.optionalKey(
      Schema.String.annotate({
        description: "Creation time of the attachment.",
      }),
    ),
    UpdatedAt: Schema.optionalKey(
      Schema.String.annotate({
        description: "Last update time of the attachment.",
      }),
    ),
    AttachmentType: Schema.optionalKey(
      Schema.String.annotate({ description: "The type of attachment." }),
    ),
    State: Schema.optionalKey(
      Schema.String.annotate({ description: "The state of the attachment." }),
    ),
    ResourceArn: Schema.optionalKey(
      Schema.String.annotate({ description: "The ARN of the Resource." }),
    ),
    AttachmentId: Schema.optionalKey(
      Schema.String.annotate({ description: "The ID of the attachment." }),
    ),
    OwnerAccountId: Schema.optionalKey(
      Schema.String.annotate({
        description: "Owner account of the attachment.",
      }),
    ),
    EdgeLocation: Schema.optionalKey(
      Schema.String.annotate({
        description: "The Region where the edge is located.",
      }),
    ),
    AttachmentPolicyRuleNumber: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The policy rule number associated with the attachment.",
      }).check(Schema.isInt()),
    ),
    SegmentName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the segment that attachment is in.",
      }),
    ),
    LastModificationErrors: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: "Errors from the last modification of the attachment.",
      }),
    ),
  },
);

export type AWSTransitGatewayRouteTableAttachmentRequest =
  typeof AWSTransitGatewayRouteTableAttachmentRequestSchema.Type;

export const AWSTransitGatewayRouteTableAttachmentRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayRouteTableAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayRouteTableAttachmentResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("networkmanager"),
    resource: Schema.tag("transitgatewayroutetableattachment"),
  });

/**
 * The AWSTransitGatewayRouteTableAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayRouteTableAttachmentResource<
  Props = AWSTransitGatewayRouteTableAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayRouteTableAttachmentResourceTypeSchema.Type,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields
          .CoreNetworkArn,
      ),
    );
  }
  /**
   * The CoreNetworkId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkId() {
    return this.readOutput(
      "CoreNetworkId",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.CoreNetworkId,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.UpdatedAt,
      ),
    );
  }
  /**
   * The AttachmentType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentType() {
    return this.readOutput(
      "AttachmentType",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields
          .AttachmentType,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.State,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.ResourceArn,
      ),
    );
  }
  /**
   * The AttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentId() {
    return this.readOutput(
      "AttachmentId",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.AttachmentId,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields
          .OwnerAccountId,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.EdgeLocation,
      ),
    );
  }
  /**
   * The AttachmentPolicyRuleNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentPolicyRuleNumber() {
    return this.readOutput(
      "AttachmentPolicyRuleNumber",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields
          .AttachmentPolicyRuleNumber,
      ),
    );
  }
  /**
   * The SegmentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SegmentName() {
    return this.readOutput(
      "SegmentName",
      Schema.requiredKey(
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields.SegmentName,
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
        AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields
          .LastModificationErrors,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayRouteTableAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayRouteTableAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayRouteTableAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayRouteTableAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayRouteTableAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayRouteTableAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayRouteTableAttachmentResource(fields);
}

/**
 * The AWSTransitGatewayRouteTableAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayRouteTableAttachment = Effect.fn(
  "AWSTransitGatewayRouteTableAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayRouteTableAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayRouteTableAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayRouteTableAttachmentResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayRouteTableAttachmentPropsSchema,
      requestSchema: AWSTransitGatewayRouteTableAttachmentRequestSchema,
      outputsSchema: AWSTransitGatewayRouteTableAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayRouteTableAttachmentResource =
    createAWSTransitGatewayRouteTableAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
