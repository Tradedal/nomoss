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

export type AWSVPCDHCPOptionsAssociationProps =
  typeof AWSVPCDHCPOptionsAssociationPropsSchema.Type;

export const AWSVPCDHCPOptionsAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcdhcpoptionsassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "destroyBeforeCreate",
      properties: [["DhcpOptionsId"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/DhcpOptionsId", "/properties/VpcId"],
  });

export const AWSVPCDHCPOptionsAssociationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    DhcpOptionsId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("dhcpoptions"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["DhcpOptionsId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The ID of the DHCP options set, or default to associate no DHCP options with the VPC.",
      }),
    ]),
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The ID of the VPC." }),
    ]),
  }),
  AWSVPCDHCPOptionsAssociationResourceSchema,
);

export type AWSVPCDHCPOptionsAssociationOutputs =
  typeof AWSVPCDHCPOptionsAssociationOutputsSchema.Type;

export const AWSVPCDHCPOptionsAssociationOutputsSchema = Schema.Struct({
  DhcpOptionsId: Schema.String.annotate({
    description:
      "The ID of the DHCP options set, or default to associate no DHCP options with the VPC.",
  }),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
});

export type AWSVPCDHCPOptionsAssociationRequest =
  typeof AWSVPCDHCPOptionsAssociationRequestSchema.Type;

export const AWSVPCDHCPOptionsAssociationRequestSchema = Schema.Struct({
  DhcpOptionsId: Schema.String.annotate({
    description:
      "The ID of the DHCP options set, or default to associate no DHCP options with the VPC.",
  }),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
});

/**
 * The AWSVPCDHCPOptionsAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCDHCPOptionsAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpcdhcpoptionsassociation"),
});

/**
 * The AWSVPCDHCPOptionsAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCDHCPOptionsAssociationResource<
  Props = AWSVPCDHCPOptionsAssociationProps,
> extends ResourceDeclaration<
  typeof AWSVPCDHCPOptionsAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The DhcpOptionsId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DhcpOptionsId() {
    return this.readOutput(
      "DhcpOptionsId",
      AWSVPCDHCPOptionsAssociationOutputsSchema.fields.DhcpOptionsId,
    );
  }
  /**
   * The VpcId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get VpcId() {
    return this.readOutput(
      "VpcId",
      AWSVPCDHCPOptionsAssociationOutputsSchema.fields.VpcId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSVPCDHCPOptionsAssociationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVPCDHCPOptionsAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCDHCPOptionsAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCDHCPOptionsAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSVPCDHCPOptionsAssociationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCDHCPOptionsAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCDHCPOptionsAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCDHCPOptionsAssociationResource(fields);
}

/**
 * The AWSVPCDHCPOptionsAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCDHCPOptionsAssociation = Effect.fn(
  "AWSVPCDHCPOptionsAssociation",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPCDHCPOptionsAssociationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSVPCDHCPOptionsAssociationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPCDHCPOptionsAssociationResourceTypeSchema,
    {
      propsSchema: AWSVPCDHCPOptionsAssociationPropsSchema,
      requestSchema: AWSVPCDHCPOptionsAssociationRequestSchema,
      outputsSchema: AWSVPCDHCPOptionsAssociationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPCDHCPOptionsAssociationResource =
    createAWSVPCDHCPOptionsAssociationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
