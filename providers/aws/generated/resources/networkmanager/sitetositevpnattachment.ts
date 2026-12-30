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
  CoreNetworkId: Schema.String.annotate({
    description:
      "The ID of a core network where you're creating a site-to-site VPN attachment.",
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
      .annotate({ description: "Tags for the attachment." })
      .check(Schema.isUnique()),
  ),
  VpnConnectionArn: Schema.String.annotate({
    description: "The ARN of the site-to-site VPN attachment.",
  }),
});

export type AWSSiteToSiteVpnAttachmentProps =
  typeof AWSSiteToSiteVpnAttachmentPropsSchema.Type;

export const AWSSiteToSiteVpnAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "sitetositevpnattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CoreNetworkId"],
        ["VpnConnectionArn"],
        ["RoutingPolicyLabel"],
      ],
    },
    primaryIdentifier: ["/properties/AttachmentId"],
  });

export const AWSSiteToSiteVpnAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSiteToSiteVpnAttachmentResourceSchema,
);

export type AWSSiteToSiteVpnAttachmentOutputs =
  typeof AWSSiteToSiteVpnAttachmentOutputsSchema.Type;

export const AWSSiteToSiteVpnAttachmentOutputsSchema = Schema.Struct({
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
      description: "The name of the segment that attachment is in.",
    }),
  ),
  LastModificationErrors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Errors from the last modification of the attachment.",
    }),
  ),
});

export type AWSSiteToSiteVpnAttachmentRequest =
  typeof AWSSiteToSiteVpnAttachmentRequestSchema.Type;

export const AWSSiteToSiteVpnAttachmentRequestSchema = ResourceInputProperties;

/**
 * The AWSSiteToSiteVpnAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSiteToSiteVpnAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("sitetositevpnattachment"),
});

/**
 * The AWSSiteToSiteVpnAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSiteToSiteVpnAttachmentResource<
  Props = AWSSiteToSiteVpnAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSSiteToSiteVpnAttachmentResourceTypeSchema.Type,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.CoreNetworkArn,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.CreatedAt,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.UpdatedAt,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.AttachmentType,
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
      Schema.requiredKey(AWSSiteToSiteVpnAttachmentOutputsSchema.fields.State),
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.ResourceArn,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.AttachmentId,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.OwnerAccountId,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.EdgeLocation,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.SegmentName,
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
        AWSSiteToSiteVpnAttachmentOutputsSchema.fields.LastModificationErrors,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSiteToSiteVpnAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSiteToSiteVpnAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSiteToSiteVpnAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSiteToSiteVpnAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSiteToSiteVpnAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSiteToSiteVpnAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSiteToSiteVpnAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSiteToSiteVpnAttachmentResource(fields);
}

/**
 * The AWSSiteToSiteVpnAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSiteToSiteVpnAttachment = Effect.fn(
  "AWSSiteToSiteVpnAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSSiteToSiteVpnAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSSiteToSiteVpnAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSSiteToSiteVpnAttachmentResourceTypeSchema,
    {
      propsSchema: AWSSiteToSiteVpnAttachmentPropsSchema,
      requestSchema: AWSSiteToSiteVpnAttachmentRequestSchema,
      outputsSchema: AWSSiteToSiteVpnAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSSiteToSiteVpnAttachmentResource =
    createAWSSiteToSiteVpnAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
