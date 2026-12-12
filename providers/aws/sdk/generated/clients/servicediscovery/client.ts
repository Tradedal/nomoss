import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CreateHttpNamespaceRequest as Schemas_CreateHttpNamespaceRequest,
  CreateHttpNamespaceResponse as Schemas_CreateHttpNamespaceResponse,
  CreatePrivateDnsNamespaceRequest as Schemas_CreatePrivateDnsNamespaceRequest,
  CreatePrivateDnsNamespaceResponse as Schemas_CreatePrivateDnsNamespaceResponse,
  CreatePublicDnsNamespaceRequest as Schemas_CreatePublicDnsNamespaceRequest,
  CreatePublicDnsNamespaceResponse as Schemas_CreatePublicDnsNamespaceResponse,
  CreateServiceRequest as Schemas_CreateServiceRequest,
  CreateServiceResponse as Schemas_CreateServiceResponse,
  CustomHealthNotFound as Schemas_CustomHealthNotFound,
  DeleteNamespaceRequest as Schemas_DeleteNamespaceRequest,
  DeleteNamespaceResponse as Schemas_DeleteNamespaceResponse,
  DeleteServiceAttributesRequest as Schemas_DeleteServiceAttributesRequest,
  DeleteServiceRequest as Schemas_DeleteServiceRequest,
  DeregisterInstanceRequest as Schemas_DeregisterInstanceRequest,
  DeregisterInstanceResponse as Schemas_DeregisterInstanceResponse,
  DiscoverInstancesRequest as Schemas_DiscoverInstancesRequest,
  DiscoverInstancesResponse as Schemas_DiscoverInstancesResponse,
  DiscoverInstancesRevisionRequest as Schemas_DiscoverInstancesRevisionRequest,
  DiscoverInstancesRevisionResponse as Schemas_DiscoverInstancesRevisionResponse,
  DuplicateRequest as Schemas_DuplicateRequest,
  GetInstanceRequest as Schemas_GetInstanceRequest,
  GetInstanceResponse as Schemas_GetInstanceResponse,
  GetInstancesHealthStatusRequest as Schemas_GetInstancesHealthStatusRequest,
  GetInstancesHealthStatusResponse as Schemas_GetInstancesHealthStatusResponse,
  GetNamespaceRequest as Schemas_GetNamespaceRequest,
  GetNamespaceResponse as Schemas_GetNamespaceResponse,
  GetOperationRequest as Schemas_GetOperationRequest,
  GetOperationResponse as Schemas_GetOperationResponse,
  GetServiceAttributesRequest as Schemas_GetServiceAttributesRequest,
  GetServiceAttributesResponse as Schemas_GetServiceAttributesResponse,
  GetServiceRequest as Schemas_GetServiceRequest,
  GetServiceResponse as Schemas_GetServiceResponse,
  InstanceNotFound as Schemas_InstanceNotFound,
  InvalidInput as Schemas_InvalidInput,
  ListInstancesRequest as Schemas_ListInstancesRequest,
  ListInstancesResponse as Schemas_ListInstancesResponse,
  ListNamespacesRequest as Schemas_ListNamespacesRequest,
  ListNamespacesResponse as Schemas_ListNamespacesResponse,
  ListOperationsRequest as Schemas_ListOperationsRequest,
  ListOperationsResponse as Schemas_ListOperationsResponse,
  ListServicesRequest as Schemas_ListServicesRequest,
  ListServicesResponse as Schemas_ListServicesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NamespaceAlreadyExists as Schemas_NamespaceAlreadyExists,
  NamespaceNotFound as Schemas_NamespaceNotFound,
  OperationNotFound as Schemas_OperationNotFound,
  RegisterInstanceRequest as Schemas_RegisterInstanceRequest,
  RegisterInstanceResponse as Schemas_RegisterInstanceResponse,
  RequestLimitExceeded as Schemas_RequestLimitExceeded,
  ResourceInUse as Schemas_ResourceInUse,
  ResourceLimitExceeded as Schemas_ResourceLimitExceeded,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceAlreadyExists as Schemas_ServiceAlreadyExists,
  ServiceAttributesLimitExceededException as Schemas_ServiceAttributesLimitExceededException,
  ServiceNotFound as Schemas_ServiceNotFound,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateHttpNamespaceRequest as Schemas_UpdateHttpNamespaceRequest,
  UpdateHttpNamespaceResponse as Schemas_UpdateHttpNamespaceResponse,
  UpdateInstanceCustomHealthStatusRequest as Schemas_UpdateInstanceCustomHealthStatusRequest,
  UpdatePrivateDnsNamespaceRequest as Schemas_UpdatePrivateDnsNamespaceRequest,
  UpdatePrivateDnsNamespaceResponse as Schemas_UpdatePrivateDnsNamespaceResponse,
  UpdatePublicDnsNamespaceRequest as Schemas_UpdatePublicDnsNamespaceRequest,
  UpdatePublicDnsNamespaceResponse as Schemas_UpdatePublicDnsNamespaceResponse,
  UpdateServiceAttributesRequest as Schemas_UpdateServiceAttributesRequest,
  UpdateServiceRequest as Schemas_UpdateServiceRequest,
  UpdateServiceResponse as Schemas_UpdateServiceResponse,
} from "./schemas.js";

