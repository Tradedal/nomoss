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

const ResourceArn = Schema.String.annotate({ identifier: "ResourceArn" });

const Tag = Schema.Struct({
  Value: Schema.optionalKey(Schema.String),
  Key: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  FilterOutArns: Schema.optionalKey(Schema.Array(ResourceArn)),
  NetworkInsightsPathId: Schema.String,
  FilterInArns: Schema.optionalKey(Schema.Array(ResourceArn)),
  AdditionalAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
  Tags: Schema.optionalKey(Schema.Array(Tag).check(Schema.isUnique())),
});

const AnalysisComponent = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnalysisComponent" });

const AdditionalDetail = Schema.Struct({
  ServiceName: Schema.optionalKey(Schema.String),
  AdditionalDetailType: Schema.optionalKey(Schema.String),
  LoadBalancers: Schema.optionalKey(Schema.Array(AnalysisComponent)),
  Component: Schema.optionalKey(AnalysisComponent),
}).annotate({ identifier: "AdditionalDetail" });

const PortRange = Schema.Struct({
  From: Schema.optionalKey(Schema.Int),
  To: Schema.optionalKey(Schema.Int),
}).annotate({ identifier: "PortRange" });

const IpAddress = Schema.String.annotate({ identifier: "IpAddress" });

const Protocol = Schema.String.annotate({ identifier: "Protocol" });

const AnalysisPacketHeader = Schema.Struct({
  DestinationPortRanges: Schema.optionalKey(Schema.Array(PortRange)),
  SourcePortRanges: Schema.optionalKey(Schema.Array(PortRange)),
  DestinationAddresses: Schema.optionalKey(Schema.Array(IpAddress)),
  Protocol: Schema.optionalKey(Protocol),
  SourceAddresses: Schema.optionalKey(Schema.Array(IpAddress)),
}).annotate({ identifier: "AnalysisPacketHeader" });

