import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceleratorNotDisabledException as Schemas_AcceleratorNotDisabledException,
  AcceleratorNotFoundException as Schemas_AcceleratorNotFoundException,
  AccessDeniedException as Schemas_AccessDeniedException,
  AddCustomRoutingEndpointsRequest as Schemas_AddCustomRoutingEndpointsRequest,
  AddCustomRoutingEndpointsResponse as Schemas_AddCustomRoutingEndpointsResponse,
  AddEndpointsRequest as Schemas_AddEndpointsRequest,
  AddEndpointsResponse as Schemas_AddEndpointsResponse,
  AdvertiseByoipCidrRequest as Schemas_AdvertiseByoipCidrRequest,
  AdvertiseByoipCidrResponse as Schemas_AdvertiseByoipCidrResponse,
  AllowCustomRoutingTrafficRequest as Schemas_AllowCustomRoutingTrafficRequest,
  AssociatedEndpointGroupFoundException as Schemas_AssociatedEndpointGroupFoundException,
  AssociatedListenerFoundException as Schemas_AssociatedListenerFoundException,
  AttachmentNotFoundException as Schemas_AttachmentNotFoundException,
  ByoipCidrNotFoundException as Schemas_ByoipCidrNotFoundException,
  ConflictException as Schemas_ConflictException,
  CreateAcceleratorRequest as Schemas_CreateAcceleratorRequest,
  CreateAcceleratorResponse as Schemas_CreateAcceleratorResponse,
  CreateCrossAccountAttachmentRequest as Schemas_CreateCrossAccountAttachmentRequest,
  CreateCrossAccountAttachmentResponse as Schemas_CreateCrossAccountAttachmentResponse,
  CreateCustomRoutingAcceleratorRequest as Schemas_CreateCustomRoutingAcceleratorRequest,
  CreateCustomRoutingAcceleratorResponse as Schemas_CreateCustomRoutingAcceleratorResponse,
  CreateCustomRoutingEndpointGroupRequest as Schemas_CreateCustomRoutingEndpointGroupRequest,
  CreateCustomRoutingEndpointGroupResponse as Schemas_CreateCustomRoutingEndpointGroupResponse,
  CreateCustomRoutingListenerRequest as Schemas_CreateCustomRoutingListenerRequest,
  CreateCustomRoutingListenerResponse as Schemas_CreateCustomRoutingListenerResponse,
  CreateEndpointGroupRequest as Schemas_CreateEndpointGroupRequest,
  CreateEndpointGroupResponse as Schemas_CreateEndpointGroupResponse,
  CreateListenerRequest as Schemas_CreateListenerRequest,
  CreateListenerResponse as Schemas_CreateListenerResponse,
  DeleteAcceleratorRequest as Schemas_DeleteAcceleratorRequest,
  DeleteCrossAccountAttachmentRequest as Schemas_DeleteCrossAccountAttachmentRequest,
  DeleteCustomRoutingAcceleratorRequest as Schemas_DeleteCustomRoutingAcceleratorRequest,
  DeleteCustomRoutingEndpointGroupRequest as Schemas_DeleteCustomRoutingEndpointGroupRequest,
  DeleteCustomRoutingListenerRequest as Schemas_DeleteCustomRoutingListenerRequest,
  DeleteEndpointGroupRequest as Schemas_DeleteEndpointGroupRequest,
  DeleteListenerRequest as Schemas_DeleteListenerRequest,
  DenyCustomRoutingTrafficRequest as Schemas_DenyCustomRoutingTrafficRequest,
  DeprovisionByoipCidrRequest as Schemas_DeprovisionByoipCidrRequest,
  DeprovisionByoipCidrResponse as Schemas_DeprovisionByoipCidrResponse,
  DescribeAcceleratorAttributesRequest as Schemas_DescribeAcceleratorAttributesRequest,
  DescribeAcceleratorAttributesResponse as Schemas_DescribeAcceleratorAttributesResponse,
  DescribeAcceleratorRequest as Schemas_DescribeAcceleratorRequest,
  DescribeAcceleratorResponse as Schemas_DescribeAcceleratorResponse,
  DescribeCrossAccountAttachmentRequest as Schemas_DescribeCrossAccountAttachmentRequest,
  DescribeCrossAccountAttachmentResponse as Schemas_DescribeCrossAccountAttachmentResponse,
  DescribeCustomRoutingAcceleratorAttributesRequest as Schemas_DescribeCustomRoutingAcceleratorAttributesRequest,
  DescribeCustomRoutingAcceleratorAttributesResponse as Schemas_DescribeCustomRoutingAcceleratorAttributesResponse,
  DescribeCustomRoutingAcceleratorRequest as Schemas_DescribeCustomRoutingAcceleratorRequest,
  DescribeCustomRoutingAcceleratorResponse as Schemas_DescribeCustomRoutingAcceleratorResponse,
  DescribeCustomRoutingEndpointGroupRequest as Schemas_DescribeCustomRoutingEndpointGroupRequest,
  DescribeCustomRoutingEndpointGroupResponse as Schemas_DescribeCustomRoutingEndpointGroupResponse,
  DescribeCustomRoutingListenerRequest as Schemas_DescribeCustomRoutingListenerRequest,
  DescribeCustomRoutingListenerResponse as Schemas_DescribeCustomRoutingListenerResponse,
  DescribeEndpointGroupRequest as Schemas_DescribeEndpointGroupRequest,
  DescribeEndpointGroupResponse as Schemas_DescribeEndpointGroupResponse,
  DescribeListenerRequest as Schemas_DescribeListenerRequest,
  DescribeListenerResponse as Schemas_DescribeListenerResponse,
  EndpointAlreadyExistsException as Schemas_EndpointAlreadyExistsException,
  EndpointGroupAlreadyExistsException as Schemas_EndpointGroupAlreadyExistsException,
  EndpointGroupNotFoundException as Schemas_EndpointGroupNotFoundException,
  EndpointNotFoundException as Schemas_EndpointNotFoundException,
  IncorrectCidrStateException as Schemas_IncorrectCidrStateException,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidArgumentException as Schemas_InvalidArgumentException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidPortRangeException as Schemas_InvalidPortRangeException,
  LimitExceededException as Schemas_LimitExceededException,
  ListAcceleratorsRequest as Schemas_ListAcceleratorsRequest,
  ListAcceleratorsResponse as Schemas_ListAcceleratorsResponse,
  ListByoipCidrsRequest as Schemas_ListByoipCidrsRequest,
  ListByoipCidrsResponse as Schemas_ListByoipCidrsResponse,
  ListCrossAccountAttachmentsRequest as Schemas_ListCrossAccountAttachmentsRequest,
  ListCrossAccountAttachmentsResponse as Schemas_ListCrossAccountAttachmentsResponse,
  ListCrossAccountResourceAccountsRequest as Schemas_ListCrossAccountResourceAccountsRequest,
  ListCrossAccountResourceAccountsResponse as Schemas_ListCrossAccountResourceAccountsResponse,
  ListCrossAccountResourcesRequest as Schemas_ListCrossAccountResourcesRequest,
  ListCrossAccountResourcesResponse as Schemas_ListCrossAccountResourcesResponse,
  ListCustomRoutingAcceleratorsRequest as Schemas_ListCustomRoutingAcceleratorsRequest,
  ListCustomRoutingAcceleratorsResponse as Schemas_ListCustomRoutingAcceleratorsResponse,
  ListCustomRoutingEndpointGroupsRequest as Schemas_ListCustomRoutingEndpointGroupsRequest,
  ListCustomRoutingEndpointGroupsResponse as Schemas_ListCustomRoutingEndpointGroupsResponse,
  ListCustomRoutingListenersRequest as Schemas_ListCustomRoutingListenersRequest,
  ListCustomRoutingListenersResponse as Schemas_ListCustomRoutingListenersResponse,
  ListCustomRoutingPortMappingsByDestinationRequest as Schemas_ListCustomRoutingPortMappingsByDestinationRequest,
  ListCustomRoutingPortMappingsByDestinationResponse as Schemas_ListCustomRoutingPortMappingsByDestinationResponse,
  ListCustomRoutingPortMappingsRequest as Schemas_ListCustomRoutingPortMappingsRequest,
  ListCustomRoutingPortMappingsResponse as Schemas_ListCustomRoutingPortMappingsResponse,
  ListEndpointGroupsRequest as Schemas_ListEndpointGroupsRequest,
  ListEndpointGroupsResponse as Schemas_ListEndpointGroupsResponse,
  ListenerNotFoundException as Schemas_ListenerNotFoundException,
  ListListenersRequest as Schemas_ListListenersRequest,
  ListListenersResponse as Schemas_ListListenersResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ProvisionByoipCidrRequest as Schemas_ProvisionByoipCidrRequest,
  ProvisionByoipCidrResponse as Schemas_ProvisionByoipCidrResponse,
  RemoveCustomRoutingEndpointsRequest as Schemas_RemoveCustomRoutingEndpointsRequest,
  RemoveEndpointsRequest as Schemas_RemoveEndpointsRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  TransactionInProgressException as Schemas_TransactionInProgressException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAcceleratorAttributesRequest as Schemas_UpdateAcceleratorAttributesRequest,
  UpdateAcceleratorAttributesResponse as Schemas_UpdateAcceleratorAttributesResponse,
  UpdateAcceleratorRequest as Schemas_UpdateAcceleratorRequest,
  UpdateAcceleratorResponse as Schemas_UpdateAcceleratorResponse,
  UpdateCrossAccountAttachmentRequest as Schemas_UpdateCrossAccountAttachmentRequest,
  UpdateCrossAccountAttachmentResponse as Schemas_UpdateCrossAccountAttachmentResponse,
  UpdateCustomRoutingAcceleratorAttributesRequest as Schemas_UpdateCustomRoutingAcceleratorAttributesRequest,
  UpdateCustomRoutingAcceleratorAttributesResponse as Schemas_UpdateCustomRoutingAcceleratorAttributesResponse,
  UpdateCustomRoutingAcceleratorRequest as Schemas_UpdateCustomRoutingAcceleratorRequest,
  UpdateCustomRoutingAcceleratorResponse as Schemas_UpdateCustomRoutingAcceleratorResponse,
  UpdateCustomRoutingListenerRequest as Schemas_UpdateCustomRoutingListenerRequest,
  UpdateCustomRoutingListenerResponse as Schemas_UpdateCustomRoutingListenerResponse,
  UpdateEndpointGroupRequest as Schemas_UpdateEndpointGroupRequest,
  UpdateEndpointGroupResponse as Schemas_UpdateEndpointGroupResponse,
  UpdateListenerRequest as Schemas_UpdateListenerRequest,
  UpdateListenerResponse as Schemas_UpdateListenerResponse,
  WithdrawByoipCidrRequest as Schemas_WithdrawByoipCidrRequest,
  WithdrawByoipCidrResponse as Schemas_WithdrawByoipCidrResponse,
} from "./schemas.js";

