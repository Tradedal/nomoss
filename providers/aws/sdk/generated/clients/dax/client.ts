import { awsHttpOperationClient as AwsClient } from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  ClusterAlreadyExistsFault as Schemas_ClusterAlreadyExistsFault,
  ClusterNotFoundFault as Schemas_ClusterNotFoundFault,
  ClusterQuotaForCustomerExceededFault as Schemas_ClusterQuotaForCustomerExceededFault,
  CreateClusterRequest as Schemas_CreateClusterRequest,
  CreateClusterResponse as Schemas_CreateClusterResponse,
  CreateParameterGroupRequest as Schemas_CreateParameterGroupRequest,
  CreateParameterGroupResponse as Schemas_CreateParameterGroupResponse,
  CreateSubnetGroupRequest as Schemas_CreateSubnetGroupRequest,
  CreateSubnetGroupResponse as Schemas_CreateSubnetGroupResponse,
  DecreaseReplicationFactorRequest as Schemas_DecreaseReplicationFactorRequest,
  DecreaseReplicationFactorResponse as Schemas_DecreaseReplicationFactorResponse,
  DeleteClusterRequest as Schemas_DeleteClusterRequest,
  DeleteClusterResponse as Schemas_DeleteClusterResponse,
  DeleteParameterGroupRequest as Schemas_DeleteParameterGroupRequest,
  DeleteParameterGroupResponse as Schemas_DeleteParameterGroupResponse,
  DeleteSubnetGroupRequest as Schemas_DeleteSubnetGroupRequest,
  DeleteSubnetGroupResponse as Schemas_DeleteSubnetGroupResponse,
  DescribeClustersRequest as Schemas_DescribeClustersRequest,
  DescribeClustersResponse as Schemas_DescribeClustersResponse,
  DescribeDefaultParametersRequest as Schemas_DescribeDefaultParametersRequest,
  DescribeDefaultParametersResponse as Schemas_DescribeDefaultParametersResponse,
  DescribeEventsRequest as Schemas_DescribeEventsRequest,
  DescribeEventsResponse as Schemas_DescribeEventsResponse,
  DescribeParameterGroupsRequest as Schemas_DescribeParameterGroupsRequest,
  DescribeParameterGroupsResponse as Schemas_DescribeParameterGroupsResponse,
  DescribeParametersRequest as Schemas_DescribeParametersRequest,
  DescribeParametersResponse as Schemas_DescribeParametersResponse,
  DescribeSubnetGroupsRequest as Schemas_DescribeSubnetGroupsRequest,
  DescribeSubnetGroupsResponse as Schemas_DescribeSubnetGroupsResponse,
  IncreaseReplicationFactorRequest as Schemas_IncreaseReplicationFactorRequest,
  IncreaseReplicationFactorResponse as Schemas_IncreaseReplicationFactorResponse,
  InsufficientClusterCapacityFault as Schemas_InsufficientClusterCapacityFault,
  InvalidARNFault as Schemas_InvalidARNFault,
  InvalidClusterStateFault as Schemas_InvalidClusterStateFault,
  InvalidParameterCombinationException as Schemas_InvalidParameterCombinationException,
  InvalidParameterGroupStateFault as Schemas_InvalidParameterGroupStateFault,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  InvalidSubnet as Schemas_InvalidSubnet,
  InvalidVPCNetworkStateFault as Schemas_InvalidVPCNetworkStateFault,
  ListTagsRequest as Schemas_ListTagsRequest,
  ListTagsResponse as Schemas_ListTagsResponse,
  NodeNotFoundFault as Schemas_NodeNotFoundFault,
  NodeQuotaForClusterExceededFault as Schemas_NodeQuotaForClusterExceededFault,
  NodeQuotaForCustomerExceededFault as Schemas_NodeQuotaForCustomerExceededFault,
  ParameterGroupAlreadyExistsFault as Schemas_ParameterGroupAlreadyExistsFault,
  ParameterGroupNotFoundFault as Schemas_ParameterGroupNotFoundFault,
  ParameterGroupQuotaExceededFault as Schemas_ParameterGroupQuotaExceededFault,
  RebootNodeRequest as Schemas_RebootNodeRequest,
  RebootNodeResponse as Schemas_RebootNodeResponse,
  ServiceLinkedRoleNotFoundFault as Schemas_ServiceLinkedRoleNotFoundFault,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SubnetGroupAlreadyExistsFault as Schemas_SubnetGroupAlreadyExistsFault,
  SubnetGroupInUseFault as Schemas_SubnetGroupInUseFault,
  SubnetGroupNotFoundFault as Schemas_SubnetGroupNotFoundFault,
  SubnetGroupQuotaExceededFault as Schemas_SubnetGroupQuotaExceededFault,
  SubnetInUse as Schemas_SubnetInUse,
  SubnetNotAllowedFault as Schemas_SubnetNotAllowedFault,
  SubnetQuotaExceededFault as Schemas_SubnetQuotaExceededFault,
  TagNotFoundFault as Schemas_TagNotFoundFault,
  TagQuotaPerResourceExceeded as Schemas_TagQuotaPerResourceExceeded,
  TagResourceRequest as Schemas_TagResourceRequest,
  TagResourceResponse as Schemas_TagResourceResponse,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UntagResourceResponse as Schemas_UntagResourceResponse,
  UpdateClusterRequest as Schemas_UpdateClusterRequest,
  UpdateClusterResponse as Schemas_UpdateClusterResponse,
  UpdateParameterGroupRequest as Schemas_UpdateParameterGroupRequest,
  UpdateParameterGroupResponse as Schemas_UpdateParameterGroupResponse,
  UpdateSubnetGroupRequest as Schemas_UpdateSubnetGroupRequest,
  UpdateSubnetGroupResponse as Schemas_UpdateSubnetGroupResponse,
} from "./schemas.js";

