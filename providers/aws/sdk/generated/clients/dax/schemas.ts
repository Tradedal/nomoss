// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isInt as Schema_isInt,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const ClusterAlreadyExistsFault = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(Schema_String),
  }),
);

export type ClusterAlreadyExistsFault = typeof ClusterAlreadyExistsFault.Type;

export const ClusterQuotaForCustomerExceededFault = ClusterAlreadyExistsFault;

export type ClusterQuotaForCustomerExceededFault =
  typeof ClusterQuotaForCustomerExceededFault.Type;

export const InsufficientClusterCapacityFault = ClusterAlreadyExistsFault;

export type InsufficientClusterCapacityFault =
  typeof InsufficientClusterCapacityFault.Type;

export const InvalidClusterStateFault = ClusterAlreadyExistsFault;

export type InvalidClusterStateFault = typeof InvalidClusterStateFault.Type;

export const InvalidParameterCombinationException = ClusterAlreadyExistsFault;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const InvalidParameterGroupStateFault = ClusterAlreadyExistsFault;

export type InvalidParameterGroupStateFault =
  typeof InvalidParameterGroupStateFault.Type;

export const InvalidParameterValueException = ClusterAlreadyExistsFault;

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const InvalidVPCNetworkStateFault = ClusterAlreadyExistsFault;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const NodeQuotaForClusterExceededFault = ClusterAlreadyExistsFault;

export type NodeQuotaForClusterExceededFault =
  typeof NodeQuotaForClusterExceededFault.Type;

export const NodeQuotaForCustomerExceededFault = ClusterAlreadyExistsFault;

export type NodeQuotaForCustomerExceededFault =
  typeof NodeQuotaForCustomerExceededFault.Type;

export const ServiceLinkedRoleNotFoundFault = ClusterAlreadyExistsFault;

export type ServiceLinkedRoleNotFoundFault =
  typeof ServiceLinkedRoleNotFoundFault.Type;

export const TagQuotaPerResourceExceeded = ClusterAlreadyExistsFault;

export type TagQuotaPerResourceExceeded =
  typeof TagQuotaPerResourceExceeded.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ParameterGroupNotFoundFault = ClusterAlreadyExistsFault;

export type ParameterGroupNotFoundFault =
  typeof ParameterGroupNotFoundFault.Type;

export const SubnetGroupNotFoundFault = ClusterAlreadyExistsFault;

export type SubnetGroupNotFoundFault = typeof SubnetGroupNotFoundFault.Type;

export const CreateParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupName: Schema_String,
      Description: Schema_optionalKey(Schema_String),
    }),
);

export type CreateParameterGroupRequest =
  typeof CreateParameterGroupRequest.Type;

export const ParameterGroupAlreadyExistsFault = ClusterAlreadyExistsFault;

export type ParameterGroupAlreadyExistsFault =
  typeof ParameterGroupAlreadyExistsFault.Type;

export const ParameterGroupQuotaExceededFault = ClusterAlreadyExistsFault;

export type ParameterGroupQuotaExceededFault =
  typeof ParameterGroupQuotaExceededFault.Type;

export const CreateSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroupName: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    SubnetIds: Schema_Array(Schema_String),
  }),
);

export type CreateSubnetGroupRequest = typeof CreateSubnetGroupRequest.Type;

export const InvalidSubnet = ClusterAlreadyExistsFault;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const SubnetGroupAlreadyExistsFault = ClusterAlreadyExistsFault;

export type SubnetGroupAlreadyExistsFault =
  typeof SubnetGroupAlreadyExistsFault.Type;

export const SubnetGroupQuotaExceededFault = ClusterAlreadyExistsFault;

export type SubnetGroupQuotaExceededFault =
  typeof SubnetGroupQuotaExceededFault.Type;

export const SubnetNotAllowedFault = ClusterAlreadyExistsFault;

export type SubnetNotAllowedFault = typeof SubnetNotAllowedFault.Type;

export const SubnetQuotaExceededFault = ClusterAlreadyExistsFault;

export type SubnetQuotaExceededFault = typeof SubnetQuotaExceededFault.Type;

