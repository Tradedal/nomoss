// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isInt as Schema_isInt,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][a-zA-Z0-9\\-]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

export const InvalidParameterValueException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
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
  Schema_Struct({
    ACLName: Schema_String,
  }),
);

export type DeleteACLRequest = typeof DeleteACLRequest.Type;

export const DeleteClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    MultiRegionClusterName: Schema_optionalKey(Schema_String),
    FinalSnapshotName: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteClusterRequest = typeof DeleteClusterRequest.Type;

export const DeleteMultiRegionClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MultiRegionClusterName: Schema_String,
    }),
);

export type DeleteMultiRegionClusterRequest =
  typeof DeleteMultiRegionClusterRequest.Type;

export const DeleteParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupName: Schema_String,
    }),
);

export type DeleteParameterGroupRequest =
  typeof DeleteParameterGroupRequest.Type;

export const DeleteSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SnapshotName: Schema_String,
  }),
);

export type DeleteSnapshotRequest = typeof DeleteSnapshotRequest.Type;

export const DeleteSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroupName: Schema_String,
  }),
);

export type DeleteSubnetGroupRequest = typeof DeleteSubnetGroupRequest.Type;

export const SubnetGroupInUseFault = InvalidParameterValueException;

export type SubnetGroupInUseFault = typeof SubnetGroupInUseFault.Type;

export const InvalidUserStateFault = InvalidParameterValueException;

export type InvalidUserStateFault = typeof InvalidUserStateFault.Type;

export const DescribeACLsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ACLName: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeACLsRequest = typeof DescribeACLsRequest.Type;

export const DescribeClustersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
    ShowShardDetails: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeClustersRequest = typeof DescribeClustersRequest.Type;

export const DescribeEngineVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      ParameterGroupFamily: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      DefaultOnly: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }),
);

export type DescribeEngineVersionsRequest =
  typeof DescribeEngineVersionsRequest.Type;

export const DescribeMultiRegionClustersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MultiRegionClusterName: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
      ShowClusterDetails: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type DescribeMultiRegionClustersRequest =
  typeof DescribeMultiRegionClustersRequest.Type;

export const DescribeMultiRegionParameterGroupsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MultiRegionParameterGroupName: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeMultiRegionParameterGroupsRequest =
  typeof DescribeMultiRegionParameterGroupsRequest.Type;

export const DescribeMultiRegionParametersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MultiRegionParameterGroupName: Schema_String,
      Source: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeMultiRegionParametersRequest =
  typeof DescribeMultiRegionParametersRequest.Type;

export const DescribeParameterGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupName: Schema_optionalKey(Schema_String),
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
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeParametersRequest = typeof DescribeParametersRequest.Type;

export const DescribeReservedNodesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReservationId: Schema_optionalKey(Schema_String),
      ReservedNodesOfferingId: Schema_optionalKey(Schema_String),
      NodeType: Schema_optionalKey(Schema_String),
      Duration: Schema_optionalKey(Schema_String),
      OfferingType: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeReservedNodesRequest =
  typeof DescribeReservedNodesRequest.Type;

export const ReservedNodeNotFoundFault = InvalidParameterValueException;

export type ReservedNodeNotFoundFault = typeof ReservedNodeNotFoundFault.Type;

export const DescribeReservedNodesOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedNodesOfferingId: Schema_optionalKey(Schema_String),
      NodeType: Schema_optionalKey(Schema_String),
      Duration: Schema_optionalKey(Schema_String),
      OfferingType: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribeReservedNodesOfferingsRequest =
  typeof DescribeReservedNodesOfferingsRequest.Type;

export const ReservedNodesOfferingNotFoundFault =
  InvalidParameterValueException;

export type ReservedNodesOfferingNotFoundFault =
  typeof ReservedNodesOfferingNotFoundFault.Type;

export const DescribeSnapshotsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_optionalKey(Schema_String),
    SnapshotName: Schema_optionalKey(Schema_String),
    Source: Schema_optionalKey(Schema_String),
    NextToken: Schema_optionalKey(Schema_String),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ShowDetail: Schema_optionalKey(Schema_Boolean),
  }),
);

export type DescribeSnapshotsRequest = typeof DescribeSnapshotsRequest.Type;

