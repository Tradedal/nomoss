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

const Ingress = Schema.Struct({
  CidrIp: Schema.optionalKey(Schema.String),
  CidrIpv6: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FromPort: Schema.optionalKey(Schema.Int),
  SourceSecurityGroupName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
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
      Schema.String,
    ]),
  ),
  ToPort: Schema.optionalKey(Schema.Int),
  SourceSecurityGroupOwnerId: Schema.optionalKey(Schema.String),
  IpProtocol: Schema.String,
  SourceSecurityGroupId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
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
      Schema.String,
    ]),
  ),
  SourcePrefixListId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Ingress" });

const Egress = Schema.Struct({
  CidrIp: Schema.optionalKey(Schema.String),
  CidrIpv6: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FromPort: Schema.optionalKey(Schema.Int),
  ToPort: Schema.optionalKey(Schema.Int),
  IpProtocol: Schema.String,
  DestinationSecurityGroupId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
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
      Schema.String,
    ]),
  ),
  DestinationPrefixListId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Egress" });

const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the security group.",
});

const Ingress_1 = Schema.Struct({
  CidrIp: Schema.optionalKey(Schema.String),
  CidrIpv6: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FromPort: Schema.optionalKey(Schema.Int),
  SourceSecurityGroupName: Schema.optionalKey(Schema.String),
  ToPort: Schema.optionalKey(Schema.Int),
  SourceSecurityGroupOwnerId: Schema.optionalKey(Schema.String),
  IpProtocol: Schema.String,
  SourceSecurityGroupId: Schema.optionalKey(Schema.String),
  SourcePrefixListId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Ingress_1" });

const Egress_1 = Schema.Struct({
  CidrIp: Schema.optionalKey(Schema.String),
  CidrIpv6: Schema.optionalKey(Schema.String),
  Description: Schema.optionalKey(Schema.String),
  FromPort: Schema.optionalKey(Schema.Int),
  ToPort: Schema.optionalKey(Schema.Int),
  IpProtocol: Schema.String,
  DestinationSecurityGroupId: Schema.optionalKey(Schema.String),
  DestinationPrefixListId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Egress_1" });

export type AWSSecurityGroupProps = typeof AWSSecurityGroupPropsSchema.Type;

export const AWSSecurityGroupResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "securitygroup",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["GroupDescription"], ["GroupName"], ["VpcId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSecurityGroupPropsSchema = annotateResourceSchema(
  Schema.Struct({
    GroupDescription: Schema.String.annotate({
      description: "A description for the security group.",
    }),
    GroupName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the security group.",
      }),
    ),
    VpcId: Schema.optionalKey(
      Schema.Union([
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
        Schema.String.annotate({
          description: "The ID of the VPC for the security group.",
        }),
      ]),
    ),
    SecurityGroupIngress: Schema.optionalKey(
      Schema.Array(Ingress).annotate({
        description:
          "The inbound rules associated with the security group. There is a short interruption during which you cannot connect to the security group.",
      }),
    ),
    SecurityGroupEgress: Schema.optionalKey(
      Schema.Array(Egress).annotate({
        description:
          "[VPC only] The outbound rules associated with the security group. There is a short interruption during which you cannot connect to the security group.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSSecurityGroupResourceSchema,
);

export type AWSSecurityGroupOutputs = typeof AWSSecurityGroupOutputsSchema.Type;

export const AWSSecurityGroupOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The group name or group ID depending on whether the SG is created in default or specific VPC",
    }),
  ),
  GroupId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The group ID of the specified security group.",
    }),
  ),
});

export type AWSSecurityGroupRequest = typeof AWSSecurityGroupRequestSchema.Type;

export const AWSSecurityGroupRequestSchema = Schema.Struct({
  GroupDescription: Schema.String.annotate({
    description: "A description for the security group.",
  }),
  GroupName: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the security group." }),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the VPC for the security group.",
    }),
  ),
  SecurityGroupIngress: Schema.optionalKey(
    Schema.Array(Ingress_1).annotate({
      description:
        "The inbound rules associated with the security group. There is a short interruption during which you cannot connect to the security group.",
    }),
  ),
  SecurityGroupEgress: Schema.optionalKey(
    Schema.Array(Egress_1).annotate({
      description:
        "[VPC only] The outbound rules associated with the security group. There is a short interruption during which you cannot connect to the security group.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSSecurityGroupResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecurityGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("securitygroup"),
});

/**
 * The AWSSecurityGroupResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecurityGroupResource<
  Props = AWSSecurityGroupProps,
> extends ResourceDeclaration<
  typeof AWSSecurityGroupResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecurityGroupOutputsSchema.fields.Id),
    );
  }
  /**
   * The GroupId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupId() {
    return this.readOutput(
      "GroupId",
      Schema.requiredKey(AWSSecurityGroupOutputsSchema.fields.GroupId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSSecurityGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSSecurityGroupOutputsSchema.fields, name);
  }
}

/**
 * The createAWSSecurityGroupDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecurityGroupDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecurityGroupResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecurityGroupResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecurityGroupResource(fields);
}

/**
 * The AWSSecurityGroup function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecurityGroup = Effect.fn("AWSSecurityGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecurityGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSSecurityGroupPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecurityGroupResourceTypeSchema,
      {
        propsSchema: AWSSecurityGroupPropsSchema,
        requestSchema: AWSSecurityGroupRequestSchema,
        outputsSchema: AWSSecurityGroupOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecurityGroupResource =
      createAWSSecurityGroupDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
