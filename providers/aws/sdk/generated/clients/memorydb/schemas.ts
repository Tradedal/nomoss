// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isInt,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("\\S", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: optionalKey(Schema_String),
    }),
);

export type InvalidParameterValueException =
  typeof InvalidParameterValueException.Type;

export const ServiceUpdateNotFoundFault = InvalidParameterValueException;

export type ServiceUpdateNotFoundFault = typeof ServiceUpdateNotFoundFault.Type;

export const InvalidParameterCombinationException =
  InvalidParameterValueException;

export type InvalidParameterCombinationException =
  typeof InvalidParameterCombinationException.Type;

export const InvalidSnapshotStateFault = InvalidParameterValueException;

export type InvalidSnapshotStateFault = typeof InvalidSnapshotStateFault.Type;

export const ServiceLinkedRoleNotFoundFault = InvalidParameterValueException;

export type ServiceLinkedRoleNotFoundFault =
  typeof ServiceLinkedRoleNotFoundFault.Type;

export const SnapshotAlreadyExistsFault = InvalidParameterValueException;

export type SnapshotAlreadyExistsFault = typeof SnapshotAlreadyExistsFault.Type;

export const SnapshotQuotaExceededFault = InvalidParameterValueException;

export type SnapshotQuotaExceededFault = typeof SnapshotQuotaExceededFault.Type;

export const TagQuotaPerResourceExceeded = InvalidParameterValueException;

export type TagQuotaPerResourceExceeded =
  typeof TagQuotaPerResourceExceeded.Type;

export const SnapshotNotFoundFault = InvalidParameterValueException;

export type SnapshotNotFoundFault = typeof SnapshotNotFoundFault.Type;

export const ACLAlreadyExistsFault = InvalidParameterValueException;

export type ACLAlreadyExistsFault = typeof ACLAlreadyExistsFault.Type;

export const ACLQuotaExceededFault = InvalidParameterValueException;

export type ACLQuotaExceededFault = typeof ACLQuotaExceededFault.Type;

export const DefaultUserRequired = InvalidParameterValueException;

export type DefaultUserRequired = typeof DefaultUserRequired.Type;

export const DuplicateUserNameFault = InvalidParameterValueException;

export type DuplicateUserNameFault = typeof DuplicateUserNameFault.Type;

export const UserNotFoundFault = InvalidParameterValueException;

export type UserNotFoundFault = typeof UserNotFoundFault.Type;

export const ClusterAlreadyExistsFault = InvalidParameterValueException;

export type ClusterAlreadyExistsFault = typeof ClusterAlreadyExistsFault.Type;

export const ClusterQuotaForCustomerExceededFault =
  InvalidParameterValueException;

export type ClusterQuotaForCustomerExceededFault =
  typeof ClusterQuotaForCustomerExceededFault.Type;

export const InsufficientClusterCapacityFault = InvalidParameterValueException;

export type InsufficientClusterCapacityFault =
  typeof InsufficientClusterCapacityFault.Type;

export const InvalidACLStateFault = InvalidParameterValueException;

export type InvalidACLStateFault = typeof InvalidACLStateFault.Type;

export const InvalidMultiRegionClusterStateFault =
  InvalidParameterValueException;

export type InvalidMultiRegionClusterStateFault =
  typeof InvalidMultiRegionClusterStateFault.Type;

export const InvalidVPCNetworkStateFault = InvalidParameterValueException;

export type InvalidVPCNetworkStateFault =
  typeof InvalidVPCNetworkStateFault.Type;

export const NodeQuotaForClusterExceededFault = InvalidParameterValueException;

export type NodeQuotaForClusterExceededFault =
  typeof NodeQuotaForClusterExceededFault.Type;

export const NodeQuotaForCustomerExceededFault = InvalidParameterValueException;

export type NodeQuotaForCustomerExceededFault =
  typeof NodeQuotaForCustomerExceededFault.Type;

export const ShardsPerClusterQuotaExceededFault =
  InvalidParameterValueException;

export type ShardsPerClusterQuotaExceededFault =
  typeof ShardsPerClusterQuotaExceededFault.Type;

export const ACLNotFoundFault = InvalidParameterValueException;

export type ACLNotFoundFault = typeof ACLNotFoundFault.Type;

export const MultiRegionClusterNotFoundFault = InvalidParameterValueException;

export type MultiRegionClusterNotFoundFault =
  typeof MultiRegionClusterNotFoundFault.Type;

export const ParameterGroupNotFoundFault = InvalidParameterValueException;

export type ParameterGroupNotFoundFault =
  typeof ParameterGroupNotFoundFault.Type;

export const SubnetGroupNotFoundFault = InvalidParameterValueException;

export type SubnetGroupNotFoundFault = typeof SubnetGroupNotFoundFault.Type;

export const InvalidCredentialsException = InvalidParameterValueException;

export type InvalidCredentialsException =
  typeof InvalidCredentialsException.Type;

export const MultiRegionClusterAlreadyExistsFault =
  InvalidParameterValueException;

export type MultiRegionClusterAlreadyExistsFault =
  typeof MultiRegionClusterAlreadyExistsFault.Type;

export const MultiRegionParameterGroupNotFoundFault =
  InvalidParameterValueException;

