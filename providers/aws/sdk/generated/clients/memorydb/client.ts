import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  ACLAlreadyExistsFault,
  ACLNotFoundFault,
  ACLQuotaExceededFault,
  APICallRateForCustomerExceededFault,
  BatchUpdateClusterRequest,
  BatchUpdateClusterResponse,
  ClusterAlreadyExistsFault,
  ClusterNotFoundFault,
  ClusterQuotaForCustomerExceededFault,
  CopySnapshotRequest,
  CopySnapshotResponse,
  CreateACLRequest,
  CreateACLResponse,
  CreateClusterRequest,
  CreateClusterResponse,
  CreateMultiRegionClusterRequest,
  CreateMultiRegionClusterResponse,
  CreateParameterGroupRequest,
  CreateParameterGroupResponse,
  CreateSnapshotRequest,
  CreateSnapshotResponse,
  CreateSubnetGroupRequest,
  CreateSubnetGroupResponse,
  CreateUserRequest,
  CreateUserResponse,
  DefaultUserRequired,
  DeleteACLRequest,
  DeleteACLResponse,
  DeleteClusterRequest,
  DeleteClusterResponse,
  DeleteMultiRegionClusterRequest,
  DeleteMultiRegionClusterResponse,
  DeleteParameterGroupRequest,
  DeleteParameterGroupResponse,
  DeleteSnapshotRequest,
  DeleteSnapshotResponse,
  DeleteSubnetGroupRequest,
  DeleteSubnetGroupResponse,
  DeleteUserRequest,
  DeleteUserResponse,
  DescribeACLsRequest,
  DescribeACLsResponse,
  DescribeClustersRequest,
  DescribeClustersResponse,
  DescribeEngineVersionsRequest,
  DescribeEngineVersionsResponse,
  DescribeEventsRequest,
  DescribeEventsResponse,
  DescribeMultiRegionClustersRequest,
  DescribeMultiRegionClustersResponse,
  DescribeMultiRegionParameterGroupsRequest,
  DescribeMultiRegionParameterGroupsResponse,
  DescribeMultiRegionParametersRequest,
  DescribeMultiRegionParametersResponse,
  DescribeParameterGroupsRequest,
  DescribeParameterGroupsResponse,
  DescribeParametersRequest,
  DescribeParametersResponse,
  DescribeReservedNodesOfferingsRequest,
  DescribeReservedNodesOfferingsResponse,
  DescribeReservedNodesRequest,
  DescribeReservedNodesResponse,
  DescribeServiceUpdatesRequest,
  DescribeServiceUpdatesResponse,
  DescribeSnapshotsRequest,
  DescribeSnapshotsResponse,
  DescribeSubnetGroupsRequest,
  DescribeSubnetGroupsResponse,
  DescribeUsersRequest,
  DescribeUsersResponse,
  DuplicateUserNameFault,
  FailoverShardRequest,
  FailoverShardResponse,
  InsufficientClusterCapacityFault,
  InvalidACLStateFault,
  InvalidARNFault,
  InvalidClusterStateFault,
  InvalidCredentialsException,
  InvalidKMSKeyFault,
  InvalidMultiRegionClusterStateFault,
  InvalidNodeStateFault,
  InvalidParameterCombinationException,
  InvalidParameterGroupStateFault,
  InvalidParameterValueException,
  InvalidSnapshotStateFault,
  InvalidSubnet,
  InvalidUserStateFault,
  InvalidVPCNetworkStateFault,
  ListAllowedMultiRegionClusterUpdatesRequest,
  ListAllowedMultiRegionClusterUpdatesResponse,
  ListAllowedNodeTypeUpdatesRequest,
  ListAllowedNodeTypeUpdatesResponse,
  ListTagsRequest,
  ListTagsResponse,
  MultiRegionClusterAlreadyExistsFault,
  MultiRegionClusterNotFoundFault,
  MultiRegionParameterGroupNotFoundFault,
  NodeQuotaForClusterExceededFault,
  NodeQuotaForCustomerExceededFault,
  NoOperationFault,
  ParameterGroupAlreadyExistsFault,
  ParameterGroupNotFoundFault,
  ParameterGroupQuotaExceededFault,
  PurchaseReservedNodesOfferingRequest,
  PurchaseReservedNodesOfferingResponse,
  ReservedNodeAlreadyExistsFault,
  ReservedNodeNotFoundFault,
  ReservedNodeQuotaExceededFault,
  ReservedNodesOfferingNotFoundFault,
  ResetParameterGroupRequest,
  ResetParameterGroupResponse,
  ServiceLinkedRoleNotFoundFault,
  ServiceUpdateNotFoundFault,
  ShardNotFoundFault,
  ShardsPerClusterQuotaExceededFault,
  SnapshotAlreadyExistsFault,
  SnapshotNotFoundFault,
  SnapshotQuotaExceededFault,
  SubnetGroupAlreadyExistsFault,
  SubnetGroupInUseFault,
  SubnetGroupNotFoundFault,
  SubnetGroupQuotaExceededFault,
  SubnetInUse,
  SubnetNotAllowedFault,
  SubnetQuotaExceededFault,
  TagNotFoundFault,
  TagQuotaPerResourceExceeded,
  TagResourceRequest,
  TagResourceResponse,
  TestFailoverNotAvailableFault,
  UntagResourceRequest,
  UntagResourceResponse,
  UpdateACLRequest,
  UpdateACLResponse,
  UpdateClusterRequest,
  UpdateClusterResponse,
  UpdateMultiRegionClusterRequest,
  UpdateMultiRegionClusterResponse,
  UpdateParameterGroupRequest,
  UpdateParameterGroupResponse,
  UpdateSubnetGroupRequest,
  UpdateSubnetGroupResponse,
  UpdateUserRequest,
  UpdateUserResponse,
  UserAlreadyExistsFault,
  UserNotFoundFault,
  UserQuotaExceededFault,
} from "./schemas.js";

export const memoryDbService: AwsServiceDefinition = {
  service: "com.amazonaws.memorydb#AmazonMemoryDB",
  version: "2021-01-01",
  protocol: "awsJson1_1",
  signingName: "memorydb",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://memory-db.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://memory-db.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://memory-db.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://memory-db.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://memory-db.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://memory-db.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://memory-db-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://memory-db-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://memory-db-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://memory-db-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://memory-db-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://memory-db-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://memory-db.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://memory-db.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://memory-db.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://memory-db.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://memory-db.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://memory-db.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://memory-db-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://memory-db-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://memory-db-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://memory-db-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://memory-db-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://memory-db-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const memoryDbErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "InvalidParameterValue",
  retryable: null,
  schema: InvalidParameterValueException,
};

