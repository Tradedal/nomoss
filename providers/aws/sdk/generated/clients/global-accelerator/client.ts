import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceleratorNotDisabledException,
  AcceleratorNotFoundException,
  AccessDeniedException,
  AddCustomRoutingEndpointsRequest,
  AddCustomRoutingEndpointsResponse,
  AddEndpointsRequest,
  AddEndpointsResponse,
  AdvertiseByoipCidrRequest,
  AdvertiseByoipCidrResponse,
  AllowCustomRoutingTrafficRequest,
  AssociatedEndpointGroupFoundException,
  AssociatedListenerFoundException,
  AttachmentNotFoundException,
  ByoipCidrNotFoundException,
  ConflictException,
  CreateAcceleratorRequest,
  CreateAcceleratorResponse,
  CreateCrossAccountAttachmentRequest,
  CreateCrossAccountAttachmentResponse,
  CreateCustomRoutingAcceleratorRequest,
  CreateCustomRoutingAcceleratorResponse,
  CreateCustomRoutingEndpointGroupRequest,
  CreateCustomRoutingEndpointGroupResponse,
  CreateCustomRoutingListenerRequest,
  CreateCustomRoutingListenerResponse,
  CreateEndpointGroupRequest,
  CreateEndpointGroupResponse,
  CreateListenerRequest,
  CreateListenerResponse,
  DeleteAcceleratorRequest,
  DeleteCrossAccountAttachmentRequest,
  DeleteCustomRoutingAcceleratorRequest,
  DeleteCustomRoutingEndpointGroupRequest,
  DeleteCustomRoutingListenerRequest,
  DeleteEndpointGroupRequest,
  DeleteListenerRequest,
  DenyCustomRoutingTrafficRequest,
  DeprovisionByoipCidrRequest,
  DeprovisionByoipCidrResponse,
  DescribeAcceleratorAttributesRequest,
  DescribeAcceleratorAttributesResponse,
  DescribeAcceleratorRequest,
  DescribeAcceleratorResponse,
  DescribeCrossAccountAttachmentRequest,
  DescribeCrossAccountAttachmentResponse,
  DescribeCustomRoutingAcceleratorAttributesRequest,
  DescribeCustomRoutingAcceleratorAttributesResponse,
  DescribeCustomRoutingAcceleratorRequest,
  DescribeCustomRoutingAcceleratorResponse,
  DescribeCustomRoutingEndpointGroupRequest,
  DescribeCustomRoutingEndpointGroupResponse,
  DescribeCustomRoutingListenerRequest,
  DescribeCustomRoutingListenerResponse,
  DescribeEndpointGroupRequest,
  DescribeEndpointGroupResponse,
  DescribeListenerRequest,
  DescribeListenerResponse,
  EndpointAlreadyExistsException,
  EndpointGroupAlreadyExistsException,
  EndpointGroupNotFoundException,
  EndpointNotFoundException,
  IncorrectCidrStateException,
  InternalServiceErrorException,
  InvalidArgumentException,
  InvalidNextTokenException,
  InvalidPortRangeException,
  LimitExceededException,
  ListAcceleratorsRequest,
  ListAcceleratorsResponse,
  ListByoipCidrsRequest,
  ListByoipCidrsResponse,
  ListCrossAccountAttachmentsRequest,
  ListCrossAccountAttachmentsResponse,
  ListCrossAccountResourceAccountsRequest,
  ListCrossAccountResourceAccountsResponse,
  ListCrossAccountResourcesRequest,
  ListCrossAccountResourcesResponse,
  ListCustomRoutingAcceleratorsRequest,
  ListCustomRoutingAcceleratorsResponse,
  ListCustomRoutingEndpointGroupsRequest,
  ListCustomRoutingEndpointGroupsResponse,
  ListCustomRoutingListenersRequest,
  ListCustomRoutingListenersResponse,
  ListCustomRoutingPortMappingsByDestinationRequest,
  ListCustomRoutingPortMappingsByDestinationResponse,
  ListCustomRoutingPortMappingsRequest,
  ListCustomRoutingPortMappingsResponse,
  ListEndpointGroupsRequest,
  ListEndpointGroupsResponse,
  ListenerNotFoundException,
  ListListenersRequest,
  ListListenersResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ProvisionByoipCidrRequest,
  ProvisionByoipCidrResponse,
  RemoveCustomRoutingEndpointsRequest,
  RemoveEndpointsRequest,
  TagResourceRequest,
  TransactionInProgressException,
  UntagResourceRequest,
  UpdateAcceleratorAttributesRequest,
  UpdateAcceleratorAttributesResponse,
  UpdateAcceleratorRequest,
  UpdateAcceleratorResponse,
  UpdateCrossAccountAttachmentRequest,
  UpdateCrossAccountAttachmentResponse,
  UpdateCustomRoutingAcceleratorAttributesRequest,
  UpdateCustomRoutingAcceleratorAttributesResponse,
  UpdateCustomRoutingAcceleratorRequest,
  UpdateCustomRoutingAcceleratorResponse,
  UpdateCustomRoutingListenerRequest,
  UpdateCustomRoutingListenerResponse,
  UpdateEndpointGroupRequest,
  UpdateEndpointGroupResponse,
  UpdateListenerRequest,
  UpdateListenerResponse,
  WithdrawByoipCidrRequest,
  WithdrawByoipCidrResponse,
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
  schema: EndpointAlreadyExistsException,
};

