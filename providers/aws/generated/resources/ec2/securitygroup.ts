// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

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

export const AWSSecurityGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("securitygroup"),
});

/**
 * The AWSSecurityGroupResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSSecurityGroupResource<
  Props = AWSSecurityGroupProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "securitygroup";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "ec2",
        resource: "securitygroup",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSSecurityGroupOutputs>["Id"] {
    const value: Required<AWSSecurityGroupOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSSecurityGroupOutputsSchema.fields.Id),
      );
    return value;
  }
  /**
   * The GroupId getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get GroupId(): Required<AWSSecurityGroupOutputs>["GroupId"] {
    const value: Required<AWSSecurityGroupOutputs>["GroupId"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "GroupId",
        Schema.requiredKey(AWSSecurityGroupOutputsSchema.fields.GroupId),
      );
    return value;
  }
  /**
   * The output method lets a dependent declaration select one field before
   * its value exists. Apply reads that field from the current resource
   * instance and validates it as a decoded value.
   *
   * @see refs/effect/packages/effect/src/Schema.ts (toType)
   */
  output<Name extends keyof typeof AWSSecurityGroupOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSSecurityGroupOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSSecurityGroupDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSSecurityGroupDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecurityGroupResource<Props> {
  const resource: AWSSecurityGroupResource<Props> =
    new AWSSecurityGroupResource<Props>(key, props, binding);
  return resource;
}

export const AWSSecurityGroup = Effect.fn("AWSSecurityGroup")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSSecurityGroupProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSSecurityGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSSecurityGroupResourceTypeSchema, {
      propsSchema: AWSSecurityGroupPropsSchema,
      retainOnDelete: input.retainOnDelete,
      requestSchema: AWSSecurityGroupRequestSchema,
      outputsSchema: AWSSecurityGroupOutputsSchema,
      props,
    });
    const resource: AWSSecurityGroupResource =
      createAWSSecurityGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