export const DecreaseReplicationFactorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterName: Schema_String,
      NewReplicationFactor: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      AvailabilityZones: Schema_optionalKey(Schema_Array(Schema_String)),
      NodeIdsToRemove: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type DecreaseReplicationFactorRequest =
  typeof DecreaseReplicationFactorRequest.Type;

export const ClusterNotFoundFault = ClusterAlreadyExistsFault;

export type ClusterNotFoundFault = typeof ClusterNotFoundFault.Type;

export const NodeNotFoundFault = ClusterAlreadyExistsFault;

export type NodeNotFoundFault = typeof NodeNotFoundFault.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupName: Schema_String,
    }),
);

export type DeleteParameterGroupRequest =
  typeof DeleteParameterGroupRequest.Type;

export const DeleteParameterGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DeletionMessage: Schema_optionalKey(Schema_String),
    }),
);

export type DeleteParameterGroupResponse =
  typeof DeleteParameterGroupResponse.Type;

export const DeleteSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroupName: Schema_String,
  }),
);

export type DeleteSubnetGroupRequest = typeof DeleteSubnetGroupRequest.Type;

export const DeleteSubnetGroupResponse = DeleteParameterGroupResponse;

export type DeleteSubnetGroupResponse = typeof DeleteSubnetGroupResponse.Type;

export const SubnetGroupInUseFault = ClusterAlreadyExistsFault;

export type SubnetGroupInUseFault = typeof SubnetGroupInUseFault.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterNames: Schema_optionalKey(Schema_Array(Schema_String)),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const DescribeDefaultParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeDefaultParametersRequest =
  typeof DescribeDefaultParametersRequest.Type;

export const DescribeParameterGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupNames: Schema_optionalKey(Schema_Array(Schema_String)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeParameterGroupsRequest =
  typeof DescribeParameterGroupsRequest.Type;

export const DescribeParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterGroupName: Schema_String,
    Source: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeParametersRequest = typeof DescribeParametersRequest.Type;

export const DescribeSubnetGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubnetGroupNames: Schema_optionalKey(Schema_Array(Schema_String)),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeSubnetGroupsRequest =
  typeof DescribeSubnetGroupsRequest.Type;

export const IncreaseReplicationFactorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClusterName: Schema_String,
      NewReplicationFactor: Schema_Number.annotate({
        format: "int32",
        default: 0,
      }).check(Schema_isInt()),
      AvailabilityZones: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type IncreaseReplicationFactorRequest =
  typeof IncreaseReplicationFactorRequest.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const InvalidARNFault = ClusterAlreadyExistsFault;

export type InvalidARNFault = typeof InvalidARNFault.Type;

export const RebootNodeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    NodeId: Schema_String,
  }),
);

export type RebootNodeRequest = typeof RebootNodeRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagNotFoundFault = ClusterAlreadyExistsFault;

export type TagNotFoundFault = typeof TagNotFoundFault.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    NotificationTopicArn: Schema_optionalKey(Schema_String),
    NotificationTopicStatus: Schema_optionalKey(Schema_String),
    ParameterGroupName: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const UpdateSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroupName: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type UpdateSubnetGroupRequest = typeof UpdateSubnetGroupRequest.Type;

export const SubnetInUse = ClusterAlreadyExistsFault;

export type SubnetInUse = typeof SubnetInUse.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SSESpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_Boolean,
  }).annotate({ identifier: "SSESpecification" }),
);

export type SSESpecification = typeof SSESpecification.Type;

export const ClusterEndpointEncryptionType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([Schema_Literal("NONE"), Schema_Literal("TLS")]).annotate({
      identifier: "ClusterEndpointEncryptionType",
    }),
);

export type ClusterEndpointEncryptionType =
  typeof ClusterEndpointEncryptionType.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ipv4"),
    Schema_Literal("ipv6"),
    Schema_Literal("dual_stack"),
  ]).annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const ParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterGroupName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterGroup" }),
);

export type ParameterGroup = typeof ParameterGroup.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CLUSTER"),
    Schema_Literal("PARAMETER_GROUP"),
    Schema_Literal("SUBNET_GROUP"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const ParameterNameValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterName: Schema_optionalKey(Schema_String),
    ParameterValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterNameValue" }),
);