export type MultiRegionParameterGroupNotFoundFault =
  typeof MultiRegionParameterGroupNotFoundFault.Type;

export const InvalidParameterGroupStateFault = InvalidParameterValueException;

export type InvalidParameterGroupStateFault =
  typeof InvalidParameterGroupStateFault.Type;

export const ParameterGroupAlreadyExistsFault = InvalidParameterValueException;

export type ParameterGroupAlreadyExistsFault =
  typeof ParameterGroupAlreadyExistsFault.Type;

export const ParameterGroupQuotaExceededFault = InvalidParameterValueException;

export type ParameterGroupQuotaExceededFault =
  typeof ParameterGroupQuotaExceededFault.Type;

export const InvalidClusterStateFault = InvalidParameterValueException;

export type InvalidClusterStateFault = typeof InvalidClusterStateFault.Type;

export const ClusterNotFoundFault = InvalidParameterValueException;

export type ClusterNotFoundFault = typeof ClusterNotFoundFault.Type;

export const InvalidSubnet = InvalidParameterValueException;

export type InvalidSubnet = typeof InvalidSubnet.Type;

export const SubnetGroupAlreadyExistsFault = InvalidParameterValueException;

export type SubnetGroupAlreadyExistsFault =
  typeof SubnetGroupAlreadyExistsFault.Type;

export const SubnetGroupQuotaExceededFault = InvalidParameterValueException;

export type SubnetGroupQuotaExceededFault =
  typeof SubnetGroupQuotaExceededFault.Type;

export const SubnetNotAllowedFault = InvalidParameterValueException;

export type SubnetNotAllowedFault = typeof SubnetNotAllowedFault.Type;

export const SubnetQuotaExceededFault = InvalidParameterValueException;

export type SubnetQuotaExceededFault = typeof SubnetQuotaExceededFault.Type;

export const UserAlreadyExistsFault = InvalidParameterValueException;

export type UserAlreadyExistsFault = typeof UserAlreadyExistsFault.Type;

export const UserQuotaExceededFault = InvalidParameterValueException;

export type UserQuotaExceededFault = typeof UserQuotaExceededFault.Type;

export const DeleteACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACLName: Schema_String,
  }),
);

export type DeleteACLRequest = typeof DeleteACLRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: Schema_String,
    MultiRegionClusterName: optionalKey(Schema_String),
    FinalSnapshotName: optionalKey(Schema_String),
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteMultiRegionClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiRegionClusterName: Schema_String,
    }),
);

export type DeleteMultiRegionClusterRequest =
  typeof DeleteMultiRegionClusterRequest.Type;

export const DeleteParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterGroupName: Schema_String,
    }),
);

export type DeleteParameterGroupRequest =
  typeof DeleteParameterGroupRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SnapshotName: Schema_String,
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetGroupName: Schema_String,
  }),
);

export type DeleteSubnetGroupRequest = typeof DeleteSubnetGroupRequest.Type;

export const SubnetGroupInUseFault = InvalidParameterValueException;

export type SubnetGroupInUseFault = typeof SubnetGroupInUseFault.Type;

export const InvalidUserStateFault = InvalidParameterValueException;

export type InvalidUserStateFault = typeof InvalidUserStateFault.Type;

export const DescribeACLsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACLName: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeACLsRequest = typeof DescribeACLsRequest.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(Schema_String),
    ShowShardDetails: optionalKey(Schema_Boolean),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const DescribeEngineVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      ParameterGroupFamily: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
      DefaultOnly: optionalKey(Schema_Boolean.annotate({ default: false })),
    }),
);

export type DescribeEngineVersionsRequest =
  typeof DescribeEngineVersionsRequest.Type;

export const DescribeMultiRegionClustersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MultiRegionClusterName: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
      ShowClusterDetails: optionalKey(Schema_Boolean),
    }),
  );

export type DescribeMultiRegionClustersRequest =
  typeof DescribeMultiRegionClustersRequest.Type;

export const DescribeMultiRegionParameterGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MultiRegionParameterGroupName: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMultiRegionParameterGroupsRequest =
  typeof DescribeMultiRegionParameterGroupsRequest.Type;

export const DescribeMultiRegionParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MultiRegionParameterGroupName: Schema_String,
      Source: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeMultiRegionParametersRequest =
  typeof DescribeMultiRegionParametersRequest.Type;

export const DescribeParameterGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterGroupName: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeParameterGroupsRequest =
  typeof DescribeParameterGroupsRequest.Type;

export const DescribeParametersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParameterGroupName: Schema_String,
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeParametersRequest = typeof DescribeParametersRequest.Type;

export const DescribeReservedNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReservationId: optionalKey(Schema_String),
      ReservedNodesOfferingId: optionalKey(Schema_String),
      NodeType: optionalKey(Schema_String),
      Duration: optionalKey(Schema_String),
      OfferingType: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeReservedNodesRequest =
  typeof DescribeReservedNodesRequest.Type;

export const ReservedNodeNotFoundFault = InvalidParameterValueException;

export type ReservedNodeNotFoundFault = typeof ReservedNodeNotFoundFault.Type;

export const DescribeReservedNodesOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedNodesOfferingId: optionalKey(Schema_String),
      NodeType: optionalKey(Schema_String),
      Duration: optionalKey(Schema_String),
      OfferingType: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
  );