const globalAcceleratorErrorInvalidArgumentException = {
  name: "InvalidArgumentException",
  retryable: null,
  schema: InvalidArgumentException,
};

const globalAcceleratorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const globalAcceleratorErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const globalAcceleratorErrorEndpointGroupNotFoundException = {
  name: "EndpointGroupNotFoundException",
  retryable: null,
  schema: EndpointGroupNotFoundException,
};

const globalAcceleratorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const globalAcceleratorErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: InternalServiceErrorException,
};

const globalAcceleratorErrorTransactionInProgressException = {
  name: "TransactionInProgressException",
  retryable: null,
  schema: TransactionInProgressException,
};

const globalAcceleratorErrorByoipCidrNotFoundException = {
  name: "ByoipCidrNotFoundException",
  retryable: null,
  schema: ByoipCidrNotFoundException,
};

const globalAcceleratorErrorIncorrectCidrStateException = {
  name: "IncorrectCidrStateException",
  retryable: null,
  schema: IncorrectCidrStateException,
};

const globalAcceleratorErrorEndpointGroupAlreadyExistsException = {
  name: "EndpointGroupAlreadyExistsException",
  retryable: null,
  schema: EndpointGroupAlreadyExistsException,
};

const globalAcceleratorErrorInvalidPortRangeException = {
  name: "InvalidPortRangeException",
  retryable: null,
  schema: InvalidPortRangeException,
};

const globalAcceleratorErrorAcceleratorNotFoundException = {
  name: "AcceleratorNotFoundException",
  retryable: null,
  schema: AcceleratorNotFoundException,
};

const globalAcceleratorErrorListenerNotFoundException = {
  name: "ListenerNotFoundException",
  retryable: null,
  schema: ListenerNotFoundException,
};

const globalAcceleratorErrorAcceleratorNotDisabledException = {
  name: "AcceleratorNotDisabledException",
  retryable: null,
  schema: AcceleratorNotDisabledException,
};

const globalAcceleratorErrorAssociatedListenerFoundException = {
  name: "AssociatedListenerFoundException",
  retryable: null,
  schema: AssociatedListenerFoundException,
};

const globalAcceleratorErrorAttachmentNotFoundException = {
  name: "AttachmentNotFoundException",
  retryable: null,
  schema: AttachmentNotFoundException,
};

