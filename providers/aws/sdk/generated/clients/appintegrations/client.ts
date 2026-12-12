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
  CreateDataIntegrationAssociationRequest as Schemas_CreateDataIntegrationAssociationRequest,
  CreateDataIntegrationAssociationResponseContent as Schemas_CreateDataIntegrationAssociationResponseContent,
  CreateDataIntegrationRequest as Schemas_CreateDataIntegrationRequest,
  CreateDataIntegrationResponseContent as Schemas_CreateDataIntegrationResponseContent,
  CreateEventIntegrationRequest as Schemas_CreateEventIntegrationRequest,
  CreateEventIntegrationResponseContent as Schemas_CreateEventIntegrationResponseContent,
  DeleteApplicationRequest as Schemas_DeleteApplicationRequest,
  DeleteDataIntegrationRequest as Schemas_DeleteDataIntegrationRequest,
  DeleteEventIntegrationRequest as Schemas_DeleteEventIntegrationRequest,
  DuplicateResourceException as Schemas_DuplicateResourceException,
  GetApplicationRequest as Schemas_GetApplicationRequest,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetDataIntegrationRequest as Schemas_GetDataIntegrationRequest,
  GetDataIntegrationResponseContent as Schemas_GetDataIntegrationResponseContent,
  GetEventIntegrationRequest as Schemas_GetEventIntegrationRequest,
  GetEventIntegrationResponseContent as Schemas_GetEventIntegrationResponseContent,
  InternalServiceError as Schemas_InternalServiceError,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListApplicationAssociationsRequest as Schemas_ListApplicationAssociationsRequest,
  ListApplicationAssociationsResponseContent as Schemas_ListApplicationAssociationsResponseContent,
  ListApplicationsRequest as Schemas_ListApplicationsRequest,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListDataIntegrationAssociationsRequest as Schemas_ListDataIntegrationAssociationsRequest,
  ListDataIntegrationAssociationsResponseContent as Schemas_ListDataIntegrationAssociationsResponseContent,
  ListDataIntegrationsRequest as Schemas_ListDataIntegrationsRequest,
  ListDataIntegrationsResponseContent as Schemas_ListDataIntegrationsResponseContent,
  ListEventIntegrationAssociationsRequest as Schemas_ListEventIntegrationAssociationsRequest,
  ListEventIntegrationAssociationsResponseContent as Schemas_ListEventIntegrationAssociationsResponseContent,
  ListEventIntegrationsRequest as Schemas_ListEventIntegrationsRequest,
  ListEventIntegrationsResponseContent as Schemas_ListEventIntegrationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceQuotaExceededException as Schemas_ResourceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnsupportedOperationException as Schemas_UnsupportedOperationException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationRequest as Schemas_UpdateApplicationRequest,
  UpdateDataIntegrationAssociationRequest as Schemas_UpdateDataIntegrationAssociationRequest,
  UpdateDataIntegrationRequest as Schemas_UpdateDataIntegrationRequest,
  UpdateEventIntegrationRequest as Schemas_UpdateEventIntegrationRequest,
} from "./schemas.js";

export const appIntegrationsService: AwsServiceDefinition = {
  service: "com.amazonaws.appintegrations#AmazonAppIntegrationService",
  version: "2020-07-29",
  protocol: "restJson1",
  signingName: "app-integrations",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://app-integrations.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://app-integrations.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://app-integrations.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://app-integrations.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://app-integrations.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://app-integrations.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://app-integrations-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://app-integrations-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://app-integrations-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://app-integrations-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://app-integrations-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://app-integrations-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://app-integrations.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://app-integrations.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://app-integrations.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://app-integrations.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://app-integrations.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://app-integrations.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://app-integrations-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://app-integrations-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://app-integrations-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://app-integrations-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://app-integrations-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://app-integrations-fips.{region}.api.amazonwebservices.eu",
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

const appIntegrationsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const appIntegrationsErrorDuplicateResourceException = {
  name: "DuplicateResourceException",
  retryable: null,
  schema: Schemas_DuplicateResourceException,
};

const appIntegrationsErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: Schemas_InternalServiceError,
};

const appIntegrationsErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const appIntegrationsErrorResourceQuotaExceededException = {
  name: "ResourceQuotaExceededException",
  retryable: null,
  schema: Schemas_ResourceQuotaExceededException,
};

const appIntegrationsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const appIntegrationsErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: Schemas_UnsupportedOperationException,
};

const appIntegrationsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const appIntegrationsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateApplicationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "Publications",
          "Subscriptions",
          "IframeConfig",
          "AuthConfig",
          "IsService",
          "Namespace",
          "Name",
          "ApplicationSourceConfig",
          "ApplicationType",
          "InitializationTimeout",
          "ApplicationConfig",
          "Permissions",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateApplicationRequest,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorDuplicateResourceException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceQuotaExceededException,
      appIntegrationsErrorThrottlingException,
      appIntegrationsErrorUnsupportedOperationException,
    ],
  }) as const;

const createDataIntegrationOperation = () =>
  ({
    name: "CreateDataIntegration",
    method: "POST",
    path: "/dataIntegrations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataIntegrationRequest.mapFields(
        FxStruct_pick([
          "ScheduleConfig",
          "FileConfiguration",
          "Description",
          "SourceURI",
          "ClientToken",
          "ObjectConfiguration",
          "KmsKey",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateDataIntegrationRequest,
    output: Schemas_CreateDataIntegrationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorDuplicateResourceException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceQuotaExceededException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const createDataIntegrationAssociationOperation = () =>
  ({
    name: "CreateDataIntegrationAssociation",
    method: "POST",
    path: "/dataIntegrations/:DataIntegrationIdentifier/associations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDataIntegrationAssociationRequest.mapFields(
        FxStruct_pick(["DataIntegrationIdentifier"]),
      ),
      payload: Schemas_CreateDataIntegrationAssociationRequest.mapFields(
        FxStruct_pick([
          "ClientId",
          "ExecutionConfiguration",
          "ObjectConfiguration",
          "ClientAssociationMetadata",
          "ClientToken",
          "DestinationURI",
        ]),
      ),
    },
    input: Schemas_CreateDataIntegrationAssociationRequest,
    output: Schemas_CreateDataIntegrationAssociationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorResourceQuotaExceededException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const createEventIntegrationOperation = () =>
  ({
    name: "CreateEventIntegration",
    method: "POST",
    path: "/eventIntegrations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEventIntegrationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "EventBridgeBus",
          "ClientToken",
          "EventFilter",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateEventIntegrationRequest,
    output: Schemas_CreateEventIntegrationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorDuplicateResourceException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceQuotaExceededException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      query: Schemas_DeleteApplicationRequest.mapFields(
        FxStruct_pick(["Force"]),
      ).pipe(
        FxSchema_encodeKeys({
          Force: "force",
        }),
      ),
    },
    input: Schemas_DeleteApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const deleteDataIntegrationOperation = () =>
  ({
    name: "DeleteDataIntegration",
    method: "DELETE",
    path: "/dataIntegrations/:DataIntegrationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataIntegrationRequest.mapFields(
        FxStruct_pick(["DataIntegrationIdentifier"]),
      ),
    },
    input: Schemas_DeleteDataIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const deleteEventIntegrationOperation = () =>
  ({
    name: "DeleteEventIntegration",
    method: "DELETE",
    path: "/eventIntegrations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventIntegrationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeleteEventIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationRequest.mapFields(FxStruct_pick(["Arn"])),
    },
    input: Schemas_GetApplicationRequest,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const getDataIntegrationOperation = () =>
  ({
    name: "GetDataIntegration",
    method: "GET",
    path: "/dataIntegrations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataIntegrationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetDataIntegrationRequest,
    output: Schemas_GetDataIntegrationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const getEventIntegrationOperation = () =>
  ({
    name: "GetEventIntegration",
    method: "GET",
    path: "/eventIntegrations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventIntegrationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_GetEventIntegrationRequest,
    output: Schemas_GetEventIntegrationResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listApplicationAssociationsOperation = () =>
  ({
    name: "ListApplicationAssociations",
    method: "GET",
    path: "/applications/:ApplicationId/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListApplicationAssociationsRequest.mapFields(
        FxStruct_pick(["ApplicationId"]),
      ),
      query: Schemas_ListApplicationAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListApplicationAssociationsRequest,
    output: Schemas_ListApplicationAssociationsResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsRequest.mapFields(
        FxStruct_pick(["ApplicationType", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          ApplicationType: "applicationType",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListApplicationsRequest,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listDataIntegrationAssociationsOperation = () =>
  ({
    name: "ListDataIntegrationAssociations",
    method: "GET",
    path: "/dataIntegrations/:DataIntegrationIdentifier/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataIntegrationAssociationsRequest.mapFields(
        FxStruct_pick(["DataIntegrationIdentifier"]),
      ),
      query: Schemas_ListDataIntegrationAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDataIntegrationAssociationsRequest,
    output: Schemas_ListDataIntegrationAssociationsResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listDataIntegrationsOperation = () =>
  ({
    name: "ListDataIntegrations",
    method: "GET",
    path: "/dataIntegrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDataIntegrationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListDataIntegrationsRequest,
    output: Schemas_ListDataIntegrationsResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listEventIntegrationAssociationsOperation = () =>
  ({
    name: "ListEventIntegrationAssociations",
    method: "GET",
    path: "/eventIntegrations/:EventIntegrationName/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEventIntegrationAssociationsRequest.mapFields(
        FxStruct_pick(["EventIntegrationName"]),
      ),
      query: Schemas_ListEventIntegrationAssociationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEventIntegrationAssociationsRequest,
    output: Schemas_ListEventIntegrationAssociationsResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listEventIntegrationsOperation = () =>
  ({
    name: "ListEventIntegrations",
    method: "GET",
    path: "/eventIntegrations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEventIntegrationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListEventIntegrationsRequest,
    output: Schemas_ListEventIntegrationsResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:Arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick(["Arn"]),
      ),
      payload: Schemas_UpdateApplicationRequest.mapFields(
        FxStruct_pick([
          "Description",
          "Publications",
          "Subscriptions",
          "IframeConfig",
          "AuthConfig",
          "IsService",
          "Name",
          "ApplicationSourceConfig",
          "ApplicationType",
          "InitializationTimeout",
          "ApplicationConfig",
          "Permissions",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorConflictException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
      appIntegrationsErrorUnsupportedOperationException,
    ],
  }) as const;

const updateDataIntegrationOperation = () =>
  ({
    name: "UpdateDataIntegration",
    method: "PATCH",
    path: "/dataIntegrations/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataIntegrationRequest.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateDataIntegrationRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateDataIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const updateDataIntegrationAssociationOperation = () =>
  ({
    name: "UpdateDataIntegrationAssociation",
    method: "PATCH",
    path: "/dataIntegrations/:DataIntegrationIdentifier/associations/:DataIntegrationAssociationIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataIntegrationAssociationRequest.mapFields(
        FxStruct_pick([
          "DataIntegrationAssociationIdentifier",
          "DataIntegrationIdentifier",
        ]),
      ),
      payload: Schemas_UpdateDataIntegrationAssociationRequest.mapFields(
        FxStruct_pick(["ExecutionConfiguration"]),
      ),
    },
    input: Schemas_UpdateDataIntegrationAssociationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

const updateEventIntegrationOperation = () =>
  ({
    name: "UpdateEventIntegration",
    method: "PATCH",
    path: "/eventIntegrations/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventIntegrationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
      payload: Schemas_UpdateEventIntegrationRequest.mapFields(
        FxStruct_pick(["Description"]),
      ),
    },
    input: Schemas_UpdateEventIntegrationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorInternalServiceError,
      appIntegrationsErrorInvalidRequestException,
      appIntegrationsErrorResourceNotFoundException,
      appIntegrationsErrorThrottlingException,
    ],
  }) as const;

/** Creates and persists an Application resource. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(createApplicationOperation()),
  );

/** Creates and persists a DataIntegration resource. */
export const makeCreateDataIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(createDataIntegrationOperation()),
  );

/** Creates and persists a DataIntegrationAssociation resource. */
export const makeCreateDataIntegrationAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      createDataIntegrationAssociationOperation(),
    ),
  );

/** Creates an EventIntegration, given a specified name, description, and a reference to an Amazon EventBridge bus in your account and a partner event source that pushes events to that bus. No objects are created in the your account, only metadata that is persisted on the EventIntegration control plane. */
export const makeCreateEventIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      createEventIntegrationOperation(),
    ),
  );

/** Deletes an application. If the application has associations, you must delete them first. Alternatively, use the force option to delete the application and remove its associations. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(deleteApplicationOperation()),
  );

/** Deletes the DataIntegration. Only DataIntegrations that don't have any DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the underlying Amazon AppFlow flow and service linked role. Success means AWS accepted the request. */
export const makeDeleteDataIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(deleteDataIntegrationOperation()),
  );

/** Deletes the specified existing event integration. If the event integration is associated with clients, the request is rejected. Success means AWS accepted the request. */
export const makeDeleteEventIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      deleteEventIntegrationOperation(),
    ),
  );

/** Get an Application resource. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(getApplicationOperation()),
  );

/** Returns information about the DataIntegration. */
export const makeGetDataIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(getDataIntegrationOperation()),
  );

/** Returns information about the event integration. */
export const makeGetEventIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(getEventIntegrationOperation()),
  );

/** Returns a paginated list of application associations for an application. This call returns one page. Use listApplicationAssociationsPages to read subsequent pages. */
export const makeListApplicationAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      listApplicationAssociationsOperation(),
    ),
  );

/** Lists applications in the account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listApplicationsOperation()),
  );

/** Returns a paginated list of DataIntegration associations in the account. This call returns one page. Use listDataIntegrationAssociationsPages to read subsequent pages. */
export const makeListDataIntegrationAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      listDataIntegrationAssociationsOperation(),
    ),
  );

/** Returns a paginated list of DataIntegrations in the account. This call returns one page. Use listDataIntegrationsPages to read subsequent pages. */
export const makeListDataIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listDataIntegrationsOperation()),
  );

/** Returns a paginated list of event integration associations in the account. This call returns one page. Use listEventIntegrationAssociationsPages to read subsequent pages. */
export const makeListEventIntegrationAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      listEventIntegrationAssociationsOperation(),
    ),
  );

/** Returns a paginated list of event integrations in the account. This call returns one page. Use listEventIntegrationsPages to read subsequent pages. */
export const makeListEventIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listEventIntegrationsOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listTagsForResourceOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(untagResourceOperation()),
  );