export const DescribeSubnetGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SubnetGroupName: Schema_optionalKey(Schema_String),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeSubnetGroupsRequest =
  typeof DescribeSubnetGroupsRequest.Type;

export const FailoverShardRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    Schema_Struct({
      ScaleUpNodeTypes: Schema_optionalKey(Schema_Array(Schema_String)),
      ScaleDownNodeTypes: Schema_optionalKey(Schema_Array(Schema_String)),
    }),
  );

export type ListAllowedMultiRegionClusterUpdatesResponse =
  typeof ListAllowedMultiRegionClusterUpdatesResponse.Type;

export const ListAllowedNodeTypeUpdatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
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
  Schema_Struct({
    ParameterGroupName: Schema_String,
    AllParameters: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    ParameterNames: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type ResetParameterGroupRequest = typeof ResetParameterGroupRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    SubnetGroupName: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    SubnetIds: Schema_optionalKey(Schema_Array(Schema_String)),
  }),
);

export type UpdateSubnetGroupRequest = typeof UpdateSubnetGroupRequest.Type;

export const SubnetInUse = InvalidParameterValueException;

export type SubnetInUse = typeof SubnetInUse.Type;

export const ServiceUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ServiceUpdateNameToApply: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ServiceUpdateRequest" }),
);

export type ServiceUpdateRequest = typeof ServiceUpdateRequest.Type;

export const UnprocessedCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_optionalKey(Schema_String),
    ErrorType: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UnprocessedCluster" }),
);

export type UnprocessedCluster = typeof UnprocessedCluster.Type;

export const TargetBucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255),
    schemaPattern.annotate({ identifier: "TargetBucket" }),
  ),
);

export type TargetBucket = typeof TargetBucket.Type;

export const KmsKeyId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "KmsKeyId" }),
  ),
);

export type KmsKeyId = typeof KmsKeyId.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const UserName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern_2.annotate({ identifier: "UserName" }),
  ),
);

export type UserName = typeof UserName.Type;

export const ACLName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    schemaPattern_2.annotate({ identifier: "ACLName" }),
  ),
);

export type ACLName = typeof ACLName.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ipv4"),
    Schema_Literal("ipv6"),
    Schema_Literal("dual_stack"),
  ]).annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const IpDiscovery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ipv4"), Schema_Literal("ipv6")]).annotate({
    identifier: "IpDiscovery",
  }),
);

export type IpDiscovery = typeof IpDiscovery.Type;

export const ParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Family: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterGroup" }),
);

export type ParameterGroup = typeof ParameterGroup.Type;

export const AccessString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(schemaPattern_3.annotate({ identifier: "AccessString" })),
);

export type AccessString = typeof AccessString.Type;

export const EngineVersionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    EnginePatchVersion: Schema_optionalKey(Schema_String),
    ParameterGroupFamily: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EngineVersionInfo" }),
);

export type EngineVersionInfo = typeof EngineVersionInfo.Type;

export const SourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("node"),
    Schema_Literal("parameter-group"),
    Schema_Literal("subnet-group"),
    Schema_Literal("cluster"),
    Schema_Literal("user"),
    Schema_Literal("acl"),
  ]).annotate({ identifier: "SourceType" }),
);

export type SourceType = typeof SourceType.Type;

export const MultiRegionParameterGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Family: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MultiRegionParameterGroup" }),
);

export type MultiRegionParameterGroup = typeof MultiRegionParameterGroup.Type;

export const MultiRegionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Source: Schema_optionalKey(Schema_String),
    DataType: Schema_optionalKey(Schema_String),
    AllowedValues: Schema_optionalKey(Schema_String),
    MinimumEngineVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MultiRegionParameter" }),
);

export type MultiRegionParameter = typeof MultiRegionParameter.Type;

export const Parameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    DataType: Schema_optionalKey(Schema_String),
    AllowedValues: Schema_optionalKey(Schema_String),
    MinimumEngineVersion: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Parameter" }),
);

export type Parameter = typeof Parameter.Type;

export const ServiceUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("available"),
    Schema_Literal("in-progress"),
    Schema_Literal("complete"),
    Schema_Literal("scheduled"),
  ]).annotate({ identifier: "ServiceUpdateStatus" }),
);