const globalAcceleratorErrorAssociatedEndpointGroupFoundException = {
  name: "AssociatedEndpointGroupFoundException",
  retryable: null,
  schema: AssociatedEndpointGroupFoundException,
};

const globalAcceleratorErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const globalAcceleratorErrorEndpointNotFoundException = {
  name: "EndpointNotFoundException",
  retryable: null,
  schema: EndpointNotFoundException,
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
      payload: AddCustomRoutingEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddCustomRoutingEndpointsRequest,
    output: AddCustomRoutingEndpointsResponse,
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
      payload: AddEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddEndpointsRequest,
    output: AddEndpointsResponse,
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
      payload: AdvertiseByoipCidrRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AdvertiseByoipCidrRequest,
    output: AdvertiseByoipCidrResponse,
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
      payload: AllowCustomRoutingTrafficRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AllowCustomRoutingTrafficRequest,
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
      payload: CreateAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAcceleratorRequest,
    output: CreateAcceleratorResponse,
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
      payload: CreateCrossAccountAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCrossAccountAttachmentRequest,
    output: CreateCrossAccountAttachmentResponse,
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
      payload: CreateCustomRoutingAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomRoutingAcceleratorRequest,
    output: CreateCustomRoutingAcceleratorResponse,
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
      payload: CreateCustomRoutingEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomRoutingEndpointGroupRequest,
    output: CreateCustomRoutingEndpointGroupResponse,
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
      payload: CreateCustomRoutingListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCustomRoutingListenerRequest,
    output: CreateCustomRoutingListenerResponse,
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
      payload: CreateEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateEndpointGroupRequest,
    output: CreateEndpointGroupResponse,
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
      payload: CreateListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateListenerRequest,
    output: CreateListenerResponse,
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
      payload: DeleteAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAcceleratorRequest,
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
      payload: DeleteCrossAccountAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCrossAccountAttachmentRequest,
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
      payload: DeleteCustomRoutingAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomRoutingAcceleratorRequest,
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
      payload: DeleteCustomRoutingEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomRoutingEndpointGroupRequest,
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
      payload: DeleteCustomRoutingListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCustomRoutingListenerRequest,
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
      payload: DeleteEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteEndpointGroupRequest,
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
      payload: DeleteListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteListenerRequest,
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
      payload: DenyCustomRoutingTrafficRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DenyCustomRoutingTrafficRequest,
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
      payload: DeprovisionByoipCidrRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeprovisionByoipCidrRequest,
    output: DeprovisionByoipCidrResponse,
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
      payload: DescribeAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAcceleratorRequest,
    output: DescribeAcceleratorResponse,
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
      payload: DescribeAcceleratorAttributesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeAcceleratorAttributesRequest,
    output: DescribeAcceleratorAttributesResponse,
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
      payload: DescribeCrossAccountAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCrossAccountAttachmentRequest,
    output: DescribeCrossAccountAttachmentResponse,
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
      payload: DescribeCustomRoutingAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCustomRoutingAcceleratorRequest,
    output: DescribeCustomRoutingAcceleratorResponse,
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
      payload: DescribeCustomRoutingAcceleratorAttributesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCustomRoutingAcceleratorAttributesRequest,
    output: DescribeCustomRoutingAcceleratorAttributesResponse,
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
      payload: DescribeCustomRoutingEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCustomRoutingEndpointGroupRequest,
    output: DescribeCustomRoutingEndpointGroupResponse,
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
      payload: DescribeCustomRoutingListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCustomRoutingListenerRequest,
    output: DescribeCustomRoutingListenerResponse,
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
      payload: DescribeEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEndpointGroupRequest,
    output: DescribeEndpointGroupResponse,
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
      payload: DescribeListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeListenerRequest,
    output: DescribeListenerResponse,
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
      payload: ListAcceleratorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListAcceleratorsRequest,
    output: ListAcceleratorsResponse,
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
      payload: ListByoipCidrsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListByoipCidrsRequest,
    output: ListByoipCidrsResponse,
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
      payload: ListCrossAccountAttachmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCrossAccountAttachmentsRequest,
    output: ListCrossAccountAttachmentsResponse,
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
      payload: ListCrossAccountResourceAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCrossAccountResourceAccountsRequest,
    output: ListCrossAccountResourceAccountsResponse,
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
      payload: ListCrossAccountResourcesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCrossAccountResourcesRequest,
    output: ListCrossAccountResourcesResponse,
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
      payload: ListCustomRoutingAcceleratorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomRoutingAcceleratorsRequest,
    output: ListCustomRoutingAcceleratorsResponse,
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
      payload: ListCustomRoutingEndpointGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomRoutingEndpointGroupsRequest,
    output: ListCustomRoutingEndpointGroupsResponse,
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
      payload: ListCustomRoutingListenersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomRoutingListenersRequest,
    output: ListCustomRoutingListenersResponse,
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
      payload: ListCustomRoutingPortMappingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomRoutingPortMappingsRequest,
    output: ListCustomRoutingPortMappingsResponse,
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
      payload: ListCustomRoutingPortMappingsByDestinationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCustomRoutingPortMappingsByDestinationRequest,
    output: ListCustomRoutingPortMappingsByDestinationResponse,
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
      payload: ListEndpointGroupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListEndpointGroupsRequest,
    output: ListEndpointGroupsResponse,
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
      payload: ListListenersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListListenersRequest,
    output: ListListenersResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: ProvisionByoipCidrRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ProvisionByoipCidrRequest,
    output: ProvisionByoipCidrResponse,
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
      payload: RemoveCustomRoutingEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveCustomRoutingEndpointsRequest,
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
      payload: RemoveEndpointsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveEndpointsRequest,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAcceleratorRequest,
    output: UpdateAcceleratorResponse,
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
      payload: UpdateAcceleratorAttributesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAcceleratorAttributesRequest,
    output: UpdateAcceleratorAttributesResponse,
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
      payload: UpdateCrossAccountAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCrossAccountAttachmentRequest,
    output: UpdateCrossAccountAttachmentResponse,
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
      payload: UpdateCustomRoutingAcceleratorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCustomRoutingAcceleratorRequest,
    output: UpdateCustomRoutingAcceleratorResponse,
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
      payload: UpdateCustomRoutingAcceleratorAttributesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCustomRoutingAcceleratorAttributesRequest,
    output: UpdateCustomRoutingAcceleratorAttributesResponse,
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
      payload: UpdateCustomRoutingListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCustomRoutingListenerRequest,
    output: UpdateCustomRoutingListenerResponse,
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
      payload: UpdateEndpointGroupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateEndpointGroupRequest,
    output: UpdateEndpointGroupResponse,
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
      payload: UpdateListenerRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateListenerRequest,
    output: UpdateListenerResponse,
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
      payload: WithdrawByoipCidrRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: WithdrawByoipCidrRequest,
    output: WithdrawByoipCidrResponse,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      addCustomRoutingEndpointsOperation(),
    ),
  );