export type ParameterNameValue = typeof ParameterNameValue.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    URL: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(Schema_String),
    TopicStatus: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const SecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecurityGroupIdentifier: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SecurityGroupMembership" }),
);

export type SecurityGroupMembership = typeof SecurityGroupMembership.Type;

export const ParameterGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterGroupName: Schema_optionalKey(Schema_String),
    ParameterApplyStatus: Schema_optionalKey(Schema_String),
    NodeIdsToReboot: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ParameterGroupStatus" }),
);

export type ParameterGroupStatus = typeof ParameterGroupStatus.Type;

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DEFAULT"),
    Schema_Literal("NODE_TYPE_SPECIFIC"),
  ]).annotate({ identifier: "ParameterType" }),
);

export type ParameterType = typeof ParameterType.Type;

export const NodeTypeSpecificValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NodeType: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "NodeTypeSpecificValue" }),
);

export type NodeTypeSpecificValue = typeof NodeTypeSpecificValue.Type;

export const IsModifiable = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("TRUE"),
    Schema_Literal("FALSE"),
    Schema_Literal("CONDITIONAL"),
  ]).annotate({ identifier: "IsModifiable" }),
);

export type IsModifiable = typeof IsModifiable.Type;

export const ChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("IMMEDIATE"),
    Schema_Literal("REQUIRES_REBOOT"),
  ]).annotate({ identifier: "ChangeType" }),
);

export type ChangeType = typeof ChangeType.Type;

export const SSEStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLING"),
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLING"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "SSEStatus" }),
);

export type SSEStatus = typeof SSEStatus.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceName: Schema_String,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TagResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceResponse = TagResourceResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    NodeType: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    ReplicationFactor: Schema_Number.annotate({
      format: "int32",
      default: 0,
    }).check(Schema_isInt()),
    AvailabilityZones: Schema_optionalKey(Schema_Array(Schema_String)),
    SubnetGroupName: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    NotificationTopicArn: Schema_optionalKey(Schema_String),
    IamRoleArn: Schema_String,
    ParameterGroupName: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    SSESpecification: Schema_optionalKey(SSESpecification),
    ClusterEndpointEncryptionType: Schema_optionalKey(
      ClusterEndpointEncryptionType,
    ),
    NetworkType: Schema_optionalKey(NetworkType),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIdentifier: Schema_optionalKey(Schema_String),
    SubnetAvailabilityZone: Schema_optionalKey(Schema_String),
    SupportedNetworkTypes: Schema_optionalKey(Schema_Array(NetworkType)),
  }).annotate({ identifier: "Subnet" }),
);

export type Subnet = typeof Subnet.Type;

export const CreateParameterGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroup: Schema_optionalKey(ParameterGroup),
    }),
);

export type CreateParameterGroupResponse =
  typeof CreateParameterGroupResponse.Type;

export const DescribeParameterGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      ParameterGroups: Schema_optionalKey(Schema_Array(ParameterGroup)),
    }),
);

export type DescribeParameterGroupsResponse =
  typeof DescribeParameterGroupsResponse.Type;

export const UpdateParameterGroupResponse = CreateParameterGroupResponse;

export type UpdateParameterGroupResponse =
  typeof UpdateParameterGroupResponse.Type;

export const DescribeEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceName: Schema_optionalKey(Schema_String),
    SourceType: Schema_optionalKey(SourceType),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeEventsRequest = typeof DescribeEventsRequest.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceName: Schema_optionalKey(Schema_String),
    SourceType: Schema_optionalKey(SourceType),
    Message: Schema_optionalKey(Schema_String),
    Date: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const UpdateParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupName: Schema_String,
      ParameterNameValues: Schema_Array(ParameterNameValue),
    }),
);

export type UpdateParameterGroupRequest =
  typeof UpdateParameterGroupRequest.Type;

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NodeId: Schema_optionalKey(Schema_String),
    Endpoint: Schema_optionalKey(Endpoint),
    NodeCreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    NodeStatus: Schema_optionalKey(Schema_String),
    ParameterGroupStatus: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Node" }),
);