export type ServiceUpdateStatus = typeof ServiceUpdateStatus.Type;

export const ReplicaConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ReplicaCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
        ),
      ),
    }).annotate({ identifier: "ReplicaConfigurationRequest" }),
);

export type ReplicaConfigurationRequest =
  typeof ReplicaConfigurationRequest.Type;

export const ShardConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ShardCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "ShardConfigurationRequest" }),
);

export type ShardConfigurationRequest = typeof ShardConfigurationRequest.Type;

export const UpdateStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("coordinated"),
    Schema_Literal("uncoordinated"),
  ]).annotate({ identifier: "UpdateStrategy" }),
);

export type UpdateStrategy = typeof UpdateStrategy.Type;

export const ParameterNameValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ParameterName: Schema_optionalKey(Schema_String),
    ParameterValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ParameterNameValue" }),
);

export type ParameterNameValue = typeof ParameterNameValue.Type;

export const AZStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("singleaz"),
    Schema_Literal("multiaz"),
  ]).annotate({ identifier: "AZStatus" }),
);

export type AZStatus = typeof AZStatus.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Address: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const SecurityGroupMembership = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecurityGroupId: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SecurityGroupMembership" }),
);

export type SecurityGroupMembership = typeof SecurityGroupMembership.Type;

export const DataTieringStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("true"), Schema_Literal("false")]).annotate({
    identifier: "DataTieringStatus",
  }),
);

export type DataTieringStatus = typeof DataTieringStatus.Type;

export const RegionalCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_optionalKey(Schema_String),
    Region: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RegionalCluster" }),
);

export type RegionalCluster = typeof RegionalCluster.Type;

export const InputAuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("password"), Schema_Literal("iam")]).annotate({
    identifier: "InputAuthenticationType",
  }),
);

export type InputAuthenticationType = typeof InputAuthenticationType.Type;

export const RecurringCharge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecurringChargeAmount: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    RecurringChargeFrequency: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RecurringCharge" }),
);

export type RecurringCharge = typeof RecurringCharge.Type;

export const ServiceUpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("security-update").annotate({
    identifier: "ServiceUpdateType",
  }),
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
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type AvailabilityZone = typeof AvailabilityZone.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("password"),
    Schema_Literal("no-password"),
    Schema_Literal("iam"),
  ]).annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const SlotMigration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProgressPercentage: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
  }).annotate({ identifier: "SlotMigration" }),
);

export type SlotMigration = typeof SlotMigration.Type;

export const ShardConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Slots: Schema_optionalKey(Schema_String),
    ReplicaCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "ShardConfiguration" }),
);

export type ShardConfiguration = typeof ShardConfiguration.Type;

export const BatchUpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterNames: Schema_Array(Schema_String).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(20),
    ),
    ServiceUpdate: Schema_optionalKey(ServiceUpdateRequest),
  }),
);

export type BatchUpdateClusterRequest = typeof BatchUpdateClusterRequest.Type;

export const CopySnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceSnapshotName: Schema_String,
    TargetSnapshotName: Schema_String,
    TargetBucket: Schema_optionalKey(TargetBucket),
    KmsKeyId: Schema_optionalKey(KmsKeyId),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CopySnapshotRequest = typeof CopySnapshotRequest.Type;

export const CreateMultiRegionClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MultiRegionClusterNameSuffix: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      Engine: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      NodeType: Schema_String,
      MultiRegionParameterGroupName: Schema_optionalKey(Schema_String),
      NumShards: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      TLSEnabled: Schema_optionalKey(Schema_Boolean),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateMultiRegionClusterRequest =
  typeof CreateMultiRegionClusterRequest.Type;

export const CreateParameterGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroupName: Schema_String,
      Family: Schema_String,
      Description: Schema_optionalKey(Schema_String),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
);

export type CreateParameterGroupRequest =
  typeof CreateParameterGroupRequest.Type;

export const CreateSnapshotRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    SnapshotName: Schema_String,
    KmsKeyId: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateSnapshotRequest = typeof CreateSnapshotRequest.Type;

export const CreateSubnetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroupName: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    SubnetIds: Schema_Array(Schema_String),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateSubnetGroupRequest = typeof CreateSubnetGroupRequest.Type;