const memoryDbErrorServiceUpdateNotFoundFault = {
  name: "ServiceUpdateNotFoundFault",
  code: "ServiceUpdateNotFoundFault",
  retryable: null,
  schema: ServiceUpdateNotFoundFault,
};

const memoryDbErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  code: "InvalidParameterCombination",
  retryable: null,
  schema: InvalidParameterCombinationException,
};

const memoryDbErrorInvalidSnapshotStateFault = {
  name: "InvalidSnapshotStateFault",
  code: "InvalidSnapshotState",
  retryable: null,
  schema: InvalidSnapshotStateFault,
};

const memoryDbErrorServiceLinkedRoleNotFoundFault = {
  name: "ServiceLinkedRoleNotFoundFault",
  code: "ServiceLinkedRoleNotFoundFault",
  retryable: null,
  schema: ServiceLinkedRoleNotFoundFault,
};

const memoryDbErrorSnapshotAlreadyExistsFault = {
  name: "SnapshotAlreadyExistsFault",
  code: "SnapshotAlreadyExistsFault",
  retryable: null,
  schema: SnapshotAlreadyExistsFault,
};

const memoryDbErrorSnapshotQuotaExceededFault = {
  name: "SnapshotQuotaExceededFault",
  code: "SnapshotQuotaExceededFault",
  retryable: null,
  schema: SnapshotQuotaExceededFault,
};

const memoryDbErrorTagQuotaPerResourceExceeded = {
  name: "TagQuotaPerResourceExceeded",
  code: "TagQuotaPerResourceExceeded",
  retryable: null,
  schema: TagQuotaPerResourceExceeded,
};

const memoryDbErrorSnapshotNotFoundFault = {
  name: "SnapshotNotFoundFault",
  code: "SnapshotNotFoundFault",
  retryable: null,
  schema: SnapshotNotFoundFault,
};

const memoryDbErrorACLAlreadyExistsFault = {
  name: "ACLAlreadyExistsFault",
  code: "ACLAlreadyExists",
  retryable: null,
  schema: ACLAlreadyExistsFault,
};

const memoryDbErrorACLQuotaExceededFault = {
  name: "ACLQuotaExceededFault",
  code: "ACLQuotaExceeded",
  retryable: null,
  schema: ACLQuotaExceededFault,
};

const memoryDbErrorDefaultUserRequired = {
  name: "DefaultUserRequired",
  code: "DefaultUserRequired",
  retryable: null,
  schema: DefaultUserRequired,
};

const memoryDbErrorDuplicateUserNameFault = {
  name: "DuplicateUserNameFault",
  code: "DuplicateUserName",
  retryable: null,
  schema: DuplicateUserNameFault,
};

const memoryDbErrorUserNotFoundFault = {
  name: "UserNotFoundFault",
  code: "UserNotFound",
  retryable: null,
  schema: UserNotFoundFault,
};

const memoryDbErrorClusterAlreadyExistsFault = {
  name: "ClusterAlreadyExistsFault",
  code: "ClusterAlreadyExists",
  retryable: null,
  schema: ClusterAlreadyExistsFault,
};

const memoryDbErrorClusterQuotaForCustomerExceededFault = {
  name: "ClusterQuotaForCustomerExceededFault",
  code: "ClusterQuotaForCustomerExceeded",
  retryable: null,
  schema: ClusterQuotaForCustomerExceededFault,
};

const memoryDbErrorInsufficientClusterCapacityFault = {
  name: "InsufficientClusterCapacityFault",
  code: "InsufficientClusterCapacity",
  retryable: null,
  schema: InsufficientClusterCapacityFault,
};

const memoryDbErrorInvalidACLStateFault = {
  name: "InvalidACLStateFault",
  code: "InvalidACLState",
  retryable: null,
  schema: InvalidACLStateFault,
};

const memoryDbErrorInvalidMultiRegionClusterStateFault = {
  name: "InvalidMultiRegionClusterStateFault",
  code: "InvalidMultiRegionClusterState",
  retryable: null,
  schema: InvalidMultiRegionClusterStateFault,
};

const memoryDbErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: InvalidVPCNetworkStateFault,
};

const memoryDbErrorNodeQuotaForClusterExceededFault = {
  name: "NodeQuotaForClusterExceededFault",
  code: "NodeQuotaForClusterExceeded",
  retryable: null,
  schema: NodeQuotaForClusterExceededFault,
};

const memoryDbErrorNodeQuotaForCustomerExceededFault = {
  name: "NodeQuotaForCustomerExceededFault",
  code: "NodeQuotaForCustomerExceeded",
  retryable: null,
  schema: NodeQuotaForCustomerExceededFault,
};

const memoryDbErrorShardsPerClusterQuotaExceededFault = {
  name: "ShardsPerClusterQuotaExceededFault",
  code: "ShardsPerClusterQuotaExceeded",
  retryable: null,
  schema: ShardsPerClusterQuotaExceededFault,
};

const memoryDbErrorACLNotFoundFault = {
  name: "ACLNotFoundFault",
  code: "ACLNotFound",
  retryable: null,
  schema: ACLNotFoundFault,
};

const memoryDbErrorMultiRegionClusterNotFoundFault = {
  name: "MultiRegionClusterNotFoundFault",
  code: "MultiRegionClusterNotFound",
  retryable: null,
  schema: MultiRegionClusterNotFoundFault,
};

const memoryDbErrorParameterGroupNotFoundFault = {
  name: "ParameterGroupNotFoundFault",
  code: "ParameterGroupNotFound",
  retryable: null,
  schema: ParameterGroupNotFoundFault,
};

const memoryDbErrorSubnetGroupNotFoundFault = {
  name: "SubnetGroupNotFoundFault",
  code: "SubnetGroupNotFoundFault",
  retryable: null,
  schema: SubnetGroupNotFoundFault,
};

const memoryDbErrorInvalidCredentialsException = {
  name: "InvalidCredentialsException",
  code: "InvalidCredentialsException",
  retryable: null,
  schema: InvalidCredentialsException,
};

const memoryDbErrorMultiRegionClusterAlreadyExistsFault = {
  name: "MultiRegionClusterAlreadyExistsFault",
  code: "MultiRegionClusterAlreadyExistsFault",
  retryable: null,
  schema: MultiRegionClusterAlreadyExistsFault,
};

const memoryDbErrorMultiRegionParameterGroupNotFoundFault = {
  name: "MultiRegionParameterGroupNotFoundFault",
  code: "MultiRegionParameterGroupNotFoundFault",
  retryable: null,
  schema: MultiRegionParameterGroupNotFoundFault,
};