export const daxService: AwsServiceDefinition = {
  service: "com.amazonaws.dax#AmazonDAXV3",
  version: "2017-04-19",
  protocol: "awsJson1_1",
  signingName: "dax",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dax.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dax.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dax.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dax.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dax.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dax.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dax-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://dax-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dax-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dax-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dax-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dax-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dax.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dax.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dax.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dax.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dax.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dax.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://dax-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://dax-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://dax-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://dax-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://dax-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://dax-fips.{region}.api.amazonwebservices.eu",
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

const daxErrorClusterAlreadyExistsFault = {
  name: "ClusterAlreadyExistsFault",
  code: "ClusterAlreadyExists",
  retryable: null,
  schema: Schemas_ClusterAlreadyExistsFault,
};

const daxErrorClusterQuotaForCustomerExceededFault = {
  name: "ClusterQuotaForCustomerExceededFault",
  code: "ClusterQuotaForCustomerExceeded",
  retryable: null,
  schema: Schemas_ClusterQuotaForCustomerExceededFault,
};

const daxErrorInsufficientClusterCapacityFault = {
  name: "InsufficientClusterCapacityFault",
  code: "InsufficientClusterCapacity",
  retryable: null,
  schema: Schemas_InsufficientClusterCapacityFault,
};

const daxErrorInvalidClusterStateFault = {
  name: "InvalidClusterStateFault",
  code: "InvalidClusterState",
  retryable: null,
  schema: Schemas_InvalidClusterStateFault,
};

const daxErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  code: "InvalidParameterCombination",
  retryable: null,
  schema: Schemas_InvalidParameterCombinationException,
};

const daxErrorInvalidParameterGroupStateFault = {
  name: "InvalidParameterGroupStateFault",
  code: "InvalidParameterGroupState",
  retryable: null,
  schema: Schemas_InvalidParameterGroupStateFault,
};

const daxErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "InvalidParameterValue",
  retryable: null,
  schema: Schemas_InvalidParameterValueException,
};

const daxErrorInvalidVPCNetworkStateFault = {
  name: "InvalidVPCNetworkStateFault",
  code: "InvalidVPCNetworkStateFault",
  retryable: null,
  schema: Schemas_InvalidVPCNetworkStateFault,
};

const daxErrorNodeQuotaForClusterExceededFault = {
  name: "NodeQuotaForClusterExceededFault",
  code: "NodeQuotaForClusterExceeded",
  retryable: null,
  schema: Schemas_NodeQuotaForClusterExceededFault,
};

