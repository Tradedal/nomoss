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

interface Ingress {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly SourceSecurityGroupName?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string;
  readonly ToPort?: number;
  readonly SourceSecurityGroupOwnerId?: string;
  readonly IpProtocol: string;
  readonly SourceSecurityGroupId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string;
  readonly SourcePrefixListId?: string;
}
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
interface Egress {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly ToPort?: number;
  readonly IpProtocol: string;
  readonly DestinationSecurityGroupId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "securitygroup";
      }>
    | string;
  readonly DestinationPrefixListId?: string;
}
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
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String,
  Key: Schema.String,
}).annotate({ identifier: "Tag" });
type ResourceInputItems = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "Any tags assigned to the security group.",
});
interface Ingress_1 {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly SourceSecurityGroupName?: string;
  readonly ToPort?: number;
  readonly SourceSecurityGroupOwnerId?: string;
  readonly IpProtocol: string;
  readonly SourceSecurityGroupId?: string;
  readonly SourcePrefixListId?: string;
}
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
interface Egress_1 {
  readonly CidrIp?: string;
  readonly CidrIpv6?: string;
  readonly Description?: string;
  readonly FromPort?: number;
  readonly ToPort?: number;
  readonly IpProtocol: string;
  readonly DestinationSecurityGroupId?: string;
  readonly DestinationPrefixListId?: string;
}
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
export interface AWSSecurityGroupProps {
  readonly GroupDescription: string;
  readonly GroupName?: string;
  readonly VpcId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "ec2";
        readonly resource: "vpc";
      }>
    | string;
  readonly SecurityGroupIngress?: globalThis.ReadonlyArray<Ingress>;
  readonly SecurityGroupEgress?: globalThis.ReadonlyArray<Egress>;
  readonly Tags?: ResourceInputItems;
}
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
export interface AWSSecurityGroupOutputs {
  readonly Id?: string;
  readonly GroupId?: string;
}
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
export interface AWSSecurityGroupRequest {
  readonly GroupDescription: string;
  readonly GroupName?: string;
  readonly VpcId?: string;
  readonly SecurityGroupIngress?: globalThis.ReadonlyArray<Ingress_1>;
  readonly SecurityGroupEgress?: globalThis.ReadonlyArray<Egress_1>;
  readonly Tags?: ResourceInputItems;
}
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
 * The AWSSecurityGroupRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSSecurityGroupRelationshipIssues = [];
export const AWSSecurityGroupResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("ec2"),
  resource: Schema.Literal("securitygroup"),
});
/**
 * The AWSSecurityGroupResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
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
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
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
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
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
/**
 * The AWSSecurityGroup resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSSecurityGroup = Effect.fn("AWSSecurityGroup")(
  function* (input: { logicalId: string; props: AWSSecurityGroupProps }) {
    const graph = yield* ResourceGraphBuilder;
    const key: ResourceKey = { logicalId: input.logicalId };
    const declaration = yield* graph.resource(key);
    const props = yield* Schema.decodeEffect(AWSSecurityGroupPropsSchema)(
      input.props,
    );
    yield* declaration.registerEntity(AWSSecurityGroupResourceTypeSchema, {
      propsSchema: AWSSecurityGroupPropsSchema,
      requestSchema: AWSSecurityGroupRequestSchema,
      outputsSchema: AWSSecurityGroupOutputsSchema,
      props,
    });
    const resource: AWSSecurityGroupResource =
      createAWSSecurityGroupDeclaration(key, props, declaration.outputs);
    return resource;
  },
);