export const globalAcceleratorService: AwsServiceDefinition = {
  service: "com.amazonaws.globalaccelerator#GlobalAccelerator_V20180706",
  version: "2018-08-08",
  protocol: "awsJson1_1",
  signingName: "globalaccelerator",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://globalaccelerator.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://globalaccelerator.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://globalaccelerator.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://globalaccelerator.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://globalaccelerator.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://globalaccelerator.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://globalaccelerator-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://globalaccelerator-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://globalaccelerator-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://globalaccelerator-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://globalaccelerator-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://globalaccelerator-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://globalaccelerator.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://globalaccelerator.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://globalaccelerator.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://globalaccelerator.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://globalaccelerator.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://globalaccelerator.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://globalaccelerator-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://globalaccelerator-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://globalaccelerator-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://globalaccelerator-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://globalaccelerator-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://globalaccelerator-fips.{region}.api.amazonwebservices.eu",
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

const globalAcceleratorErrorEndpointAlreadyExistsException = {
  name: "EndpointAlreadyExistsException",
  retryable: null,
  schema: Schemas_EndpointAlreadyExistsException,
};

const globalAcceleratorErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: Schemas_InvalidArgumentException,
};

const globalAcceleratorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const globalAcceleratorErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const globalAcceleratorErrorEndpointGroupNotFoundException = {
  name: "EndpointGroupNotFoundException",
  retryable: null,
  schema: Schemas_EndpointGroupNotFoundException,
};

const globalAcceleratorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const globalAcceleratorErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const globalAcceleratorErrorTransactionInProgressException = {
  name: "TransactionInProgressException",
  retryable: null,
  schema: Schemas_TransactionInProgressException,
};

const globalAcceleratorErrorByoipCidrNotFoundException = {
  name: "ByoipCidrNotFoundException",
  retryable: null,
  schema: Schemas_ByoipCidrNotFoundException,
};

const globalAcceleratorErrorIncorrectCidrStateException = {
  name: "IncorrectCidrStateException",
  retryable: null,
  schema: Schemas_IncorrectCidrStateException,
};

const globalAcceleratorErrorEndpointGroupAlreadyExistsException = {
  name: "EndpointGroupAlreadyExistsException",
  retryable: null,
  schema: Schemas_EndpointGroupAlreadyExistsException,
};