const daxErrorNodeQuotaForCustomerExceededFault = {
  name: "NodeQuotaForCustomerExceededFault",
  code: "NodeQuotaForCustomerExceeded",
  retryable: null,
  schema: Schemas_NodeQuotaForCustomerExceededFault,
};

const daxErrorServiceLinkedRoleNotFoundFault = {
  name: "ServiceLinkedRoleNotFoundFault",
  code: "ServiceLinkedRoleNotFoundFault",
  retryable: null,
  schema: Schemas_ServiceLinkedRoleNotFoundFault,
};

const daxErrorTagQuotaPerResourceExceeded = {
  name: "TagQuotaPerResourceExceeded",
  code: "TagQuotaPerResourceExceeded",
  retryable: null,
  schema: Schemas_TagQuotaPerResourceExceeded,
};

const daxErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaExceeded",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const daxErrorParameterGroupNotFoundFault = {
  name: "ParameterGroupNotFoundFault",
  code: "ParameterGroupNotFound",
  retryable: null,
  schema: Schemas_ParameterGroupNotFoundFault,
};

const daxErrorSubnetGroupNotFoundFault = {
  name: "SubnetGroupNotFoundFault",
  code: "SubnetGroupNotFoundFault",
  retryable: null,
  schema: Schemas_SubnetGroupNotFoundFault,
};

const daxErrorParameterGroupAlreadyExistsFault = {
  name: "ParameterGroupAlreadyExistsFault",
  code: "ParameterGroupAlreadyExists",
  retryable: null,
  schema: Schemas_ParameterGroupAlreadyExistsFault,
};

const daxErrorParameterGroupQuotaExceededFault = {
  name: "ParameterGroupQuotaExceededFault",
  code: "ParameterGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_ParameterGroupQuotaExceededFault,
};

const daxErrorInvalidSubnet = {
  name: "InvalidSubnet",
  code: "InvalidSubnet",
  retryable: null,
  schema: Schemas_InvalidSubnet,
};

const daxErrorSubnetGroupAlreadyExistsFault = {
  name: "SubnetGroupAlreadyExistsFault",
  code: "SubnetGroupAlreadyExists",
  retryable: null,
  schema: Schemas_SubnetGroupAlreadyExistsFault,
};

const daxErrorSubnetGroupQuotaExceededFault = {
  name: "SubnetGroupQuotaExceededFault",
  code: "SubnetGroupQuotaExceeded",
  retryable: null,
  schema: Schemas_SubnetGroupQuotaExceededFault,
};

const daxErrorSubnetNotAllowedFault = {
  name: "SubnetNotAllowedFault",
  code: "SubnetNotAllowedFault",
  retryable: null,
  schema: Schemas_SubnetNotAllowedFault,
};

const daxErrorSubnetQuotaExceededFault = {
  name: "SubnetQuotaExceededFault",
  code: "SubnetQuotaExceededFault",
  retryable: null,
  schema: Schemas_SubnetQuotaExceededFault,
};

const daxErrorClusterNotFoundFault = {
  name: "ClusterNotFoundFault",
  code: "ClusterNotFound",
  retryable: null,
  schema: Schemas_ClusterNotFoundFault,
};

const daxErrorNodeNotFoundFault = {
  name: "NodeNotFoundFault",
  code: "NodeNotFound",
  retryable: null,
  schema: Schemas_NodeNotFoundFault,
};

const daxErrorSubnetGroupInUseFault = {
  name: "SubnetGroupInUseFault",
  code: "SubnetGroupInUse",
  retryable: null,
  schema: Schemas_SubnetGroupInUseFault,
};

const daxErrorInvalidARNFault = {
  name: "InvalidARNFault",
  code: "InvalidARN",
  retryable: null,
  schema: Schemas_InvalidARNFault,
};

const daxErrorTagNotFoundFault = {
  name: "TagNotFoundFault",
  code: "TagNotFound",
  retryable: null,
  schema: Schemas_TagNotFoundFault,
};