export type DescribeReservedNodesOfferingsRequest =
  typeof DescribeReservedNodesOfferingsRequest.Type;

export const ReservedNodesOfferingNotFoundFault =
  InvalidParameterValueException;

export type ReservedNodesOfferingNotFoundFault =
  typeof ReservedNodesOfferingNotFoundFault.Type;

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: optionalKey(Schema_String),
    SnapshotName: optionalKey(Schema_String),
    Source: optionalKey(Schema_String),
    NextToken: optionalKey(Schema_String),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ShowDetail: optionalKey(Schema_Boolean),
  }),
);

export type DescribeSnapshotsRequest = typeof DescribeSnapshotsRequest.Type;

export const DescribeSubnetGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SubnetGroupName: optionalKey(Schema_String),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeSubnetGroupsRequest =
  typeof DescribeSubnetGroupsRequest.Type;

export const FailoverShardRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: Schema_String,
    ShardName: Schema_String,
  }),
);

export type FailoverShardRequest = typeof FailoverShardRequest.Type;

export const APICallRateForCustomerExceededFault =
  InvalidParameterValueException;

export type APICallRateForCustomerExceededFault =
  typeof APICallRateForCustomerExceededFault.Type;

export const InvalidKMSKeyFault = InvalidParameterValueException;

export type InvalidKMSKeyFault = typeof InvalidKMSKeyFault.Type;

export const TestFailoverNotAvailableFault = InvalidParameterValueException;

export type TestFailoverNotAvailableFault =
  typeof TestFailoverNotAvailableFault.Type;

export const ShardNotFoundFault = InvalidParameterValueException;

export type ShardNotFoundFault = typeof ShardNotFoundFault.Type;

export const ListAllowedMultiRegionClusterUpdatesRequest =
  DeleteMultiRegionClusterRequest;

export type ListAllowedMultiRegionClusterUpdatesRequest =
  typeof ListAllowedMultiRegionClusterUpdatesRequest.Type;

export const ListAllowedMultiRegionClusterUpdatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScaleUpNodeTypes: optionalKey(Schema_Array(Schema_String)),
      ScaleDownNodeTypes: optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type ListAllowedMultiRegionClusterUpdatesResponse =
  typeof ListAllowedMultiRegionClusterUpdatesResponse.Type;

export const ListAllowedNodeTypeUpdatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ClusterName: Schema_String,
    }),
  );

export type ListAllowedNodeTypeUpdatesRequest =
  typeof ListAllowedNodeTypeUpdatesRequest.Type;

export const ListAllowedNodeTypeUpdatesResponse =
  ListAllowedMultiRegionClusterUpdatesResponse;

export type ListAllowedNodeTypeUpdatesResponse =
  typeof ListAllowedNodeTypeUpdatesResponse.Type;

export const ListTagsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsRequest = typeof ListTagsRequest.Type;

export const InvalidARNFault = InvalidParameterValueException;

export type InvalidARNFault = typeof InvalidARNFault.Type;

export const ReservedNodeQuotaExceededFault = InvalidParameterValueException;

export type ReservedNodeQuotaExceededFault =
  typeof ReservedNodeQuotaExceededFault.Type;

export const ReservedNodeAlreadyExistsFault = InvalidParameterValueException;

export type ReservedNodeAlreadyExistsFault =
  typeof ReservedNodeAlreadyExistsFault.Type;

export const ResetParameterGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParameterGroupName: Schema_String,
    AllParameters: optionalKey(Schema_Boolean.annotate({ default: false })),
    ParameterNames: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type ResetParameterGroupRequest = typeof ResetParameterGroupRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagNotFoundFault = InvalidParameterValueException;

export type TagNotFoundFault = typeof TagNotFoundFault.Type;

export const InvalidNodeStateFault = InvalidParameterValueException;

export type InvalidNodeStateFault = typeof InvalidNodeStateFault.Type;

export const NoOperationFault = InvalidParameterValueException;

export type NoOperationFault = typeof NoOperationFault.Type;

export const UpdateSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetGroupName: Schema_String,
    Description: optionalKey(Schema_String),
    SubnetIds: optionalKey(Schema_Array(Schema_String)),
  }),
);

export type UpdateSubnetGroupRequest = typeof UpdateSubnetGroupRequest.Type;

export const SubnetInUse = InvalidParameterValueException;

export type SubnetInUse = typeof SubnetInUse.Type;

export const ServiceUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ServiceUpdateNameToApply: optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceUpdateRequest" }),
);

export type ServiceUpdateRequest = typeof ServiceUpdateRequest.Type;

export const UnprocessedCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: optionalKey(Schema_String),
    ErrorType: optionalKey(Schema_String),
    ErrorMessage: optionalKey(Schema_String),
  }).annotate({ identifier: "UnprocessedCluster" }),
);

export type UnprocessedCluster = typeof UnprocessedCluster.Type;

export const TargetBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "TargetBucket" }),
  ),
);

export type TargetBucket = typeof TargetBucket.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinCodePoints(0),
    isMaxCodePoints(2048).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_2.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const ACLName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    isMinLength(1),
    schemaPattern_2.annotate({ identifier: "ACLName" }),
  ),
);

export type ACLName = typeof ACLName.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6"), Literal("dual_stack")]).annotate({
    identifier: "NetworkType",
  }),
);

