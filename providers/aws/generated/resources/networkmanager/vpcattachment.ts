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

const VpcOptions = Schema.Struct({
  Ipv6Support: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to enable Ipv6 Support for Vpc Attachment. Valid Values: enable | disable",
    }),
  ),
  ApplianceModeSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to enable ApplianceModeSupport Support for Vpc Attachment. Valid Values: true | false",
    }),
  ),
  DnsSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to enable private DNS Support for Vpc Attachment. Valid Values: true | false",
    }),
  ),
  SecurityGroupReferencingSupport: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to enable Security Group Referencing Support for Vpc Attachment. Valid Values: true | false",
    }),
  ),
}).annotate({
  description: "Vpc options of the attachment.",
  identifier: "VpcOptions",
});

const ResourceInputProperties = Schema.Struct({
  CoreNetworkId: Schema.String.annotate({
    description: "The ID of a core network for the VPC attachment.",
  }),
  VpcArn: Schema.String.annotate({ description: "The ARN of the VPC." }),
  ProposedSegmentChange: Schema.optionalKey(ProposedSegmentChange),
  ProposedNetworkFunctionGroupChange: Schema.optionalKey(
    ProposedNetworkFunctionGroupChange,
  ),
  RoutingPolicyLabel: Schema.optionalKey(
    Schema.String.annotate({ description: "Routing policy label" }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags for the attachment." })
      .check(Schema.isUnique()),
  ),
  SubnetArns: Schema.Array(Schema.String).annotate({
    description: "Subnet Arn list",
  }),
  Options: Schema.optionalKey(VpcOptions),
});

export type AWSVpcAttachmentProps = typeof AWSVpcAttachmentPropsSchema.Type;

export const AWSVpcAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "vpcattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["CoreNetworkId"], ["VpcArn"], ["RoutingPolicyLabel"]],
    },
    primaryIdentifier: ["/properties/AttachmentId"],
  });

export const AWSVpcAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVpcAttachmentResourceSchema,
);

export type AWSVpcAttachmentOutputs = typeof AWSVpcAttachmentOutputsSchema.Type;

export const AWSVpcAttachmentOutputsSchema = Schema.Struct({
  CoreNetworkArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of a core network for the VPC attachment.",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({ description: "Creation time of the attachment." }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "Last update time of the attachment.",
    }),
  ),
  AttachmentType: Schema.optionalKey(
    Schema.String.annotate({ description: "Attachment type." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "State of the attachment." }),
  ),
  AttachmentId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the attachment." }),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({ description: "Owner account of the attachment." }),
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
      description: "The name of the segment attachment..",
    }),
  ),
  NetworkFunctionGroupName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the network function group attachment.",
    }),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the Resource." }),
  ),
  LastModificationErrors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Errors from the last modification of the attachment.",
    }),
  ),
});

export type AWSVpcAttachmentRequest = typeof AWSVpcAttachmentRequestSchema.Type;

export const AWSVpcAttachmentRequestSchema = ResourceInputProperties;

/**
 * The AWSVpcAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVpcAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("vpcattachment"),
});

/**
 * The AWSVpcAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVpcAttachmentResource<
  Props = AWSVpcAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSVpcAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The CoreNetworkArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CoreNetworkArn() {
    return this.readOutput(
      "CoreNetworkArn",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.CoreNetworkArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The AttachmentType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentType() {
    return this.readOutput(
      "AttachmentType",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.AttachmentType),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.State),
    );
  }
  /**
   * The AttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentId() {
    return this.readOutput(
      "AttachmentId",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.AttachmentId),
    );
  }
  /**
   * The OwnerAccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerAccountId() {
    return this.readOutput(
      "OwnerAccountId",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.OwnerAccountId),
    );
  }
  /**
   * The EdgeLocation getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EdgeLocation() {
    return this.readOutput(
      "EdgeLocation",
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.EdgeLocation),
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
        AWSVpcAttachmentOutputsSchema.fields.AttachmentPolicyRuleNumber,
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
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.SegmentName),
    );
  }
  /**
   * The NetworkFunctionGroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkFunctionGroupName() {
    return this.readOutput(
      "NetworkFunctionGroupName",
      Schema.requiredKey(
        AWSVpcAttachmentOutputsSchema.fields.NetworkFunctionGroupName,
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
      Schema.requiredKey(AWSVpcAttachmentOutputsSchema.fields.ResourceArn),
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
        AWSVpcAttachmentOutputsSchema.fields.LastModificationErrors,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVpcAttachmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSVpcAttachmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSVpcAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVpcAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVpcAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVpcAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVpcAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVpcAttachmentResource(fields);
}

/**
 * The AWSVpcAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVpcAttachment = Effect.fn("AWSVpcAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVpcAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSVpcAttachmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVpcAttachmentResourceTypeSchema,
      {
        propsSchema: AWSVpcAttachmentPropsSchema,
        requestSchema: AWSVpcAttachmentRequestSchema,
        outputsSchema: AWSVpcAttachmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVpcAttachmentResource =
      createAWSVpcAttachmentDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