const daxErrorSubnetInUse = {
  name: "SubnetInUse",
  code: "SubnetInUse",
  retryable: null,
  schema: Schemas_SubnetInUse,
};

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.CreateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateClusterRequest,
    output: Schemas_CreateClusterResponse,
    errors: [
      daxErrorClusterAlreadyExistsFault,
      daxErrorClusterQuotaForCustomerExceededFault,
      daxErrorInsufficientClusterCapacityFault,
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterGroupStateFault,
      daxErrorInvalidParameterValueException,
      daxErrorInvalidVPCNetworkStateFault,
      daxErrorNodeQuotaForClusterExceededFault,
      daxErrorNodeQuotaForCustomerExceededFault,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorTagQuotaPerResourceExceeded,
      daxErrorServiceQuotaExceededException,
      daxErrorParameterGroupNotFoundFault,
      daxErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

const createParameterGroupOperation = () =>
  ({
    name: "CreateParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.CreateParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateParameterGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateParameterGroupRequest,
    output: Schemas_CreateParameterGroupResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterGroupStateFault,
      daxErrorInvalidParameterValueException,
      daxErrorParameterGroupAlreadyExistsFault,
      daxErrorParameterGroupQuotaExceededFault,
      daxErrorServiceLinkedRoleNotFoundFault,
    ],
  }) as const;

const createSubnetGroupOperation = () =>
  ({
    name: "CreateSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.CreateSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateSubnetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateSubnetGroupRequest,
    output: Schemas_CreateSubnetGroupResponse,
    errors: [
      daxErrorInvalidSubnet,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorSubnetGroupAlreadyExistsFault,
      daxErrorSubnetGroupQuotaExceededFault,
      daxErrorSubnetNotAllowedFault,
      daxErrorSubnetQuotaExceededFault,
    ],
  }) as const;

