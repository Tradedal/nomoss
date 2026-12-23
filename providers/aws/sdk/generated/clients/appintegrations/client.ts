import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateApplicationRequest,
  CreateApplicationResponseContent,
  CreateDataIntegrationAssociationRequest,
  CreateDataIntegrationAssociationResponseContent,
  CreateDataIntegrationRequest,
  CreateDataIntegrationResponseContent,
  CreateEventIntegrationRequest,
  CreateEventIntegrationResponseContent,
  DeleteApplicationRequest,
  DeleteDataIntegrationRequest,
  DeleteEventIntegrationRequest,
  DuplicateResourceException,
  GetApplicationRequest,
  GetApplicationResponseContent,
  GetDataIntegrationRequest,
  GetDataIntegrationResponseContent,
  GetEventIntegrationRequest,
  GetEventIntegrationResponseContent,
  InternalServiceError,
  InvalidRequestException,
  ListApplicationAssociationsRequest,
  ListApplicationAssociationsResponseContent,
  ListApplicationsRequest,
  ListApplicationsResponseContent,
  ListDataIntegrationAssociationsRequest,
  ListDataIntegrationAssociationsResponseContent,
  ListDataIntegrationsRequest,
  ListDataIntegrationsResponseContent,
  ListEventIntegrationAssociationsRequest,
  ListEventIntegrationAssociationsResponseContent,
  ListEventIntegrationsRequest,
  ListEventIntegrationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  ResourceQuotaExceededException,
  TagResourceRequest,
  ThrottlingException,
  UnsupportedOperationException,
  UntagResourceRequest,
  UpdateApplicationRequest,
  UpdateDataIntegrationAssociationRequest,
  UpdateDataIntegrationRequest,
  UpdateEventIntegrationRequest,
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
  schema: AccessDeniedException,
};

const appIntegrationsErrorDuplicateResourceException = {
  name: "DuplicateResourceException",
  retryable: null,
  schema: DuplicateResourceException,
};

const appIntegrationsErrorInternalServiceError = {
  name: "InternalServiceError",
  retryable: null,
  schema: InternalServiceError,
};

const appIntegrationsErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const appIntegrationsErrorResourceQuotaExceededException = {
  name: "ResourceQuotaExceededException",
  retryable: null,
  schema: ResourceQuotaExceededException,
};

const appIntegrationsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const appIntegrationsErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  retryable: null,
  schema: UnsupportedOperationException,
};

const appIntegrationsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const appIntegrationsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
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
      payload: CreateApplicationRequest.mapFields(
        pick([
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
    input: CreateApplicationRequest,
    output: CreateApplicationResponseContent,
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
      payload: CreateDataIntegrationRequest.mapFields(
        pick([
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
    input: CreateDataIntegrationRequest,
    output: CreateDataIntegrationResponseContent,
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
      params: CreateDataIntegrationAssociationRequest.mapFields(
        pick(["DataIntegrationIdentifier"]),
      ),
      payload: CreateDataIntegrationAssociationRequest.mapFields(
        pick([
          "ClientId",
          "ExecutionConfiguration",
          "ObjectConfiguration",
          "ClientAssociationMetadata",
          "ClientToken",
          "DestinationURI",
        ]),
      ),
    },
    input: CreateDataIntegrationAssociationRequest,
    output: CreateDataIntegrationAssociationResponseContent,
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
      payload: CreateEventIntegrationRequest.mapFields(
        pick([
          "Description",
          "EventBridgeBus",
          "ClientToken",
          "EventFilter",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateEventIntegrationRequest,
    output: CreateEventIntegrationResponseContent,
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
      params: DeleteApplicationRequest.mapFields(pick(["Arn"])),
      query: DeleteApplicationRequest.mapFields(pick(["Force"])).pipe(
        encodeKeys({
          Force: "force",
        }),
      ),
    },
    input: DeleteApplicationRequest,
    output: Empty(200),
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
      params: DeleteDataIntegrationRequest.mapFields(
        pick(["DataIntegrationIdentifier"]),
      ),
    },
    input: DeleteDataIntegrationRequest,
    output: Empty(200),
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
      params: DeleteEventIntegrationRequest.mapFields(pick(["Name"])),
    },
    input: DeleteEventIntegrationRequest,
    output: Empty(200),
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
      params: GetApplicationRequest.mapFields(pick(["Arn"])),
    },
    input: GetApplicationRequest,
    output: GetApplicationResponseContent,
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
      params: GetDataIntegrationRequest.mapFields(pick(["Identifier"])),
    },
    input: GetDataIntegrationRequest,
    output: GetDataIntegrationResponseContent,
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
      params: GetEventIntegrationRequest.mapFields(pick(["Name"])),
    },
    input: GetEventIntegrationRequest,
    output: GetEventIntegrationResponseContent,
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
      params: ListApplicationAssociationsRequest.mapFields(
        pick(["ApplicationId"]),
      ),
      query: ListApplicationAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListApplicationAssociationsRequest,
    output: ListApplicationAssociationsResponseContent,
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
      query: ListApplicationsRequest.mapFields(
        pick(["ApplicationType", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          ApplicationType: "applicationType",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListApplicationsRequest,
    output: ListApplicationsResponseContent,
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
      params: ListDataIntegrationAssociationsRequest.mapFields(
        pick(["DataIntegrationIdentifier"]),
      ),
      query: ListDataIntegrationAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDataIntegrationAssociationsRequest,
    output: ListDataIntegrationAssociationsResponseContent,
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
      query: ListDataIntegrationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDataIntegrationsRequest,
    output: ListDataIntegrationsResponseContent,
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
      params: ListEventIntegrationAssociationsRequest.mapFields(
        pick(["EventIntegrationName"]),
      ),
      query: ListEventIntegrationAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEventIntegrationAssociationsRequest,
    output: ListEventIntegrationAssociationsResponseContent,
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
      query: ListEventIntegrationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEventIntegrationsRequest,
    output: ListEventIntegrationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      appIntegrationsErrorAccessDeniedException,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorConflictException,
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      appIntegrationsErrorAccessDeniedException,
      appIntegrationsErrorConflictException,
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
      params: UpdateApplicationRequest.mapFields(pick(["Arn"])),
      payload: UpdateApplicationRequest.mapFields(
        pick([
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
    input: UpdateApplicationRequest,
    output: Empty(200),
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
      params: UpdateDataIntegrationRequest.mapFields(pick(["Identifier"])),
      payload: UpdateDataIntegrationRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateDataIntegrationRequest,
    output: Empty(200),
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
      params: UpdateDataIntegrationAssociationRequest.mapFields(
        pick([
          "DataIntegrationAssociationIdentifier",
          "DataIntegrationIdentifier",
        ]),
      ),
      payload: UpdateDataIntegrationAssociationRequest.mapFields(
        pick(["ExecutionConfiguration"]),
      ),
    },
    input: UpdateDataIntegrationAssociationRequest,
    output: Empty(200),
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
      params: UpdateEventIntegrationRequest.mapFields(pick(["Name"])),
      payload: UpdateEventIntegrationRequest.mapFields(pick(["Description"])),
    },
    input: UpdateEventIntegrationRequest,
    output: Empty(200),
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(createApplicationOperation()),
  );

/** Creates and persists a DataIntegration resource. */
export const makeCreateDataIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(createDataIntegrationOperation()),
  );

/** Creates and persists a DataIntegrationAssociation resource. */
export const makeCreateDataIntegrationAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      createDataIntegrationAssociationOperation(),
    ),
  );

/** Creates an EventIntegration, given a specified name, description, and a reference to an Amazon EventBridge bus in your account and a partner event source that pushes events to that bus. No objects are created in the your account, only metadata that is persisted on the EventIntegration control plane. */
export const makeCreateEventIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      createEventIntegrationOperation(),
    ),
  );