export type Node = typeof Node.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterName: Schema_optionalKey(Schema_String),
    ParameterType: Schema_optionalKey(ParameterType),
    ParameterValue: Schema_optionalKey(Schema_String),
    NodeTypeSpecificValues: Schema_optionalKey(
      Schema_Array(NodeTypeSpecificValue),
    ),
    Description: Schema_optionalKey(Schema_String),
    Source: Schema_optionalKey(Schema_String),
    DataType: Schema_optionalKey(Schema_String),
    AllowedValues: Schema_optionalKey(Schema_String),
    IsModifiable: Schema_optionalKey(IsModifiable),
    ChangeType: Schema_optionalKey(ChangeType),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = typeof Parameter.Type;

export const SSEDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(SSEStatus),
  }).annotate({ identifier: "SSEDescription" }),
);

export type SSEDescription = typeof SSEDescription.Type;

export const SubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroupName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    VpcId: Schema_optionalKey(Schema_String),
    Subnets: Schema_optionalKey(Schema_Array(Subnet)),
    SupportedNetworkTypes: Schema_optionalKey(Schema_Array(NetworkType)),
  }).annotate({ identifier: "SubnetGroup" }),
);

export type SubnetGroup = typeof SubnetGroup.Type;

export const DescribeEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    Events: Schema_optionalKey(Schema_Array(Event)),
  }),
);

export type DescribeEventsResponse = typeof DescribeEventsResponse.Type;

export const DescribeDefaultParametersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      Parameters: Schema_optionalKey(Schema_Array(Parameter)),
    }),
  );

export type DescribeDefaultParametersResponse =
  typeof DescribeDefaultParametersResponse.Type;

export const DescribeParametersResponse = DescribeDefaultParametersResponse;

export type DescribeParametersResponse = typeof DescribeParametersResponse.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    ClusterArn: Schema_optionalKey(Schema_String),
    TotalNodes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ActiveNodes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NodeType: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    ClusterDiscoveryEndpoint: Schema_optionalKey(Endpoint),
    NodeIdsToRemove: Schema_optionalKey(Schema_Array(Schema_String)),
    Nodes: Schema_optionalKey(Schema_Array(Node)),
    PreferredMaintenanceWindow: Schema_optionalKey(Schema_String),
    NotificationConfiguration: Schema_optionalKey(NotificationConfiguration),
    SubnetGroup: Schema_optionalKey(Schema_String),
    SecurityGroups: Schema_optionalKey(Schema_Array(SecurityGroupMembership)),
    IamRoleArn: Schema_optionalKey(Schema_String),
    ParameterGroup: Schema_optionalKey(ParameterGroupStatus),
    SSEDescription: Schema_optionalKey(SSEDescription),
    ClusterEndpointEncryptionType: Schema_optionalKey(
      ClusterEndpointEncryptionType,
    ),
    NetworkType: Schema_optionalKey(NetworkType),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const CreateSubnetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroup: Schema_optionalKey(SubnetGroup),
  }),
);

export type CreateSubnetGroupResponse = typeof CreateSubnetGroupResponse.Type;

export const DescribeSubnetGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      SubnetGroups: Schema_optionalKey(Schema_Array(SubnetGroup)),
    }),
);

export type DescribeSubnetGroupsResponse =
  typeof DescribeSubnetGroupsResponse.Type;

export const UpdateSubnetGroupResponse = CreateSubnetGroupResponse;

export type UpdateSubnetGroupResponse = typeof UpdateSubnetGroupResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cluster: Schema_optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DecreaseReplicationFactorResponse = CreateClusterResponse;

export type DecreaseReplicationFactorResponse =
  typeof DecreaseReplicationFactorResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    Clusters: Schema_optionalKey(Schema_Array(Cluster)),
  }),
);

export type DescribeClustersResponse = typeof DescribeClustersResponse.Type;

export const IncreaseReplicationFactorResponse = CreateClusterResponse;

export type IncreaseReplicationFactorResponse =
  typeof IncreaseReplicationFactorResponse.Type;

export const RebootNodeResponse = CreateClusterResponse;

export type RebootNodeResponse = typeof RebootNodeResponse.Type;

export const UpdateClusterResponse = CreateClusterResponse;

export type UpdateClusterResponse = typeof UpdateClusterResponse.Type;