/** Add endpoints to an endpoint group. The AddEndpoints API operation is the recommended option for adding endpoints. The alternative options are to add endpoints when you create an endpoint group (with the CreateEndpointGroup API) or when you update an endpoint group (with the UpdateEndpointGroup API). */
export const makeAddEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(addEndpointsOperation()),
  );

/** Advertises an IPv4 address range that is provisioned for use with your Amazon Web Services resources through bring your own IP addresses (BYOIP). It can take a few minutes before traffic to the specified addresses starts routing to Amazon Web Services because of propagation delays. */
export const makeAdvertiseByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(advertiseByoipCidrOperation()),
  );

/** Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that can receive traffic for a custom routing accelerator. You can allow traffic to all destinations in the subnet endpoint, or allow traffic to a specified list of destination IP addresses and ports in the subnet. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group. Success means AWS accepted the request. */
export const makeAllowCustomRoutingTraffic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      allowCustomRoutingTrafficOperation(),
    ),
  );

/** Create an accelerator. An accelerator includes one or more listeners that process inbound connections and direct traffic to one or more endpoint groups, each of which includes endpoints, such as Network Load Balancers. */
export const makeCreateAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(createAcceleratorOperation()),
  );

/** Create a cross-account attachment in Global Accelerator. You create a cross-account attachment to specify the principals who have permission to work with resources in accelerators in their own account. You specify, in the same attachment, the resources that are shared. */
export const makeCreateCrossAccountAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCrossAccountAttachmentOperation(),
    ),
  );

