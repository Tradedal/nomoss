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
        description: "The list of key-value tags that changed for the segment.",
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

const ConnectAttachmentOptions = Schema.Struct({
  Protocol: Schema.optionalKey(
    Schema.String.annotate({
      description: "Tunnel protocol for connect attachment",
    }),
  ),
}).annotate({
  description: "Connect attachment options for protocol",
  identifier: "ConnectAttachmentOptions",
});

const ResourceInputProperties = Schema.Struct({
  CoreNetworkId: Schema.String.annotate({
    description:
      "ID of the CoreNetwork that the attachment will be attached to.",
  }),
  EdgeLocation: Schema.String.annotate({
    description: "Edge location of the attachment.",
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
  TransportAttachmentId: Schema.String.annotate({
    description: "Id of transport attachment",
  }),
  Options: ConnectAttachmentOptions,
});

export type AWSConnectAttachmentProps =
  typeof AWSConnectAttachmentPropsSchema.Type;

export const AWSConnectAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "networkmanager",
    resource: "connectattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CoreNetworkId"],
        ["EdgeLocation"],
        ["TransportAttachmentId"],
        ["Options"],
        ["RoutingPolicyLabel"],
      ],
    },
    primaryIdentifier: ["/properties/AttachmentId"],
  });

export const AWSConnectAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSConnectAttachmentResourceSchema,
);

export type AWSConnectAttachmentOutputs =
  typeof AWSConnectAttachmentOutputsSchema.Type;

export const AWSConnectAttachmentOutputsSchema = Schema.Struct({
  CoreNetworkArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of a core network." }),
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
    Schema.String.annotate({ description: "State of the attachment." }),
  ),
  ResourceArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The attachment resource ARN." }),
  ),
  AttachmentId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the attachment." }),
  ),
  OwnerAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the attachment account owner.",
    }),
  ),
  AttachmentPolicyRuleNumber: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The policy rule number associated with the attachment.",
    }).check(Schema.isInt()),
  ),
  SegmentName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the segment attachment.",
    }),
  ),
  LastModificationErrors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "Errors from the last modification of the attachment.",
    }),
  ),
});

export type AWSConnectAttachmentRequest =
  typeof AWSConnectAttachmentRequestSchema.Type;

export const AWSConnectAttachmentRequestSchema = ResourceInputProperties;

/**
 * The AWSConnectAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("networkmanager"),
  resource: Schema.tag("connectattachment"),
});

/**
 * The AWSConnectAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectAttachmentResource<
  Props = AWSConnectAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSConnectAttachmentResourceTypeSchema.Type,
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
        AWSConnectAttachmentOutputsSchema.fields.CoreNetworkArn,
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
      Schema.requiredKey(AWSConnectAttachmentOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSConnectAttachmentOutputsSchema.fields.UpdatedAt),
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
        AWSConnectAttachmentOutputsSchema.fields.AttachmentType,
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
      Schema.requiredKey(AWSConnectAttachmentOutputsSchema.fields.State),
    );
  }
  /**
   * The ResourceArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ResourceArn() {
    return this.readOutput(
      "ResourceArn",
      Schema.requiredKey(AWSConnectAttachmentOutputsSchema.fields.ResourceArn),
    );
  }
  /**
   * The AttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentId() {
    return this.readOutput(
      "AttachmentId",
      Schema.requiredKey(AWSConnectAttachmentOutputsSchema.fields.AttachmentId),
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
        AWSConnectAttachmentOutputsSchema.fields.OwnerAccountId,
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
        AWSConnectAttachmentOutputsSchema.fields.AttachmentPolicyRuleNumber,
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
      Schema.requiredKey(AWSConnectAttachmentOutputsSchema.fields.SegmentName),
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
        AWSConnectAttachmentOutputsSchema.fields.LastModificationErrors,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectAttachmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectAttachmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectAttachmentResource(fields);
}

/**
 * The AWSConnectAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectAttachment = Effect.fn("AWSConnectAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConnectAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConnectAttachmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConnectAttachmentResourceTypeSchema,
      {
        propsSchema: AWSConnectAttachmentPropsSchema,
        requestSchema: AWSConnectAttachmentRequestSchema,
        outputsSchema: AWSConnectAttachmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConnectAttachmentResource =
      createAWSConnectAttachmentDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