export type NetworkType = typeof NetworkType.Type;

export const IpDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ipv4"), Literal("ipv6")]).annotate({
    identifier: "IpDiscovery",
  }),
);

export type IpDiscovery = typeof IpDiscovery.Type;

export const ParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Family: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterGroup" }),
);

export type ParameterGroup = typeof ParameterGroup.Type;

export const AccessString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "AccessString" })),
);

export type AccessString = typeof AccessString.Type;

export const EngineVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    EnginePatchVersion: optionalKey(Schema_String),
    ParameterGroupFamily: optionalKey(Schema_String),
  }).annotate({ identifier: "EngineVersionInfo" }),
);

export type EngineVersionInfo = typeof EngineVersionInfo.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("node"),
    Literal("parameter-group"),
    Literal("subnet-group"),
    Literal("cluster"),
    Literal("user"),
    Literal("acl"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const MultiRegionParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Family: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "MultiRegionParameterGroup" }),
);

export type MultiRegionParameterGroup = typeof MultiRegionParameterGroup.Type;

export const MultiRegionParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    Source: optionalKey(Schema_String),
    DataType: optionalKey(Schema_String),
    AllowedValues: optionalKey(Schema_String),
    MinimumEngineVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "MultiRegionParameter" }),
);

export type MultiRegionParameter = typeof MultiRegionParameter.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Value: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    DataType: optionalKey(Schema_String),
    AllowedValues: optionalKey(Schema_String),
    MinimumEngineVersion: optionalKey(Schema_String),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = typeof Parameter.Type;

export const ServiceUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("available"),
    Literal("in-progress"),
    Literal("complete"),
    Literal("scheduled"),
  ]).annotate({ identifier: "ServiceUpdateStatus" }),
);

export type ServiceUpdateStatus = typeof ServiceUpdateStatus.Type;

export const ReplicaConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ReplicaCount: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
      ),
    }).annotate({ identifier: "ReplicaConfigurationRequest" }),
);

export type ReplicaConfigurationRequest =
  typeof ReplicaConfigurationRequest.Type;

export const ShardConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ShardCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "ShardConfigurationRequest" }),
);

export type ShardConfigurationRequest = typeof ShardConfigurationRequest.Type;

export const UpdateStrategy = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("coordinated"), Literal("uncoordinated")]).annotate({
    identifier: "UpdateStrategy",
  }),
);

export type UpdateStrategy = typeof UpdateStrategy.Type;

export const ParameterNameValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ParameterName: optionalKey(Schema_String),
    ParameterValue: optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterNameValue" }),
);

export type ParameterNameValue = typeof ParameterNameValue.Type;

export const AZStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("singleaz"), Literal("multiaz")]).annotate({
    identifier: "AZStatus",
  }),
);

export type AZStatus = typeof AZStatus.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Address: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const SecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SecurityGroupId: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
  }).annotate({ identifier: "SecurityGroupMembership" }),
);

export type SecurityGroupMembership = typeof SecurityGroupMembership.Type;

export const DataTieringStatus = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("true"), Literal("false")]).annotate({
    identifier: "DataTieringStatus",
  }),
);

export type DataTieringStatus = typeof DataTieringStatus.Type;

export const RegionalCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: optionalKey(Schema_String),
    Region: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "RegionalCluster" }),
);

export type RegionalCluster = typeof RegionalCluster.Type;

export const InputAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("password"), Literal("iam")]).annotate({
    identifier: "InputAuthenticationType",
  }),
);

export type InputAuthenticationType = typeof InputAuthenticationType.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RecurringChargeAmount: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    RecurringChargeFrequency: optionalKey(Schema_String),
  }).annotate({ identifier: "RecurringCharge" }),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const ServiceUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Literal("security-update").annotate({ identifier: "ServiceUpdateType" }),
);

export type ServiceUpdateType = typeof ServiceUpdateType.Type;

export const FilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "FilterName" })),
);

export type FilterName = typeof FilterName.Type;

export const FilterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "FilterValue" })),
);

export type FilterValue = typeof FilterValue.Type;

export const AvailabilityZone = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("password"), Literal("no-password"), Literal("iam")]).annotate(
    { identifier: "AuthenticationType" },
  ),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const SlotMigration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProgressPercentage: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "SlotMigration" }),
);

export type SlotMigration = typeof SlotMigration.Type;

export const ShardConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Slots: optionalKey(Schema_String),
    ReplicaCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "ShardConfiguration" }),
);

export type ShardConfiguration = typeof ShardConfiguration.Type;

export const BatchUpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterNames: Schema_Array(Schema_String).check(
      isMinLength(0),
      isMaxLength(20),
    ),
    ServiceUpdate: optionalKey(ServiceUpdateRequest),
  }),
);

export type BatchUpdateClusterRequest = typeof BatchUpdateClusterRequest.Type;

export const CopySnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceSnapshotName: Schema_String,
    TargetSnapshotName: Schema_String,
    TargetBucket: optionalKey(TargetBucket),
    KmsKeyId: optionalKey(KmsKeyId),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CopySnapshotRequest = typeof CopySnapshotRequest.Type;