/** Create a custom routing accelerator. A custom routing accelerator directs traffic to one of possibly thousands of Amazon EC2 instance destinations running in a single or multiple virtual private clouds (VPC) subnet endpoints. */
export const makeCreateCustomRoutingAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCustomRoutingAcceleratorOperation(),
    ),
  );

/** Create an endpoint group for the specified listener for a custom routing accelerator. An endpoint group is a collection of endpoints in one Amazon Web Services Region. */
export const makeCreateCustomRoutingEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCustomRoutingEndpointGroupOperation(),
    ),
  );

/** Create a listener to process inbound connections from clients to a custom routing accelerator. Connections arrive to assigned static IP addresses on the port range that you specify. */
export const makeCreateCustomRoutingListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      createCustomRoutingListenerOperation(),
    ),
  );

/** Create an endpoint group for the specified listener. An endpoint group is a collection of endpoints in one Amazon Web Services Region. A resource must be valid and active when you add it as an endpoint. */
export const makeCreateEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(createEndpointGroupOperation()),
  );

/** Create a listener to process inbound connections from clients to an accelerator. Connections arrive to assigned static IP addresses on a port, port range, or list of port ranges that you specify. */
export const makeCreateListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(createListenerOperation()),
  );

/** Delete an accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set Enabled to false. Success means AWS accepted the request. */
export const makeDeleteAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(deleteAcceleratorOperation()),
  );

/** Delete a cross-account attachment. When you delete an attachment, Global Accelerator revokes the permission to use the resources in the attachment from all principals in the list of principals. Global Accelerator revokes the permission for specific resources. Success means AWS accepted the request. */
export const makeDeleteCrossAccountAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCrossAccountAttachmentOperation(),
    ),
  );

/** Delete a custom routing accelerator. Before you can delete an accelerator, you must disable it and remove all dependent resources (listeners and endpoint groups). To disable the accelerator, update the accelerator to set Enabled to false. Success means AWS accepted the request. */
export const makeDeleteCustomRoutingAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCustomRoutingAcceleratorOperation(),
    ),
  );

/** Delete an endpoint group from a listener for a custom routing accelerator. Success means AWS accepted the request. */
export const makeDeleteCustomRoutingEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCustomRoutingEndpointGroupOperation(),
    ),
  );

/** Delete a listener for a custom routing accelerator. Success means AWS accepted the request. */
export const makeDeleteCustomRoutingListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deleteCustomRoutingListenerOperation(),
    ),
  );

/** Delete an endpoint group from a listener. Success means AWS accepted the request. */
export const makeDeleteEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(deleteEndpointGroupOperation()),
  );

/** Delete a listener from an accelerator. Success means AWS accepted the request. */
export const makeDeleteListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(deleteListenerOperation()),
  );

/** Specify the Amazon EC2 instance (destination) IP addresses and ports for a VPC subnet endpoint that cannot receive traffic for a custom routing accelerator. You can deny traffic to all destinations in the VPC endpoint, or deny traffic to a specified list of destination IP addresses and ports. Note that you cannot specify IP addresses or ports outside of the range that you configured for the endpoint group. Success means AWS accepted the request. */
export const makeDenyCustomRoutingTraffic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      denyCustomRoutingTrafficOperation(),
    ),
  );