export const ListTagsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagList: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type ListTagsResponse = typeof ListTagsResponse.Type;

export const PurchaseReservedNodesOfferingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedNodesOfferingId: Schema_String,
      ReservationId: Schema_optionalKey(Schema_String),
      NodeCount: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Tags: Schema_optionalKey(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    }),
  );

export type PurchaseReservedNodesOfferingRequest =
  typeof PurchaseReservedNodesOfferingRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const TagResourceResponse = ListTagsResponse;

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceResponse = ListTagsResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const CreateACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ACLName: Schema_String,
    UserNames: Schema_optionalKey(
      Schema_Array(UserName).check(Schema_isMinLength(1)),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateACLRequest = typeof CreateACLRequest.Type;

export const DeleteUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: UserName,
  }),
);

export type DeleteUserRequest = typeof DeleteUserRequest.Type;

export const UpdateACLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ACLName: Schema_String,
    UserNamesToAdd: Schema_optionalKey(
      Schema_Array(UserName).check(Schema_isMinLength(1)),
    ),
    UserNamesToRemove: Schema_optionalKey(
      Schema_Array(UserName).check(Schema_isMinLength(1)),
    ),
  }),
);

export type UpdateACLRequest = typeof UpdateACLRequest.Type;

export const ACLPendingChanges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserNamesToRemove: Schema_optionalKey(Schema_Array(UserName)),
    UserNamesToAdd: Schema_optionalKey(Schema_Array(UserName)),
  }).annotate({ identifier: "ACLPendingChanges" }),
);

export type ACLPendingChanges = typeof ACLPendingChanges.Type;

export const ACLsUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ACLToApply: Schema_optionalKey(ACLName),
  }).annotate({ identifier: "ACLsUpdateStatus" }),
);

export type ACLsUpdateStatus = typeof ACLsUpdateStatus.Type;

export const CreateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    NodeType: Schema_String,
    MultiRegionClusterName: Schema_optionalKey(Schema_String),
    ParameterGroupName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    NumShards: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumReplicasPerShard: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SubnetGroupName: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    MaintenanceWindow: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SnsTopicArn: Schema_optionalKey(Schema_String),
    TLSEnabled: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(Schema_String),
    SnapshotArns: Schema_optionalKey(Schema_Array(Schema_String)),
    SnapshotName: Schema_optionalKey(Schema_String),
    SnapshotRetentionLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
    SnapshotWindow: Schema_optionalKey(Schema_String),
    ACLName: ACLName,
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    DataTiering: Schema_optionalKey(Schema_Boolean),
    NetworkType: Schema_optionalKey(NetworkType),
    IpDiscovery: Schema_optionalKey(IpDiscovery),
  }),
);

export type CreateClusterRequest = typeof CreateClusterRequest.Type;

export const CreateParameterGroupResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ParameterGroup: Schema_optionalKey(ParameterGroup),
    }),
);

export type CreateParameterGroupResponse =
  typeof CreateParameterGroupResponse.Type;

export const DeleteParameterGroupResponse = CreateParameterGroupResponse;

export type DeleteParameterGroupResponse =
  typeof DeleteParameterGroupResponse.Type;

export const DescribeParameterGroupsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      ParameterGroups: Schema_optionalKey(Schema_Array(ParameterGroup)),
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
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      EngineVersions: Schema_optionalKey(Schema_Array(EngineVersionInfo)),
    }),
);

export type DescribeEngineVersionsResponse =
  typeof DescribeEngineVersionsResponse.Type;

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

export const DescribeMultiRegionParameterGroupsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      MultiRegionParameterGroups: Schema_optionalKey(
        Schema_Array(MultiRegionParameterGroup),
      ),
    }),
  );

export type DescribeMultiRegionParameterGroupsResponse =
  typeof DescribeMultiRegionParameterGroupsResponse.Type;

export const DescribeMultiRegionParametersResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      MultiRegionParameters: Schema_optionalKey(
        Schema_Array(MultiRegionParameter),
      ),
    }),
  );

export type DescribeMultiRegionParametersResponse =
  typeof DescribeMultiRegionParametersResponse.Type;

export const DescribeParametersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    Parameters: Schema_optionalKey(Schema_Array(Parameter)),
  }),
);

