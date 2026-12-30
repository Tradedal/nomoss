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

const TransitGatewayAttachmentResourceType = Schema.Literals([
  "vpc",
  "vpn",
  "direct-connect-gateway",
  "peering",
  "network-function",
  "vpn-concentrator",
  "client-vpn",
]).annotate({ identifier: "TransitGatewayAttachmentResourceType" });

const TransitGatewayMeteringPayerType = Schema.Literals([
  "source-attachment-owner",
  "destination-attachment-owner",
  "transit-gateway-owner",
]).annotate({ identifier: "TransitGatewayMeteringPayerType" });

const ResourceInputProperties = Schema.Struct({
  DestinationTransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the source attachment through which traffic leaves a transit gateway",
    }),
  ),
  SourcePortRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The list of ports on source instances sending traffic to the transit gateway",
    }),
  ),
  PolicyRuleNumber: Schema.Number.annotate({
    description: "The rule number of the metering policy entry",
  }).check(Schema.isInt()),
  DestinationTransitGatewayAttachmentType: Schema.optionalKey(
    TransitGatewayAttachmentResourceType,
  ),
  DestinationCidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The list of IP addresses of the instances receiving traffic from the transit gateway",
    }),
  ),
  TransitGatewayMeteringPolicyId: Schema.String.annotate({
    description:
      "The ID of the transit gateway metering policy for which the entry is being created",
  }),
  DestinationPortRange: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The list of ports on destination instances receiving traffic from the transit gateway",
    }),
  ),
  MeteredAccount: TransitGatewayMeteringPayerType,
  SourceCidrBlock: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The list of IP addresses of the instances sending traffic to the transit gateway for which the metering policy entry is applicable",
    }),
  ),
  Protocol: Schema.optionalKey(
    Schema.String.annotate({ description: "The protocol of the traffic" }),
  ),
  SourceTransitGatewayAttachmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the source attachment through which traffic enters a transit gateway",
    }),
  ),
  SourceTransitGatewayAttachmentType: Schema.optionalKey(
    TransitGatewayAttachmentResourceType,
  ),
});

export type AWSTransitGatewayMeteringPolicyEntryProps =
  typeof AWSTransitGatewayMeteringPolicyEntryPropsSchema.Type;

export const AWSTransitGatewayMeteringPolicyEntryResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaymeteringpolicyentry",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["TransitGatewayMeteringPolicyId"],
        ["PolicyRuleNumber"],
        ["MeteredAccount"],
        ["SourceTransitGatewayAttachmentId"],
        ["SourceTransitGatewayAttachmentType"],
        ["SourceCidrBlock"],
        ["SourcePortRange"],
        ["DestinationTransitGatewayAttachmentId"],
        ["DestinationTransitGatewayAttachmentType"],
        ["DestinationCidrBlock"],
        ["DestinationPortRange"],
        ["Protocol"],
      ],
    },
    primaryIdentifier: [
      "/properties/TransitGatewayMeteringPolicyId",
      "/properties/PolicyRuleNumber",
    ],
  });

export const AWSTransitGatewayMeteringPolicyEntryPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayMeteringPolicyEntryResourceSchema,
  );

export type AWSTransitGatewayMeteringPolicyEntryOutputs =
  typeof AWSTransitGatewayMeteringPolicyEntryOutputsSchema.Type;

export const AWSTransitGatewayMeteringPolicyEntryOutputsSchema = Schema.Struct({
  UpdateEffectiveAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The timestamp at which the latest action performed on the metering policy entry will become effective",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "State of the transit gateway metering policy",
    }),
  ),
  TransitGatewayMeteringPolicyId: Schema.String.annotate({
    description:
      "The ID of the transit gateway metering policy for which the entry is being created",
  }),
  PolicyRuleNumber: Schema.Number.annotate({
    description: "The rule number of the metering policy entry",
  }).check(Schema.isInt()),
});

export type AWSTransitGatewayMeteringPolicyEntryRequest =
  typeof AWSTransitGatewayMeteringPolicyEntryRequestSchema.Type;

export const AWSTransitGatewayMeteringPolicyEntryRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayMeteringPolicyEntryResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayMeteringPolicyEntryResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewaymeteringpolicyentry"),
  });

/**
 * The AWSTransitGatewayMeteringPolicyEntryResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayMeteringPolicyEntryResource<
  Props = AWSTransitGatewayMeteringPolicyEntryProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayMeteringPolicyEntryResourceTypeSchema.Type,
  Props
> {
  /**
   * The UpdateEffectiveAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdateEffectiveAt() {
    return this.readOutput(
      "UpdateEffectiveAt",
      Schema.requiredKey(
        AWSTransitGatewayMeteringPolicyEntryOutputsSchema.fields
          .UpdateEffectiveAt,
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
        AWSTransitGatewayMeteringPolicyEntryOutputsSchema.fields.State,
      ),
    );
  }
  /**
   * The TransitGatewayMeteringPolicyId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayMeteringPolicyId() {
    return this.readOutput(
      "TransitGatewayMeteringPolicyId",
      AWSTransitGatewayMeteringPolicyEntryOutputsSchema.fields
        .TransitGatewayMeteringPolicyId,
    );
  }
  /**
   * The PolicyRuleNumber getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PolicyRuleNumber() {
    return this.readOutput(
      "PolicyRuleNumber",
      AWSTransitGatewayMeteringPolicyEntryOutputsSchema.fields.PolicyRuleNumber,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayMeteringPolicyEntryOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayMeteringPolicyEntryOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayMeteringPolicyEntryDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayMeteringPolicyEntryDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayMeteringPolicyEntryResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayMeteringPolicyEntryResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayMeteringPolicyEntryResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayMeteringPolicyEntryResource(fields);
}

/**
 * The AWSTransitGatewayMeteringPolicyEntry function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayMeteringPolicyEntry = Effect.fn(
  "AWSTransitGatewayMeteringPolicyEntry",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayMeteringPolicyEntryProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayMeteringPolicyEntryPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayMeteringPolicyEntryResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayMeteringPolicyEntryPropsSchema,
      requestSchema: AWSTransitGatewayMeteringPolicyEntryRequestSchema,
      outputsSchema: AWSTransitGatewayMeteringPolicyEntryOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayMeteringPolicyEntryResource =
    createAWSTransitGatewayMeteringPolicyEntryDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
