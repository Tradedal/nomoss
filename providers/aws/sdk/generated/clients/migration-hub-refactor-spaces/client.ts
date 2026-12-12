import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateApplicationRequest as Schemas_CreateApplicationRequest,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateEnvironmentRequest as Schemas_CreateEnvironmentRequest,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  CreateRouteRequest as Schemas_CreateRouteRequest,
  CreateRouteResponseContent as Schemas_CreateRouteResponseContent,
  CreateServiceRequest as Schemas_CreateServiceRequest,
  CreateServiceResponseContent as Schemas_CreateServiceResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteApplicationResponseContent as Schemas_DeleteApplicationResponseContent,
  DeleteEnvironmentRequest as Schemas_DeleteEnvironmentRequest,
  DeleteEnvironmentResponseContent as Schemas_DeleteEnvironmentResponseContent,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteRouteRequest as Schemas_DeleteRouteRequest,
  DeleteRouteResponseContent as Schemas_DeleteRouteResponseContent,
  DeleteServiceRequest as Schemas_DeleteServiceRequest,
  DeleteServiceResponseContent as Schemas_DeleteServiceResponseContent,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetEnvironmentRequest as Schemas_GetEnvironmentRequest,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResponseContent as Schemas_GetResourcePolicyResponseContent,
  GetRouteRequest as Schemas_GetRouteRequest,
  GetRouteResponseContent as Schemas_GetRouteResponseContent,
  GetServiceRequest as Schemas_GetServiceRequest,
  GetServiceResponseContent as Schemas_GetServiceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidResourcePolicyException as Schemas_InvalidResourcePolicyException,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListEnvironmentsRequest as Schemas_ListEnvironmentsRequest,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListEnvironmentVpcsRequest as Schemas_ListEnvironmentVpcsRequest,
  ListEnvironmentVpcsResponseContent as Schemas_ListEnvironmentVpcsResponseContent,
  ListRoutesRequest as Schemas_ListRoutesRequest,
  ListRoutesResponseContent as Schemas_ListRoutesResponseContent,
  ListServicesRequest as Schemas_ListServicesRequest,
  ListServicesResponseContent as Schemas_ListServicesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateRouteRequest as Schemas_UpdateRouteRequest,
  UpdateRouteResponseContent as Schemas_UpdateRouteResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const migrationHubRefactorSpacesService: AwsServiceDefinition = {
  service: "com.amazonaws.migrationhubrefactorspaces#RefactorSpaces",
  version: "2021-10-26",
  protocol: "restJson1",
  signingName: "refactor-spaces",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://refactor-spaces.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://refactor-spaces.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://refactor-spaces.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://refactor-spaces.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://refactor-spaces.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://refactor-spaces.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://refactor-spaces-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://refactor-spaces-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://refactor-spaces-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://refactor-spaces-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://refactor-spaces-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://refactor-spaces-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://refactor-spaces.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://refactor-spaces.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://refactor-spaces.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://refactor-spaces.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://refactor-spaces.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://refactor-spaces.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://refactor-spaces-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://refactor-spaces-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://refactor-spaces-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://refactor-spaces-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://refactor-spaces-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://refactor-spaces-fips.{region}.api.amazonwebservices.eu",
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

const migrationHubRefactorSpacesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const migrationHubRefactorSpacesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const migrationHubRefactorSpacesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const migrationHubRefactorSpacesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const migrationHubRefactorSpacesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const migrationHubRefactorSpacesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const migrationHubRefactorSpacesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const migrationHubRefactorSpacesErrorInvalidResourcePolicyException = {
  name: "InvalidResourcePolicyException",
  retryable: null,
  schema: Schemas_InvalidResourcePolicyException,
};

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/environments/:EnvironmentIdentifier/applications",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier"]),
      ),
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "VpcId",
          "ProxyType",
          "ApiGatewayProxy",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/environments",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEnvironmentRequest.mapFields(
        FxStruct_pick([
          "Description",
          "NetworkFabricType",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentRequest,
    output: Schemas_CreateEnvironmentResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const createRouteOperation = () =>
  ({
    name: "CreateRoute",
    method: "POST",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/routes",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRouteRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier", "ApplicationIdentifier"]),
      ),
      payload: Schemas_CreateRouteRequest.mapFields(
        FxStruct_pick([
          "UriPathRoute",
          "RouteType",
          "DefaultRoute",
          "ServiceIdentifier",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateRouteRequest,
    output: Schemas_CreateRouteResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/services",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateServiceRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier", "ApplicationIdentifier"]),
      ),
      payload: Schemas_CreateServiceRequest.mapFields(
        FxStruct_pick([
          "UrlEndpoint",
          "LambdaEndpoint",
          "Description",
          "VpcId",
          "EndpointType",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateServiceRequest,
    output: Schemas_CreateServiceResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier", "ApplicationIdentifier"]),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: Schemas_DeleteApplicationResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/environments/:EnvironmentIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier"]),
      ),
    },
    input: Schemas_DeleteEnvironmentRequest,
    output: Schemas_DeleteEnvironmentResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/resourcepolicy/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const deleteRouteOperation = () =>
  ({
    name: "DeleteRoute",
    method: "DELETE",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/routes/:RouteIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRouteRequest.mapFields(
        FxStruct_pick([
          "EnvironmentIdentifier",
          "RouteIdentifier",
          "ApplicationIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteRouteRequest,
    output: Schemas_DeleteRouteResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "DELETE",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/services/:ServiceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceRequest.mapFields(
        FxStruct_pick([
          "EnvironmentIdentifier",
          "ServiceIdentifier",
          "ApplicationIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteServiceRequest,
    output: Schemas_DeleteServiceResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier", "ApplicationIdentifier"]),
      ),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier"]),
      ),
    },
    input: Schemas_GetEnvironmentRequest,
    output: Schemas_GetEnvironmentResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "GET",
    path: "/resourcepolicy/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetResourcePolicyRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const getRouteOperation = () =>
  ({
    name: "GetRoute",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/routes/:RouteIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRouteRequest.mapFields(
        FxStruct_pick([
          "EnvironmentIdentifier",
          "RouteIdentifier",
          "ApplicationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetRouteRequest,
    output: Schemas_GetRouteResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    name: "GetService",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/services/:ServiceIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetServiceRequest.mapFields(
        FxStruct_pick([
          "EnvironmentIdentifier",
          "ServiceIdentifier",
          "ApplicationIdentifier",
        ]),
      ),
    },
    input: Schemas_GetServiceRequest,
    output: Schemas_GetServiceResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier"]),
      ),
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const listEnvironmentVpcsOperation = () =>
  ({
    name: "ListEnvironmentVpcs",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/vpcs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentVpcsRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier"]),
      ),
      query: Schemas_ListEnvironmentVpcsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEnvironmentVpcsRequest,
    output: Schemas_ListEnvironmentVpcsResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "GET",
    path: "/environments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEnvironmentsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEnvironmentsRequest,
    output: Schemas_ListEnvironmentsResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const listRoutesOperation = () =>
  ({
    name: "ListRoutes",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/routes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRoutesRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier", "ApplicationIdentifier"]),
      ),
      query: Schemas_ListRoutesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListRoutesRequest,
    output: Schemas_ListRoutesResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "GET",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/services",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListServicesRequest.mapFields(
        FxStruct_pick(["EnvironmentIdentifier", "ApplicationIdentifier"]),
      ),
      query: Schemas_ListServicesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListServicesRequest,
    output: Schemas_ListServicesResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorConflictException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorServiceQuotaExceededException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/resourcepolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["Policy", "ResourceArn"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorInvalidResourcePolicyException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

const updateRouteOperation = () =>
  ({
    name: "UpdateRoute",
    method: "PATCH",
    path: "/environments/:EnvironmentIdentifier/applications/:ApplicationIdentifier/routes/:RouteIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRouteRequest.mapFields(
        FxStruct_pick([
          "EnvironmentIdentifier",
          "RouteIdentifier",
          "ApplicationIdentifier",
        ]),
      ),
      payload: Schemas_UpdateRouteRequest.mapFields(
        FxStruct_pick(["ActivationState"]),
      ),
    },
    input: Schemas_UpdateRouteRequest,
    output: Schemas_UpdateRouteResponseContent,
    errors: [
      migrationHubRefactorSpacesErrorAccessDeniedException,
      migrationHubRefactorSpacesErrorInternalServerException,
      migrationHubRefactorSpacesErrorResourceNotFoundException,
      migrationHubRefactorSpacesErrorThrottlingException,
      migrationHubRefactorSpacesErrorValidationException,
    ],
  }) as const;

/** Creates an Amazon Web Services Migration Hub Refactor Spaces application. The account that owns the environment also owns the applications created inside the environment, regardless of the account that creates the application. Refactor Spaces provisions an Amazon API Gateway, API Gateway VPC link, and Network Load Balancer for the application proxy inside your account. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      createApplicationOperation(),
    ),
  );

/** Creates an Amazon Web Services Migration Hub Refactor Spaces environment. The caller owns the environment resource, and all Refactor Spaces applications, services, and routes created within the environment. They are referred to as the environment owner. The environment owner has cross-account visibility and control of Refactor Spaces resources that are added to the environment by other accounts that the environment is shared with. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      createEnvironmentOperation(),
    ),
  );

/** Creates an Amazon Web Services Migration Hub Refactor Spaces route. The account owner of the service resource is always the environment owner, regardless of which account creates the route. Routes target a service in the application. If an application does not have any routes, then the first route must be created as a DEFAULT RouteType. */
export const makeCreateRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      createRouteOperation(),
    ),
  );

/** Creates an Amazon Web Services Migration Hub Refactor Spaces service. The account owner of the service is always the environment owner, regardless of which account in the environment creates the service. Services have either a URL endpoint in a virtual private cloud (VPC), or a Lambda function endpoint. */
export const makeCreateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      createServiceOperation(),
    ),
  );

/** Deletes an Amazon Web Services Migration Hub Refactor Spaces application. Before you can delete an application, you must first delete any services or routes within the application. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      deleteApplicationOperation(),
    ),
  );

/** Deletes an Amazon Web Services Migration Hub Refactor Spaces environment. Before you can delete an environment, you must first delete any applications and services within the environment. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      deleteEnvironmentOperation(),
    ),
  );

/** Deletes the resource policy set for the environment. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Deletes an Amazon Web Services Migration Hub Refactor Spaces route. */
export const makeDeleteRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      deleteRouteOperation(),
    ),
  );

/** Deletes an Amazon Web Services Migration Hub Refactor Spaces service. */
export const makeDeleteService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      deleteServiceOperation(),
    ),
  );