const globalAcceleratorErrorInvalidPortRangeException = {
  name: "InvalidPortRangeException",
  retryable: null,
  schema: Schemas_InvalidPortRangeException,
};

const globalAcceleratorErrorAcceleratorNotFoundException = {
  name: "AcceleratorNotFoundException",
  retryable: null,
  schema: Schemas_AcceleratorNotFoundException,
};

const globalAcceleratorErrorListenerNotFoundException = {
  name: "ListenerNotFoundException",
  retryable: null,
  schema: Schemas_ListenerNotFoundException,
};

const globalAcceleratorErrorAcceleratorNotDisabledException = {
  name: "AcceleratorNotDisabledException",
  retryable: null,
  schema: Schemas_AcceleratorNotDisabledException,
};

const globalAcceleratorErrorAssociatedListenerFoundException = {
  name: "AssociatedListenerFoundException",
  retryable: null,
  schema: Schemas_AssociatedListenerFoundException,
};

const globalAcceleratorErrorAttachmentNotFoundException = {
  name: "AttachmentNotFoundException",
  retryable: null,
  schema: Schemas_AttachmentNotFoundException,
};

const globalAcceleratorErrorAssociatedEndpointGroupFoundException = {
  name: "AssociatedEndpointGroupFoundException",
  retryable: null,
  schema: Schemas_AssociatedEndpointGroupFoundException,
};

const globalAcceleratorErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const globalAcceleratorErrorEndpointNotFoundException = {
  name: "EndpointNotFoundException",
  retryable: null,
  schema: Schemas_EndpointNotFoundException,
};