export const serviceDiscoveryService: AwsServiceDefinition = {
  service: "com.amazonaws.servicediscovery#Route53AutoNaming_v20170314",
  version: "2017-03-14",
  protocol: "awsJson1_1",
  signingName: "servicediscovery",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicediscovery.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicediscovery.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicediscovery.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicediscovery.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicediscovery.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicediscovery.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicediscovery-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicediscovery-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicediscovery-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicediscovery-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicediscovery-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicediscovery-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicediscovery.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicediscovery.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicediscovery.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicediscovery.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicediscovery.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicediscovery.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://servicediscovery-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://servicediscovery-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://servicediscovery-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://servicediscovery-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://servicediscovery-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://servicediscovery-fips.{region}.api.amazonwebservices.eu",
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

const serviceDiscoveryErrorInvalidInput = {
  name: "InvalidInput",
  retryable: null,
  schema: Schemas_InvalidInput,
};

const serviceDiscoveryErrorNamespaceAlreadyExists = {
  name: "NamespaceAlreadyExists",
  retryable: null,
  schema: Schemas_NamespaceAlreadyExists,
};

const serviceDiscoveryErrorResourceLimitExceeded = {
  name: "ResourceLimitExceeded",
  retryable: null,
  schema: Schemas_ResourceLimitExceeded,
};

const serviceDiscoveryErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const serviceDiscoveryErrorDuplicateRequest = {
  name: "DuplicateRequest",
  retryable: null,
  schema: Schemas_DuplicateRequest,
};

const serviceDiscoveryErrorServiceAlreadyExists = {
  name: "ServiceAlreadyExists",
  retryable: null,
  schema: Schemas_ServiceAlreadyExists,
};

const serviceDiscoveryErrorNamespaceNotFound = {
  name: "NamespaceNotFound",
  retryable: null,
  schema: Schemas_NamespaceNotFound,
};

const serviceDiscoveryErrorResourceInUse = {
  name: "ResourceInUse",
  retryable: null,
  schema: Schemas_ResourceInUse,
};

const serviceDiscoveryErrorServiceNotFound = {
  name: "ServiceNotFound",
  retryable: null,
  schema: Schemas_ServiceNotFound,
};

const serviceDiscoveryErrorInstanceNotFound = {
  name: "InstanceNotFound",
  retryable: null,
  schema: Schemas_InstanceNotFound,
};

const serviceDiscoveryErrorRequestLimitExceeded = {
  name: "RequestLimitExceeded",
  retryable: null,
  schema: Schemas_RequestLimitExceeded,
};

const serviceDiscoveryErrorOperationNotFound = {
  name: "OperationNotFound",
  retryable: null,
  schema: Schemas_OperationNotFound,
};

const serviceDiscoveryErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const serviceDiscoveryErrorCustomHealthNotFound = {
  name: "CustomHealthNotFound",
  retryable: null,
  schema: Schemas_CustomHealthNotFound,
};

const serviceDiscoveryErrorServiceAttributesLimitExceededException = {
  name: "ServiceAttributesLimitExceededException",
  retryable: null,
  schema: Schemas_ServiceAttributesLimitExceededException,
};

const createHttpNamespaceOperation = () =>
  ({
    name: "CreateHttpNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.CreateHttpNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: Schemas_CreateHttpNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateHttpNamespaceRequest,
    output: Schemas_CreateHttpNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceAlreadyExists,
      serviceDiscoveryErrorResourceLimitExceeded,
      serviceDiscoveryErrorTooManyTagsException,
      serviceDiscoveryErrorDuplicateRequest,
    ],
  }) as const;