export const CreateMultiRegionClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiRegionClusterNameSuffix: Schema_String,
      Description: optionalKey(Schema_String),
      Engine: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      NodeType: Schema_String,
      MultiRegionParameterGroupName: optionalKey(Schema_String),
      NumShards: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      TLSEnabled: optionalKey(Schema_Boolean),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateMultiRegionClusterRequest =
  typeof CreateMultiRegionClusterRequest.Type;

export const CreateParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterGroupName: Schema_String,
      Family: Schema_String,
      Description: optionalKey(Schema_String),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
);

export type CreateParameterGroupRequest =
  typeof CreateParameterGroupRequest.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: Schema_String,
    SnapshotName: Schema_String,
    KmsKeyId: optionalKey(Schema_String),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const CreateSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetGroupName: Schema_String,
    Description: optionalKey(Schema_String),
    SubnetIds: Schema_Array(Schema_String),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateSubnetGroupRequest = typeof CreateSubnetGroupRequest.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TagList: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const PurchaseReservedNodesOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedNodesOfferingId: Schema_String,
      ReservationId: optionalKey(Schema_String),
      NodeCount: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      Tags: optionalKey(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    }),
  );

export type PurchaseReservedNodesOfferingRequest =
  typeof PurchaseReservedNodesOfferingRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TagResourceResponse = ListTagsResponse;

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceResponse = ListTagsResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const CreateACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACLName: Schema_String,
    UserNames: optionalKey(Schema_Array(UserName).check(isMinLength(1))),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateACLRequest = typeof CreateACLRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserName,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const UpdateACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACLName: Schema_String,
    UserNamesToAdd: optionalKey(Schema_Array(UserName).check(isMinLength(1))),
    UserNamesToRemove: optionalKey(
      Schema_Array(UserName).check(isMinLength(1)),
    ),
  }),
);

export type UpdateACLRequest = typeof UpdateACLRequest.Type;

export const ACLPendingChanges = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserNamesToRemove: optionalKey(Schema_Array(UserName)),
    UserNamesToAdd: optionalKey(Schema_Array(UserName)),
  }).annotate({ identifier: "ACLPendingChanges" }),
);

export type ACLPendingChanges = typeof ACLPendingChanges.Type;

export const ACLsUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACLToApply: optionalKey(ACLName),
  }).annotate({ identifier: "ACLsUpdateStatus" }),
);

export type ACLsUpdateStatus = typeof ACLsUpdateStatus.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: Schema_String,
    NodeType: Schema_String,
    MultiRegionClusterName: optionalKey(Schema_String),
    ParameterGroupName: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    NumShards: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NumReplicasPerShard: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    SubnetGroupName: optionalKey(Schema_String),
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    MaintenanceWindow: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    SnsTopicArn: optionalKey(Schema_String),
    TLSEnabled: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    SnapshotArns: optionalKey(Schema_Array(Schema_String)),
    SnapshotName: optionalKey(Schema_String),
    SnapshotRetentionLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
    SnapshotWindow: optionalKey(Schema_String),
    ACLName: ACLName,
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    DataTiering: optionalKey(Schema_Boolean),
    NetworkType: optionalKey(NetworkType),
    IpDiscovery: optionalKey(IpDiscovery),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const CreateParameterGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterGroup: optionalKey(ParameterGroup),
    }),
);

export type CreateParameterGroupResponse =
  typeof CreateParameterGroupResponse.Type;

export const DeleteParameterGroupResponse = CreateParameterGroupResponse;

export type DeleteParameterGroupResponse =
  typeof DeleteParameterGroupResponse.Type;

export const DescribeParameterGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ParameterGroups: optionalKey(Schema_Array(ParameterGroup)),
    }),
);

export type DescribeParameterGroupsResponse =
  typeof DescribeParameterGroupsResponse.Type;

export const ResetParameterGroupResponse = CreateParameterGroupResponse;

export type ResetParameterGroupResponse =
  typeof ResetParameterGroupResponse.Type;

export const UpdateParameterGroupResponse = CreateParameterGroupResponse;

export type UpdateParameterGroupResponse =
  typeof UpdateParameterGroupResponse.Type;

export const DescribeEngineVersionsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      EngineVersions: optionalKey(Schema_Array(EngineVersionInfo)),
    }),
);

export type DescribeEngineVersionsResponse =
  typeof DescribeEngineVersionsResponse.Type;

export const DescribeEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceName: optionalKey(Schema_String),
    SourceType: optionalKey(SourceType),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EndTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeEventsRequest = typeof DescribeEventsRequest.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceName: optionalKey(Schema_String),
    SourceType: optionalKey(SourceType),
    Message: optionalKey(Schema_String),
    Date: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const DescribeMultiRegionParameterGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MultiRegionParameterGroups: optionalKey(
        Schema_Array(MultiRegionParameterGroup),
      ),
    }),
  );

export type DescribeMultiRegionParameterGroupsResponse =
  typeof DescribeMultiRegionParameterGroupsResponse.Type;

export const DescribeMultiRegionParametersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MultiRegionParameters: optionalKey(Schema_Array(MultiRegionParameter)),
    }),
  );

export type DescribeMultiRegionParametersResponse =
  typeof DescribeMultiRegionParametersResponse.Type;

export const DescribeParametersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    Parameters: optionalKey(Schema_Array(Parameter)),
  }),
);