export type DescribeParametersResponse = typeof DescribeParametersResponse.Type;

export const DescribeServiceUpdatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceUpdateName: Schema_optionalKey(Schema_String),
      ClusterNames: Schema_optionalKey(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
      Status: Schema_optionalKey(
        Schema_Array(ServiceUpdateStatus).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
);

export type DescribeServiceUpdatesRequest =
  typeof DescribeServiceUpdatesRequest.Type;

export const PendingModifiedServiceUpdate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ServiceUpdateName: Schema_optionalKey(Schema_String),
      Status: Schema_optionalKey(ServiceUpdateStatus),
    }).annotate({ identifier: "PendingModifiedServiceUpdate" }),
);

export type PendingModifiedServiceUpdate =
  typeof PendingModifiedServiceUpdate.Type;

export const UpdateClusterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_String,
    Description: Schema_optionalKey(Schema_String),
    SecurityGroupIds: Schema_optionalKey(Schema_Array(Schema_String)),
    MaintenanceWindow: Schema_optionalKey(Schema_String),
    SnsTopicArn: Schema_optionalKey(Schema_String),
    SnsTopicStatus: Schema_optionalKey(Schema_String),
    ParameterGroupName: Schema_optionalKey(Schema_String),
    SnapshotWindow: Schema_optionalKey(Schema_String),
    SnapshotRetentionLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NodeType: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    ReplicaConfiguration: Schema_optionalKey(ReplicaConfigurationRequest),
    ShardConfiguration: Schema_optionalKey(ShardConfigurationRequest),
    ACLName: Schema_optionalKey(ACLName),
    IpDiscovery: Schema_optionalKey(IpDiscovery),
  }),
);

export type UpdateClusterRequest = typeof UpdateClusterRequest.Type;

export const UpdateMultiRegionClusterRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MultiRegionClusterName: Schema_String,
      NodeType: Schema_optionalKey(Schema_String),
      Description: Schema_optionalKey(Schema_String),
      EngineVersion: Schema_optionalKey(Schema_String),
      ShardConfiguration: Schema_optionalKey(ShardConfigurationRequest),
      MultiRegionParameterGroupName: Schema_optionalKey(Schema_String),
      UpdateStrategy: Schema_optionalKey(UpdateStrategy),
    }),
);

export type UpdateMultiRegionClusterRequest =
  typeof UpdateMultiRegionClusterRequest.Type;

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
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    AvailabilityZone: Schema_optionalKey(Schema_String),
    CreateTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Endpoint: Schema_optionalKey(Endpoint),
  }).annotate({ identifier: "Node" }),
);

export type Node = typeof Node.Type;

export const MultiRegionCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MultiRegionClusterName: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    NodeType: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    NumberOfShards: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Clusters: Schema_optionalKey(Schema_Array(RegionalCluster)),
    MultiRegionParameterGroupName: Schema_optionalKey(Schema_String),
    TLSEnabled: Schema_optionalKey(Schema_Boolean),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "MultiRegionCluster" }),
);

export type MultiRegionCluster = typeof MultiRegionCluster.Type;

export const AuthenticationMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(InputAuthenticationType),
    Passwords: Schema_optionalKey(
      Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    ),
  }).annotate({ identifier: "AuthenticationMode" }),
);

export type AuthenticationMode = typeof AuthenticationMode.Type;

export const ReservedNode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReservationId: Schema_optionalKey(Schema_String),
    ReservedNodesOfferingId: Schema_optionalKey(Schema_String),
    NodeType: Schema_optionalKey(Schema_String),
    StartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FixedPrice: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    NodeCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    OfferingType: Schema_optionalKey(Schema_String),
    State: Schema_optionalKey(Schema_String),
    RecurringCharges: Schema_optionalKey(Schema_Array(RecurringCharge)),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReservedNode" }),
);

export type ReservedNode = typeof ReservedNode.Type;

export const ReservedNodesOffering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReservedNodesOfferingId: Schema_optionalKey(Schema_String),
    NodeType: Schema_optionalKey(Schema_String),
    Duration: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FixedPrice: Schema_optionalKey(
      Schema_Number.annotate({ format: "double", default: 0 }).check(
        Schema_isFinite(),
      ),
    ),
    OfferingType: Schema_optionalKey(Schema_String),
    RecurringCharges: Schema_optionalKey(Schema_Array(RecurringCharge)),
  }).annotate({ identifier: "ReservedNodesOffering" }),
);

