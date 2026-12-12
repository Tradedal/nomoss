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

const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag);

export type AWSVPCPeeringConnectionProps =
  typeof AWSVPCPeeringConnectionPropsSchema.Type;

export const AWSVPCPeeringConnectionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcpeeringconnection",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["PeerRegion"],
        ["PeerOwnerId"],
        ["PeerVpcId"],
        ["PeerRoleArn"],
        ["AssumeRoleRegion"],
        ["VpcId"],
      ],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSVPCPeeringConnectionPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PeerRoleArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the VPC peer role for the peering connection in another AWS account.",
      }),
    ),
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
    PeerVpcId: Schema.Union([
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
        description:
          "The ID of the VPC with which you are creating the VPC peering connection. You must specify this parameter in the request.",
      }),
    ]),
    AssumeRoleRegion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Region code to use when calling Security Token Service (STS) to assume the PeerRoleArn, if provided.",
      }),
    ),
    PeerRegion: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Region code for the accepter VPC, if the accepter VPC is located in a Region other than the Region in which you make the request.",
      }),
    ),
    PeerOwnerId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The AWS account ID of the owner of the accepter VPC.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSVPCPeeringConnectionResourceSchema,
);

export type AWSVPCPeeringConnectionOutputs =
  typeof AWSVPCPeeringConnectionOutputsSchema.Type;

export const AWSVPCPeeringConnectionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSVPCPeeringConnectionRequest =
  typeof AWSVPCPeeringConnectionRequestSchema.Type;

export const AWSVPCPeeringConnectionRequestSchema = Schema.Struct({
  PeerRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the VPC peer role for the peering connection in another AWS account.",
    }),
  ),
  VpcId: Schema.String.annotate({ description: "The ID of the VPC." }),
  PeerVpcId: Schema.String.annotate({
    description:
      "The ID of the VPC with which you are creating the VPC peering connection. You must specify this parameter in the request.",
  }),
  AssumeRoleRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Region code to use when calling Security Token Service (STS) to assume the PeerRoleArn, if provided.",
    }),
  ),
  PeerRegion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Region code for the accepter VPC, if the accepter VPC is located in a Region other than the Region in which you make the request.",
    }),
  ),
  PeerOwnerId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The AWS account ID of the owner of the accepter VPC.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems),
});

export const AWSVPCPeeringConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("vpcpeeringconnection"),
});

/**
 * The AWSVPCPeeringConnectionResource class identifies a declaration by its stack key.
 * Use the entity in fields that accept this resource type before it has a provider ID.
 */
export class AWSVPCPeeringConnectionResource<
  Props = AWSVPCPeeringConnectionProps,
> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "ec2";
  readonly resource: "vpcpeeringconnection";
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
        resource: "vpcpeeringconnection",
      },
    });
  }
  /**
   * The Id getter reads the value from the stack's saved outputs.
   * It throws ResourceOutputResolutionMissing if the value is not available.
   */
  get Id(): Required<AWSVPCPeeringConnectionOutputs>["Id"] {
    const value: Required<AWSVPCPeeringConnectionOutputs>["Id"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "Id",
        Schema.requiredKey(AWSVPCPeeringConnectionOutputsSchema.fields.Id),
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
  output<Name extends keyof typeof AWSVPCPeeringConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSVPCPeeringConnectionOutputsSchema.fields[name]),
    );
  }
}

/**
 * The createAWSVPCPeeringConnectionDeclaration function requires already validated properties.
 * Supply the owning stack's binding if the entity needs to read saved outputs.
 */
export function createAWSVPCPeeringConnectionDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCPeeringConnectionResource<Props> {
  const resource: AWSVPCPeeringConnectionResource<Props> =
    new AWSVPCPeeringConnectionResource<Props>(key, props, binding);
  return resource;
}

export const AWSVPCPeeringConnection = Effect.fn("AWSVPCPeeringConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    props: AWSVPCPeeringConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(
      AWSVPCPeeringConnectionPropsSchema,
    )(input.props);
    yield* declaration.registerEntity(
      AWSVPCPeeringConnectionResourceTypeSchema,
      {
        propsSchema: AWSVPCPeeringConnectionPropsSchema,
        retainOnDelete: input.retainOnDelete,
        requestSchema: AWSVPCPeeringConnectionRequestSchema,
        outputsSchema: AWSVPCPeeringConnectionOutputsSchema,
        props,
      },
    );
    const resource: AWSVPCPeeringConnectionResource =
      createAWSVPCPeeringConnectionDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