const memoryDbErrorInvalidParameterGroupStateFault = {
  name: "InvalidParameterGroupStateFault",
  code: "InvalidParameterGroupState",
  retryable: null,
  schema: InvalidParameterGroupStateFault,
};

const memoryDbErrorParameterGroupAlreadyExistsFault = {
  name: "ParameterGroupAlreadyExistsFault",
  code: "ParameterGroupAlreadyExists",
  retryable: null,
  schema: ParameterGroupAlreadyExistsFault,
};

const memoryDbErrorParameterGroupQuotaExceededFault = {
  name: "ParameterGroupQuotaExceededFault",
  code: "ParameterGroupQuotaExceeded",
  retryable: null,
  schema: ParameterGroupQuotaExceededFault,
};

const memoryDbErrorInvalidClusterStateFault = {
  name: "InvalidClusterStateFault",
  code: "InvalidClusterState",
  retryable: null,
  schema: InvalidClusterStateFault,
};

const memoryDbErrorClusterNotFoundFault = {
  name: "ClusterNotFoundFault",
  code: "ClusterNotFound",
  retryable: null,
  schema: ClusterNotFoundFault,
};

const memoryDbErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: InvalidSubnet,
};

const memoryDbErrorSubnetGroupAlreadyExistsFault = {
  name: "SubnetGroupAlreadyExistsFault",
  code: "SubnetGroupAlreadyExists",
  retryable: null,
  schema: SubnetGroupAlreadyExistsFault,
};

const memoryDbErrorSubnetGroupQuotaExceededFault = {
  name: "SubnetGroupQuotaExceededFault",
  code: "SubnetGroupQuotaExceeded",
  retryable: null,
  schema: SubnetGroupQuotaExceededFault,
};

const memoryDbErrorSubnetNotAllowedFault = {
  name: "SubnetNotAllowedFault",
  code: "SubnetNotAllowedFault",
  retryable: null,
  schema: SubnetNotAllowedFault,
};

const memoryDbErrorSubnetQuotaExceededFault = {
  name: "SubnetQuotaExceededFault",
  code: "SubnetQuotaExceededFault",
  retryable: null,
  schema: SubnetQuotaExceededFault,
};

const memoryDbErrorUserAlreadyExistsFault = {
  name: "UserAlreadyExistsFault",
  code: "UserAlreadyExists",
  retryable: null,
  schema: UserAlreadyExistsFault,
};

const memoryDbErrorUserQuotaExceededFault = {
  name: "UserQuotaExceededFault",
  code: "UserQuotaExceeded",
  retryable: null,
  schema: UserQuotaExceededFault,
};

const memoryDbErrorSubnetGroupInUseFault = {
  name: "SubnetGroupInUseFault",
  code: "SubnetGroupInUse",
  retryable: null,
  schema: SubnetGroupInUseFault,
};

const memoryDbErrorInvalidUserStateFault = {
  name: "InvalidUserStateFault",
  code: "InvalidUserState",
  retryable: null,
  schema: InvalidUserStateFault,
};

const memoryDbErrorReservedNodeNotFoundFault = {
  name: "ReservedNodeNotFoundFault",
  code: "ReservedNodeNotFound",
  retryable: null,
  schema: ReservedNodeNotFoundFault,
};

const memoryDbErrorReservedNodesOfferingNotFoundFault = {
  name: "ReservedNodesOfferingNotFoundFault",
  code: "ReservedNodesOfferingNotFound",
  retryable: null,
  schema: ReservedNodesOfferingNotFoundFault,
};

const memoryDbErrorAPICallRateForCustomerExceededFault = {
  name: "APICallRateForCustomerExceededFault",
  code: "APICallRateForCustomerExceeded",
  retryable: null,
  schema: APICallRateForCustomerExceededFault,
};

const memoryDbErrorInvalidKMSKeyFault = {
  name: "InvalidKMSKeyFault",
  code: "InvalidKMSKeyFault",
  retryable: null,
  schema: InvalidKMSKeyFault,
};

const memoryDbErrorTestFailoverNotAvailableFault = {
  name: "TestFailoverNotAvailableFault",
  code: "TestFailoverNotAvailableFault",
  retryable: null,
  schema: TestFailoverNotAvailableFault,
};

const memoryDbErrorShardNotFoundFault = {
  name: "ShardNotFoundFault",
  code: "ShardNotFoundFault",
  retryable: null,
  schema: ShardNotFoundFault,
};

const memoryDbErrorInvalidARNFault = {
  name: "InvalidARNFault",
  code: "InvalidARN",
  retryable: null,
  schema: InvalidARNFault,
};

const memoryDbErrorReservedNodeQuotaExceededFault = {
  name: "ReservedNodeQuotaExceededFault",
  code: "ReservedNodeQuotaExceeded",
  retryable: null,
  schema: ReservedNodeQuotaExceededFault,
};

const memoryDbErrorReservedNodeAlreadyExistsFault = {
  name: "ReservedNodeAlreadyExistsFault",
  code: "ReservedNodeAlreadyExists",
  retryable: null,
  schema: ReservedNodeAlreadyExistsFault,
};

const memoryDbErrorTagNotFoundFault = {
  name: "TagNotFoundFault",
  code: "TagNotFound",
  retryable: null,
  schema: TagNotFoundFault,
};

const memoryDbErrorInvalidNodeStateFault = {
  name: "InvalidNodeStateFault",
  code: "InvalidNodeState",
  retryable: null,
  schema: InvalidNodeStateFault,
};

const memoryDbErrorNoOperationFault = {
  name: "NoOperationFault",
  code: "NoOperationFault",
  retryable: null,
  schema: NoOperationFault,
};

const memoryDbErrorSubnetInUse = {
  name: "SubnetInUse",
  code: "SubnetInUse",
  retryable: null,
  schema: SubnetInUse,
};

const batchUpdateClusterOperation = () =>
  ({
    name: "BatchUpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.BatchUpdateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchUpdateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchUpdateClusterRequest,
    output: BatchUpdateClusterResponse,
    errors: [
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceUpdateNotFoundFault,
    ],
  }) as const;

const copySnapshotOperation = () =>
  ({
    name: "CopySnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CopySnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CopySnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopySnapshotRequest,
    output: CopySnapshotResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorInvalidSnapshotStateFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSnapshotAlreadyExistsFault,
      memoryDbErrorSnapshotQuotaExceededFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorSnapshotNotFoundFault,
    ],
  }) as const;