const addCustomRoutingEndpointsOperation = () =>
  ({
    name: "AddCustomRoutingEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.AddCustomRoutingEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddCustomRoutingEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddCustomRoutingEndpointsRequest,
    output: Schemas_AddCustomRoutingEndpointsResponse,
    errors: [
      globalAcceleratorErrorEndpointAlreadyExistsException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorConflictException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const addEndpointsOperation = () =>
  ({
    name: "AddEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.AddEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AddEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AddEndpointsRequest,
    output: Schemas_AddEndpointsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const advertiseByoipCidrOperation = () =>
  ({
    name: "AdvertiseByoipCidr",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.AdvertiseByoipCidr",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AdvertiseByoipCidrRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AdvertiseByoipCidrRequest,
    output: Schemas_AdvertiseByoipCidrResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorByoipCidrNotFoundException,
      globalAcceleratorErrorIncorrectCidrStateException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const allowCustomRoutingTrafficOperation = () =>
  ({
    name: "AllowCustomRoutingTraffic",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.AllowCustomRoutingTraffic",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AllowCustomRoutingTrafficRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AllowCustomRoutingTrafficRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createAcceleratorOperation = () =>
  ({
    name: "CreateAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.CreateAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAcceleratorRequest,
    output: Schemas_CreateAcceleratorResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createCrossAccountAttachmentOperation = () =>
  ({
    name: "CreateCrossAccountAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.CreateCrossAccountAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateCrossAccountAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCrossAccountAttachmentRequest,
    output: Schemas_CreateCrossAccountAttachmentResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createCustomRoutingAcceleratorOperation = () =>
  ({
    name: "CreateCustomRoutingAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateCustomRoutingAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCustomRoutingAcceleratorRequest,
    output: Schemas_CreateCustomRoutingAcceleratorResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createCustomRoutingEndpointGroupOperation = () =>
  ({
    name: "CreateCustomRoutingEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateCustomRoutingEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCustomRoutingEndpointGroupRequest,
    output: Schemas_CreateCustomRoutingEndpointGroupResponse,
    errors: [
      globalAcceleratorErrorEndpointGroupAlreadyExistsException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidPortRangeException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createCustomRoutingListenerOperation = () =>
  ({
    name: "CreateCustomRoutingListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.CreateCustomRoutingListener",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateCustomRoutingListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCustomRoutingListenerRequest,
    output: Schemas_CreateCustomRoutingListenerResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidPortRangeException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createEndpointGroupOperation = () =>
  ({
    name: "CreateEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.CreateEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateEndpointGroupRequest,
    output: Schemas_CreateEndpointGroupResponse,
    errors: [
      globalAcceleratorErrorEndpointGroupAlreadyExistsException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const createListenerOperation = () =>
  ({
    name: "CreateListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.CreateListener",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateListenerRequest,
    output: Schemas_CreateListenerResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidPortRangeException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteAcceleratorOperation = () =>
  ({
    name: "DeleteAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DeleteAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAcceleratorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorAcceleratorNotDisabledException,
      globalAcceleratorErrorAssociatedListenerFoundException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteCrossAccountAttachmentOperation = () =>
  ({
    name: "DeleteCrossAccountAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DeleteCrossAccountAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCrossAccountAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCrossAccountAttachmentRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorAttachmentNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteCustomRoutingAcceleratorOperation = () =>
  ({
    name: "DeleteCustomRoutingAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCustomRoutingAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCustomRoutingAcceleratorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorAcceleratorNotDisabledException,
      globalAcceleratorErrorAssociatedListenerFoundException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteCustomRoutingEndpointGroupOperation = () =>
  ({
    name: "DeleteCustomRoutingEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCustomRoutingEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCustomRoutingEndpointGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteCustomRoutingListenerOperation = () =>
  ({
    name: "DeleteCustomRoutingListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DeleteCustomRoutingListener",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCustomRoutingListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCustomRoutingListenerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorAssociatedEndpointGroupFoundException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteEndpointGroupOperation = () =>
  ({
    name: "DeleteEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DeleteEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEndpointGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deleteListenerOperation = () =>
  ({
    name: "DeleteListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DeleteListener",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteListenerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorAssociatedEndpointGroupFoundException,
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const denyCustomRoutingTrafficOperation = () =>
  ({
    name: "DenyCustomRoutingTraffic",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DenyCustomRoutingTraffic",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DenyCustomRoutingTrafficRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DenyCustomRoutingTrafficRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const deprovisionByoipCidrOperation = () =>
  ({
    name: "DeprovisionByoipCidr",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DeprovisionByoipCidr",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeprovisionByoipCidrRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeprovisionByoipCidrRequest,
    output: Schemas_DeprovisionByoipCidrResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorByoipCidrNotFoundException,
      globalAcceleratorErrorIncorrectCidrStateException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeAcceleratorOperation = () =>
  ({
    name: "DescribeAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DescribeAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAcceleratorRequest,
    output: Schemas_DescribeAcceleratorResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeAcceleratorAttributesOperation = () =>
  ({
    name: "DescribeAcceleratorAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DescribeAcceleratorAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAcceleratorAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAcceleratorAttributesRequest,
    output: Schemas_DescribeAcceleratorAttributesResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeCrossAccountAttachmentOperation = () =>
  ({
    name: "DescribeCrossAccountAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DescribeCrossAccountAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCrossAccountAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCrossAccountAttachmentRequest,
    output: Schemas_DescribeCrossAccountAttachmentResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorAttachmentNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeCustomRoutingAcceleratorOperation = () =>
  ({
    name: "DescribeCustomRoutingAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCustomRoutingAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCustomRoutingAcceleratorRequest,
    output: Schemas_DescribeCustomRoutingAcceleratorResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeCustomRoutingAcceleratorAttributesOperation = () =>
  ({
    name: "DescribeCustomRoutingAcceleratorAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCustomRoutingAcceleratorAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCustomRoutingAcceleratorAttributesRequest,
    output: Schemas_DescribeCustomRoutingAcceleratorAttributesResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeCustomRoutingEndpointGroupOperation = () =>
  ({
    name: "DescribeCustomRoutingEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCustomRoutingEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCustomRoutingEndpointGroupRequest,
    output: Schemas_DescribeCustomRoutingEndpointGroupResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeCustomRoutingListenerOperation = () =>
  ({
    name: "DescribeCustomRoutingListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.DescribeCustomRoutingListener",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCustomRoutingListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCustomRoutingListenerRequest,
    output: Schemas_DescribeCustomRoutingListenerResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeEndpointGroupOperation = () =>
  ({
    name: "DescribeEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DescribeEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEndpointGroupRequest,
    output: Schemas_DescribeEndpointGroupResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const describeListenerOperation = () =>
  ({
    name: "DescribeListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.DescribeListener",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeListenerRequest,
    output: Schemas_DescribeListenerResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listAcceleratorsOperation = () =>
  ({
    name: "ListAccelerators",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListAccelerators",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAcceleratorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAcceleratorsRequest,
    output: Schemas_ListAcceleratorsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listByoipCidrsOperation = () =>
  ({
    name: "ListByoipCidrs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListByoipCidrs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListByoipCidrsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListByoipCidrsRequest,
    output: Schemas_ListByoipCidrsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCrossAccountAttachmentsOperation = () =>
  ({
    name: "ListCrossAccountAttachments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListCrossAccountAttachments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCrossAccountAttachmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCrossAccountAttachmentsRequest,
    output: Schemas_ListCrossAccountAttachmentsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCrossAccountResourceAccountsOperation = () =>
  ({
    name: "ListCrossAccountResourceAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.ListCrossAccountResourceAccounts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListCrossAccountResourceAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCrossAccountResourceAccountsRequest,
    output: Schemas_ListCrossAccountResourceAccountsResponse,
    errors: [
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCrossAccountResourcesOperation = () =>
  ({
    name: "ListCrossAccountResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListCrossAccountResources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCrossAccountResourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCrossAccountResourcesRequest,
    output: Schemas_ListCrossAccountResourcesResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCustomRoutingAcceleratorsOperation = () =>
  ({
    name: "ListCustomRoutingAccelerators",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.ListCustomRoutingAccelerators",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCustomRoutingAcceleratorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCustomRoutingAcceleratorsRequest,
    output: Schemas_ListCustomRoutingAcceleratorsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCustomRoutingEndpointGroupsOperation = () =>
  ({
    name: "ListCustomRoutingEndpointGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCustomRoutingEndpointGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCustomRoutingEndpointGroupsRequest,
    output: Schemas_ListCustomRoutingEndpointGroupsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCustomRoutingListenersOperation = () =>
  ({
    name: "ListCustomRoutingListeners",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListCustomRoutingListeners",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCustomRoutingListenersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCustomRoutingListenersRequest,
    output: Schemas_ListCustomRoutingListenersResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCustomRoutingPortMappingsOperation = () =>
  ({
    name: "ListCustomRoutingPortMappings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.ListCustomRoutingPortMappings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCustomRoutingPortMappingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCustomRoutingPortMappingsRequest,
    output: Schemas_ListCustomRoutingPortMappingsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listCustomRoutingPortMappingsByDestinationOperation = () =>
  ({
    name: "ListCustomRoutingPortMappingsByDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCustomRoutingPortMappingsByDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCustomRoutingPortMappingsByDestinationRequest,
    output: Schemas_ListCustomRoutingPortMappingsByDestinationResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorEndpointNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listEndpointGroupsOperation = () =>
  ({
    name: "ListEndpointGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListEndpointGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEndpointGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEndpointGroupsRequest,
    output: Schemas_ListEndpointGroupsResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listListenersOperation = () =>
  ({
    name: "ListListeners",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListListeners",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListListenersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListListenersRequest,
    output: Schemas_ListListenersResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidNextTokenException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorAttachmentNotFoundException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const provisionByoipCidrOperation = () =>
  ({
    name: "ProvisionByoipCidr",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.ProvisionByoipCidr",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ProvisionByoipCidrRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ProvisionByoipCidrRequest,
    output: Schemas_ProvisionByoipCidrResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorIncorrectCidrStateException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const removeCustomRoutingEndpointsOperation = () =>
  ({
    name: "RemoveCustomRoutingEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveCustomRoutingEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveCustomRoutingEndpointsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorEndpointNotFoundException,
      globalAcceleratorErrorConflictException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const removeEndpointsOperation = () =>
  ({
    name: "RemoveEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.RemoveEndpoints",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RemoveEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RemoveEndpointsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.TagResource",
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
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.UntagResource",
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
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateAcceleratorOperation = () =>
  ({
    name: "UpdateAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.UpdateAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAcceleratorRequest,
    output: Schemas_UpdateAcceleratorResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorConflictException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateAcceleratorAttributesOperation = () =>
  ({
    name: "UpdateAcceleratorAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.UpdateAcceleratorAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAcceleratorAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAcceleratorAttributesRequest,
    output: Schemas_UpdateAcceleratorAttributesResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateCrossAccountAttachmentOperation = () =>
  ({
    name: "UpdateCrossAccountAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.UpdateCrossAccountAttachment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCrossAccountAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCrossAccountAttachmentRequest,
    output: Schemas_UpdateCrossAccountAttachmentResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorAttachmentNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateCustomRoutingAcceleratorOperation = () =>
  ({
    name: "UpdateCustomRoutingAccelerator",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCustomRoutingAcceleratorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCustomRoutingAcceleratorRequest,
    output: Schemas_UpdateCustomRoutingAcceleratorResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorConflictException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateCustomRoutingAcceleratorAttributesOperation = () =>
  ({
    name: "UpdateCustomRoutingAcceleratorAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCustomRoutingAcceleratorAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCustomRoutingAcceleratorAttributesRequest,
    output: Schemas_UpdateCustomRoutingAcceleratorAttributesResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorAcceleratorNotFoundException,
      globalAcceleratorErrorTransactionInProgressException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateCustomRoutingListenerOperation = () =>
  ({
    name: "UpdateCustomRoutingListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.UpdateCustomRoutingListener",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateCustomRoutingListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateCustomRoutingListenerRequest,
    output: Schemas_UpdateCustomRoutingListenerResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidPortRangeException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateEndpointGroupOperation = () =>
  ({
    name: "UpdateEndpointGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.UpdateEndpointGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEndpointGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEndpointGroupRequest,
    output: Schemas_UpdateEndpointGroupResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorEndpointGroupNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const updateListenerOperation = () =>
  ({
    name: "UpdateListener",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.UpdateListener",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateListenerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateListenerRequest,
    output: Schemas_UpdateListenerResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorInvalidPortRangeException,
      globalAcceleratorErrorLimitExceededException,
      globalAcceleratorErrorListenerNotFoundException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

const withdrawByoipCidrOperation = () =>
  ({
    name: "WithdrawByoipCidr",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "GlobalAccelerator_V20180706.WithdrawByoipCidr",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_WithdrawByoipCidrRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_WithdrawByoipCidrRequest,
    output: Schemas_WithdrawByoipCidrResponse,
    errors: [
      globalAcceleratorErrorInvalidArgumentException,
      globalAcceleratorErrorAccessDeniedException,
      globalAcceleratorErrorByoipCidrNotFoundException,
      globalAcceleratorErrorIncorrectCidrStateException,
      globalAcceleratorErrorInternalServiceErrorException,
    ],
  }) as const;

/** Associate a virtual private cloud (VPC) subnet endpoint with your custom routing accelerator. */
export const makeAddCustomRoutingEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      addCustomRoutingEndpointsOperation(),
    ),
  );

/** Add endpoints to an endpoint group. The AddEndpoints API operation is the recommended option for adding endpoints. The alternative options are to add endpoints when you create an endpoint group (with the CreateEndpointGroup API) or when you update an endpoint group (with the UpdateEndpointGroup API). */
export const makeAddEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(addEndpointsOperation()),
  );

/** Advertises an IPv4 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of propagation delays. */
export const makeAdvertiseByoipCidr = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(advertiseByoipCidrOperation()),
  );

/** Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that can receive traffic for a custom routing accelerator. You can allow traffic to all destinations in the subnet endpoint, or allow traffic to a specified list of destination IP addresses and ports in the subnet. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group. Success means AWS accepted the request. */
export const makeAllowCustomRoutingTraffic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      allowCustomRoutingTrafficOperation(),
    ),
  );

/** Create an accelerator. An accelerator includes one or more listeners that process inbound connections and direct traffic to one or more endpoint groups, each of which includes endpoints, such as Network Load Balancers. */
export const makeCreateAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(createAcceleratorOperation()),
  );

/** Create a cross-account attachment in Global Accelerator. You create a cross-account attachment to specify the principals who have permission to work with resources in accelerators in their own account. You specify, in the same attachment, the resources that are shared. */
export const makeCreateCrossAccountAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCrossAccountAttachmentOperation(),
    ),
  );

/** Create a custom routing accelerator. A custom routing accelerator directs traffic to one of possibly thousands of Amazon EC2 instance destinations running in a single or multiple virtual private clouds (VPC) subnet endpoints. */
export const makeCreateCustomRoutingAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCustomRoutingAcceleratorOperation(),
    ),
  );

/** Create an endpoint group for the specified listener for a custom routing accelerator. An endpoint group is a collection of endpoints in one Amazon Web Services Region. */
export const makeCreateCustomRoutingEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCustomRoutingEndpointGroupOperation(),
    ),
  );

/** Create a listener to process inbound connections from clients to a custom routing accelerator. Connections arrive to assigned static IP addresses on the port range that you specify. */
export const makeCreateCustomRoutingListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCustomRoutingListenerOperation(),
    ),
  );

/** Create an endpoint group for the specified listener. An endpoint group is a collection of endpoints in one Amazon Web Services Region. A resource must be valid and active when you add it as an endpoint. */
export const makeCreateEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(createEndpointGroupOperation()),
  );

/** Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. */
export const makeCreateListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(createListenerOperation()),
  );

/** Delete an accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set Enabled to false. Success means AWS accepted the request. */
export const makeDeleteAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(deleteAcceleratorOperation()),
  );

/** Delete a cross-account attachment. When you delete an attachment, Global Accelerator revokes the permission to use the resources in the attachment from all principals in the list of principals. Global Accelerator revokes the permission for specific resources. Success means AWS accepted the request. */
export const makeDeleteCrossAccountAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCrossAccountAttachmentOperation(),
    ),
  );

/** Delete a custom routing accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set Enabled to false. Success means AWS accepted the request. */
export const makeDeleteCustomRoutingAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCustomRoutingAcceleratorOperation(),
    ),
  );

/** Delete an endpoint group from a listener for a custom routing accelerator. Success means AWS accepted the request. */
export const makeDeleteCustomRoutingEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCustomRoutingEndpointGroupOperation(),
    ),
  );

/** Delete a listener for a custom routing accelerator. Success means AWS accepted the request. */
export const makeDeleteCustomRoutingListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCustomRoutingListenerOperation(),
    ),
  );

/** Delete an endpoint group from a listener. Success means AWS accepted the request. */
export const makeDeleteEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(deleteEndpointGroupOperation()),
  );

/** Delete a listener from an accelerator. Success means AWS accepted the request. */
export const makeDeleteListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(deleteListenerOperation()),
  );

/** Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that cannot receive traffic for a custom routing accelerator. You can deny traffic to all destinations in the VPC endpoint, or deny traffic to a specified list of destination IP addresses and ports. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group. Success means AWS accepted the request. */
export const makeDenyCustomRoutingTraffic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      denyCustomRoutingTrafficOperation(),
    ),
  );

/** Releases the specified address range that you provisioned to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. */
export const makeDeprovisionByoipCidr = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deprovisionByoipCidrOperation(),
    ),
  );

/** Describe an accelerator. */
export const makeDescribeAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(describeAcceleratorOperation()),
  );

/** Describe the attributes of an accelerator. */
export const makeDescribeAcceleratorAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeAcceleratorAttributesOperation(),
    ),
  );

/** Gets configuration information about a cross-account attachment. */
export const makeDescribeCrossAccountAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCrossAccountAttachmentOperation(),
    ),
  );

/** Describe a custom routing accelerator. */
export const makeDescribeCustomRoutingAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingAcceleratorOperation(),
    ),
  );

/** Describe the attributes of a custom routing accelerator. */
export const makeDescribeCustomRoutingAcceleratorAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingAcceleratorAttributesOperation(),
    ),
  );

/** Describe an endpoint group for a custom routing accelerator. */
export const makeDescribeCustomRoutingEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingEndpointGroupOperation(),
    ),
  );

/** The description of a listener for a custom routing accelerator. */
export const makeDescribeCustomRoutingListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingListenerOperation(),
    ),
  );

/** Describe an endpoint group. */
export const makeDescribeEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeEndpointGroupOperation(),
    ),
  );

/** Describe a listener. */
export const makeDescribeListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(describeListenerOperation()),
  );

/** List the accelerators for an Amazon Web Services account. This call returns one page. Use listAcceleratorsPages to read subsequent pages. */
export const makeListAccelerators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listAcceleratorsOperation()),
  );

/** Lists the IP address ranges that were specified in calls to ProvisionByoipCidr, including the current state and a history of state changes. This call returns one page. Use listByoipCidrsPages to read subsequent pages. */
export const makeListByoipCidrs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listByoipCidrsOperation()),
  );

/** List the cross-account attachments that have been created in Global Accelerator. This call returns one page. Use listCrossAccountAttachmentsPages to read subsequent pages. */
export const makeListCrossAccountAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCrossAccountAttachmentsOperation(),
    ),
  );

/** List the accounts that have cross-account resources. */
export const makeListCrossAccountResourceAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCrossAccountResourceAccountsOperation(),
    ),
  );

/** List the cross-account resources available to work with. This call returns one page. Use listCrossAccountResourcesPages to read subsequent pages. */
export const makeListCrossAccountResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCrossAccountResourcesOperation(),
    ),
  );

/** List the custom routing accelerators for an Amazon Web Services account. This call returns one page. Use listCustomRoutingAcceleratorsPages to read subsequent pages. */
export const makeListCustomRoutingAccelerators = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingAcceleratorsOperation(),
    ),
  );

/** List the endpoint groups that are associated with a listener for a custom routing accelerator. This call returns one page. Use listCustomRoutingEndpointGroupsPages to read subsequent pages. */
export const makeListCustomRoutingEndpointGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingEndpointGroupsOperation(),
    ),
  );

/** List the listeners for a custom routing accelerator. This call returns one page. Use listCustomRoutingListenersPages to read subsequent pages. */
export const makeListCustomRoutingListeners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingListenersOperation(),
    ),
  );

/** Provides a complete mapping from the public accelerator IP address and port to destination EC2 instance IP addresses and ports in the virtual public cloud (VPC) subnet endpoint for a custom routing accelerator. For each subnet endpoint that you add, Global Accelerator creates a new static port mapping for the accelerator. The port mappings don't change after Global Accelerator generates them, so you can retrieve and cache the full mapping on your servers. This call returns one page. Use listCustomRoutingPortMappingsPages to read subsequent pages. */
export const makeListCustomRoutingPortMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingPortMappingsOperation(),
    ),
  );

/** List the port mappings for a specific EC2 instance (destination) in a VPC subnet endpoint. The response is the mappings for one destination IP address. This is useful when your subnet endpoint has mappings that span multiple custom routing accelerators in your account, or for scenarios where you only want to list the port mappings for a specific destination instance. This call returns one page. Use listCustomRoutingPortMappingsByDestinationPages to read subsequent pages. */
export const makeListCustomRoutingPortMappingsByDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingPortMappingsByDestinationOperation(),
    ),
  );

/** List the endpoint groups that are associated with a listener. This call returns one page. Use listEndpointGroupsPages to read subsequent pages. */
export const makeListEndpointGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listEndpointGroupsOperation()),
  );

/** List the listeners for an accelerator. This call returns one page. Use listListenersPages to read subsequent pages. */
export const makeListListeners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listListenersOperation()),
  );

/** List all tags for an accelerator. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listTagsForResourceOperation()),
  );

/** Provisions an IP address range to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised using AdvertiseByoipCidr. */
export const makeProvisionByoipCidr = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(provisionByoipCidrOperation()),
  );

/** Remove endpoints from a custom routing accelerator. Success means AWS accepted the request. */
export const makeRemoveCustomRoutingEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      removeCustomRoutingEndpointsOperation(),
    ),
  );

/** Remove endpoints from an endpoint group. Success means AWS accepted the request. */
export const makeRemoveEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(removeEndpointsOperation()),
  );

/** Add tags to an accelerator resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(tagResourceOperation()),
  );

/** Remove tags from a Global Accelerator resource. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from an accelerator that was already removed. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(untagResourceOperation()),
  );

/** Update an accelerator to make changes, such as the following: */
export const makeUpdateAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(updateAcceleratorOperation()),
  );

/** Update the attributes for an accelerator. */
export const makeUpdateAcceleratorAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateAcceleratorAttributesOperation(),
    ),
  );

/** Update a cross-account attachment to add or remove principals or resources. When you update an attachment to remove a principal (account ID or accelerator) or a resource, Global Accelerator revokes the permission for specific resources. */
export const makeUpdateCrossAccountAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCrossAccountAttachmentOperation(),
    ),
  );

/** Update a custom routing accelerator. */
export const makeUpdateCustomRoutingAccelerator = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCustomRoutingAcceleratorOperation(),
    ),
  );

/** Update the attributes for a custom routing accelerator. */
export const makeUpdateCustomRoutingAcceleratorAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCustomRoutingAcceleratorAttributesOperation(),
    ),
  );

/** Update a listener for a custom routing accelerator. */
export const makeUpdateCustomRoutingListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCustomRoutingListenerOperation(),
    ),
  );

/** Update an endpoint group. A resource must be valid and active when you add it as an endpoint. */
export const makeUpdateEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(updateEndpointGroupOperation()),
  );

/** Update a listener. */
export const makeUpdateListener = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(updateListenerOperation()),
  );

/** Stops advertising an address range that is provisioned as an address pool. You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time. */
export const makeWithdrawByoipCidr = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(withdrawByoipCidrOperation()),
  );

/** The makeGlobalAcceleratorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGlobalAcceleratorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(globalAcceleratorService);
    const bindOperationPages = aws.bindOperationPages(globalAcceleratorService);
    const listAcceleratorsOperationDefinition = listAcceleratorsOperation();
    const listByoipCidrsOperationDefinition = listByoipCidrsOperation();
    const listCrossAccountAttachmentsOperationDefinition =
      listCrossAccountAttachmentsOperation();
    const listCrossAccountResourcesOperationDefinition =
      listCrossAccountResourcesOperation();
    const listCustomRoutingAcceleratorsOperationDefinition =
      listCustomRoutingAcceleratorsOperation();
    const listCustomRoutingEndpointGroupsOperationDefinition =
      listCustomRoutingEndpointGroupsOperation();
    const listCustomRoutingListenersOperationDefinition =
      listCustomRoutingListenersOperation();
    const listCustomRoutingPortMappingsOperationDefinition =
      listCustomRoutingPortMappingsOperation();
    const listCustomRoutingPortMappingsByDestinationOperationDefinition =
      listCustomRoutingPortMappingsByDestinationOperation();
    const listEndpointGroupsOperationDefinition = listEndpointGroupsOperation();
    const listListenersOperationDefinition = listListenersOperation();
    return {
      /** Associate a virtual private cloud (VPC) subnet endpoint with your custom routing accelerator. */
      addCustomRoutingEndpoints: bindOperation(
        addCustomRoutingEndpointsOperation(),
      ),
      /** Add endpoints to an endpoint group. The AddEndpoints API operation is the recommended option for adding endpoints. The alternative options are to add endpoints when you create an endpoint group (with the CreateEndpointGroup API) or when you update an endpoint group (with the UpdateEndpointGroup API). */
      addEndpoints: bindOperation(addEndpointsOperation()),
      /** Advertises an IPv4 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of propagation delays. */
      advertiseByoipCidr: bindOperation(advertiseByoipCidrOperation()),
      /** Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that can receive traffic for a custom routing accelerator. You can allow traffic to all destinations in the subnet endpoint, or allow traffic to a specified list of destination IP addresses and ports in the subnet. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group. Success means AWS accepted the request. */
      allowCustomRoutingTraffic: bindOperation(
        allowCustomRoutingTrafficOperation(),
      ),
      /** Create an accelerator. An accelerator includes one or more listeners that process inbound connections and direct traffic to one or more endpoint groups, each of which includes endpoints, such as Network Load Balancers. */
      createAccelerator: bindOperation(createAcceleratorOperation()),
      /** Create a cross-account attachment in Global Accelerator. You create a cross-account attachment to specify the principals who have permission to work with resources in accelerators in their own account. You specify, in the same attachment, the resources that are shared. */
      createCrossAccountAttachment: bindOperation(
        createCrossAccountAttachmentOperation(),
      ),
      /** Create a custom routing accelerator. A custom routing accelerator directs traffic to one of possibly thousands of Amazon EC2 instance destinations running in a single or multiple virtual private clouds (VPC) subnet endpoints. */
      createCustomRoutingAccelerator: bindOperation(
        createCustomRoutingAcceleratorOperation(),
      ),
      /** Create an endpoint group for the specified listener for a custom routing accelerator. An endpoint group is a collection of endpoints in one Amazon Web Services Region. */
      createCustomRoutingEndpointGroup: bindOperation(
        createCustomRoutingEndpointGroupOperation(),
      ),
      /** Create a listener to process inbound connections from clients to a custom routing accelerator. Connections arrive to assigned static IP addresses on the port range that you specify. */
      createCustomRoutingListener: bindOperation(
        createCustomRoutingListenerOperation(),
      ),
      /** Create an endpoint group for the specified listener. An endpoint group is a collection of endpoints in one Amazon Web Services Region. A resource must be valid and active when you add it as an endpoint. */
      createEndpointGroup: bindOperation(createEndpointGroupOperation()),
      /** Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. */
      createListener: bindOperation(createListenerOperation()),
      /** Delete an accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set Enabled to false. Success means AWS accepted the request. */
      deleteAccelerator: bindOperation(deleteAcceleratorOperation()),
      /** Delete a cross-account attachment. When you delete an attachment, Global Accelerator revokes the permission to use the resources in the attachment from all principals in the list of principals. Global Accelerator revokes the permission for specific resources. Success means AWS accepted the request. */
      deleteCrossAccountAttachment: bindOperation(
        deleteCrossAccountAttachmentOperation(),
      ),
      /** Delete a custom routing accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set Enabled to false. Success means AWS accepted the request. */
      deleteCustomRoutingAccelerator: bindOperation(
        deleteCustomRoutingAcceleratorOperation(),
      ),
      /** Delete an endpoint group from a listener for a custom routing accelerator. Success means AWS accepted the request. */
      deleteCustomRoutingEndpointGroup: bindOperation(
        deleteCustomRoutingEndpointGroupOperation(),
      ),
      /** Delete a listener for a custom routing accelerator. Success means AWS accepted the request. */
      deleteCustomRoutingListener: bindOperation(
        deleteCustomRoutingListenerOperation(),
      ),
      /** Delete an endpoint group from a listener. Success means AWS accepted the request. */
      deleteEndpointGroup: bindOperation(deleteEndpointGroupOperation()),
      /** Delete a listener from an accelerator. Success means AWS accepted the request. */
      deleteListener: bindOperation(deleteListenerOperation()),
      /** Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that cannot receive traffic for a custom routing accelerator. You can deny traffic to all destinations in the VPC endpoint, or deny traffic to a specified list of destination IP addresses and ports. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group. Success means AWS accepted the request. */
      denyCustomRoutingTraffic: bindOperation(
        denyCustomRoutingTrafficOperation(),
      ),
      /** Releases the specified address range that you provisioned to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. */
      deprovisionByoipCidr: bindOperation(deprovisionByoipCidrOperation()),
      /** Describe an accelerator. */
      describeAccelerator: bindOperation(describeAcceleratorOperation()),
      /** Describe the attributes of an accelerator. */
      describeAcceleratorAttributes: bindOperation(
        describeAcceleratorAttributesOperation(),
      ),
      /** Gets configuration information about a cross-account attachment. */
      describeCrossAccountAttachment: bindOperation(
        describeCrossAccountAttachmentOperation(),
      ),
      /** Describe a custom routing accelerator. */
      describeCustomRoutingAccelerator: bindOperation(
        describeCustomRoutingAcceleratorOperation(),
      ),
      /** Describe the attributes of a custom routing accelerator. */
      describeCustomRoutingAcceleratorAttributes: bindOperation(
        describeCustomRoutingAcceleratorAttributesOperation(),
      ),
      /** Describe an endpoint group for a custom routing accelerator. */
      describeCustomRoutingEndpointGroup: bindOperation(
        describeCustomRoutingEndpointGroupOperation(),
      ),
      /** The description of a listener for a custom routing accelerator. */
      describeCustomRoutingListener: bindOperation(
        describeCustomRoutingListenerOperation(),
      ),
      /** Describe an endpoint group. */
      describeEndpointGroup: bindOperation(describeEndpointGroupOperation()),
      /** Describe a listener. */
      describeListener: bindOperation(describeListenerOperation()),
      /** List the accelerators for an Amazon Web Services account. This call returns one page. Use listAcceleratorsPages to read subsequent pages. */
      listAccelerators: bindOperation(listAcceleratorsOperationDefinition),
      /** Lists the IP address ranges that were specified in calls to ProvisionByoipCidr, including the current state and a history of state changes. This call returns one page. Use listByoipCidrsPages to read subsequent pages. */
      listByoipCidrs: bindOperation(listByoipCidrsOperationDefinition),
      /** List the cross-account attachments that have been created in Global Accelerator. This call returns one page. Use listCrossAccountAttachmentsPages to read subsequent pages. */
      listCrossAccountAttachments: bindOperation(
        listCrossAccountAttachmentsOperationDefinition,
      ),
      /** List the accounts that have cross-account resources. */
      listCrossAccountResourceAccounts: bindOperation(
        listCrossAccountResourceAccountsOperation(),
      ),
      /** List the cross-account resources available to work with. This call returns one page. Use listCrossAccountResourcesPages to read subsequent pages. */
      listCrossAccountResources: bindOperation(
        listCrossAccountResourcesOperationDefinition,
      ),
      /** List the custom routing accelerators for an Amazon Web Services account. This call returns one page. Use listCustomRoutingAcceleratorsPages to read subsequent pages. */
      listCustomRoutingAccelerators: bindOperation(
        listCustomRoutingAcceleratorsOperationDefinition,
      ),
      /** List the endpoint groups that are associated with a listener for a custom routing accelerator. This call returns one page. Use listCustomRoutingEndpointGroupsPages to read subsequent pages. */
      listCustomRoutingEndpointGroups: bindOperation(
        listCustomRoutingEndpointGroupsOperationDefinition,
      ),
      /** List the listeners for a custom routing accelerator. This call returns one page. Use listCustomRoutingListenersPages to read subsequent pages. */
      listCustomRoutingListeners: bindOperation(
        listCustomRoutingListenersOperationDefinition,
      ),
      /** Provides a complete mapping from the public accelerator IP address and port to destination EC2 instance IP addresses and ports in the virtual public cloud (VPC) subnet endpoint for a custom routing accelerator. For each subnet endpoint that you add, Global Accelerator creates a new static port mapping for the accelerator. The port mappings don't change after Global Accelerator generates them, so you can retrieve and cache the full mapping on your servers. This call returns one page. Use listCustomRoutingPortMappingsPages to read subsequent pages. */
      listCustomRoutingPortMappings: bindOperation(
        listCustomRoutingPortMappingsOperationDefinition,
      ),
      /** List the port mappings for a specific EC2 instance (destination) in a VPC subnet endpoint. The response is the mappings for one destination IP address. This is useful when your subnet endpoint has mappings that span multiple custom routing accelerators in your account, or for scenarios where you only want to list the port mappings for a specific destination instance. This call returns one page. Use listCustomRoutingPortMappingsByDestinationPages to read subsequent pages. */
      listCustomRoutingPortMappingsByDestination: bindOperation(
        listCustomRoutingPortMappingsByDestinationOperationDefinition,
      ),
      /** List the endpoint groups that are associated with a listener. This call returns one page. Use listEndpointGroupsPages to read subsequent pages. */
      listEndpointGroups: bindOperation(listEndpointGroupsOperationDefinition),
      /** List the listeners for an accelerator. This call returns one page. Use listListenersPages to read subsequent pages. */
      listListeners: bindOperation(listListenersOperationDefinition),
      /** List all tags for an accelerator. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Provisions an IP address range to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised using AdvertiseByoipCidr. */
      provisionByoipCidr: bindOperation(provisionByoipCidrOperation()),
      /** Remove endpoints from a custom routing accelerator. Success means AWS accepted the request. */
      removeCustomRoutingEndpoints: bindOperation(
        removeCustomRoutingEndpointsOperation(),
      ),
      /** Remove endpoints from an endpoint group. Success means AWS accepted the request. */
      removeEndpoints: bindOperation(removeEndpointsOperation()),
      /** Add tags to an accelerator resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove tags from a Global Accelerator resource. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from an accelerator that was already removed. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update an accelerator to make changes, such as the following: */
      updateAccelerator: bindOperation(updateAcceleratorOperation()),
      /** Update the attributes for an accelerator. */
      updateAcceleratorAttributes: bindOperation(
        updateAcceleratorAttributesOperation(),
      ),
      /** Update a cross-account attachment to add or remove principals or resources. When you update an attachment to remove a principal (account ID or accelerator) or a resource, Global Accelerator revokes the permission for specific resources. */
      updateCrossAccountAttachment: bindOperation(
        updateCrossAccountAttachmentOperation(),
      ),
      /** Update a custom routing accelerator. */
      updateCustomRoutingAccelerator: bindOperation(
        updateCustomRoutingAcceleratorOperation(),
      ),
      /** Update the attributes for a custom routing accelerator. */
      updateCustomRoutingAcceleratorAttributes: bindOperation(
        updateCustomRoutingAcceleratorAttributesOperation(),
      ),
      /** Update a listener for a custom routing accelerator. */
      updateCustomRoutingListener: bindOperation(
        updateCustomRoutingListenerOperation(),
      ),
      /** Update an endpoint group. A resource must be valid and active when you add it as an endpoint. */
      updateEndpointGroup: bindOperation(updateEndpointGroupOperation()),
      /** Update a listener. */
      updateListener: bindOperation(updateListenerOperation()),
      /** Stops advertising an address range that is provisioned as an address pool. You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time. */
      withdrawByoipCidr: bindOperation(withdrawByoipCidrOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAcceleratorsPages: bindOperationPages(
        listAcceleratorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listByoipCidrsPages: bindOperationPages(
        listByoipCidrsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCrossAccountAttachmentsPages: bindOperationPages(
        listCrossAccountAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCrossAccountResourcesPages: bindOperationPages(
        listCrossAccountResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomRoutingAcceleratorsPages: bindOperationPages(
        listCustomRoutingAcceleratorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomRoutingEndpointGroupsPages: bindOperationPages(
        listCustomRoutingEndpointGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomRoutingListenersPages: bindOperationPages(
        listCustomRoutingListenersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomRoutingPortMappingsPages: bindOperationPages(
        listCustomRoutingPortMappingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomRoutingPortMappingsByDestinationPages: bindOperationPages(
        listCustomRoutingPortMappingsByDestinationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEndpointGroupsPages: bindOperationPages(
        listEndpointGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listListenersPages: bindOperationPages(listListenersOperationDefinition),
    };
  },
);
