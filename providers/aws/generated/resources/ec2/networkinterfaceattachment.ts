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

const EnaSrdSpecification = Schema.Struct({
  EnaSrdEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether ENA Express is enabled for the network interface.",
    }),
  ),
  EnaSrdUdpSpecification: Schema.optionalKey(
    Schema.Struct({
      EnaSrdUdpEnabled: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      description: "Configures ENA Express for UDP network traffic.",
    }),
  ),
}).annotate({
  description:
    "ENA Express uses AWS Scalable Reliable Datagram (SRD) technology to increase the maximum bandwidth used per stream and minimize tail latency of network traffic between EC2 instances. With ENA Express, you can communicate between two EC2 instances in the same subnet within the same account, or in different accounts. Both sending and receiving instances must have ENA Express enabled.\n To improve the reliability of network packet delivery, ENA Express reorders network packets on the receiving end by default. However, some UDP-based applications are designed to handle network packets that are out of order to reduce the overhead for packet delivery at the network layer. When ENA Express is enabled, you can specify whether UDP network traffic uses it.",
  identifier: "EnaSrdSpecification",
});

const ResourceInputProperties = Schema.Struct({
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to delete the network interface when the instance terminates. By default, this value is set to ``true``.",
    }),
  ),
  DeviceIndex: Schema.String.annotate({
    description:
      "The network interface's position in the attachment order. For example, the first attached network interface has a ``DeviceIndex`` of 0.",
  }),
  InstanceId: Schema.String.annotate({
    description: "The ID of the instance to which you will attach the ENI.",
  }),
  NetworkInterfaceId: Schema.String.annotate({
    description: "The ID of the ENI that you want to attach.",
  }),
  EnaSrdSpecification: Schema.optionalKey(EnaSrdSpecification),
  EnaQueueCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The number of ENA queues created with the instance.",
    }).check(Schema.isInt()),
  ),
});

export type AWSNetworkInterfaceAttachmentProps =
  typeof AWSNetworkInterfaceAttachmentPropsSchema.Type;

export const AWSNetworkInterfaceAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinterfaceattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["DeviceIndex"], ["InstanceId"], ["NetworkInterfaceId"]],
    },
    primaryIdentifier: ["/properties/AttachmentId"],
  });

export const AWSNetworkInterfaceAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkInterfaceAttachmentResourceSchema,
);

export type AWSNetworkInterfaceAttachmentOutputs =
  typeof AWSNetworkInterfaceAttachmentOutputsSchema.Type;

export const AWSNetworkInterfaceAttachmentOutputsSchema = Schema.Struct({
  AttachmentId: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSNetworkInterfaceAttachmentRequest =
  typeof AWSNetworkInterfaceAttachmentRequestSchema.Type;

export const AWSNetworkInterfaceAttachmentRequestSchema =
  ResourceInputProperties;

/**
 * The AWSNetworkInterfaceAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInterfaceAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkinterfaceattachment"),
});

/**
 * The AWSNetworkInterfaceAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInterfaceAttachmentResource<
  Props = AWSNetworkInterfaceAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInterfaceAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The AttachmentId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AttachmentId() {
    return this.readOutput(
      "AttachmentId",
      Schema.requiredKey(
        AWSNetworkInterfaceAttachmentOutputsSchema.fields.AttachmentId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSNetworkInterfaceAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkInterfaceAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkInterfaceAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInterfaceAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSNetworkInterfaceAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInterfaceAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInterfaceAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInterfaceAttachmentResource(fields);
}

/**
 * The AWSNetworkInterfaceAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInterfaceAttachment = Effect.fn(
  "AWSNetworkInterfaceAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkInterfaceAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkInterfaceAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkInterfaceAttachmentResourceTypeSchema,
    {
      propsSchema: AWSNetworkInterfaceAttachmentPropsSchema,
      requestSchema: AWSNetworkInterfaceAttachmentRequestSchema,
      outputsSchema: AWSNetworkInterfaceAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkInterfaceAttachmentResource =
    createAWSNetworkInterfaceAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