const createACLOperation = () =>
  ({
    name: "CreateACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateACLRequest,
    output: CreateACLResponse,
    errors: [
      memoryDbErrorACLAlreadyExistsFault,
      memoryDbErrorACLQuotaExceededFault,
      memoryDbErrorDefaultUserRequired,
      memoryDbErrorDuplicateUserNameFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponse,
    errors: [
      memoryDbErrorClusterAlreadyExistsFault,
      memoryDbErrorClusterQuotaForCustomerExceededFault,
      memoryDbErrorInsufficientClusterCapacityFault,
      memoryDbErrorInvalidACLStateFault,
      memoryDbErrorInvalidMultiRegionClusterStateFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorInvalidVPCNetworkStateFault,
      memoryDbErrorNodeQuotaForClusterExceededFault,
      memoryDbErrorNodeQuotaForCustomerExceededFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorShardsPerClusterQuotaExceededFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorACLNotFoundFault,
      memoryDbErrorMultiRegionClusterNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
      memoryDbErrorSubnetGroupNotFoundFault,
      memoryDbErrorInvalidCredentialsException,
    ],
  }) as const;

const createMultiRegionClusterOperation = () =>
  ({
    name: "CreateMultiRegionCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateMultiRegionCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateMultiRegionClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateMultiRegionClusterRequest,
    output: CreateMultiRegionClusterResponse,
    errors: [
      memoryDbErrorClusterQuotaForCustomerExceededFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorMultiRegionClusterAlreadyExistsFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
    ],
  }) as const;

const createParameterGroupOperation = () =>
  ({
    name: "CreateParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateParameterGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateParameterGroupRequest,
    output: CreateParameterGroupResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterGroupStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorParameterGroupAlreadyExistsFault,
      memoryDbErrorParameterGroupQuotaExceededFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
    ],
  }) as const;

const createSnapshotOperation = () =>
  ({
    name: "CreateSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSnapshotRequest,
    output: CreateSnapshotResponse,
    errors: [
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSnapshotAlreadyExistsFault,
      memoryDbErrorSnapshotQuotaExceededFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorClusterNotFoundFault,
    ],
  }) as const;

const createSubnetGroupOperation = () =>
  ({
    name: "CreateSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateSubnetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateSubnetGroupRequest,
    output: CreateSubnetGroupResponse,
    errors: [
      memoryDbErrorInvalidSubnet,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSubnetGroupAlreadyExistsFault,
      memoryDbErrorSubnetGroupQuotaExceededFault,
      memoryDbErrorSubnetNotAllowedFault,
      memoryDbErrorSubnetQuotaExceededFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.CreateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateUserRequest,
    output: CreateUserResponse,
    errors: [
      memoryDbErrorDuplicateUserNameFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorUserAlreadyExistsFault,
      memoryDbErrorUserQuotaExceededFault,
    ],
  }) as const;

const deleteACLOperation = () =>
  ({
    name: "DeleteACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteACLRequest,
    output: DeleteACLResponse,
    errors: [
      memoryDbErrorInvalidACLStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorACLNotFoundFault,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClusterRequest,
    output: DeleteClusterResponse,
    errors: [
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSnapshotAlreadyExistsFault,
      memoryDbErrorClusterNotFoundFault,
    ],
  }) as const;

const deleteMultiRegionClusterOperation = () =>
  ({
    name: "DeleteMultiRegionCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteMultiRegionCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteMultiRegionClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteMultiRegionClusterRequest,
    output: DeleteMultiRegionClusterResponse,
    errors: [
      memoryDbErrorInvalidMultiRegionClusterStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorMultiRegionClusterNotFoundFault,
    ],
  }) as const;

const deleteParameterGroupOperation = () =>
  ({
    name: "DeleteParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteParameterGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteParameterGroupRequest,
    output: DeleteParameterGroupResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterGroupStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const deleteSnapshotOperation = () =>
  ({
    name: "DeleteSnapshot",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteSnapshot",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSnapshotRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSnapshotRequest,
    output: DeleteSnapshotResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorInvalidSnapshotStateFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSnapshotNotFoundFault,
    ],
  }) as const;

const deleteSubnetGroupOperation = () =>
  ({
    name: "DeleteSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteSubnetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteSubnetGroupRequest,
    output: DeleteSubnetGroupResponse,
    errors: [
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSubnetGroupInUseFault,
      memoryDbErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteUserRequest,
    output: DeleteUserResponse,
    errors: [
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorInvalidUserStateFault,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const describeACLsOperation = () =>
  ({
    name: "DescribeACLs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeACLs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeACLsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeACLsRequest,
    output: DescribeACLsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorACLNotFoundFault,
    ],
  }) as const;

const describeClustersOperation = () =>
  ({
    name: "DescribeClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeClustersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClustersRequest,
    output: DescribeClustersResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorClusterNotFoundFault,
    ],
  }) as const;

const describeEngineVersionsOperation = () =>
  ({
    name: "DescribeEngineVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeEngineVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeEngineVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEngineVersionsRequest,
    output: DescribeEngineVersionsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
    ],
  }) as const;

const describeEventsOperation = () =>
  ({
    name: "DescribeEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEventsRequest,
    output: DescribeEventsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
    ],
  }) as const;

const describeMultiRegionClustersOperation = () =>
  ({
    name: "DescribeMultiRegionClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeMultiRegionClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeMultiRegionClustersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMultiRegionClustersRequest,
    output: DescribeMultiRegionClustersResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorClusterNotFoundFault,
      memoryDbErrorMultiRegionClusterNotFoundFault,
    ],
  }) as const;

const describeMultiRegionParameterGroupsOperation = () =>
  ({
    name: "DescribeMultiRegionParameterGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeMultiRegionParameterGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeMultiRegionParameterGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMultiRegionParameterGroupsRequest,
    output: DescribeMultiRegionParameterGroupsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
    ],
  }) as const;

const describeMultiRegionParametersOperation = () =>
  ({
    name: "DescribeMultiRegionParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeMultiRegionParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeMultiRegionParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeMultiRegionParametersRequest,
    output: DescribeMultiRegionParametersResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
    ],
  }) as const;