/** Gets an Amazon Web Services Migration Hub Refactor Spaces application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      getApplicationOperation(),
    ),
  );

/** Gets an Amazon Web Services Migration Hub Refactor Spaces environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      getEnvironmentOperation(),
    ),
  );

/** Gets the resource-based permission policy that is set for the given environment. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      getResourcePolicyOperation(),
    ),
  );

/** Gets an Amazon Web Services Migration Hub Refactor Spaces route. */
export const makeGetRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(getRouteOperation()),
  );

/** Gets an Amazon Web Services Migration Hub Refactor Spaces service. */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(getServiceOperation()),
  );

/** Lists all the Amazon Web Services Migration Hub Refactor Spaces applications within an environment. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      listApplicationsOperation(),
    ),
  );

/** Lists all Amazon Web Services Migration Hub Refactor Spaces service virtual private clouds (VPCs) that are part of the environment. This call returns one page. Use listEnvironmentVpcsPages to read subsequent pages. */
export const makeListEnvironmentVpcs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      listEnvironmentVpcsOperation(),
    ),
  );

/** Lists Amazon Web Services Migration Hub Refactor Spaces environments owned by a caller account or shared with the caller account. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      listEnvironmentsOperation(),
    ),
  );

/** Lists all the Amazon Web Services Migration Hub Refactor Spaces routes within an application. This call returns one page. Use listRoutesPages to read subsequent pages. */
export const makeListRoutes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(listRoutesOperation()),
  );