const decreaseReplicationFactorOperation = () =>
  ({
    name: "DecreaseReplicationFactor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DecreaseReplicationFactor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DecreaseReplicationFactorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DecreaseReplicationFactorRequest,
    output: Schemas_DecreaseReplicationFactorResponse,
    errors: [
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
      daxErrorNodeNotFoundFault,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DeleteCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteClusterRequest,
    output: Schemas_DeleteClusterResponse,
    errors: [
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
    ],
  }) as const;

const deleteParameterGroupOperation = () =>
  ({
    name: "DeleteParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DeleteParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteParameterGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteParameterGroupRequest,
    output: Schemas_DeleteParameterGroupResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterGroupStateFault,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const deleteSubnetGroupOperation = () =>
  ({
    name: "DeleteSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DeleteSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteSubnetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteSubnetGroupRequest,
    output: Schemas_DeleteSubnetGroupResponse,
    errors: [
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorSubnetGroupInUseFault,
      daxErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

const describeClustersOperation = () =>
  ({
    name: "DescribeClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DescribeClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeClustersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeClustersRequest,
    output: Schemas_DescribeClustersResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
    ],
  }) as const;

const describeDefaultParametersOperation = () =>
  ({
    name: "DescribeDefaultParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DescribeDefaultParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDefaultParametersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDefaultParametersRequest,
    output: Schemas_DescribeDefaultParametersResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
    ],
  }) as const;

const describeEventsOperation = () =>
  ({
    name: "DescribeEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DescribeEvents",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEventsRequest,
    output: Schemas_DescribeEventsResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
    ],
  }) as const;

const describeParameterGroupsOperation = () =>
  ({
    name: "DescribeParameterGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DescribeParameterGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeParameterGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeParameterGroupsRequest,
    output: Schemas_DescribeParameterGroupsResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const describeParametersOperation = () =>
  ({
    name: "DescribeParameters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DescribeParameters",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeParametersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeParametersRequest,
    output: Schemas_DescribeParametersResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const describeSubnetGroupsOperation = () =>
  ({
    name: "DescribeSubnetGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.DescribeSubnetGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeSubnetGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeSubnetGroupsRequest,
    output: Schemas_DescribeSubnetGroupsResponse,
    errors: [
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

const increaseReplicationFactorOperation = () =>
  ({
    name: "IncreaseReplicationFactor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.IncreaseReplicationFactor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_IncreaseReplicationFactorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_IncreaseReplicationFactorRequest,
    output: Schemas_IncreaseReplicationFactorResponse,
    errors: [
      daxErrorInsufficientClusterCapacityFault,
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorInvalidVPCNetworkStateFault,
      daxErrorNodeQuotaForClusterExceededFault,
      daxErrorNodeQuotaForCustomerExceededFault,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.ListTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsRequest,
    output: Schemas_ListTagsResponse,
    errors: [
      daxErrorInvalidARNFault,
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
    ],
  }) as const;

const rebootNodeOperation = () =>
  ({
    name: "RebootNode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.RebootNode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RebootNodeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RebootNodeRequest,
    output: Schemas_RebootNodeResponse,
    errors: [
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
      daxErrorNodeNotFoundFault,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: Schemas_TagResourceResponse,
    errors: [
      daxErrorInvalidARNFault,
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorTagQuotaPerResourceExceeded,
      daxErrorClusterNotFoundFault,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: Schemas_UntagResourceResponse,
    errors: [
      daxErrorInvalidARNFault,
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
      daxErrorTagNotFoundFault,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.UpdateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateClusterRequest,
    output: Schemas_UpdateClusterResponse,
    errors: [
      daxErrorInvalidClusterStateFault,
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterGroupStateFault,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorClusterNotFoundFault,
      daxErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const updateParameterGroupOperation = () =>
  ({
    name: "UpdateParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.UpdateParameterGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateParameterGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateParameterGroupRequest,
    output: Schemas_UpdateParameterGroupResponse,
    errors: [
      daxErrorInvalidParameterCombinationException,
      daxErrorInvalidParameterGroupStateFault,
      daxErrorInvalidParameterValueException,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorParameterGroupNotFoundFault,
    ],
  }) as const;

const updateSubnetGroupOperation = () =>
  ({
    name: "UpdateSubnetGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonDAXV3.UpdateSubnetGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateSubnetGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateSubnetGroupRequest,
    output: Schemas_UpdateSubnetGroupResponse,
    errors: [
      daxErrorInvalidSubnet,
      daxErrorServiceLinkedRoleNotFoundFault,
      daxErrorSubnetInUse,
      daxErrorSubnetNotAllowedFault,
      daxErrorSubnetQuotaExceededFault,
      daxErrorSubnetGroupNotFoundFault,
    ],
  }) as const;

/** Creates a DAX cluster. All nodes in the cluster run the same DAX caching software. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(createClusterOperation()),
  );

/** Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster. */
export const makeCreateParameterGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(createParameterGroupOperation()),
  );

/** Creates a new subnet group. */
export const makeCreateSubnetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(createSubnetGroupOperation()),
  );

/** Removes one or more nodes from a DAX cluster. */
export const makeDecreaseReplicationFactor = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(decreaseReplicationFactorOperation()),
  );

/** Deletes a previously provisioned DAX cluster. DeleteCluster deletes all associated nodes, node endpoints and the DAX cluster itself. When you receive a successful response from this action, DAX immediately begins deleting the cluster; you cannot cancel or revert this action. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(deleteClusterOperation()),
  );

/** Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters. */
export const makeDeleteParameterGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(deleteParameterGroupOperation()),
  );

/** Deletes a subnet group. */
export const makeDeleteSubnetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(deleteSubnetGroupOperation()),
  );

/** Returns information about all provisioned DAX clusters if no cluster identifier is specified, or about a specific DAX cluster if a cluster identifier is supplied. */
export const makeDescribeClusters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(describeClustersOperation()),
  );

/** Returns the default system parameter information for the DAX caching software. */
export const makeDescribeDefaultParameters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(describeDefaultParametersOperation()),
  );

/** Returns events related to DAX clusters and parameter groups. You can obtain events specific to a particular DAX cluster or parameter group by providing the name as a parameter. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(describeEventsOperation()),
  );

/** Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group. */
export const makeDescribeParameterGroups = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(describeParameterGroupsOperation()),
  );

/** Returns the detailed parameter list for a particular parameter group. */
export const makeDescribeParameters = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(describeParametersOperation()),
  );

/** Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group. */
export const makeDescribeSubnetGroups = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(describeSubnetGroupsOperation()),
  );

/** Adds one or more nodes to a DAX cluster. */
export const makeIncreaseReplicationFactor = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(increaseReplicationFactorOperation()),
  );

/** List all of the tags for a DAX cluster. You can call ListTags up to 10 times per second, per account. */
export const makeListTags = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(listTagsOperation()),
  );

/** Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible. During the reboot, the node status is set to REBOOTING. */
export const makeRebootNode = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(rebootNodeOperation()),
  );

/** Associates a set of tags with a DAX resource. You can call TagResource up to 5 times per second, per account. */
export const makeTagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(tagResourceOperation()),
  );

/** Removes the association of tags from a DAX resource. You can call UntagResource up to 5 times per second, per account. */
export const makeUntagResource = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(untagResourceOperation()),
  );

/** Modifies the settings for a DAX cluster. You can use this action to change one or more cluster configuration parameters by specifying the parameters and the new values. */
export const makeUpdateCluster = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(updateClusterOperation()),
  );

/** Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
export const makeUpdateParameterGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(updateParameterGroupOperation()),
  );

/** Modifies an existing subnet group. */
export const makeUpdateSubnetGroup = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindOperation(daxService)(updateSubnetGroupOperation()),
  );