const describeParameterGroupsOperation = () =>
  ({
    name: "DescribeParameterGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeParameterGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeParameterGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeParameterGroupsRequest,
    output: DescribeParameterGroupsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const describeParametersOperation = () =>
  ({
    name: "DescribeParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeParametersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeParametersRequest,
    output: DescribeParametersResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const describeReservedNodesOperation = () =>
  ({
    name: "DescribeReservedNodes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeReservedNodes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeReservedNodesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeReservedNodesRequest,
    output: DescribeReservedNodesResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorReservedNodeNotFoundFault,
    ],
  }) as const;

const describeReservedNodesOfferingsOperation = () =>
  ({
    name: "DescribeReservedNodesOfferings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeReservedNodesOfferings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeReservedNodesOfferingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeReservedNodesOfferingsRequest,
    output: DescribeReservedNodesOfferingsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorReservedNodesOfferingNotFoundFault,
    ],
  }) as const;

const describeServiceUpdatesOperation = () =>
  ({
    name: "DescribeServiceUpdates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeServiceUpdates",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeServiceUpdatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeServiceUpdatesRequest,
    output: DescribeServiceUpdatesResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
    ],
  }) as const;

const describeSnapshotsOperation = () =>
  ({
    name: "DescribeSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSnapshotsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSnapshotsRequest,
    output: DescribeSnapshotsResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSnapshotNotFoundFault,
    ],
  }) as const;

const describeSubnetGroupsOperation = () =>
  ({
    name: "DescribeSubnetGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeSubnetGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeSubnetGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeSubnetGroupsRequest,
    output: DescribeSubnetGroupsResponse,
    errors: [
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

const describeUsersOperation = () =>
  ({
    name: "DescribeUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.DescribeUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeUsersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeUsersRequest,
    output: DescribeUsersResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const failoverShardOperation = () =>
  ({
    name: "FailoverShard",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.FailoverShard",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: FailoverShardRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: FailoverShardRequest,
    output: FailoverShardResponse,
    errors: [
      memoryDbErrorAPICallRateForCustomerExceededFault,
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorInvalidKMSKeyFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorTestFailoverNotAvailableFault,
      memoryDbErrorClusterNotFoundFault,
      memoryDbErrorShardNotFoundFault,
    ],
  }) as const;

const listAllowedMultiRegionClusterUpdatesOperation = () =>
  ({
    name: "ListAllowedMultiRegionClusterUpdates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.ListAllowedMultiRegionClusterUpdates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListAllowedMultiRegionClusterUpdatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAllowedMultiRegionClusterUpdatesRequest,
    output: ListAllowedMultiRegionClusterUpdatesResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorMultiRegionClusterNotFoundFault,
    ],
  }) as const;

const listAllowedNodeTypeUpdatesOperation = () =>
  ({
    name: "ListAllowedNodeTypeUpdates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.ListAllowedNodeTypeUpdates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListAllowedNodeTypeUpdatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAllowedNodeTypeUpdatesRequest,
    output: ListAllowedNodeTypeUpdatesResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorClusterNotFoundFault,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.ListTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsRequest,
    output: ListTagsResponse,
    errors: [
      memoryDbErrorInvalidARNFault,
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorACLNotFoundFault,
      memoryDbErrorClusterNotFoundFault,
      memoryDbErrorMultiRegionClusterNotFoundFault,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
      memoryDbErrorSnapshotNotFoundFault,
      memoryDbErrorSubnetGroupNotFoundFault,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const purchaseReservedNodesOfferingOperation = () =>
  ({
    name: "PurchaseReservedNodesOffering",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.PurchaseReservedNodesOffering",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PurchaseReservedNodesOfferingRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PurchaseReservedNodesOfferingRequest,
    output: PurchaseReservedNodesOfferingResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorReservedNodeQuotaExceededFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorReservedNodeAlreadyExistsFault,
      memoryDbErrorReservedNodesOfferingNotFoundFault,
    ],
  }) as const;

const resetParameterGroupOperation = () =>
  ({
    name: "ResetParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.ResetParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ResetParameterGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ResetParameterGroupRequest,
    output: ResetParameterGroupResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterGroupStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: TagResourceResponse,
    errors: [
      memoryDbErrorInvalidARNFault,
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorTagQuotaPerResourceExceeded,
      memoryDbErrorACLNotFoundFault,
      memoryDbErrorClusterNotFoundFault,
      memoryDbErrorMultiRegionClusterNotFoundFault,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
      memoryDbErrorSnapshotNotFoundFault,
      memoryDbErrorSubnetGroupNotFoundFault,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: UntagResourceResponse,
    errors: [
      memoryDbErrorInvalidARNFault,
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorACLNotFoundFault,
      memoryDbErrorClusterNotFoundFault,
      memoryDbErrorMultiRegionClusterNotFoundFault,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
      memoryDbErrorSnapshotNotFoundFault,
      memoryDbErrorSubnetGroupNotFoundFault,
      memoryDbErrorTagNotFoundFault,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const updateACLOperation = () =>
  ({
    name: "UpdateACL",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UpdateACL",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateACLRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateACLRequest,
    output: UpdateACLResponse,
    errors: [
      memoryDbErrorDefaultUserRequired,
      memoryDbErrorDuplicateUserNameFault,
      memoryDbErrorInvalidACLStateFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorACLNotFoundFault,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UpdateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateClusterRequest,
    output: UpdateClusterResponse,
    errors: [
      memoryDbErrorClusterQuotaForCustomerExceededFault,
      memoryDbErrorInvalidACLStateFault,
      memoryDbErrorInvalidClusterStateFault,
      memoryDbErrorInvalidKMSKeyFault,
      memoryDbErrorInvalidNodeStateFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorInvalidVPCNetworkStateFault,
      memoryDbErrorNodeQuotaForClusterExceededFault,
      memoryDbErrorNodeQuotaForCustomerExceededFault,
      memoryDbErrorNoOperationFault,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorShardsPerClusterQuotaExceededFault,
      memoryDbErrorACLNotFoundFault,
      memoryDbErrorClusterNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const updateMultiRegionClusterOperation = () =>
  ({
    name: "UpdateMultiRegionCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UpdateMultiRegionCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateMultiRegionClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateMultiRegionClusterRequest,
    output: UpdateMultiRegionClusterResponse,
    errors: [
      memoryDbErrorInvalidMultiRegionClusterStateFault,
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorMultiRegionClusterNotFoundFault,
      memoryDbErrorMultiRegionParameterGroupNotFoundFault,
    ],
  }) as const;

const updateParameterGroupOperation = () =>
  ({
    name: "UpdateParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UpdateParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateParameterGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateParameterGroupRequest,
    output: UpdateParameterGroupResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterGroupStateFault,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const updateSubnetGroupOperation = () =>
  ({
    name: "UpdateSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UpdateSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateSubnetGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateSubnetGroupRequest,
    output: UpdateSubnetGroupResponse,
    errors: [
      memoryDbErrorInvalidSubnet,
      memoryDbErrorServiceLinkedRoleNotFoundFault,
      memoryDbErrorSubnetInUse,
      memoryDbErrorSubnetNotAllowedFault,
      memoryDbErrorSubnetQuotaExceededFault,
      memoryDbErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonMemoryDB.UpdateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateUserRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateUserRequest,
    output: UpdateUserResponse,
    errors: [
      memoryDbErrorInvalidParameterCombinationException,
      memoryDbErrorInvalidParameterValueException,
      memoryDbErrorInvalidUserStateFault,
      memoryDbErrorUserNotFoundFault,
    ],
  }) as const;

/** Apply the service update to a list of clusters supplied. For more information on service updates and applying them, see Applying the service updates. */
export const makeBatchUpdateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(batchUpdateClusterOperation()),
  );

/** Makes a copy of an existing snapshot. */
export const makeCopySnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(copySnapshotOperation()),
  );

/** Creates an Access Control List. For more information, see Authenticating users with Access Contol Lists (ACLs). */
export const makeCreateACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createACLOperation()),
  );

/** Creates a cluster. All nodes in the cluster run the same protocol-compliant engine software. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createClusterOperation()),
  );

/** Creates a new multi-Region cluster. */
export const makeCreateMultiRegionCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createMultiRegionClusterOperation()),
  );

/** Creates a new MemoryDB parameter group. A parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster. For more information, see Configuring engine parameters using parameter groups. */
export const makeCreateParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createParameterGroupOperation()),
  );

/** Creates a copy of an entire cluster at a specific moment in time. */
export const makeCreateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createSnapshotOperation()),
  );

/** Creates a subnet group. A subnet group is a collection of subnets (typically private) that you can designate for your clusters running in an Amazon Virtual Private Cloud (VPC) environment. When you create a cluster in an Amazon VPC, you must specify a subnet group. MemoryDB uses that subnet group to choose a subnet and IP addresses within that subnet to associate with your nodes. For more information, see Subnets and subnet groups. */
export const makeCreateSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createSubnetGroupOperation()),
  );

/** Creates a MemoryDB user. For more information, see Authenticating users with Access Contol Lists (ACLs). */
export const makeCreateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(createUserOperation()),
  );

/** Deletes an Access Control List. The ACL must first be disassociated from the cluster before it can be deleted. For more information, see Authenticating users with Access Contol Lists (ACLs). */
export const makeDeleteACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteACLOperation()),
  );

/** Deletes a cluster. It also deletes all associated nodes and node endpoints. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteClusterOperation()),
  );

/** Deletes an existing multi-Region cluster. */
export const makeDeleteMultiRegionCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteMultiRegionClusterOperation()),
  );

/** Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any clusters. You cannot delete the default parameter groups in your account. */
export const makeDeleteParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteParameterGroupOperation()),
  );

/** Deletes an existing snapshot. When you receive a successful response from this operation, MemoryDB immediately begins deleting the snapshot; you cannot cancel or revert this operation. */
export const makeDeleteSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteSnapshotOperation()),
  );

/** Deletes a subnet group. You cannot delete a default subnet group or one that is associated with any clusters. */
export const makeDeleteSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteSubnetGroupOperation()),
  );

/** Deletes a user. The user will be removed from all ACLs and in turn removed from all clusters. */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(deleteUserOperation()),
  );

/** Returns a list of ACLs. This call returns one page. Use describeACLsPages to read subsequent pages. */
export const makeDescribeACLs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeACLsOperation()),
  );

/** Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cluster if a cluster name is supplied. This call returns one page. Use describeClustersPages to read subsequent pages. */
export const makeDescribeClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeClustersOperation()),
  );

/** Returns a list of the available Redis OSS engine versions. This call returns one page. Use describeEngineVersionsPages to read subsequent pages. */
export const makeDescribeEngineVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeEngineVersionsOperation()),
  );

/** Returns events related to clusters, security groups, and parameter groups. You can obtain events specific to a particular cluster, security group, or parameter group by providing the name as a parameter. By default, only the events occurring within the last hour are returned; however, you can retrieve up to 14 days' worth of events if necessary. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeEventsOperation()),
  );

/** Returns details about one or more multi-Region clusters. This call returns one page. Use describeMultiRegionClustersPages to read subsequent pages. */
export const makeDescribeMultiRegionClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeMultiRegionClustersOperation()),
  );

/** Returns a list of multi-region parameter groups. */
export const makeDescribeMultiRegionParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(
      describeMultiRegionParameterGroupsOperation(),
    ),
  );

/** Returns the detailed parameter list for a particular multi-region parameter group. */
export const makeDescribeMultiRegionParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(
      describeMultiRegionParametersOperation(),
    ),
  );

/** Returns a list of parameter group descriptions. If a parameter group name is specified, the list contains only the descriptions for that group. This call returns one page. Use describeParameterGroupsPages to read subsequent pages. */
export const makeDescribeParameterGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular parameter group. This call returns one page. Use describeParametersPages to read subsequent pages. */
export const makeDescribeParameters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeParametersOperation()),
  );

/** Returns information about reserved nodes for this account, or about a specified reserved node. This call returns one page. Use describeReservedNodesPages to read subsequent pages. */
export const makeDescribeReservedNodes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeReservedNodesOperation()),
  );

/** Lists available reserved node offerings. This call returns one page. Use describeReservedNodesOfferingsPages to read subsequent pages. */
export const makeDescribeReservedNodesOfferings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(
      describeReservedNodesOfferingsOperation(),
    ),
  );

/** Returns details of the service updates. This call returns one page. Use describeServiceUpdatesPages to read subsequent pages. */
export const makeDescribeServiceUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeServiceUpdatesOperation()),
  );

/** Returns information about cluster snapshots. By default, DescribeSnapshots lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cluster. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
export const makeDescribeSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeSnapshotsOperation()),
  );

/** Returns a list of subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This call returns one page. Use describeSubnetGroupsPages to read subsequent pages. */
export const makeDescribeSubnetGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeSubnetGroupsOperation()),
  );

/** Returns a list of users. This call returns one page. Use describeUsersPages to read subsequent pages. */
export const makeDescribeUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(describeUsersOperation()),
  );

/** Used to failover a shard. This API is designed for testing the behavior of your application in case of MemoryDB failover. It is not designed to be used as a production-level tool for initiating a failover to overcome a problem you may have with the cluster. Moreover, in certain conditions such as large scale operational events, Amazon may block this API. */
export const makeFailoverShard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(failoverShardOperation()),
  );