/** Lists all the Amazon Web Services Migration Hub Refactor Spaces services within an application. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      listServicesOperation(),
    ),
  );

/** Lists the tags of a resource. The caller account must be the same as the resource’s OwnerAccountId. Listing tags in other accounts is not supported. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      listTagsForResourceOperation(),
    ),
  );

/** Attaches a resource-based permission policy to the Amazon Web Services Migration Hub Refactor Spaces environment. The policy must contain the same actions and condition statements as the arn:aws:ram::aws:permission/AWSRAMDefaultPermissionRefactorSpacesEnvironment permission in Resource Access Manager. The policy must not contain new lines or blank lines. Success means AWS accepted the request. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      putResourcePolicyOperation(),
    ),
  );

/** Removes the tags of a given resource. Tags are metadata which can be used to manage a resource. To tag a resource, the caller account must be the same as the resource’s OwnerAccountId. Tagging resources in other accounts is not supported. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      tagResourceOperation(),
    ),
  );

/** Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource. To untag a resource, the caller account must be the same as the resource’s OwnerAccountId. Untagging resources across accounts is not supported. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      untagResourceOperation(),
    ),
  );

/** Updates an Amazon Web Services Migration Hub Refactor Spaces route. */
export const makeUpdateRoute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(migrationHubRefactorSpacesService)(
      updateRouteOperation(),
    ),
  );

/** The makeMigrationHubRefactorSpacesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMigrationHubRefactorSpacesClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
    const bindOperation = aws.bindOperation(migrationHubRefactorSpacesService);
    const bindOperationPages = aws.bindOperationPages(
      migrationHubRefactorSpacesService,
    );
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listEnvironmentVpcsOperationDefinition =
      listEnvironmentVpcsOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    const listRoutesOperationDefinition = listRoutesOperation();
    const listServicesOperationDefinition = listServicesOperation();
    return {
      /** Creates an Amazon Web Services Migration Hub Refactor Spaces application. The account that owns the environment also owns the applications created inside the environment, regardless of the account that creates the application. Refactor Spaces provisions an Amazon API Gateway, API Gateway VPC link, and Network Load Balancer for the application proxy inside your account. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates an Amazon Web Services Migration Hub Refactor Spaces environment. The caller owns the environment resource, and all Refactor Spaces applications, services, and routes created within the environment. They are referred to as the environment owner. The environment owner has cross-account visibility and control of Refactor Spaces resources that are added to the environment by other accounts that the environment is shared with. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Creates an Amazon Web Services Migration Hub Refactor Spaces route. The account owner of the service resource is always the environment owner, regardless of which account creates the route. Routes target a service in the application. If an application does not have any routes, then the first route must be created as a DEFAULT RouteType. */
      createRoute: bindOperation(createRouteOperation()),
      /** Creates an Amazon Web Services Migration Hub Refactor Spaces service. The account owner of the service is always the environment owner, regardless of which account in the environment creates the service. Services have either a URL endpoint in a virtual private cloud (VPC), or a Lambda function endpoint. */
      createService: bindOperation(createServiceOperation()),
      /** Deletes an Amazon Web Services Migration Hub Refactor Spaces application. Before you can delete an application, you must first delete any services or routes within the application. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes an Amazon Web Services Migration Hub Refactor Spaces environment. Before you can delete an environment, you must first delete any applications and services within the environment. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** Deletes the resource policy set for the environment. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes an Amazon Web Services Migration Hub Refactor Spaces route. */
      deleteRoute: bindOperation(deleteRouteOperation()),
      /** Deletes an Amazon Web Services Migration Hub Refactor Spaces service. */
      deleteService: bindOperation(deleteServiceOperation()),
      /** Gets an Amazon Web Services Migration Hub Refactor Spaces application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Gets an Amazon Web Services Migration Hub Refactor Spaces environment. */
      getEnvironment: bindOperation(getEnvironmentOperation()),
      /** Gets the resource-based permission policy that is set for the given environment. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Gets an Amazon Web Services Migration Hub Refactor Spaces route. */
      getRoute: bindOperation(getRouteOperation()),
      /** Gets an Amazon Web Services Migration Hub Refactor Spaces service. */
      getService: bindOperation(getServiceOperation()),
      /** Lists all the Amazon Web Services Migration Hub Refactor Spaces applications within an environment. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Lists all Amazon Web Services Migration Hub Refactor Spaces service virtual private clouds (VPCs) that are part of the environment. This call returns one page. Use listEnvironmentVpcsPages to read subsequent pages. */
      listEnvironmentVpcs: bindOperation(
        listEnvironmentVpcsOperationDefinition,
      ),
      /** Lists Amazon Web Services Migration Hub Refactor Spaces environments owned by a caller account or shared with the caller account. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** Lists all the Amazon Web Services Migration Hub Refactor Spaces routes within an application. This call returns one page. Use listRoutesPages to read subsequent pages. */
      listRoutes: bindOperation(listRoutesOperationDefinition),
      /** Lists all the Amazon Web Services Migration Hub Refactor Spaces services within an application. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Lists the tags of a resource. The caller account must be the same as the resource’s OwnerAccountId. Listing tags in other accounts is not supported. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Attaches a resource-based permission policy to the Amazon Web Services Migration Hub Refactor Spaces environment. The policy must contain the same actions and condition statements as the arn:aws:ram::aws:permission/AWSRAMDefaultPermissionRefactorSpacesEnvironment permission in Resource Access Manager. The policy must not contain new lines or blank lines. Success means AWS accepted the request. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Removes the tags of a given resource. Tags are metadata which can be used to manage a resource. To tag a resource, the caller account must be the same as the resource’s OwnerAccountId. Tagging resources in other accounts is not supported. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Adds to or modifies the tags of the given resource. Tags are metadata which can be used to manage a resource. To untag a resource, the caller account must be the same as the resource’s OwnerAccountId. Untagging resources across accounts is not supported. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an Amazon Web Services Migration Hub Refactor Spaces route. */
      updateRoute: bindOperation(updateRouteOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentVpcsPages: bindOperationPages(
        listEnvironmentVpcsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRoutesPages: bindOperationPages(listRoutesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
    };
  });