/** Releases the specified address range that you provisioned to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and deletes the corresponding address pool. */
export const makeDeprovisionByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      deprovisionByoipCidrOperation(),
    ),
  );

/** Describe an accelerator. */
export const makeDescribeAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(describeAcceleratorOperation()),
  );

/** Describe the attributes of an accelerator. */
export const makeDescribeAcceleratorAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeAcceleratorAttributesOperation(),
    ),
  );

/** Gets configuration information about a cross-account attachment. */
export const makeDescribeCrossAccountAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCrossAccountAttachmentOperation(),
    ),
  );

/** Describe a custom routing accelerator. */
export const makeDescribeCustomRoutingAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingAcceleratorOperation(),
    ),
  );

/** Describe the attributes of a custom routing accelerator. */
export const makeDescribeCustomRoutingAcceleratorAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingAcceleratorAttributesOperation(),
    ),
  );

/** Describe an endpoint group for a custom routing accelerator. */
export const makeDescribeCustomRoutingEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingEndpointGroupOperation(),
    ),
  );

/** The description of a listener for a custom routing accelerator. */
export const makeDescribeCustomRoutingListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeCustomRoutingListenerOperation(),
    ),
  );

/** Describe an endpoint group. */
export const makeDescribeEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      describeEndpointGroupOperation(),
    ),
  );

/** Describe a listener. */
export const makeDescribeListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(describeListenerOperation()),
  );

/** List the accelerators for an Amazon Web Services account. This call returns one page. Use listAcceleratorsPages to read subsequent pages. */
export const makeListAccelerators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listAcceleratorsOperation()),
  );

/** Lists the IP address ranges that were specified in calls to ProvisionByoipCidr, including the current state and a history of state changes. This call returns one page. Use listByoipCidrsPages to read subsequent pages. */
export const makeListByoipCidrs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listByoipCidrsOperation()),
  );

/** List the cross-account attachments that have been created in Global Accelerator. This call returns one page. Use listCrossAccountAttachmentsPages to read subsequent pages. */
export const makeListCrossAccountAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCrossAccountAttachmentsOperation(),
    ),
  );

/** List the accounts that have cross-account resources. */
export const makeListCrossAccountResourceAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCrossAccountResourceAccountsOperation(),
    ),
  );

/** List the cross-account resources available to work with. This call returns one page. Use listCrossAccountResourcesPages to read subsequent pages. */
export const makeListCrossAccountResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCrossAccountResourcesOperation(),
    ),
  );

/** List the custom routing accelerators for an Amazon Web Services account. This call returns one page. Use listCustomRoutingAcceleratorsPages to read subsequent pages. */
export const makeListCustomRoutingAccelerators = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingAcceleratorsOperation(),
    ),
  );

/** List the endpoint groups that are associated with a listener for a custom routing accelerator. This call returns one page. Use listCustomRoutingEndpointGroupsPages to read subsequent pages. */
export const makeListCustomRoutingEndpointGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingEndpointGroupsOperation(),
    ),
  );

/** List the listeners for a custom routing accelerator. This call returns one page. Use listCustomRoutingListenersPages to read subsequent pages. */
export const makeListCustomRoutingListeners = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingListenersOperation(),
    ),
  );

/** Provides a complete mapping from the public accelerator IP address and port to destination EC2 instance IP addresses and ports in the virtual private cloud (VPC) subnet endpoint for a custom routing accelerator. For each subnet endpoint that you add, Global Accelerator creates a new static port mapping for the accelerator. The port mappings don't change after Global Accelerator generates them, so you can retrieve and cache the full mapping on your servers. This call returns one page. Use listCustomRoutingPortMappingsPages to read subsequent pages. */
export const makeListCustomRoutingPortMappings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingPortMappingsOperation(),
    ),
  );

