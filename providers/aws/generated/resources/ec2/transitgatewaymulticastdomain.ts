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
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key of the tag. Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with aws:.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The value of the tag. Constraints: Tag values are case-sensitive and accept a maximum of 255 Unicode characters.",
    }),
  ),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  TransitGatewayId: Schema.String.annotate({
    description: "The ID of the transit gateway.",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags for the transit gateway multicast domain.",
    }),
  ),
  Options: Schema.optionalKey(
    Schema.Struct({
      AutoAcceptSharedAssociations: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Indicates whether to automatically cross-account subnet associations that are associated with the transit gateway multicast domain. Valid Values: enable | disable",
        }),
      ),
      Igmpv2Support: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Indicates whether Internet Group Management Protocol (IGMP) version 2 is turned on for the transit gateway multicast domain. Valid Values: enable | disable",
        }),
      ),
      StaticSourcesSupport: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Indicates whether support for statically configuring transit gateway multicast group sources is turned on. Valid Values: enable | disable",
        }),
      ),
    }).annotate({
      description: "The options for the transit gateway multicast domain.",
    }),
  ),
});

export type AWSTransitGatewayMulticastDomainProps =
  typeof AWSTransitGatewayMulticastDomainPropsSchema.Type;

export const AWSTransitGatewayMulticastDomainResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "transitgatewaymulticastdomain",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["TransitGatewayId"]],
    },
    primaryIdentifier: ["/properties/TransitGatewayMulticastDomainId"],
  });

export const AWSTransitGatewayMulticastDomainPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSTransitGatewayMulticastDomainResourceSchema,
  );

export type AWSTransitGatewayMulticastDomainOutputs =
  typeof AWSTransitGatewayMulticastDomainOutputsSchema.Type;

export const AWSTransitGatewayMulticastDomainOutputsSchema = Schema.Struct({
  TransitGatewayMulticastDomainId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the transit gateway multicast domain.",
    }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({
      description: "The state of the transit gateway multicast domain.",
    }),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time the transit gateway multicast domain was created.",
      format: "date-time",
    }),
  ),
  TransitGatewayMulticastDomainArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the transit gateway multicast domain.",
    }),
  ),
});

export type AWSTransitGatewayMulticastDomainRequest =
  typeof AWSTransitGatewayMulticastDomainRequestSchema.Type;

export const AWSTransitGatewayMulticastDomainRequestSchema =
  ResourceInputProperties;

/**
 * The AWSTransitGatewayMulticastDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTransitGatewayMulticastDomainResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("transitgatewaymulticastdomain"),
  },
);

/**
 * The AWSTransitGatewayMulticastDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTransitGatewayMulticastDomainResource<
  Props = AWSTransitGatewayMulticastDomainProps,
> extends ResourceDeclaration<
  typeof AWSTransitGatewayMulticastDomainResourceTypeSchema.Type,
  Props
> {
  /**
   * The TransitGatewayMulticastDomainId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayMulticastDomainId() {
    return this.readOutput(
      "TransitGatewayMulticastDomainId",
      Schema.requiredKey(
        AWSTransitGatewayMulticastDomainOutputsSchema.fields
          .TransitGatewayMulticastDomainId,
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
        AWSTransitGatewayMulticastDomainOutputsSchema.fields.State,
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
        AWSTransitGatewayMulticastDomainOutputsSchema.fields.CreationTime,
      ),
    );
  }
  /**
   * The TransitGatewayMulticastDomainArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TransitGatewayMulticastDomainArn() {
    return this.readOutput(
      "TransitGatewayMulticastDomainArn",
      Schema.requiredKey(
        AWSTransitGatewayMulticastDomainOutputsSchema.fields
          .TransitGatewayMulticastDomainArn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSTransitGatewayMulticastDomainOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSTransitGatewayMulticastDomainOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTransitGatewayMulticastDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTransitGatewayMulticastDomainDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSTransitGatewayMulticastDomainResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTransitGatewayMulticastDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTransitGatewayMulticastDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTransitGatewayMulticastDomainResource(fields);
}

/**
 * The AWSTransitGatewayMulticastDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTransitGatewayMulticastDomain = Effect.fn(
  "AWSTransitGatewayMulticastDomain",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTransitGatewayMulticastDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSTransitGatewayMulticastDomainPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSTransitGatewayMulticastDomainResourceTypeSchema,
    {
      propsSchema: AWSTransitGatewayMulticastDomainPropsSchema,
      requestSchema: AWSTransitGatewayMulticastDomainRequestSchema,
      outputsSchema: AWSTransitGatewayMulticastDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSTransitGatewayMulticastDomainResource =
    createAWSTransitGatewayMulticastDomainDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