const createPrivateDnsNamespaceOperation = () =>
  ({
    name: "CreatePrivateDnsNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.CreatePrivateDnsNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: Schemas_CreatePrivateDnsNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePrivateDnsNamespaceRequest,
    output: Schemas_CreatePrivateDnsNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceAlreadyExists,
      serviceDiscoveryErrorResourceLimitExceeded,
      serviceDiscoveryErrorTooManyTagsException,
      serviceDiscoveryErrorDuplicateRequest,
    ],
  }) as const;

const createPublicDnsNamespaceOperation = () =>
  ({
    name: "CreatePublicDnsNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.CreatePublicDnsNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: Schemas_CreatePublicDnsNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreatePublicDnsNamespaceRequest,
    output: Schemas_CreatePublicDnsNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceAlreadyExists,
      serviceDiscoveryErrorResourceLimitExceeded,
      serviceDiscoveryErrorTooManyTagsException,
      serviceDiscoveryErrorDuplicateRequest,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.CreateService",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: Schemas_CreateServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateServiceRequest,
    output: Schemas_CreateServiceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorResourceLimitExceeded,
      serviceDiscoveryErrorServiceAlreadyExists,
      serviceDiscoveryErrorTooManyTagsException,
      serviceDiscoveryErrorNamespaceNotFound,
    ],
  }) as const;

