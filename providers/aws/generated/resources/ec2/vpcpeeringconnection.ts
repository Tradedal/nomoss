// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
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

interface Tag {
  readonly Value: string;
  readonly Key: string;
}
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
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag);
export interface AWSVPCPeeringConnectionProps {
  readonly PeerRoleArn?: string;
  readonly VpcId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly PeerVpcId:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly AssumeRoleRegion?: string;
  readonly PeerRegion?: string;
  readonly PeerOwnerId?: string;
  readonly Tags?: ResourceInputItems;
}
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
export interface AWSVPCPeeringConnectionOutputs {
  readonly Id?: string;
}
export const AWSVPCPeeringConnectionOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});
export interface AWSVPCPeeringConnectionRequest {
  readonly PeerRoleArn?: string;
  readonly VpcId: string;
  readonly PeerVpcId: string;
  readonly AssumeRoleRegion?: string;
  readonly PeerRegion?: string;
  readonly PeerOwnerId?: string;
  readonly Tags?: ResourceInputItems;
}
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
 * The AWSVPCPeeringConnectionRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSVPCPeeringConnectionRelationshipIssues = [];
export const AWSVPCPeeringConnectionResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("vpcpeeringconnection"),
});
/**
 * The AWSVPCPeeringConnectionResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSVPCPeeringConnection resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSVPCPeeringConnection = Effect.fn("AWSVPCPeeringConnection")(
  function* (input: {
    logicalId: string;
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