/** List the port mappings for a specific EC2 instance (destination) in a VPC subnet endpoint. The response is the mappings for one destination IP address. This is useful when your subnet endpoint has mappings that span multiple custom routing accelerators in your account, or for scenarios where you only want to list the port mappings for a specific destination instance. This call returns one page. Use listCustomRoutingPortMappingsByDestinationPages to read subsequent pages. */
export const makeListCustomRoutingPortMappingsByDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      listCustomRoutingPortMappingsByDestinationOperation(),
    ),
  );

/** List the endpoint groups that are associated with a listener. This call returns one page. Use listEndpointGroupsPages to read subsequent pages. */
export const makeListEndpointGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listEndpointGroupsOperation()),
  );

/** List the listeners for an accelerator. This call returns one page. Use listListenersPages to read subsequent pages. */
export const makeListListeners = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listListenersOperation()),
  );

/** List all tags for an accelerator. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(listTagsForResourceOperation()),
  );

/** Provisions an IP address range to use with your Amazon Web Services resources through bring your own IP addresses (BYOIP) and creates a corresponding address pool. After the address range is provisioned, it is ready to be advertised using AdvertiseByoipCidr. */
export const makeProvisionByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(provisionByoipCidrOperation()),
  );

/** Remove endpoints from a custom routing accelerator. Success means AWS accepted the request. */
export const makeRemoveCustomRoutingEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      removeCustomRoutingEndpointsOperation(),
    ),
  );

/** Remove endpoints from an endpoint group. Success means AWS accepted the request. */
export const makeRemoveEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(removeEndpointsOperation()),
  );

/** Add tags to an accelerator resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(tagResourceOperation()),
  );

/** Remove tags from a Global Accelerator resource. When you specify a tag key, the action removes both that key and its associated value. The operation succeeds even if you attempt to remove tags from an accelerator that was already removed. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(untagResourceOperation()),
  );

/** Update an accelerator to make changes, such as the following: */
export const makeUpdateAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(updateAcceleratorOperation()),
  );

/** Update the attributes for an accelerator. */
export const makeUpdateAcceleratorAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateAcceleratorAttributesOperation(),
    ),
  );

/** Update a cross-account attachment to add or remove principals or resources. When you update an attachment to remove a principal (account ID or accelerator) or a resource, Global Accelerator revokes the permission for specific resources. */
export const makeUpdateCrossAccountAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCrossAccountAttachmentOperation(),
    ),
  );

/** Update a custom routing accelerator. */
export const makeUpdateCustomRoutingAccelerator = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCustomRoutingAcceleratorOperation(),
    ),
  );

/** Update the attributes for a custom routing accelerator. */
export const makeUpdateCustomRoutingAcceleratorAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCustomRoutingAcceleratorAttributesOperation(),
    ),
  );

/** Update a listener for a custom routing accelerator. */
export const makeUpdateCustomRoutingListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(
      updateCustomRoutingListenerOperation(),
    ),
  );

/** Update an endpoint group. A resource must be valid and active when you add it as an endpoint. */
export const makeUpdateEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(updateEndpointGroupOperation()),
  );

/** Update a listener. */
export const makeUpdateListener = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(updateListenerOperation()),
  );

/** Stops advertising an address range that is provisioned as an address pool. You can perform this operation at most once every 10 seconds, even if you specify different address ranges each time. */
export const makeWithdrawByoipCidr = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(globalAcceleratorService)(withdrawByoipCidrOperation()),
  );

/** The makeGlobalAcceleratorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGlobalAcceleratorClient = /* @__PURE__ */ map(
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
      /** Provides a complete mapping from the public accelerator IP address and port to destination EC2 instance IP addresses and ports in the virtual private cloud (VPC) subnet endpoint for a custom routing accelerator. For each subnet endpoint that you add, Global Accelerator creates a new static port mapping for the accelerator. The port mappings don't change after Global Accelerator generates them, so you can retrieve and cache the full mapping on your servers. This call returns one page. Use listCustomRoutingPortMappingsPages to read subsequent pages. */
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