const deleteNamespaceOperation = () =>
  ({
    name: "DeleteNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.DeleteNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteNamespaceRequest,
    output: Schemas_DeleteNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.DeleteService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteServiceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceNotFound,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const deleteServiceAttributesOperation = () =>
  ({
    name: "DeleteServiceAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.DeleteServiceAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteServiceAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteServiceAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const deregisterInstanceOperation = () =>
  ({
    name: "DeregisterInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.DeregisterInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeregisterInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeregisterInstanceRequest,
    output: Schemas_DeregisterInstanceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorInstanceNotFound,
      serviceDiscoveryErrorServiceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const discoverInstancesOperation = () =>
  ({
    hostPrefix: "data-",
    name: "DiscoverInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.DiscoverInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DiscoverInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DiscoverInstancesRequest,
    output: Schemas_DiscoverInstancesResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
      serviceDiscoveryErrorServiceNotFound,
      serviceDiscoveryErrorRequestLimitExceeded,
    ],
  }) as const;

const discoverInstancesRevisionOperation = () =>
  ({
    hostPrefix: "data-",
    name: "DiscoverInstancesRevision",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.DiscoverInstancesRevision",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DiscoverInstancesRevisionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DiscoverInstancesRevisionRequest,
    output: Schemas_DiscoverInstancesRevisionResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
      serviceDiscoveryErrorServiceNotFound,
      serviceDiscoveryErrorRequestLimitExceeded,
    ],
  }) as const;

const getInstanceOperation = () =>
  ({
    name: "GetInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.GetInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstanceRequest,
    output: Schemas_GetInstanceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorInstanceNotFound,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const getInstancesHealthStatusOperation = () =>
  ({
    name: "GetInstancesHealthStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.GetInstancesHealthStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetInstancesHealthStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetInstancesHealthStatusRequest,
    output: Schemas_GetInstancesHealthStatusResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorInstanceNotFound,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const getNamespaceOperation = () =>
  ({
    name: "GetNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.GetNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetNamespaceRequest,
    output: Schemas_GetNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
    ],
  }) as const;

const getOperationOperation = () =>
  ({
    name: "GetOperation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.GetOperation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetOperationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetOperationRequest,
    output: Schemas_GetOperationResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorOperationNotFound,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    name: "GetService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.GetService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetServiceRequest,
    output: Schemas_GetServiceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const getServiceAttributesOperation = () =>
  ({
    name: "GetServiceAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.GetServiceAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetServiceAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetServiceAttributesRequest,
    output: Schemas_GetServiceAttributesResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const listInstancesOperation = () =>
  ({
    name: "ListInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.ListInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListInstancesRequest,
    output: Schemas_ListInstancesResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const listNamespacesOperation = () =>
  ({
    name: "ListNamespaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.ListNamespaces",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListNamespacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListNamespacesRequest,
    output: Schemas_ListNamespacesResponse,
    errors: [serviceDiscoveryErrorInvalidInput],
  }) as const;

const listOperationsOperation = () =>
  ({
    name: "ListOperations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.ListOperations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListOperationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListOperationsRequest,
    output: Schemas_ListOperationsResponse,
    errors: [serviceDiscoveryErrorInvalidInput],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.ListServices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListServicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServicesRequest,
    output: Schemas_ListServicesResponse,
    errors: [serviceDiscoveryErrorInvalidInput],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.ListTagsForResource",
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
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorResourceNotFoundException,
    ],
  }) as const;

const registerInstanceOperation = () =>
  ({
    name: "RegisterInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.RegisterInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["CreatorRequestId"],
    requestFields: {
      payload: Schemas_RegisterInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RegisterInstanceRequest,
    output: Schemas_RegisterInstanceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorResourceLimitExceeded,
      serviceDiscoveryErrorServiceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.TagResource",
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
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorTooManyTagsException,
      serviceDiscoveryErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.UntagResource",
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
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorResourceNotFoundException,
    ],
  }) as const;

const updateHttpNamespaceOperation = () =>
  ({
    name: "UpdateHttpNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.UpdateHttpNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["UpdaterRequestId"],
    requestFields: {
      payload: Schemas_UpdateHttpNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateHttpNamespaceRequest,
    output: Schemas_UpdateHttpNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const updateInstanceCustomHealthStatusOperation = () =>
  ({
    name: "UpdateInstanceCustomHealthStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "Route53AutoNaming_v20170314.UpdateInstanceCustomHealthStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateInstanceCustomHealthStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateInstanceCustomHealthStatusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorCustomHealthNotFound,
      serviceDiscoveryErrorInstanceNotFound,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

const updatePrivateDnsNamespaceOperation = () =>
  ({
    name: "UpdatePrivateDnsNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.UpdatePrivateDnsNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["UpdaterRequestId"],
    requestFields: {
      payload: Schemas_UpdatePrivateDnsNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePrivateDnsNamespaceRequest,
    output: Schemas_UpdatePrivateDnsNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const updatePublicDnsNamespaceOperation = () =>
  ({
    name: "UpdatePublicDnsNamespace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.UpdatePublicDnsNamespace",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["UpdaterRequestId"],
    requestFields: {
      payload: Schemas_UpdatePublicDnsNamespaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdatePublicDnsNamespaceRequest,
    output: Schemas_UpdatePublicDnsNamespaceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorNamespaceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
      serviceDiscoveryErrorResourceInUse,
    ],
  }) as const;

const updateServiceOperation = () =>
  ({
    name: "UpdateService",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.UpdateService",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateServiceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateServiceRequest,
    output: Schemas_UpdateServiceResponse,
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceNotFound,
      serviceDiscoveryErrorDuplicateRequest,
    ],
  }) as const;

const updateServiceAttributesOperation = () =>
  ({
    name: "UpdateServiceAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "Route53AutoNaming_v20170314.UpdateServiceAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateServiceAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateServiceAttributesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      serviceDiscoveryErrorInvalidInput,
      serviceDiscoveryErrorServiceAttributesLimitExceededException,
      serviceDiscoveryErrorServiceNotFound,
    ],
  }) as const;

/** Creates an HTTP namespace. Service instances registered using an HTTP namespace can be discovered using a DiscoverInstances request but can't be discovered using DNS. */
export const makeCreateHttpNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(createHttpNamespaceOperation()),
  );

/** Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC. The namespace defines your service naming scheme. For example, if you name your namespace example.com and name your service backend, the resulting DNS name for the service is backend.example.com. Service instances that are registered using a private DNS namespace can be discovered using either a DiscoverInstances request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide. */
export const makeCreatePrivateDnsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      createPrivateDnsNamespaceOperation(),
    ),
  );

/** Creates a public namespace based on DNS, which is visible on the internet. The namespace defines your service naming scheme. For example, if you name your namespace example.com and name your service backend, the resulting DNS name for the service is backend.example.com. You can discover instances that were registered with a public DNS namespace by using either a DiscoverInstances request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide. */
export const makeCreatePublicDnsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      createPublicDnsNamespaceOperation(),
    ),
  );

/** Creates a service. This action defines the configuration for the following entities: */
export const makeCreateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(createServiceOperation()),
  );

/** Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails. */
export const makeDeleteNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(deleteNamespaceOperation()),
  );

/** Deletes a specified service and all associated service attributes. If the service still contains one or more registered instances, the request fails. Success means AWS accepted the request. */
export const makeDeleteService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(deleteServiceOperation()),
  );

/** Deletes specific attributes associated with a service. Success means AWS accepted the request. */
export const makeDeleteServiceAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      deleteServiceAttributesOperation(),
    ),
  );

/** Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance. */
export const makeDeregisterInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(deregisterInstanceOperation()),
  );

/** Discovers registered instances for a specified namespace and service. You can use DiscoverInstances to discover instances for any type of namespace. DiscoverInstances returns a randomized list of instances allowing customers to distribute traffic evenly across instances. For public and private DNS namespaces, you can also use DNS queries to discover instances. */
export const makeDiscoverInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(discoverInstancesOperation()),
  );

/** Discovers the increasing revision associated with an instance. */
export const makeDiscoverInstancesRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      discoverInstancesRevisionOperation(),
    ),
  );

/** Gets information about a specified instance. */
export const makeGetInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(getInstanceOperation()),
  );

/** Gets the current health status (Healthy, Unhealthy, or Unknown) of one or more instances that are associated with a specified service. This call returns one page. Use getInstancesHealthStatusPages to read subsequent pages. */
export const makeGetInstancesHealthStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      getInstancesHealthStatusOperation(),
    ),
  );

/** Gets information about a namespace. */
export const makeGetNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(getNamespaceOperation()),
  );