const AnalysisSecurityGroupRule = Schema.Struct({
  PortRange: Schema.optionalKey(PortRange),
  Cidr: Schema.optionalKey(Schema.String),
  PrefixListId: Schema.optionalKey(Schema.String),
  SecurityGroupId: Schema.optionalKey(Schema.String),
  Protocol: Schema.optionalKey(Protocol),
  Direction: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnalysisSecurityGroupRule" });

const Port = Schema.Number.check(
  Schema.isInt().annotate({ expected: "an integer", identifier: "Port" }),
);

const AnalysisLoadBalancerListener = Schema.Struct({
  InstancePort: Schema.optionalKey(Port),
  LoadBalancerPort: Schema.optionalKey(Port),
}).annotate({ identifier: "AnalysisLoadBalancerListener" });

const TransitGatewayRouteTableRoute = Schema.Struct({
  PrefixListId: Schema.optionalKey(Schema.String),
  ResourceId: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
  RouteOrigin: Schema.optionalKey(Schema.String),
  DestinationCidr: Schema.optionalKey(Schema.String),
  AttachmentId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TransitGatewayRouteTableRoute" });

const AnalysisLoadBalancerTarget = Schema.Struct({
  Address: Schema.optionalKey(IpAddress),
  Instance: Schema.optionalKey(AnalysisComponent),
  Port: Schema.optionalKey(Port),
  AvailabilityZone: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnalysisLoadBalancerTarget" });

const AnalysisRouteTableRoute = Schema.Struct({
  Origin: Schema.optionalKey(Schema.String),
  destinationPrefixListId: Schema.optionalKey(Schema.String),
  destinationCidr: Schema.optionalKey(Schema.String),
  NetworkInterfaceId: Schema.optionalKey(Schema.String),
  TransitGatewayId: Schema.optionalKey(Schema.String),
  VpcPeeringConnectionId: Schema.optionalKey(Schema.String),
  instanceId: Schema.optionalKey(Schema.String),
  State: Schema.optionalKey(Schema.String),
  egressOnlyInternetGatewayId: Schema.optionalKey(Schema.String),
  NatGatewayId: Schema.optionalKey(Schema.String),
  gatewayId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AnalysisRouteTableRoute" });

const AnalysisAclRule = Schema.Struct({
  PortRange: Schema.optionalKey(PortRange),
  Cidr: Schema.optionalKey(Schema.String),
  RuleAction: Schema.optionalKey(Schema.String),
  Egress: Schema.optionalKey(Schema.Boolean),
  RuleNumber: Schema.optionalKey(Schema.Int),
  Protocol: Schema.optionalKey(Protocol),
}).annotate({ identifier: "AnalysisAclRule" });

const Explanation = Schema.Struct({
  VpnGateway: Schema.optionalKey(AnalysisComponent),
  PacketField: Schema.optionalKey(Schema.String),
  TransitGatewayAttachment: Schema.optionalKey(AnalysisComponent),
  Protocols: Schema.optionalKey(Schema.Array(Protocol)),
  IngressRouteTable: Schema.optionalKey(AnalysisComponent),
  ClassicLoadBalancerListener: Schema.optionalKey(AnalysisLoadBalancerListener),
  VpcPeeringConnection: Schema.optionalKey(AnalysisComponent),
  Address: Schema.optionalKey(IpAddress),
  Port: Schema.optionalKey(Port),
  Addresses: Schema.optionalKey(Schema.Array(IpAddress)),
  ElasticLoadBalancerListener: Schema.optionalKey(AnalysisComponent),
  TransitGatewayRouteTable: Schema.optionalKey(AnalysisComponent),
  ExplanationCode: Schema.optionalKey(Schema.String),
  InternetGateway: Schema.optionalKey(AnalysisComponent),
  SourceVpc: Schema.optionalKey(AnalysisComponent),
  AttachedTo: Schema.optionalKey(AnalysisComponent),
  PrefixList: Schema.optionalKey(AnalysisComponent),
  TransitGatewayRouteTableRoute: Schema.optionalKey(
    TransitGatewayRouteTableRoute,
  ),
  ComponentRegion: Schema.optionalKey(Schema.String),
  LoadBalancerTargetGroup: Schema.optionalKey(AnalysisComponent),
  NetworkInterface: Schema.optionalKey(AnalysisComponent),
  CustomerGateway: Schema.optionalKey(AnalysisComponent),
  DestinationVpc: Schema.optionalKey(AnalysisComponent),
  SecurityGroup: Schema.optionalKey(AnalysisComponent),
  TransitGateway: Schema.optionalKey(AnalysisComponent),
  RouteTable: Schema.optionalKey(AnalysisComponent),
  State: Schema.optionalKey(Schema.String),
  LoadBalancerListenerPort: Schema.optionalKey(Port),
  vpcEndpoint: Schema.optionalKey(AnalysisComponent),
  Subnet: Schema.optionalKey(AnalysisComponent),
  Cidrs: Schema.optionalKey(Schema.Array(Schema.String)),
  Destination: Schema.optionalKey(AnalysisComponent),
  SecurityGroups: Schema.optionalKey(Schema.Array(AnalysisComponent)),
  ComponentAccount: Schema.optionalKey(Schema.String),
  VpnConnection: Schema.optionalKey(AnalysisComponent),
  Vpc: Schema.optionalKey(AnalysisComponent),
  NatGateway: Schema.optionalKey(AnalysisComponent),
  Direction: Schema.optionalKey(Schema.String),
  LoadBalancerTargetPort: Schema.optionalKey(Port),
  LoadBalancerTarget: Schema.optionalKey(AnalysisLoadBalancerTarget),
  LoadBalancerTargetGroups: Schema.optionalKey(Schema.Array(AnalysisComponent)),
  Component: Schema.optionalKey(AnalysisComponent),
  MissingComponent: Schema.optionalKey(Schema.String),
  RouteTableRoute: Schema.optionalKey(AnalysisRouteTableRoute),
  AvailabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  PortRanges: Schema.optionalKey(Schema.Array(PortRange)),
  Acl: Schema.optionalKey(AnalysisComponent),
  SecurityGroupRule: Schema.optionalKey(AnalysisSecurityGroupRule),
  SubnetRouteTable: Schema.optionalKey(AnalysisComponent),
  LoadBalancerArn: Schema.optionalKey(ResourceArn),
  AclRule: Schema.optionalKey(AnalysisAclRule),
}).annotate({ identifier: "Explanation" });

const PathComponent = Schema.Struct({
  AdditionalDetails: Schema.optionalKey(Schema.Array(AdditionalDetail)),
  InboundHeader: Schema.optionalKey(AnalysisPacketHeader),
  Vpc: Schema.optionalKey(AnalysisComponent),
  DestinationVpc: Schema.optionalKey(AnalysisComponent),
  SecurityGroupRule: Schema.optionalKey(AnalysisSecurityGroupRule),
  TransitGateway: Schema.optionalKey(AnalysisComponent),
  ElasticLoadBalancerListener: Schema.optionalKey(AnalysisComponent),
  Explanations: Schema.optionalKey(Schema.Array(Explanation)),
  ServiceName: Schema.optionalKey(Schema.String),
  SequenceNumber: Schema.optionalKey(Schema.Int),
  SourceVpc: Schema.optionalKey(AnalysisComponent),
  OutboundHeader: Schema.optionalKey(AnalysisPacketHeader),
  AclRule: Schema.optionalKey(AnalysisAclRule),
  TransitGatewayRouteTableRoute: Schema.optionalKey(
    TransitGatewayRouteTableRoute,
  ),
  Component: Schema.optionalKey(AnalysisComponent),
  Subnet: Schema.optionalKey(AnalysisComponent),
  RouteTableRoute: Schema.optionalKey(AnalysisRouteTableRoute),
}).annotate({ identifier: "PathComponent" });

const AlternatePathHint = Schema.Struct({
  ComponentArn: Schema.optionalKey(Schema.String),
  ComponentId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AlternatePathHint" });

export type AWSNetworkInsightsAnalysisProps =
  typeof AWSNetworkInsightsAnalysisPropsSchema.Type;

export const AWSNetworkInsightsAnalysisResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "networkinsightsanalysis",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["NetworkInsightsPathId"],
        ["FilterInArns"],
        ["FilterOutArns"],
      ],
    },
    primaryIdentifier: ["/properties/NetworkInsightsAnalysisId"],
  });

export const AWSNetworkInsightsAnalysisPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkInsightsAnalysisResourceSchema,
);

export type AWSNetworkInsightsAnalysisOutputs =
  typeof AWSNetworkInsightsAnalysisOutputsSchema.Type;

export const AWSNetworkInsightsAnalysisOutputsSchema = Schema.Struct({
  NetworkInsightsAnalysisId: Schema.optionalKey(Schema.String),
  NetworkInsightsAnalysisArn: Schema.optionalKey(Schema.String),
  StartDate: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.Literals(["running", "failed", "succeeded"]),
  ),
  StatusMessage: Schema.optionalKey(Schema.String),
  NetworkPathFound: Schema.optionalKey(Schema.Boolean),
  ForwardPathComponents: Schema.optionalKey(Schema.Array(PathComponent)),
  ReturnPathComponents: Schema.optionalKey(Schema.Array(PathComponent)),
  Explanations: Schema.optionalKey(Schema.Array(Explanation)),
  AlternatePathHints: Schema.optionalKey(Schema.Array(AlternatePathHint)),
  SuggestedAccounts: Schema.optionalKey(
    Schema.Array(Schema.String).check(Schema.isUnique()),
  ),
});

export type AWSNetworkInsightsAnalysisRequest =
  typeof AWSNetworkInsightsAnalysisRequestSchema.Type;

export const AWSNetworkInsightsAnalysisRequestSchema = ResourceInputProperties;

/**
 * The AWSNetworkInsightsAnalysisResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkInsightsAnalysisResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkinsightsanalysis"),
});

/**
 * The AWSNetworkInsightsAnalysisResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkInsightsAnalysisResource<
  Props = AWSNetworkInsightsAnalysisProps,
> extends ResourceDeclaration<
  typeof AWSNetworkInsightsAnalysisResourceTypeSchema.Type,
  Props
> {
  /**
   * The NetworkInsightsAnalysisId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsAnalysisId() {
    return this.readOutput(
      "NetworkInsightsAnalysisId",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields
          .NetworkInsightsAnalysisId,
      ),
    );
  }
  /**
   * The NetworkInsightsAnalysisArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInsightsAnalysisArn() {
    return this.readOutput(
      "NetworkInsightsAnalysisArn",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields
          .NetworkInsightsAnalysisArn,
      ),
    );
  }
  /**
   * The StartDate getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StartDate() {
    return this.readOutput(
      "StartDate",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.StartDate,
      ),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSNetworkInsightsAnalysisOutputsSchema.fields.Status),
    );
  }
  /**
   * The StatusMessage getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StatusMessage() {
    return this.readOutput(
      "StatusMessage",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.StatusMessage,
      ),
    );
  }
  /**
   * The NetworkPathFound getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkPathFound() {
    return this.readOutput(
      "NetworkPathFound",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.NetworkPathFound,
      ),
    );
  }
  /**
   * The ForwardPathComponents getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ForwardPathComponents() {
    return this.readOutput(
      "ForwardPathComponents",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.ForwardPathComponents,
      ),
    );
  }
  /**
   * The ReturnPathComponents getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ReturnPathComponents() {
    return this.readOutput(
      "ReturnPathComponents",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.ReturnPathComponents,
      ),
    );
  }
  /**
   * The Explanations getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Explanations() {
    return this.readOutput(
      "Explanations",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.Explanations,
      ),
    );
  }
  /**
   * The AlternatePathHints getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AlternatePathHints() {
    return this.readOutput(
      "AlternatePathHints",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.AlternatePathHints,
      ),
    );
  }
  /**
   * The SuggestedAccounts getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SuggestedAccounts() {
    return this.readOutput(
      "SuggestedAccounts",
      Schema.requiredKey(
        AWSNetworkInsightsAnalysisOutputsSchema.fields.SuggestedAccounts,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSNetworkInsightsAnalysisOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSNetworkInsightsAnalysisOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSNetworkInsightsAnalysisDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkInsightsAnalysisDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkInsightsAnalysisResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkInsightsAnalysisResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkInsightsAnalysisResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkInsightsAnalysisResource(fields);
}

/**
 * The AWSNetworkInsightsAnalysis function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkInsightsAnalysis = Effect.fn(
  "AWSNetworkInsightsAnalysis",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkInsightsAnalysisProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSNetworkInsightsAnalysisPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkInsightsAnalysisResourceTypeSchema,
    {
      propsSchema: AWSNetworkInsightsAnalysisPropsSchema,
      requestSchema: AWSNetworkInsightsAnalysisRequestSchema,
      outputsSchema: AWSNetworkInsightsAnalysisOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkInsightsAnalysisResource =
    createAWSNetworkInsightsAnalysisDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
