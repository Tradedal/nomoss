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
  Key: Schema.String,
  Value: Schema.String,
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const SecurityGroupId = Schema.String.annotate({
  description: "The ID of the security group.",
  identifier: "SecurityGroupId",
});

const ResourceInputProperties = Schema.Struct({
  SubnetId: Schema.String.annotate({
    description:
      "The ID of the subnet in which the EC2 Instance Connect Endpoint was created.",
  }),
  ClientToken: Schema.optionalKey(
    Schema.String.annotate({
      description: "The client token of the instance connect endpoint.",
    }),
  ),
  PreserveClientIp: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether your client's IP address is preserved as the source when you connect to a resource.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "The tags assigned to the EC2 Instance Connect Endpoint.",
    }),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(SecurityGroupId)
      .annotate({
        description: "The security groups associated with the endpoint.",
      })
      .check(Schema.isUnique()),
  ),
});

const NetworkInterfaceId = Schema.String.annotate({
  description: "The ID of the network interface.",
  identifier: "NetworkInterfaceId",
});

const InstanceConnectEndpointDnsNames = Schema.Struct({
  DnsName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The DNS name of the EC2 Instance Connect Endpoint.",
    }),
  ),
  FipsDnsName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Federal Information Processing Standards (FIPS) compliant DNS name of the EC2 Instance Connect Endpoint.",
    }),
  ),
}).annotate({
  description: "The DNS names of the endpoint.",
  identifier: "InstanceConnectEndpointDnsNames",
});

const InstanceConnectEndpointPublicDnsNames = Schema.Struct({
  Ipv4: Schema.optionalKey(InstanceConnectEndpointDnsNames),
  Dualstack: Schema.optionalKey(InstanceConnectEndpointDnsNames),
}).annotate({
  description:
    "The public DNS names of the endpoint, including IPv4-only and dualstack DNS names.",
  identifier: "InstanceConnectEndpointPublicDnsNames",
});

export type AWSInstanceConnectEndpointProps =
  typeof AWSInstanceConnectEndpointPropsSchema.Type;

export const AWSInstanceConnectEndpointResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "instanceconnectendpoint",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["SubnetId"],
        ["ClientToken"],
        ["PreserveClientIp"],
        ["SecurityGroupIds"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSInstanceConnectEndpointPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSInstanceConnectEndpointResourceSchema,
);

export type AWSInstanceConnectEndpointOutputs =
  typeof AWSInstanceConnectEndpointOutputsSchema.Type;

export const AWSInstanceConnectEndpointOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the EC2 Instance Connect Endpoint.",
    }),
  ),
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Availability Zone of the EC2 Instance Connect Endpoint",
    }),
  ),
  AvailabilityZoneId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the Availability Zone of the EC2 Instance Connect Endpoint",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The date and time that the EC2 Instance Connect Endpoint was created",
    }),
  ),
  InstanceConnectEndpointArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the EC2 Instance Connect Endpoint",
    }),
  ),
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(NetworkInterfaceId).annotate({
      description:
        "The ID of the elastic network interface that Amazon EC2 automatically created when creating the EC2 Instance Connect Endpoint",
    }),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the AWS account that created the EC2 Instance Connect Endpoint",
    }),
  ),
  PublicDnsNames: Schema.optionalKey(InstanceConnectEndpointPublicDnsNames),
  State: Schema.optionalKey(
    Schema.Literals([
      "create-in-progress",
      "create-complete",
      "create-failed",
      "delete-in-progress",
      "delete-complete",
      "delete-failed",
      "update-in-progress",
      "update-complete",
      "update-failed",
    ]).annotate({
      description: "The current state of the EC2 Instance Connect Endpoint",
    }),
  ),
  StateMessage: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The message for the current state of the EC2 Instance Connect Endpoint. Can include a failure message",
    }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the VPC in which the EC2 Instance Connect Endpoint was created",
    }),
  ),
});

export type AWSInstanceConnectEndpointRequest =
  typeof AWSInstanceConnectEndpointRequestSchema.Type;

export const AWSInstanceConnectEndpointRequestSchema = ResourceInputProperties;

/**
 * The AWSInstanceConnectEndpointResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInstanceConnectEndpointResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("instanceconnectendpoint"),
});

/**
 * The AWSInstanceConnectEndpointResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInstanceConnectEndpointResource<
  Props = AWSInstanceConnectEndpointProps,
> extends ResourceDeclaration<
  typeof AWSInstanceConnectEndpointResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSInstanceConnectEndpointOutputsSchema.fields.Id),
    );
  }
  /**
   * The AvailabilityZone getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailabilityZone() {
    return this.readOutput(
      "AvailabilityZone",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields.AvailabilityZone,
      ),
    );
  }
  /**
   * The AvailabilityZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AvailabilityZoneId() {
    return this.readOutput(
      "AvailabilityZoneId",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields.AvailabilityZoneId,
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
        AWSInstanceConnectEndpointOutputsSchema.fields.CreatedAt,
      ),
    );
  }
  /**
   * The InstanceConnectEndpointArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get InstanceConnectEndpointArn() {
    return this.readOutput(
      "InstanceConnectEndpointArn",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields
          .InstanceConnectEndpointArn,
      ),
    );
  }
  /**
   * The NetworkInterfaceIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceIds() {
    return this.readOutput(
      "NetworkInterfaceIds",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields.NetworkInterfaceIds,
      ),
    );
  }
  /**
   * The OwnerId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get OwnerId() {
    return this.readOutput(
      "OwnerId",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields.OwnerId,
      ),
    );
  }
  /**
   * The PublicDnsNames getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get PublicDnsNames() {
    return this.readOutput(
      "PublicDnsNames",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields.PublicDnsNames,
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
      Schema.requiredKey(AWSInstanceConnectEndpointOutputsSchema.fields.State),
    );
  }
  /**
   * The StateMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StateMessage() {
    return this.readOutput(
      "StateMessage",
      Schema.requiredKey(
        AWSInstanceConnectEndpointOutputsSchema.fields.StateMessage,
      ),
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      Schema.requiredKey(AWSInstanceConnectEndpointOutputsSchema.fields.VpcId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSInstanceConnectEndpointOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSInstanceConnectEndpointOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInstanceConnectEndpointDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInstanceConnectEndpointDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSInstanceConnectEndpointResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInstanceConnectEndpointResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInstanceConnectEndpointResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInstanceConnectEndpointResource(fields);
}

/**
 * The AWSInstanceConnectEndpoint function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInstanceConnectEndpoint = Effect.fn(
  "AWSInstanceConnectEndpoint",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInstanceConnectEndpointProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSInstanceConnectEndpointPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInstanceConnectEndpointResourceTypeSchema,
    {
      propsSchema: AWSInstanceConnectEndpointPropsSchema,
      requestSchema: AWSInstanceConnectEndpointRequestSchema,
      outputsSchema: AWSInstanceConnectEndpointOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInstanceConnectEndpointResource =
    createAWSInstanceConnectEndpointDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