export type DescribeParametersResponse = typeof DescribeParametersResponse.Type;

export const DescribeServiceUpdatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServiceUpdateName: optionalKey(Schema_String),
      ClusterNames: optionalKey(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(20)),
      ),
      Status: optionalKey(
        Schema_Array(ServiceUpdateStatus).check(isMinLength(0), isMaxLength(4)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(isInt()),
      ),
      NextToken: optionalKey(Schema_String),
    }),
);

export type DescribeServiceUpdatesRequest =
  typeof DescribeServiceUpdatesRequest.Type;

export const PendingModifiedServiceUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ServiceUpdateName: optionalKey(Schema_String),
      Status: optionalKey(ServiceUpdateStatus),
    }).annotate({ identifier: "PendingModifiedServiceUpdate" }),
);

export type PendingModifiedServiceUpdate =
  typeof PendingModifiedServiceUpdate.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: Schema_String,
    Description: optionalKey(Schema_String),
    SecurityGroupIds: optionalKey(Schema_Array(Schema_String)),
    MaintenanceWindow: optionalKey(Schema_String),
    SnsTopicArn: optionalKey(Schema_String),
    SnsTopicStatus: optionalKey(Schema_String),
    ParameterGroupName: optionalKey(Schema_String),
    SnapshotWindow: optionalKey(Schema_String),
    SnapshotRetentionLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NodeType: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    ReplicaConfiguration: optionalKey(ReplicaConfigurationRequest),
    ShardConfiguration: optionalKey(ShardConfigurationRequest),
    ACLName: optionalKey(ACLName),
    IpDiscovery: optionalKey(IpDiscovery),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const UpdateMultiRegionClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiRegionClusterName: Schema_String,
      NodeType: optionalKey(Schema_String),
      Description: optionalKey(Schema_String),
      EngineVersion: optionalKey(Schema_String),
      ShardConfiguration: optionalKey(ShardConfigurationRequest),
      MultiRegionParameterGroupName: optionalKey(Schema_String),
      UpdateStrategy: optionalKey(UpdateStrategy),
    }),
);

export type UpdateMultiRegionClusterRequest =
  typeof UpdateMultiRegionClusterRequest.Type;

export const UpdateParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ParameterGroupName: Schema_String,
      ParameterNameValues: Schema_Array(ParameterNameValue),
    }),
);

export type UpdateParameterGroupRequest =
  typeof UpdateParameterGroupRequest.Type;

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    AvailabilityZone: optionalKey(Schema_String),
    CreateTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Endpoint: optionalKey(Endpoint),
  }).annotate({ identifier: "Node" }),
);

export type Node = typeof Node.Type;

export const MultiRegionCluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiRegionClusterName: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    NodeType: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    NumberOfShards: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Clusters: optionalKey(Schema_Array(RegionalCluster)),
    MultiRegionParameterGroupName: optionalKey(Schema_String),
    TLSEnabled: optionalKey(Schema_Boolean),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "MultiRegionCluster" }),
);

export type MultiRegionCluster = typeof MultiRegionCluster.Type;

export const AuthenticationMode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(InputAuthenticationType),
    Passwords: optionalKey(Schema_Array(Schema_String).check(isMinLength(1))),
  }).annotate({ identifier: "AuthenticationMode" }),
);

export type AuthenticationMode = typeof AuthenticationMode.Type;

export const ReservedNode = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservationId: optionalKey(Schema_String),
    ReservedNodesOfferingId: optionalKey(Schema_String),
    NodeType: optionalKey(Schema_String),
    StartTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    FixedPrice: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NodeCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    OfferingType: optionalKey(Schema_String),
    State: optionalKey(Schema_String),
    RecurringCharges: optionalKey(Schema_Array(RecurringCharge)),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "ReservedNode" }),
);

export type ReservedNode = typeof ReservedNode.Type;

export const ReservedNodesOffering = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReservedNodesOfferingId: optionalKey(Schema_String),
    NodeType: optionalKey(Schema_String),
    Duration: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    FixedPrice: optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    OfferingType: optionalKey(Schema_String),
    RecurringCharges: optionalKey(Schema_Array(RecurringCharge)),
  }).annotate({ identifier: "ReservedNodesOffering" }),
);

export type ReservedNodesOffering = typeof ReservedNodesOffering.Type;

export const ServiceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ClusterName: optionalKey(Schema_String),
    ServiceUpdateName: optionalKey(Schema_String),
    ReleaseDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: optionalKey(Schema_String),
    Status: optionalKey(ServiceUpdateStatus),
    Type: optionalKey(ServiceUpdateType),
    Engine: optionalKey(Schema_String),
    NodesUpdated: optionalKey(Schema_String),
    AutoUpdateStartDate: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ServiceUpdate" }),
);

export type ServiceUpdate = typeof ServiceUpdate.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: FilterName,
    Values: Schema_Array(FilterValue).check(isMinLength(1)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Identifier: optionalKey(Schema_String),
    AvailabilityZone: optionalKey(AvailabilityZone),
    SupportedNetworkTypes: optionalKey(Schema_Array(NetworkType)),
  }).annotate({ identifier: "Subnet" }),
);

export type Subnet = typeof Subnet.Type;

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(AuthenticationType),
    PasswordCount: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "Authentication" }),
);