/** Lists the allowed updates for a multi-Region cluster. */
export const makeListAllowedMultiRegionClusterUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(
      listAllowedMultiRegionClusterUpdatesOperation(),
    ),
  );

/** Lists all available node types that you can scale to from your cluster's current node type. When you use the UpdateCluster operation to scale your cluster, the value of the NodeType parameter must be one of the node types returned by this operation. */
export const makeListAllowedNodeTypeUpdates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(listAllowedNodeTypeUpdatesOperation()),
  );

/** Lists all tags currently on a named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track your MemoryDB resources. For more information, see Tagging your MemoryDB resources. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(listTagsOperation()),
  );

/** Allows you to purchase a reserved node offering. Reserved nodes are not eligible for cancellation and are non-refundable. */
export const makePurchaseReservedNodesOffering = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(
      purchaseReservedNodesOfferingOperation(),
    ),
  );

/** Modifies the parameters of a parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire parameter group, specify the AllParameters and ParameterGroupName parameters. */
export const makeResetParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(resetParameterGroupOperation()),
  );

/** Use this operation to add tags to a resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your MemoryDB resources. For more information, see Tagging your MemoryDB resources. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(tagResourceOperation()),
  );

/** Use this operation to remove tags on a resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your MemoryDB resources. For more information, see Tagging your MemoryDB resources. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(untagResourceOperation()),
  );

/** Changes the list of users that belong to the Access Control List. */
export const makeUpdateACL = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(updateACLOperation()),
  );

/** Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration settings by specifying the settings and the new values. */
export const makeUpdateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(updateClusterOperation()),
  );

/** Updates the configuration of an existing multi-Region cluster. */
export const makeUpdateMultiRegionCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(updateMultiRegionClusterOperation()),
  );

/** Updates the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
export const makeUpdateParameterGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(updateParameterGroupOperation()),
  );

/** Updates a subnet group. For more information, see Updating a subnet group */
export const makeUpdateSubnetGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(updateSubnetGroupOperation()),
  );

/** Changes user password(s) and/or access string. */
export const makeUpdateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(memoryDbService)(updateUserOperation()),
  );