/** Gets information about any operation that returns an operation ID in the response, such as a CreateHttpNamespace request. */
export const makeGetOperation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(getOperationOperation()),
  );

/** Gets the settings for a specified service. */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(getServiceOperation()),
  );

/** Returns the attributes associated with a specified service. */
export const makeGetServiceAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(getServiceAttributesOperation()),
  );

/** Lists summary information about the instances that you registered by using a specified service. This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(listInstancesOperation()),
  );

/** Lists summary information about the namespaces that were created by the current Amazon Web Services account and shared with the current Amazon Web Services account. This call returns one page. Use listNamespacesPages to read subsequent pages. */
export const makeListNamespaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(listNamespacesOperation()),
  );

/** Lists operations that match the criteria that you specify. This call returns one page. Use listOperationsPages to read subsequent pages. */
export const makeListOperations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(listOperationsOperation()),
  );

/** Lists summary information for all the services that are associated with one or more namespaces. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(listServicesOperation()),
  );

/** Lists tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(listTagsForResourceOperation()),
  );

/** Creates or updates one or more records and, optionally, creates a health check based on the settings in a specified service. When you submit a RegisterInstance request, the following occurs: */
export const makeRegisterInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(registerInstanceOperation()),
  );

/** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(untagResourceOperation()),
  );

/** Updates an HTTP namespace. */
export const makeUpdateHttpNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(updateHttpNamespaceOperation()),
  );