export type Authentication = typeof Authentication.Type;

export const ReshardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SlotMigration: optionalKey(SlotMigration),
  }).annotate({ identifier: "ReshardingStatus" }),
);

export type ReshardingStatus = typeof ReshardingStatus.Type;

export const ShardDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Configuration: optionalKey(ShardConfiguration),
    Size: optionalKey(Schema_String),
    SnapshotCreationTime: optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ShardDetail" }),
);

export type ShardDetail = typeof ShardDetail.Type;

export const ACL = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    UserNames: optionalKey(Schema_Array(UserName)),
    MinimumEngineVersion: optionalKey(Schema_String),
    PendingChanges: optionalKey(ACLPendingChanges),
    Clusters: optionalKey(Schema_Array(Schema_String)),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "ACL" }),
);

export type ACL = typeof ACL.Type;

export const DescribeEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    Events: optionalKey(Schema_Array(Event)),
  }),
);

export type DescribeEventsResponse = typeof DescribeEventsResponse.Type;

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    Slots: optionalKey(Schema_String),
    Nodes: optionalKey(Schema_Array(Node)),
    NumberOfNodes: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
  }).annotate({ identifier: "Shard" }),
);

export type Shard = typeof Shard.Type;

export const CreateMultiRegionClusterResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MultiRegionCluster: optionalKey(MultiRegionCluster),
    }),
  );

export type CreateMultiRegionClusterResponse =
  typeof CreateMultiRegionClusterResponse.Type;

export const DeleteMultiRegionClusterResponse =
  CreateMultiRegionClusterResponse;

export type DeleteMultiRegionClusterResponse =
  typeof DeleteMultiRegionClusterResponse.Type;

export const DescribeMultiRegionClustersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      MultiRegionClusters: optionalKey(Schema_Array(MultiRegionCluster)),
    }),
  );

export type DescribeMultiRegionClustersResponse =
  typeof DescribeMultiRegionClustersResponse.Type;

export const UpdateMultiRegionClusterResponse =
  CreateMultiRegionClusterResponse;

export type UpdateMultiRegionClusterResponse =
  typeof UpdateMultiRegionClusterResponse.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserName,
    AuthenticationMode: AuthenticationMode,
    AccessString: AccessString,
    Tags: optionalKey(
      Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
    ),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: UserName,
    AuthenticationMode: optionalKey(AuthenticationMode),
    AccessString: optionalKey(AccessString),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const DescribeReservedNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ReservedNodes: optionalKey(Schema_Array(ReservedNode)),
    }),
);

export type DescribeReservedNodesResponse =
  typeof DescribeReservedNodesResponse.Type;

export const PurchaseReservedNodesOfferingResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ReservedNode: optionalKey(ReservedNode),
    }),
  );

export type PurchaseReservedNodesOfferingResponse =
  typeof PurchaseReservedNodesOfferingResponse.Type;

export const DescribeReservedNodesOfferingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ReservedNodesOfferings: optionalKey(Schema_Array(ReservedNodesOffering)),
    }),
  );

export type DescribeReservedNodesOfferingsResponse =
  typeof DescribeReservedNodesOfferingsResponse.Type;

export const DescribeServiceUpdatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      ServiceUpdates: optionalKey(Schema_Array(ServiceUpdate)),
    }),
);

export type DescribeServiceUpdatesResponse =
  typeof DescribeServiceUpdatesResponse.Type;

export const DescribeUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    UserName: optionalKey(UserName),
    Filters: optionalKey(Schema_Array(Filter)),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeUsersRequest = typeof DescribeUsersRequest.Type;

export const SubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    VpcId: optionalKey(Schema_String),
    Subnets: optionalKey(Schema_Array(Subnet)),
    ARN: optionalKey(Schema_String),
    SupportedNetworkTypes: optionalKey(Schema_Array(NetworkType)),
  }).annotate({ identifier: "SubnetGroup" }),
);

export type SubnetGroup = typeof SubnetGroup.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    AccessString: optionalKey(Schema_String),
    ACLNames: optionalKey(Schema_Array(ACLName)),
    MinimumEngineVersion: optionalKey(Schema_String),
    Authentication: optionalKey(Authentication),
    ARN: optionalKey(Schema_String),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const ClusterPendingUpdates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Resharding: optionalKey(ReshardingStatus),
    ACLs: optionalKey(ACLsUpdateStatus),
    ServiceUpdates: optionalKey(Schema_Array(PendingModifiedServiceUpdate)),
  }).annotate({ identifier: "ClusterPendingUpdates" }),
);

export type ClusterPendingUpdates = typeof ClusterPendingUpdates.Type;

export const ClusterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    NodeType: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    MaintenanceWindow: optionalKey(Schema_String),
    TopicArn: optionalKey(Schema_String),
    Port: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    ParameterGroupName: optionalKey(Schema_String),
    SubnetGroupName: optionalKey(Schema_String),
    VpcId: optionalKey(Schema_String),
    SnapshotRetentionLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    SnapshotWindow: optionalKey(Schema_String),
    NumShards: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Shards: optionalKey(Schema_Array(ShardDetail)),
    MultiRegionParameterGroupName: optionalKey(Schema_String),
    MultiRegionClusterName: optionalKey(Schema_String),
  }).annotate({ identifier: "ClusterConfiguration" }),
);