/** The makeMemoryDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMemoryDBClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(memoryDbService);
  const bindOperationPages = aws.bindOperationPages(memoryDbService);
  const describeACLsOperationDefinition = describeACLsOperation();
  const describeClustersOperationDefinition = describeClustersOperation();
  const describeEngineVersionsOperationDefinition =
    describeEngineVersionsOperation();
  const describeEventsOperationDefinition = describeEventsOperation();
  const describeMultiRegionClustersOperationDefinition =
    describeMultiRegionClustersOperation();
  const describeParameterGroupsOperationDefinition =
    describeParameterGroupsOperation();
  const describeParametersOperationDefinition = describeParametersOperation();
  const describeReservedNodesOperationDefinition =
    describeReservedNodesOperation();
  const describeReservedNodesOfferingsOperationDefinition =
    describeReservedNodesOfferingsOperation();
  const describeServiceUpdatesOperationDefinition =
    describeServiceUpdatesOperation();
  const describeSnapshotsOperationDefinition = describeSnapshotsOperation();
  const describeSubnetGroupsOperationDefinition =
    describeSubnetGroupsOperation();
  const describeUsersOperationDefinition = describeUsersOperation();
  return {
    /** Apply the service update to a list of clusters supplied. For more information on service updates and applying them, see Applying the service updates. */
    batchUpdateCluster: bindOperation(batchUpdateClusterOperation()),
    /** Makes a copy of an existing snapshot. */
    copySnapshot: bindOperation(copySnapshotOperation()),
    /** Creates an Access Control List. For more information, see Authenticating users with Access Contol Lists (ACLs). */
    createACL: bindOperation(createACLOperation()),
    /** Creates a cluster. All nodes in the cluster run the same protocol-compliant engine software. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new multi-Region cluster. */
    createMultiRegionCluster: bindOperation(
      createMultiRegionClusterOperation(),
    ),
    /** Creates a new MemoryDB parameter group. A parameter group is a collection of parameters and their values that are applied to all of the nodes in any cluster. For more information, see Configuring engine parameters using parameter groups. */
    createParameterGroup: bindOperation(createParameterGroupOperation()),
    /** Creates a copy of an entire cluster at a specific moment in time. */
    createSnapshot: bindOperation(createSnapshotOperation()),
    /** Creates a subnet group. A subnet group is a collection of subnets (typically private) that you can designate for your clusters running in an Amazon Virtual Private Cloud (VPC) environment. When you create a cluster in an Amazon VPC, you must specify a subnet group. MemoryDB uses that subnet group to choose a subnet and IP addresses within that subnet to associate with your nodes. For more information, see Subnets and subnet groups. */
    createSubnetGroup: bindOperation(createSubnetGroupOperation()),
    /** Creates a MemoryDB user. For more information, see Authenticating users with Access Contol Lists (ACLs). */
    createUser: bindOperation(createUserOperation()),
    /** Deletes an Access Control List. The ACL must first be disassociated from the cluster before it can be deleted. For more information, see Authenticating users with Access Contol Lists (ACLs). */
    deleteACL: bindOperation(deleteACLOperation()),
    /** Deletes a cluster. It also deletes all associated nodes and node endpoints. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes an existing multi-Region cluster. */
    deleteMultiRegionCluster: bindOperation(
      deleteMultiRegionClusterOperation(),
    ),
    /** Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any clusters. You cannot delete the default parameter groups in your account. */
    deleteParameterGroup: bindOperation(deleteParameterGroupOperation()),
    /** Deletes an existing snapshot. When you receive a successful response from this operation, MemoryDB immediately begins deleting the snapshot; you cannot cancel or revert this operation. */
    deleteSnapshot: bindOperation(deleteSnapshotOperation()),
    /** Deletes a subnet group. You cannot delete a default subnet group or one that is associated with any clusters. */
    deleteSubnetGroup: bindOperation(deleteSubnetGroupOperation()),
    /** Deletes a user. The user will be removed from all ACLs and in turn removed from all clusters. */
    deleteUser: bindOperation(deleteUserOperation()),
    /** Returns a list of ACLs. This call returns one page. Use describeACLsPages to read subsequent pages. */
    describeACLs: bindOperation(describeACLsOperationDefinition),
    /** Returns information about all provisioned clusters if no cluster identifier is specified, or about a specific cluster if a cluster name is supplied. This call returns one page. Use describeClustersPages to read subsequent pages. */
    describeClusters: bindOperation(describeClustersOperationDefinition),
    /** Returns a list of the available Redis OSS engine versions. This call returns one page. Use describeEngineVersionsPages to read subsequent pages. */
    describeEngineVersions: bindOperation(
      describeEngineVersionsOperationDefinition,
    ),
    /** Returns events related to clusters, security groups, and parameter groups. You can obtain events specific to a particular cluster, security group, or parameter group by providing the name as a parameter. By default, only the events occurring within the last hour are returned; however, you can retrieve up to 14 days' worth of events if necessary. This call returns one page. Use describeEventsPages to read subsequent pages. */
    describeEvents: bindOperation(describeEventsOperationDefinition),
    /** Returns details about one or more multi-Region clusters. This call returns one page. Use describeMultiRegionClustersPages to read subsequent pages. */
    describeMultiRegionClusters: bindOperation(
      describeMultiRegionClustersOperationDefinition,
    ),
    /** Returns a list of multi-region parameter groups. */
    describeMultiRegionParameterGroups: bindOperation(
      describeMultiRegionParameterGroupsOperation(),
    ),
    /** Returns the detailed parameter list for a particular multi-region parameter group. */
    describeMultiRegionParameters: bindOperation(
      describeMultiRegionParametersOperation(),
    ),
    /** Returns a list of parameter group descriptions. If a parameter group name is specified, the list contains only the descriptions for that group. This call returns one page. Use describeParameterGroupsPages to read subsequent pages. */
    describeParameterGroups: bindOperation(
      describeParameterGroupsOperationDefinition,
    ),
    /** Returns the detailed parameter list for a particular parameter group. This call returns one page. Use describeParametersPages to read subsequent pages. */
    describeParameters: bindOperation(describeParametersOperationDefinition),
    /** Returns information about reserved nodes for this account, or about a specified reserved node. This call returns one page. Use describeReservedNodesPages to read subsequent pages. */
    describeReservedNodes: bindOperation(
      describeReservedNodesOperationDefinition,
    ),
    /** Lists available reserved node offerings. This call returns one page. Use describeReservedNodesOfferingsPages to read subsequent pages. */
    describeReservedNodesOfferings: bindOperation(
      describeReservedNodesOfferingsOperationDefinition,
    ),
    /** Returns details of the service updates. This call returns one page. Use describeServiceUpdatesPages to read subsequent pages. */
    describeServiceUpdates: bindOperation(
      describeServiceUpdatesOperationDefinition,
    ),
    /** Returns information about cluster snapshots. By default, DescribeSnapshots lists all of your snapshots; it can optionally describe a single snapshot, or just the snapshots associated with a particular cluster. This call returns one page. Use describeSnapshotsPages to read subsequent pages. */
    describeSnapshots: bindOperation(describeSnapshotsOperationDefinition),
    /** Returns a list of subnet group descriptions. If a subnet group name is specified, the list contains only the description of that group. This call returns one page. Use describeSubnetGroupsPages to read subsequent pages. */
    describeSubnetGroups: bindOperation(
      describeSubnetGroupsOperationDefinition,
    ),
    /** Returns a list of users. This call returns one page. Use describeUsersPages to read subsequent pages. */
    describeUsers: bindOperation(describeUsersOperationDefinition),
    /** Used to failover a shard. This API is designed for testing the behavior of your application in case of MemoryDB failover. It is not designed to be used as a production-level tool for initiating a failover to overcome a problem you may have with the cluster. Moreover, in certain conditions such as large scale operational events, Amazon may block this API. */
    failoverShard: bindOperation(failoverShardOperation()),
    /** Lists the allowed updates for a multi-Region cluster. */
    listAllowedMultiRegionClusterUpdates: bindOperation(
      listAllowedMultiRegionClusterUpdatesOperation(),
    ),
    /** Lists all available node types that you can scale to from your cluster's current node type. When you use the UpdateCluster operation to scale your cluster, the value of the NodeType parameter must be one of the node types returned by this operation. */
    listAllowedNodeTypeUpdates: bindOperation(
      listAllowedNodeTypeUpdatesOperation(),
    ),
    /** Lists all tags currently on a named resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track your MemoryDB resources. For more information, see Tagging your MemoryDB resources. */
    listTags: bindOperation(listTagsOperation()),
    /** Allows you to purchase a reserved node offering. Reserved nodes are not eligible for cancellation and are non-refundable. */
    purchaseReservedNodesOffering: bindOperation(
      purchaseReservedNodesOfferingOperation(),
    ),
    /** Modifies the parameters of a parameter group to the engine or system default value. You can reset specific parameters by submitting a list of parameter names. To reset the entire parameter group, specify the AllParameters and ParameterGroupName parameters. */
    resetParameterGroup: bindOperation(resetParameterGroupOperation()),
    /** Use this operation to add tags to a resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your MemoryDB resources. For more information, see Tagging your MemoryDB resources. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Use this operation to remove tags on a resource. A tag is a key-value pair where the key and value are case-sensitive. You can use tags to categorize and track all your MemoryDB resources. For more information, see Tagging your MemoryDB resources. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Changes the list of users that belong to the Access Control List. */
    updateACL: bindOperation(updateACLOperation()),
    /** Modifies the settings for a cluster. You can use this operation to change one or more cluster configuration settings by specifying the settings and the new values. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Updates the configuration of an existing multi-Region cluster. */
    updateMultiRegionCluster: bindOperation(
      updateMultiRegionClusterOperation(),
    ),
    /** Updates the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
    updateParameterGroup: bindOperation(updateParameterGroupOperation()),
    /** Updates a subnet group. For more information, see Updating a subnet group */
    updateSubnetGroup: bindOperation(updateSubnetGroupOperation()),
    /** Changes user password(s) and/or access string. */
    updateUser: bindOperation(updateUserOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeACLsPages: bindOperationPages(describeACLsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClustersPages: bindOperationPages(
      describeClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEngineVersionsPages: bindOperationPages(
      describeEngineVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEventsPages: bindOperationPages(describeEventsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeMultiRegionClustersPages: bindOperationPages(
      describeMultiRegionClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeParameterGroupsPages: bindOperationPages(
      describeParameterGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeParametersPages: bindOperationPages(
      describeParametersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedNodesPages: bindOperationPages(
      describeReservedNodesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReservedNodesOfferingsPages: bindOperationPages(
      describeReservedNodesOfferingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeServiceUpdatesPages: bindOperationPages(
      describeServiceUpdatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSnapshotsPages: bindOperationPages(
      describeSnapshotsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeSubnetGroupsPages: bindOperationPages(
      describeSubnetGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeUsersPages: bindOperationPages(describeUsersOperationDefinition),
  };
});
