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

/**
 * The AWSVPCPeeringConnectionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCPeeringConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpcpeeringconnection"),
});

/**
 * The AWSVPCPeeringConnectionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCPeeringConnectionResource<
  Props = AWSVPCPeeringConnectionProps,
> extends ResourceDeclaration<
  typeof AWSVPCPeeringConnectionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSVPCPeeringConnectionOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSVPCPeeringConnectionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSVPCPeeringConnectionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCPeeringConnectionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCPeeringConnectionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSVPCPeeringConnectionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCPeeringConnectionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCPeeringConnectionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCPeeringConnectionResource(fields);
}

/**
 * The AWSVPCPeeringConnection function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCPeeringConnection = Effect.fn("AWSVPCPeeringConnection")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSVPCPeeringConnectionProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSVPCPeeringConnectionPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSVPCPeeringConnectionResourceTypeSchema,
      {
        propsSchema: AWSVPCPeeringConnectionPropsSchema,
        requestSchema: AWSVPCPeeringConnectionRequestSchema,
        outputsSchema: AWSVPCPeeringConnectionOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSVPCPeeringConnectionResource =
      createAWSVPCPeeringConnectionDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