export type ReservedNodesOffering = typeof ReservedNodesOffering.Type;

export const ServiceUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ClusterName: Schema_optionalKey(Schema_String),
    ServiceUpdateName: Schema_optionalKey(Schema_String),
    ReleaseDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Description: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(ServiceUpdateStatus),
    Type: Schema_optionalKey(ServiceUpdateType),
    Engine: Schema_optionalKey(Schema_String),
    NodesUpdated: Schema_optionalKey(Schema_String),
    AutoUpdateStartDate: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ServiceUpdate" }),
);

export type ServiceUpdate = typeof ServiceUpdate.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: FilterName,
    Values: Schema_Array(FilterValue).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Subnet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_optionalKey(Schema_String),
    AvailabilityZone: Schema_optionalKey(AvailabilityZone),
    SupportedNetworkTypes: Schema_optionalKey(Schema_Array(NetworkType)),
  }).annotate({ identifier: "Subnet" }),
);

export type Subnet = typeof Subnet.Type;

export const Authentication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(AuthenticationType),
    PasswordCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Authentication" }),
);

export type Authentication = typeof Authentication.Type;

export const ReshardingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SlotMigration: Schema_optionalKey(SlotMigration),
  }).annotate({ identifier: "ReshardingStatus" }),
);

export type ReshardingStatus = typeof ReshardingStatus.Type;

export const ShardDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Configuration: Schema_optionalKey(ShardConfiguration),
    Size: Schema_optionalKey(Schema_String),
    SnapshotCreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ShardDetail" }),
);

export type ShardDetail = typeof ShardDetail.Type;

export const ACL = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    UserNames: Schema_optionalKey(Schema_Array(UserName)),
    MinimumEngineVersion: Schema_optionalKey(Schema_String),
    PendingChanges: Schema_optionalKey(ACLPendingChanges),
    Clusters: Schema_optionalKey(Schema_Array(Schema_String)),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ACL" }),
);

export type ACL = typeof ACL.Type;

export const DescribeEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    Events: Schema_optionalKey(Schema_Array(Event)),
  }),
);

export type DescribeEventsResponse = typeof DescribeEventsResponse.Type;

export const Shard = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    Slots: Schema_optionalKey(Schema_String),
    Nodes: Schema_optionalKey(Schema_Array(Node)),
    NumberOfNodes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Shard" }),
);

export type Shard = typeof Shard.Type;

export const CreateMultiRegionClusterResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MultiRegionCluster: Schema_optionalKey(MultiRegionCluster),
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
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      MultiRegionClusters: Schema_optionalKey(Schema_Array(MultiRegionCluster)),
    }),
  );

export type DescribeMultiRegionClustersResponse =
  typeof DescribeMultiRegionClustersResponse.Type;

export const UpdateMultiRegionClusterResponse =
  CreateMultiRegionClusterResponse;

export type UpdateMultiRegionClusterResponse =
  typeof UpdateMultiRegionClusterResponse.Type;

export const CreateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: UserName,
    AuthenticationMode: AuthenticationMode,
    AccessString: AccessString,
    Tags: Schema_optionalKey(
      Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
    ),
  }),
);

export type CreateUserRequest = typeof CreateUserRequest.Type;

export const UpdateUserRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: UserName,
    AuthenticationMode: Schema_optionalKey(AuthenticationMode),
    AccessString: Schema_optionalKey(AccessString),
  }),
);

export type UpdateUserRequest = typeof UpdateUserRequest.Type;

export const DescribeReservedNodesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      ReservedNodes: Schema_optionalKey(Schema_Array(ReservedNode)),
    }),
);

export type DescribeReservedNodesResponse =
  typeof DescribeReservedNodesResponse.Type;

export const PurchaseReservedNodesOfferingResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ReservedNode: Schema_optionalKey(ReservedNode),
    }),
  );

export type PurchaseReservedNodesOfferingResponse =
  typeof PurchaseReservedNodesOfferingResponse.Type;

export const DescribeReservedNodesOfferingsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      ReservedNodesOfferings: Schema_optionalKey(
        Schema_Array(ReservedNodesOffering),
      ),
    }),
  );

export type DescribeReservedNodesOfferingsResponse =
  typeof DescribeReservedNodesOfferingsResponse.Type;

export const DescribeServiceUpdatesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
      ServiceUpdates: Schema_optionalKey(Schema_Array(ServiceUpdate)),
    }),
);

export type DescribeServiceUpdatesResponse =
  typeof DescribeServiceUpdatesResponse.Type;

export const DescribeUsersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserName: Schema_optionalKey(UserName),
    Filters: Schema_optionalKey(Schema_Array(Filter)),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeUsersRequest = typeof DescribeUsersRequest.Type;

export const SubnetGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    VpcId: Schema_optionalKey(Schema_String),
    Subnets: Schema_optionalKey(Schema_Array(Subnet)),
    ARN: Schema_optionalKey(Schema_String),
    SupportedNetworkTypes: Schema_optionalKey(Schema_Array(NetworkType)),
  }).annotate({ identifier: "SubnetGroup" }),
);

export type SubnetGroup = typeof SubnetGroup.Type;

export const User = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    AccessString: Schema_optionalKey(Schema_String),
    ACLNames: Schema_optionalKey(Schema_Array(ACLName)),
    MinimumEngineVersion: Schema_optionalKey(Schema_String),
    Authentication: Schema_optionalKey(Authentication),
    ARN: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "User" }),
);

export type User = typeof User.Type;

export const ClusterPendingUpdates = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resharding: Schema_optionalKey(ReshardingStatus),
    ACLs: Schema_optionalKey(ACLsUpdateStatus),
    ServiceUpdates: Schema_optionalKey(
      Schema_Array(PendingModifiedServiceUpdate),
    ),
  }).annotate({ identifier: "ClusterPendingUpdates" }),
);

export type ClusterPendingUpdates = typeof ClusterPendingUpdates.Type;

export const ClusterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    NodeType: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    MaintenanceWindow: Schema_optionalKey(Schema_String),
    TopicArn: Schema_optionalKey(Schema_String),
    Port: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    ParameterGroupName: Schema_optionalKey(Schema_String),
    SubnetGroupName: Schema_optionalKey(Schema_String),
    VpcId: Schema_optionalKey(Schema_String),
    SnapshotRetentionLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    SnapshotWindow: Schema_optionalKey(Schema_String),
    NumShards: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Shards: Schema_optionalKey(Schema_Array(ShardDetail)),
    MultiRegionParameterGroupName: Schema_optionalKey(Schema_String),
    MultiRegionClusterName: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ClusterConfiguration" }),
);

export type ClusterConfiguration = typeof ClusterConfiguration.Type;

export const CreateACLResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ACL: Schema_optionalKey(ACL),
  }),
);

export type CreateACLResponse = typeof CreateACLResponse.Type;

export const DeleteACLResponse = CreateACLResponse;

export type DeleteACLResponse = typeof DeleteACLResponse.Type;

export const DescribeACLsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ACLs: Schema_optionalKey(Schema_Array(ACL)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeACLsResponse = typeof DescribeACLsResponse.Type;

export const UpdateACLResponse = CreateACLResponse;

export type UpdateACLResponse = typeof UpdateACLResponse.Type;

export const CreateSubnetGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetGroup: Schema_optionalKey(SubnetGroup),
  }),
);

export type CreateSubnetGroupResponse = typeof CreateSubnetGroupResponse.Type;

export const DeleteSubnetGroupResponse = CreateSubnetGroupResponse;

export type DeleteSubnetGroupResponse = typeof DeleteSubnetGroupResponse.Type;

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

export const CreateUserResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    User: Schema_optionalKey(User),
  }),
);

export type CreateUserResponse = typeof CreateUserResponse.Type;

export const DeleteUserResponse = CreateUserResponse;

export type DeleteUserResponse = typeof DeleteUserResponse.Type;

export const DescribeUsersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Users: Schema_optionalKey(Schema_Array(User)),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeUsersResponse = typeof DescribeUsersResponse.Type;

export const UpdateUserResponse = CreateUserResponse;

export type UpdateUserResponse = typeof UpdateUserResponse.Type;