/** Submits a request to change the health status of a custom health check to healthy or unhealthy. Success means AWS accepted the request. */
export const makeUpdateInstanceCustomHealthStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      updateInstanceCustomHealthStatusOperation(),
    ),
  );

/** Updates a private DNS namespace. */
export const makeUpdatePrivateDnsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      updatePrivateDnsNamespaceOperation(),
    ),
  );

/** Updates a public DNS namespace. */
export const makeUpdatePublicDnsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      updatePublicDnsNamespaceOperation(),
    ),
  );

/** Submits a request to perform the following operations: */
export const makeUpdateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(updateServiceOperation()),
  );

/** Submits a request to update a specified service to add service-level attributes. Success means AWS accepted the request. */
export const makeUpdateServiceAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(serviceDiscoveryService)(
      updateServiceAttributesOperation(),
    ),
  );

/** The makeServiceDiscoveryClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeServiceDiscoveryClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(serviceDiscoveryService);
    const bindOperationPages = aws.bindOperationPages(serviceDiscoveryService);
    const getInstancesHealthStatusOperationDefinition =
      getInstancesHealthStatusOperation();
    const listInstancesOperationDefinition = listInstancesOperation();
    const listNamespacesOperationDefinition = listNamespacesOperation();
    const listOperationsOperationDefinition = listOperationsOperation();
    const listServicesOperationDefinition = listServicesOperation();
    return {
      /** Creates an HTTP namespace. Service instances registered using an HTTP namespace can be discovered using a DiscoverInstances request but can't be discovered using DNS. */
      createHttpNamespace: bindOperation(createHttpNamespaceOperation()),
      /** Creates a private namespace based on DNS, which is visible only inside a specified Amazon VPC. The namespace defines your service naming scheme. For example, if you name your namespace example.com and name your service backend, the resulting DNS name for the service is backend.example.com. Service instances that are registered using a private DNS namespace can be discovered using either a DiscoverInstances request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide. */
      createPrivateDnsNamespace: bindOperation(
        createPrivateDnsNamespaceOperation(),
      ),
      /** Creates a public namespace based on DNS, which is visible on the internet. The namespace defines your service naming scheme. For example, if you name your namespace example.com and name your service backend, the resulting DNS name for the service is backend.example.com. You can discover instances that were registered with a public DNS namespace by using either a DiscoverInstances request or using DNS. For the current quota on the number of namespaces that you can create using the same Amazon Web Services account, see Cloud Map quotas in the Cloud Map Developer Guide. */
      createPublicDnsNamespace: bindOperation(
        createPublicDnsNamespaceOperation(),
      ),
      /** Creates a service. This action defines the configuration for the following entities: */
      createService: bindOperation(createServiceOperation()),
      /** Deletes a namespace from the current account. If the namespace still contains one or more services, the request fails. */
      deleteNamespace: bindOperation(deleteNamespaceOperation()),
      /** Deletes a specified service and all associated service attributes. If the service still contains one or more registered instances, the request fails. Success means AWS accepted the request. */
      deleteService: bindOperation(deleteServiceOperation()),
      /** Deletes specific attributes associated with a service. Success means AWS accepted the request. */
      deleteServiceAttributes: bindOperation(
        deleteServiceAttributesOperation(),
      ),
      /** Deletes the Amazon Route 53 DNS records and health check, if any, that Cloud Map created for the specified instance. */
      deregisterInstance: bindOperation(deregisterInstanceOperation()),
      /** Discovers registered instances for a specified namespace and service. You can use DiscoverInstances to discover instances for any type of namespace. DiscoverInstances returns a randomized list of instances allowing customers to distribute traffic evenly across instances. For public and private DNS namespaces, you can also use DNS queries to discover instances. */
      discoverInstances: bindOperation(discoverInstancesOperation()),
      /** Discovers the increasing revision associated with an instance. */
      discoverInstancesRevision: bindOperation(
        discoverInstancesRevisionOperation(),
      ),
      /** Gets information about a specified instance. */
      getInstance: bindOperation(getInstanceOperation()),
      /** Gets the current health status (Healthy, Unhealthy, or Unknown) of one or more instances that are associated with a specified service. This call returns one page. Use getInstancesHealthStatusPages to read subsequent pages. */
      getInstancesHealthStatus: bindOperation(
        getInstancesHealthStatusOperationDefinition,
      ),
      /** Gets information about a namespace. */
      getNamespace: bindOperation(getNamespaceOperation()),
      /** Gets information about any operation that returns an operation ID in the response, such as a CreateHttpNamespace request. */
      getOperation: bindOperation(getOperationOperation()),
      /** Gets the settings for a specified service. */
      getService: bindOperation(getServiceOperation()),
      /** Returns the attributes associated with a specified service. */
      getServiceAttributes: bindOperation(getServiceAttributesOperation()),
      /** Lists summary information about the instances that you registered by using a specified service. This call returns one page. Use listInstancesPages to read subsequent pages. */
      listInstances: bindOperation(listInstancesOperationDefinition),
      /** Lists summary information about the namespaces that were created by the current Amazon Web Services account and shared with the current Amazon Web Services account. This call returns one page. Use listNamespacesPages to read subsequent pages. */
      listNamespaces: bindOperation(listNamespacesOperationDefinition),
      /** Lists operations that match the criteria that you specify. This call returns one page. Use listOperationsPages to read subsequent pages. */
      listOperations: bindOperation(listOperationsOperationDefinition),
      /** Lists summary information for all the services that are associated with one or more namespaces. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Lists tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates one or more records and, optionally, creates a health check based on the settings in a specified service. When you submit a RegisterInstance request, the following occurs: */
      registerInstance: bindOperation(registerInstanceOperation()),
      /** Adds one or more tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an HTTP namespace. */
      updateHttpNamespace: bindOperation(updateHttpNamespaceOperation()),
      /** Submits a request to change the health status of a custom health check to healthy or unhealthy. Success means AWS accepted the request. */
      updateInstanceCustomHealthStatus: bindOperation(
        updateInstanceCustomHealthStatusOperation(),
      ),
      /** Updates a private DNS namespace. */
      updatePrivateDnsNamespace: bindOperation(
        updatePrivateDnsNamespaceOperation(),
      ),
      /** Updates a public DNS namespace. */
      updatePublicDnsNamespace: bindOperation(
        updatePublicDnsNamespaceOperation(),
      ),
      /** Submits a request to perform the following operations: */
      updateService: bindOperation(updateServiceOperation()),
      /** Submits a request to update a specified service to add service-level attributes. Success means AWS accepted the request. */
      updateServiceAttributes: bindOperation(
        updateServiceAttributesOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getInstancesHealthStatusPages: bindOperationPages(
        getInstancesHealthStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstancesPages: bindOperationPages(listInstancesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNamespacesPages: bindOperationPages(
        listNamespacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOperationsPages: bindOperationPages(
        listOperationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
    };
  },
);