/** Deletes an application. If the application has associations, you must delete them first. Alternatively, use the force option to delete the application and remove its associations. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(deleteApplicationOperation()),
  );

/** Deletes the DataIntegration. Only DataIntegrations that don't have any DataIntegrationAssociations can be deleted. Deleting a DataIntegration also deletes the underlying Amazon AppFlow flow and service linked role. Success means AWS accepted the request. */
export const makeDeleteDataIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(deleteDataIntegrationOperation()),
  );

/** Deletes the specified existing event integration. If the event integration is associated with clients, the request is rejected. Success means AWS accepted the request. */
export const makeDeleteEventIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      deleteEventIntegrationOperation(),
    ),
  );

/** Get an Application resource. */
export const makeGetApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(getApplicationOperation()),
  );

/** Returns information about the DataIntegration. */
export const makeGetDataIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(getDataIntegrationOperation()),
  );

/** Returns information about the event integration. */
export const makeGetEventIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(getEventIntegrationOperation()),
  );

/** Returns a paginated list of application associations for an application. This call returns one page. Use listApplicationAssociationsPages to read subsequent pages. */
export const makeListApplicationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      listApplicationAssociationsOperation(),
    ),
  );

/** Lists applications in the account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listApplicationsOperation()),
  );

/** Returns a paginated list of DataIntegration associations in the account. This call returns one page. Use listDataIntegrationAssociationsPages to read subsequent pages. */
export const makeListDataIntegrationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      listDataIntegrationAssociationsOperation(),
    ),
  );

/** Returns a paginated list of DataIntegrations in the account. This call returns one page. Use listDataIntegrationsPages to read subsequent pages. */
export const makeListDataIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listDataIntegrationsOperation()),
  );

/** Returns a paginated list of event integration associations in the account. This call returns one page. Use listEventIntegrationAssociationsPages to read subsequent pages. */
export const makeListEventIntegrationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      listEventIntegrationAssociationsOperation(),
    ),
  );

/** Returns a paginated list of event integrations in the account. This call returns one page. Use listEventIntegrationsPages to read subsequent pages. */
export const makeListEventIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listEventIntegrationsOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(listTagsForResourceOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(tagResourceOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(untagResourceOperation()),
  );

/** Updates and persists an Application resource. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(updateApplicationOperation()),
  );

/** Updates the description of a DataIntegration. Success means AWS accepted the request. */
export const makeUpdateDataIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(updateDataIntegrationOperation()),
  );

/** Updates and persists a DataIntegrationAssociation resource. Success means AWS accepted the request. */
export const makeUpdateDataIntegrationAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      updateDataIntegrationAssociationOperation(),
    ),
  );

/** Updates the description of an event integration. Success means AWS accepted the request. */
export const makeUpdateEventIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(appIntegrationsService)(
      updateEventIntegrationOperation(),
    ),
  );

/** The makeAppIntegrationsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAppIntegrationsClient = /* @__PURE__ */ map(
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