/** The makeDAXClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDAXClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(daxService);
  return {
    /** Creates a DAX cluster. All nodes in the cluster run the same DAX caching software. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new parameter group. A parameter group is a collection of parameters that you apply to all of the nodes in a DAX cluster. */
    createParameterGroup: bindOperation(createParameterGroupOperation()),
    /** Creates a new subnet group. */
    createSubnetGroup: bindOperation(createSubnetGroupOperation()),
    /** Removes one or more nodes from a DAX cluster. */
    decreaseReplicationFactor: bindOperation(
      decreaseReplicationFactorOperation(),
    ),
    /** Deletes a previously provisioned DAX cluster. DeleteCluster deletes all associated nodes, node endpoints and the DAX cluster itself. When you receive a successful response from this action, DAX immediately begins deleting the cluster; you cannot cancel or revert this action. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes the specified parameter group. You cannot delete a parameter group if it is associated with any DAX clusters. */
    deleteParameterGroup: bindOperation(deleteParameterGroupOperation()),
    /** Deletes a subnet group. */
    deleteSubnetGroup: bindOperation(deleteSubnetGroupOperation()),
    /** Returns information about all provisioned DAX clusters if no cluster identifier is specified, or about a specific DAX cluster if a cluster identifier is supplied. */
    describeClusters: bindOperation(describeClustersOperation()),
    /** Returns the default system parameter information for the DAX caching software. */
    describeDefaultParameters: bindOperation(
      describeDefaultParametersOperation(),
    ),
    /** Returns events related to DAX clusters and parameter groups. You can obtain events specific to a particular DAX cluster or parameter group by providing the name as a parameter. */
    describeEvents: bindOperation(describeEventsOperation()),
    /** Returns a list of parameter group descriptions. If a parameter group name is specified, the list will contain only the descriptions for that group. */
    describeParameterGroups: bindOperation(describeParameterGroupsOperation()),
    /** Returns the detailed parameter list for a particular parameter group. */
    describeParameters: bindOperation(describeParametersOperation()),
    /** Returns a list of subnet group descriptions. If a subnet group name is specified, the list will contain only the description of that group. */
    describeSubnetGroups: bindOperation(describeSubnetGroupsOperation()),
    /** Adds one or more nodes to a DAX cluster. */
    increaseReplicationFactor: bindOperation(
      increaseReplicationFactorOperation(),
    ),
    /** List all of the tags for a DAX cluster. You can call ListTags up to 10 times per second, per account. */
    listTags: bindOperation(listTagsOperation()),
    /** Reboots a single node of a DAX cluster. The reboot action takes place as soon as possible. During the reboot, the node status is set to REBOOTING. */
    rebootNode: bindOperation(rebootNodeOperation()),
    /** Associates a set of tags with a DAX resource. You can call TagResource up to 5 times per second, per account. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the association of tags from a DAX resource. You can call UntagResource up to 5 times per second, per account. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Modifies the settings for a DAX cluster. You can use this action to change one or more cluster configuration parameters by specifying the parameters and the new values. */
    updateCluster: bindOperation(updateClusterOperation()),
    /** Modifies the parameters of a parameter group. You can modify up to 20 parameters in a single request by submitting a list parameter name and value pairs. */
    updateParameterGroup: bindOperation(updateParameterGroupOperation()),
    /** Modifies an existing subnet group. */
    updateSubnetGroup: bindOperation(updateSubnetGroupOperation()),
  };
});