export const Cluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    PendingUpdates: Schema_optionalKey(ClusterPendingUpdates),
    MultiRegionClusterName: Schema_optionalKey(Schema_String),
    NumberOfShards: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Shards: Schema_optionalKey(Schema_Array(Shard)),
    AvailabilityMode: Schema_optionalKey(AZStatus),
    ClusterEndpoint: Schema_optionalKey(Endpoint),
    NodeType: Schema_optionalKey(Schema_String),
    Engine: Schema_optionalKey(Schema_String),
    EngineVersion: Schema_optionalKey(Schema_String),
    EnginePatchVersion: Schema_optionalKey(Schema_String),
    ParameterGroupName: Schema_optionalKey(Schema_String),
    ParameterGroupStatus: Schema_optionalKey(Schema_String),
    SecurityGroups: Schema_optionalKey(Schema_Array(SecurityGroupMembership)),
    SubnetGroupName: Schema_optionalKey(Schema_String),
    TLSEnabled: Schema_optionalKey(Schema_Boolean),
    KmsKeyId: Schema_optionalKey(Schema_String),
    ARN: Schema_optionalKey(Schema_String),
    SnsTopicArn: Schema_optionalKey(Schema_String),
    SnsTopicStatus: Schema_optionalKey(Schema_String),
    SnapshotRetentionLimit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    MaintenanceWindow: Schema_optionalKey(Schema_String),
    SnapshotWindow: Schema_optionalKey(Schema_String),
    ACLName: Schema_optionalKey(ACLName),
    AutoMinorVersionUpgrade: Schema_optionalKey(Schema_Boolean),
    DataTiering: Schema_optionalKey(DataTieringStatus),
    NetworkType: Schema_optionalKey(NetworkType),
    IpDiscovery: Schema_optionalKey(IpDiscovery),
  }).annotate({ identifier: "Cluster" }),
);

export type Cluster = typeof Cluster.Type;

export const Snapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(Schema_String),
    Source: Schema_optionalKey(Schema_String),
    KmsKeyId: Schema_optionalKey(Schema_String),
    ARN: Schema_optionalKey(Schema_String),
    ClusterConfiguration: Schema_optionalKey(ClusterConfiguration),
    DataTiering: Schema_optionalKey(DataTieringStatus),
  }).annotate({ identifier: "Snapshot" }),
);

export type Snapshot = typeof Snapshot.Type;

export const BatchUpdateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProcessedClusters: Schema_optionalKey(Schema_Array(Cluster)),
    UnprocessedClusters: Schema_optionalKey(Schema_Array(UnprocessedCluster)),
  }),
);

export type BatchUpdateClusterResponse = typeof BatchUpdateClusterResponse.Type;

export const CreateClusterResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Cluster: Schema_optionalKey(Cluster),
  }),
);

export type CreateClusterResponse = typeof CreateClusterResponse.Type;

export const DeleteClusterResponse = CreateClusterResponse;

export type DeleteClusterResponse = typeof DeleteClusterResponse.Type;

export const DescribeClustersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    Clusters: Schema_optionalKey(Schema_Array(Cluster)),
  }),
);

export type DescribeClustersResponse = typeof DescribeClustersResponse.Type;

export const FailoverShardResponse = CreateClusterResponse;

export type FailoverShardResponse = typeof FailoverShardResponse.Type;

export const UpdateClusterResponse = CreateClusterResponse;

export type UpdateClusterResponse = typeof UpdateClusterResponse.Type;

export const CopySnapshotResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Snapshot: Schema_optionalKey(Snapshot),
  }),
);

export type CopySnapshotResponse = typeof CopySnapshotResponse.Type;

export const CreateSnapshotResponse = CopySnapshotResponse;

export type CreateSnapshotResponse = typeof CreateSnapshotResponse.Type;

export const DeleteSnapshotResponse = CopySnapshotResponse;

export type DeleteSnapshotResponse = typeof DeleteSnapshotResponse.Type;

export const DescribeSnapshotsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(Schema_String),
    Snapshots: Schema_optionalKey(Schema_Array(Snapshot)),
  }),
);

export type DescribeSnapshotsResponse = typeof DescribeSnapshotsResponse.Type;