/** Updates and persists an Application resource. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(updateApplicationOperation()),
  );

/** Updates the description of a DataIntegration. Success means AWS accepted the request. */
export const makeUpdateDataIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(updateDataIntegrationOperation()),
  );

/** Updates and persists a DataIntegrationAssociation resource. Success means AWS accepted the request. */
export const makeUpdateDataIntegrationAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      updateDataIntegrationAssociationOperation(),
    ),
  );

/** Updates the description of an event integration. Success means AWS accepted the request. */
export const makeUpdateEventIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      updateEventIntegrationOperation(),
    ),
  );

/** The makeAppIntegrationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppIntegrationsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(appIntegrationsService);
    const bindOperationPages = aws.bindOperationPages(appIntegrationsService);
    const listApplicationAssociationsOperationDefinition =
      listApplicationAssociationsOperation();
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listDataIntegrationAssociationsOperationDefinition =
      listDataIntegrationAssociationsOperation();
    const listDataIntegrationsOperationDefinition =
      listDataIntegrationsOperation();
    const listEventIntegrationAssociationsOperationDefinition =
      listEventIntegrationAssociationsOperation();
    const listEventIntegrationsOperationDefinition =
      listEventIntegrationsOperation();
    return {
      /** Creates and persists an Application resource. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates and persists a DataIntegration resource. */
      createDataIntegration: bindOperation(createDataIntegrationOperation()),
      /** Creates and persists a DataIntegrationAssociation resource. */
      createDataIntegrationAssociation: bindOperation(
        createDataIntegrationAssociationOperation(),
      ),
      /** Creates an EventIntegration, given a specified name, description, and a reference to an Amazon EventBridge bus in your account and a partner event source that pushes events to that bus. No objects are created in the your account, only metadata that is persisted on the EventIntegration control plane. */
      createEventIntegration: bindOperation(createEventIntegrationOperation()),
      /** Deletes an application. If the application has associations, you must delete them first. Alternatively, use the force option to delete the application and remove its associations. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes the DataIntegration. Only DataIntegrations that don't have any DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the underlying Amazon AppFlow flow and service linked role. Success means AWS accepted the request. */
      deleteDataIntegration: bindOperation(deleteDataIntegrationOperation()),
      /** Deletes the specified existing event integration. If the event integration is associated with clients, the request is rejected. Success means AWS accepted the request. */
      deleteEventIntegration: bindOperation(deleteEventIntegrationOperation()),
      /** Get an Application resource. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Returns information about the DataIntegration. */
      getDataIntegration: bindOperation(getDataIntegrationOperation()),
      /** Returns information about the event integration. */
      getEventIntegration: bindOperation(getEventIntegrationOperation()),
      /** Returns a paginated list of application associations for an application. This call returns one page. Use listApplicationAssociationsPages to read subsequent pages. */
      listApplicationAssociations: bindOperation(
        listApplicationAssociationsOperationDefinition,
      ),
      /** Lists applications in the account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Returns a paginated list of DataIntegration associations in the account. This call returns one page. Use listDataIntegrationAssociationsPages to read subsequent pages. */
      listDataIntegrationAssociations: bindOperation(
        listDataIntegrationAssociationsOperationDefinition,
      ),
      /** Returns a paginated list of DataIntegrations in the account. This call returns one page. Use listDataIntegrationsPages to read subsequent pages. */
      listDataIntegrations: bindOperation(
        listDataIntegrationsOperationDefinition,
      ),
      /** Returns a paginated list of event integration associations in the account. This call returns one page. Use listEventIntegrationAssociationsPages to read subsequent pages. */
      listEventIntegrationAssociations: bindOperation(
        listEventIntegrationAssociationsOperationDefinition,
      ),
      /** Returns a paginated list of event integrations in the account. This call returns one page. Use listEventIntegrationsPages to read subsequent pages. */
      listEventIntegrations: bindOperation(
        listEventIntegrationsOperationDefinition,
      ),
      /** Lists the tags for the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates and persists an Application resource. Success means AWS accepted the request. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates the description of a DataIntegration. Success means AWS accepted the request. */
      updateDataIntegration: bindOperation(updateDataIntegrationOperation()),
      /** Updates and persists a DataIntegrationAssociation resource. Success means AWS accepted the request. */
      updateDataIntegrationAssociation: bindOperation(
        updateDataIntegrationAssociationOperation(),
      ),
      /** Updates the description of an event integration. Success means AWS accepted the request. */
      updateEventIntegration: bindOperation(updateEventIntegrationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationAssociationsPages: bindOperationPages(
        listApplicationAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataIntegrationAssociationsPages: bindOperationPages(
        listDataIntegrationAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataIntegrationsPages: bindOperationPages(
        listDataIntegrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventIntegrationAssociationsPages: bindOperationPages(
        listEventIntegrationAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventIntegrationsPages: bindOperationPages(
        listEventIntegrationsOperationDefinition,
      ),
    };
  },
);