export type ClusterConfiguration = typeof ClusterConfiguration.Type;

export const CreateACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACL: optionalKey(ACL),
  }),
);

export type CreateACLResponse = typeof CreateACLResponse.Type;

export const DeleteACLResponse = CreateACLResponse;

export type DeleteACLResponse = typeof DeleteACLResponse.Type;

export const DescribeACLsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ACLs: optionalKey(Schema_Array(ACL)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeACLsResponse = typeof DescribeACLsResponse.Type;

export const UpdateACLResponse = CreateACLResponse;

export type UpdateACLResponse = typeof UpdateACLResponse.Type;

export const CreateSubnetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetGroup: optionalKey(SubnetGroup),
  }),
);

export type CreateSubnetGroupResponse = typeof CreateSubnetGroupResponse.Type;

export const DeleteSubnetGroupResponse = CreateSubnetGroupResponse;

export type DeleteSubnetGroupResponse = typeof DeleteSubnetGroupResponse.Type;

export const DescribeSubnetGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(Schema_String),
      SubnetGroups: optionalKey(Schema_Array(SubnetGroup)),
    }),
);

export type DescribeSubnetGroupsResponse =
  typeof DescribeSubnetGroupsResponse.Type;

export const UpdateSubnetGroupResponse = CreateSubnetGroupResponse;

export type UpdateSubnetGroupResponse = typeof UpdateSubnetGroupResponse.Type;

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    User: optionalKey(User),
  }),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const DeleteUserResponse = CreateUserResponse;

export type DeleteUserResponse = typeof DeleteUserResponse.Type;

export const DescribeUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Users: optionalKey(Schema_Array(User)),
    NextToken: optionalKey(Schema_String),
  }),
);

export type DescribeUsersResponse = typeof DescribeUsersResponse.Type;

export const UpdateUserResponse = CreateUserResponse;

export type UpdateUserResponse = typeof UpdateUserResponse.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Description: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    PendingUpdates: optionalKey(ClusterPendingUpdates),
    MultiRegionClusterName: optionalKey(Schema_String),
    NumberOfShards: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    Shards: optionalKey(Schema_Array(Shard)),
    AvailabilityMode: optionalKey(AZStatus),
    ClusterEndpoint: optionalKey(Endpoint),
    NodeType: optionalKey(Schema_String),
    Engine: optionalKey(Schema_String),
    EngineVersion: optionalKey(Schema_String),
    EnginePatchVersion: optionalKey(Schema_String),
    ParameterGroupName: optionalKey(Schema_String),
    ParameterGroupStatus: optionalKey(Schema_String),
    SecurityGroups: optionalKey(Schema_Array(SecurityGroupMembership)),
    SubnetGroupName: optionalKey(Schema_String),
    TLSEnabled: optionalKey(Schema_Boolean),
    KmsKeyId: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
    SnsTopicArn: optionalKey(Schema_String),
    SnsTopicStatus: optionalKey(Schema_String),
    SnapshotRetentionLimit: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(isInt()),
    ),
    MaintenanceWindow: optionalKey(Schema_String),
    SnapshotWindow: optionalKey(Schema_String),
    ACLName: optionalKey(ACLName),
    AutoMinorVersionUpgrade: optionalKey(Schema_Boolean),
    DataTiering: optionalKey(DataTieringStatus),
    NetworkType: optionalKey(NetworkType),
    IpDiscovery: optionalKey(IpDiscovery),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(Schema_String),
    Status: optionalKey(Schema_String),
    Source: optionalKey(Schema_String),
    KmsKeyId: optionalKey(Schema_String),
    ARN: optionalKey(Schema_String),
    ClusterConfiguration: optionalKey(ClusterConfiguration),
    DataTiering: optionalKey(DataTieringStatus),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = typeof Snapshot.Type;

export const BatchUpdateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProcessedClusters: optionalKey(Schema_Array(Cluster)),
    UnprocessedClusters: optionalKey(Schema_Array(UnprocessedCluster)),
  }),
);

export type BatchUpdateClusterResponse = typeof BatchUpdateClusterResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Cluster: optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    Clusters: optionalKey(Schema_Array(Cluster)),
  }),
);

export type DescribeClustersResponse = typeof DescribeClustersResponse.Type;

export const FailoverShardResponse = CreateClusterResponse;

export type FailoverShardResponse = typeof FailoverShardResponse.Type;

export const UpdateClusterResponse = CreateClusterResponse;

export type UpdateClusterResponse = typeof UpdateClusterResponse.Type;

export const CopySnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Snapshot: optionalKey(Snapshot),
  }),
);

export type CopySnapshotResponse = typeof CopySnapshotResponse.Type;

export const CreateSnapshotResponse = CopySnapshotResponse;

export type CreateSnapshotResponse = typeof CreateSnapshotResponse.Type;

export const DeleteSnapshotResponse = CopySnapshotResponse;

export type DeleteSnapshotResponse = typeof DeleteSnapshotResponse.Type;

export const DescribeSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NextToken: optionalKey(Schema_String),
    Snapshots: optionalKey(Schema_Array(Snapshot)),
  }),
);

export type DescribeSnapshotsResponse = typeof DescribeSnapshotsResponse.Type;
