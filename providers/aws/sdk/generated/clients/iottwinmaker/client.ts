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
  BatchPutPropertyValuesRequest as Schemas_BatchPutPropertyValuesRequest,
  BatchPutPropertyValuesResponseContent as Schemas_BatchPutPropertyValuesResponseContent,
  CancelMetadataTransferJobRequest as Schemas_CancelMetadataTransferJobRequest,
  CancelMetadataTransferJobResponseContent as Schemas_CancelMetadataTransferJobResponseContent,
  ConflictException as Schemas_ConflictException,
  ConnectorFailureException as Schemas_ConnectorFailureException,
  ConnectorTimeoutException as Schemas_ConnectorTimeoutException,
  CreateComponentTypeRequest as Schemas_CreateComponentTypeRequest,
  CreateComponentTypeResponseContent as Schemas_CreateComponentTypeResponseContent,
  CreateEntityRequest as Schemas_CreateEntityRequest,
  CreateEntityResponseContent as Schemas_CreateEntityResponseContent,
  CreateMetadataTransferJobRequest as Schemas_CreateMetadataTransferJobRequest,
  CreateMetadataTransferJobResponseContent as Schemas_CreateMetadataTransferJobResponseContent,
  CreateSceneRequest as Schemas_CreateSceneRequest,
  CreateSceneResponseContent as Schemas_CreateSceneResponseContent,
  CreateSyncJobRequest as Schemas_CreateSyncJobRequest,
  CreateSyncJobResponseContent as Schemas_CreateSyncJobResponseContent,
  CreateWorkspaceRequest as Schemas_CreateWorkspaceRequest,
  CreateWorkspaceResponseContent as Schemas_CreateWorkspaceResponseContent,
  DeleteComponentTypeRequest as Schemas_DeleteComponentTypeRequest,
  DeleteComponentTypeResponseContent as Schemas_DeleteComponentTypeResponseContent,
  DeleteEntityRequest as Schemas_DeleteEntityRequest,
  DeleteEntityResponseContent as Schemas_DeleteEntityResponseContent,
  DeleteSceneRequest as Schemas_DeleteSceneRequest,
  DeleteSyncJobRequest as Schemas_DeleteSyncJobRequest,
  DeleteSyncJobResponseContent as Schemas_DeleteSyncJobResponseContent,
  DeleteWorkspaceRequest as Schemas_DeleteWorkspaceRequest,
  DeleteWorkspaceResponseContent as Schemas_DeleteWorkspaceResponseContent,
  ExecuteQueryRequest as Schemas_ExecuteQueryRequest,
  ExecuteQueryResponseContent as Schemas_ExecuteQueryResponseContent,
  GetComponentTypeRequest as Schemas_GetComponentTypeRequest,
  GetComponentTypeResponseContent as Schemas_GetComponentTypeResponseContent,
  GetEntityRequest as Schemas_GetEntityRequest,
  GetEntityResponseContent as Schemas_GetEntityResponseContent,
  GetMetadataTransferJobRequest as Schemas_GetMetadataTransferJobRequest,
  GetMetadataTransferJobResponseContent as Schemas_GetMetadataTransferJobResponseContent,
  GetPricingPlanRequest as Schemas_GetPricingPlanRequest,
  GetPricingPlanResponseContent as Schemas_GetPricingPlanResponseContent,
  GetPropertyValueHistoryRequest as Schemas_GetPropertyValueHistoryRequest,
  GetPropertyValueHistoryResponseContent as Schemas_GetPropertyValueHistoryResponseContent,
  GetPropertyValueRequest as Schemas_GetPropertyValueRequest,
  GetPropertyValueResponseContent as Schemas_GetPropertyValueResponseContent,
  GetSceneRequest as Schemas_GetSceneRequest,
  GetSceneResponseContent as Schemas_GetSceneResponseContent,
  GetSyncJobRequest as Schemas_GetSyncJobRequest,
  GetSyncJobResponseContent as Schemas_GetSyncJobResponseContent,
  GetWorkspaceRequest as Schemas_GetWorkspaceRequest,
  GetWorkspaceResponseContent as Schemas_GetWorkspaceResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListComponentsRequest as Schemas_ListComponentsRequest,
  ListComponentsResponseContent as Schemas_ListComponentsResponseContent,
  ListComponentTypesRequest as Schemas_ListComponentTypesRequest,
  ListComponentTypesResponseContent as Schemas_ListComponentTypesResponseContent,
  ListEntitiesRequest as Schemas_ListEntitiesRequest,
  ListEntitiesResponseContent as Schemas_ListEntitiesResponseContent,
  ListMetadataTransferJobsRequest as Schemas_ListMetadataTransferJobsRequest,
  ListMetadataTransferJobsResponseContent as Schemas_ListMetadataTransferJobsResponseContent,
  ListPropertiesRequest as Schemas_ListPropertiesRequest,
  ListPropertiesResponseContent as Schemas_ListPropertiesResponseContent,
  ListScenesRequest as Schemas_ListScenesRequest,
  ListScenesResponseContent as Schemas_ListScenesResponseContent,
  ListSyncJobsRequest as Schemas_ListSyncJobsRequest,
  ListSyncJobsResponseContent as Schemas_ListSyncJobsResponseContent,
  ListSyncResourcesRequest as Schemas_ListSyncResourcesRequest,
  ListSyncResourcesResponseContent as Schemas_ListSyncResourcesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWorkspacesRequest as Schemas_ListWorkspacesRequest,
  ListWorkspacesResponseContent as Schemas_ListWorkspacesResponseContent,
  QueryTimeoutException as Schemas_QueryTimeoutException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateComponentTypeRequest as Schemas_UpdateComponentTypeRequest,
  UpdateComponentTypeResponseContent as Schemas_UpdateComponentTypeResponseContent,
  UpdateEntityRequest as Schemas_UpdateEntityRequest,
  UpdateEntityResponseContent as Schemas_UpdateEntityResponseContent,
  UpdatePricingPlanRequest as Schemas_UpdatePricingPlanRequest,
  UpdatePricingPlanResponseContent as Schemas_UpdatePricingPlanResponseContent,
  UpdateSceneRequest as Schemas_UpdateSceneRequest,
  UpdateSceneResponseContent as Schemas_UpdateSceneResponseContent,
  UpdateWorkspaceRequest as Schemas_UpdateWorkspaceRequest,
  UpdateWorkspaceResponseContent as Schemas_UpdateWorkspaceResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ioTTwinMakerService: AwsServiceDefinition = {
  service: "com.amazonaws.iottwinmaker#AWSIoTTwinMaker",
  version: "2021-11-29",
  protocol: "restJson1",
  signingName: "iottwinmaker",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iottwinmaker.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iottwinmaker.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iottwinmaker.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iottwinmaker.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iottwinmaker.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iottwinmaker.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iottwinmaker-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://iottwinmaker-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iottwinmaker-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iottwinmaker-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iottwinmaker-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iottwinmaker-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iottwinmaker.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iottwinmaker.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iottwinmaker.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iottwinmaker.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iottwinmaker.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iottwinmaker.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://iottwinmaker-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://iottwinmaker-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://iottwinmaker-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://iottwinmaker-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://iottwinmaker-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://iottwinmaker-fips.{region}.api.amazonwebservices.eu",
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

const ioTTwinMakerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ioTTwinMakerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ioTTwinMakerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ioTTwinMakerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ioTTwinMakerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ioTTwinMakerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ioTTwinMakerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ioTTwinMakerErrorQueryTimeoutException = {
  name: "QueryTimeoutException",
  retryable: {},
  schema: Schemas_QueryTimeoutException,
};

const ioTTwinMakerErrorConnectorFailureException = {
  name: "ConnectorFailureException",
  retryable: null,
  schema: Schemas_ConnectorFailureException,
};

const ioTTwinMakerErrorConnectorTimeoutException = {
  name: "ConnectorTimeoutException",
  retryable: null,
  schema: Schemas_ConnectorTimeoutException,
};

const ioTTwinMakerErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const batchPutPropertyValuesOperation = () =>
  ({
    hostPrefix: "data.",
    name: "BatchPutPropertyValues",
    method: "POST",
    path: "/workspaces/:workspaceId/entity-properties",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchPutPropertyValuesRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_BatchPutPropertyValuesRequest.mapFields(
        FxStruct_pick(["entries"]),
      ),
    },
    input: Schemas_BatchPutPropertyValuesRequest,
    output: Schemas_BatchPutPropertyValuesResponseContent,
    errors: [
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const cancelMetadataTransferJobOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CancelMetadataTransferJob",
    method: "PUT",
    path: "/metadata-transfer-jobs/:metadataTransferJobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelMetadataTransferJobRequest.mapFields(
        FxStruct_pick(["metadataTransferJobId"]),
      ),
    },
    input: Schemas_CancelMetadataTransferJobRequest,
    output: Schemas_CancelMetadataTransferJobResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const createComponentTypeOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateComponentType",
    method: "POST",
    path: "/workspaces/:workspaceId/component-types/:componentTypeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateComponentTypeRequest.mapFields(
        FxStruct_pick(["componentTypeId", "workspaceId"]),
      ),
      payload: Schemas_CreateComponentTypeRequest.mapFields(
        FxStruct_pick([
          "propertyDefinitions",
          "compositeComponentTypes",
          "functions",
          "isSingleton",
          "description",
          "extendsFrom",
          "componentTypeName",
          "tags",
          "propertyGroups",
        ]),
      ),
    },
    input: Schemas_CreateComponentTypeRequest,
    output: Schemas_CreateComponentTypeResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const createEntityOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateEntity",
    method: "POST",
    path: "/workspaces/:workspaceId/entities",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateEntityRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateEntityRequest.mapFields(
        FxStruct_pick([
          "components",
          "entityName",
          "compositeComponents",
          "description",
          "entityId",
          "parentEntityId",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateEntityRequest,
    output: Schemas_CreateEntityResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const createMetadataTransferJobOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateMetadataTransferJob",
    method: "POST",
    path: "/metadata-transfer-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMetadataTransferJobRequest.mapFields(
        FxStruct_pick([
          "sources",
          "destination",
          "description",
          "metadataTransferJobId",
        ]),
      ),
    },
    input: Schemas_CreateMetadataTransferJobRequest,
    output: Schemas_CreateMetadataTransferJobResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const createSceneOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateScene",
    method: "POST",
    path: "/workspaces/:workspaceId/scenes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSceneRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateSceneRequest.mapFields(
        FxStruct_pick([
          "capabilities",
          "sceneMetadata",
          "sceneId",
          "description",
          "contentLocation",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSceneRequest,
    output: Schemas_CreateSceneResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const createSyncJobOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateSyncJob",
    method: "POST",
    path: "/workspaces/:workspaceId/sync-jobs/:syncSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSyncJobRequest.mapFields(
        FxStruct_pick(["syncSource", "workspaceId"]),
      ),
      payload: Schemas_CreateSyncJobRequest.mapFields(
        FxStruct_pick(["syncRole", "tags"]),
      ),
    },
    input: Schemas_CreateSyncJobRequest,
    output: Schemas_CreateSyncJobResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const createWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "CreateWorkspace",
    method: "POST",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateWorkspaceRequest.mapFields(
        FxStruct_pick(["role", "description", "s3Location", "tags"]),
      ),
    },
    input: Schemas_CreateWorkspaceRequest,
    output: Schemas_CreateWorkspaceResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const deleteComponentTypeOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteComponentType",
    method: "DELETE",
    path: "/workspaces/:workspaceId/component-types/:componentTypeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteComponentTypeRequest.mapFields(
        FxStruct_pick(["componentTypeId", "workspaceId"]),
      ),
    },
    input: Schemas_DeleteComponentTypeRequest,
    output: Schemas_DeleteComponentTypeResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const deleteEntityOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteEntity",
    method: "DELETE",
    path: "/workspaces/:workspaceId/entities/:entityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEntityRequest.mapFields(
        FxStruct_pick(["entityId", "workspaceId"]),
      ),
      query: Schemas_DeleteEntityRequest.mapFields(
        FxStruct_pick(["isRecursive"]),
      ),
    },
    input: Schemas_DeleteEntityRequest,
    output: Schemas_DeleteEntityResponseContent,
    errors: [
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const deleteSceneOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteScene",
    method: "DELETE",
    path: "/workspaces/:workspaceId/scenes/:sceneId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSceneRequest.mapFields(
        FxStruct_pick(["sceneId", "workspaceId"]),
      ),
    },
    input: Schemas_DeleteSceneRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const deleteSyncJobOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteSyncJob",
    method: "DELETE",
    path: "/workspaces/:workspaceId/sync-jobs/:syncSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSyncJobRequest.mapFields(
        FxStruct_pick(["syncSource", "workspaceId"]),
      ),
    },
    input: Schemas_DeleteSyncJobRequest,
    output: Schemas_DeleteSyncJobResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const deleteWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "DeleteWorkspace",
    method: "DELETE",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DeleteWorkspaceRequest,
    output: Schemas_DeleteWorkspaceResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const executeQueryOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ExecuteQuery",
    method: "POST",
    path: "/queries/execution",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ExecuteQueryRequest.mapFields(
        FxStruct_pick([
          "queryStatement",
          "maxResults",
          "nextToken",
          "workspaceId",
        ]),
      ),
    },
    input: Schemas_ExecuteQueryRequest,
    output: Schemas_ExecuteQueryResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorQueryTimeoutException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getComponentTypeOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetComponentType",
    method: "GET",
    path: "/workspaces/:workspaceId/component-types/:componentTypeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetComponentTypeRequest.mapFields(
        FxStruct_pick(["componentTypeId", "workspaceId"]),
      ),
    },
    input: Schemas_GetComponentTypeRequest,
    output: Schemas_GetComponentTypeResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getEntityOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetEntity",
    method: "GET",
    path: "/workspaces/:workspaceId/entities/:entityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEntityRequest.mapFields(
        FxStruct_pick(["entityId", "workspaceId"]),
      ),
    },
    input: Schemas_GetEntityRequest,
    output: Schemas_GetEntityResponseContent,
    errors: [
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getMetadataTransferJobOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetMetadataTransferJob",
    method: "GET",
    path: "/metadata-transfer-jobs/:metadataTransferJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMetadataTransferJobRequest.mapFields(
        FxStruct_pick(["metadataTransferJobId"]),
      ),
    },
    input: Schemas_GetMetadataTransferJobRequest,
    output: Schemas_GetMetadataTransferJobResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getPricingPlanOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetPricingPlan",
    method: "GET",
    path: "/pricingplan",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetPricingPlanRequest,
    output: Schemas_GetPricingPlanResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getPropertyValueOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetPropertyValue",
    method: "POST",
    path: "/workspaces/:workspaceId/entity-properties/value",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPropertyValueRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_GetPropertyValueRequest.mapFields(
        FxStruct_pick([
          "componentTypeId",
          "propertyGroupName",
          "componentPath",
          "maxResults",
          "nextToken",
          "tabularConditions",
          "selectedProperties",
          "entityId",
          "componentName",
        ]),
      ),
    },
    input: Schemas_GetPropertyValueRequest,
    output: Schemas_GetPropertyValueResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConnectorFailureException,
      ioTTwinMakerErrorConnectorTimeoutException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getPropertyValueHistoryOperation = () =>
  ({
    hostPrefix: "data.",
    name: "GetPropertyValueHistory",
    method: "POST",
    path: "/workspaces/:workspaceId/entity-properties/history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPropertyValueHistoryRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_GetPropertyValueHistoryRequest.mapFields(
        FxStruct_pick([
          "entityId",
          "endDateTime",
          "interpolation",
          "startDateTime",
          "componentTypeId",
          "propertyFilters",
          "orderByTime",
          "componentPath",
          "nextToken",
          "maxResults",
          "selectedProperties",
          "startTime",
          "componentName",
          "endTime",
        ]),
      ),
    },
    input: Schemas_GetPropertyValueHistoryRequest,
    output: Schemas_GetPropertyValueHistoryResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConnectorFailureException,
      ioTTwinMakerErrorConnectorTimeoutException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getSceneOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetScene",
    method: "GET",
    path: "/workspaces/:workspaceId/scenes/:sceneId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSceneRequest.mapFields(
        FxStruct_pick(["sceneId", "workspaceId"]),
      ),
    },
    input: Schemas_GetSceneRequest,
    output: Schemas_GetSceneResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getSyncJobOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetSyncJob",
    method: "GET",
    path: "/sync-jobs/:syncSource",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSyncJobRequest.mapFields(
        FxStruct_pick(["syncSource"]),
      ),
      query: Schemas_GetSyncJobRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ).pipe(
        FxSchema_encodeKeys({
          workspaceId: "workspace",
        }),
      ),
    },
    input: Schemas_GetSyncJobRequest,
    output: Schemas_GetSyncJobResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const getWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "GetWorkspace",
    method: "GET",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_GetWorkspaceRequest,
    output: Schemas_GetWorkspaceResponseContent,
    errors: [
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listComponentTypesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListComponentTypes",
    method: "POST",
    path: "/workspaces/:workspaceId/component-types-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListComponentTypesRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_ListComponentTypesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "filters"]),
      ),
    },
    input: Schemas_ListComponentTypesRequest,
    output: Schemas_ListComponentTypesResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listComponentsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListComponents",
    method: "POST",
    path: "/workspaces/:workspaceId/entities/:entityId/components-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListComponentsRequest.mapFields(
        FxStruct_pick(["entityId", "workspaceId"]),
      ),
      payload: Schemas_ListComponentsRequest.mapFields(
        FxStruct_pick(["componentPath", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListComponentsRequest,
    output: Schemas_ListComponentsResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listEntitiesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListEntities",
    method: "POST",
    path: "/workspaces/:workspaceId/entities-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEntitiesRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_ListEntitiesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListEntitiesRequest,
    output: Schemas_ListEntitiesResponseContent,
    errors: [
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listMetadataTransferJobsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListMetadataTransferJobs",
    method: "POST",
    path: "/metadata-transfer-jobs-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMetadataTransferJobsRequest.mapFields(
        FxStruct_pick([
          "sourceType",
          "nextToken",
          "maxResults",
          "destinationType",
          "filters",
        ]),
      ),
    },
    input: Schemas_ListMetadataTransferJobsRequest,
    output: Schemas_ListMetadataTransferJobsResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listPropertiesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListProperties",
    method: "POST",
    path: "/workspaces/:workspaceId/properties-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPropertiesRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_ListPropertiesRequest.mapFields(
        FxStruct_pick([
          "componentPath",
          "maxResults",
          "nextToken",
          "entityId",
          "componentName",
        ]),
      ),
    },
    input: Schemas_ListPropertiesRequest,
    output: Schemas_ListPropertiesResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listScenesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListScenes",
    method: "POST",
    path: "/workspaces/:workspaceId/scenes-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListScenesRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_ListScenesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListScenesRequest,
    output: Schemas_ListScenesResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listSyncJobsOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListSyncJobs",
    method: "POST",
    path: "/workspaces/:workspaceId/sync-jobs-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSyncJobsRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_ListSyncJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSyncJobsRequest,
    output: Schemas_ListSyncJobsResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listSyncResourcesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListSyncResources",
    method: "POST",
    path: "/workspaces/:workspaceId/sync-jobs/:syncSource/resources-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSyncResourcesRequest.mapFields(
        FxStruct_pick(["syncSource", "workspaceId"]),
      ),
      payload: Schemas_ListSyncResourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListSyncResourcesRequest,
    output: Schemas_ListSyncResourcesResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListTagsForResource",
    method: "POST",
    path: "/tags-list",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "resourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorResourceNotFoundException,
    ],
  }) as const;

const listWorkspacesOperation = () =>
  ({
    hostPrefix: "api.",
    name: "ListWorkspaces",
    method: "POST",
    path: "/workspaces-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListWorkspacesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListWorkspacesRequest,
    output: Schemas_ListWorkspacesResponseContent,
    errors: [
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "TagResource",
    method: "POST",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN", "tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorTooManyTagsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UntagResource",
    method: "DELETE",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceARN"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorResourceNotFoundException,
    ],
  }) as const;

const updateComponentTypeOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateComponentType",
    method: "PUT",
    path: "/workspaces/:workspaceId/component-types/:componentTypeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateComponentTypeRequest.mapFields(
        FxStruct_pick(["componentTypeId", "workspaceId"]),
      ),
      payload: Schemas_UpdateComponentTypeRequest.mapFields(
        FxStruct_pick([
          "propertyDefinitions",
          "compositeComponentTypes",
          "functions",
          "isSingleton",
          "description",
          "extendsFrom",
          "componentTypeName",
          "propertyGroups",
        ]),
      ),
    },
    input: Schemas_UpdateComponentTypeRequest,
    output: Schemas_UpdateComponentTypeResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const updateEntityOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateEntity",
    method: "PUT",
    path: "/workspaces/:workspaceId/entities/:entityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEntityRequest.mapFields(
        FxStruct_pick(["entityId", "workspaceId"]),
      ),
      payload: Schemas_UpdateEntityRequest.mapFields(
        FxStruct_pick([
          "compositeComponentUpdates",
          "entityName",
          "parentEntityUpdate",
          "description",
          "componentUpdates",
        ]),
      ),
    },
    input: Schemas_UpdateEntityRequest,
    output: Schemas_UpdateEntityResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorConflictException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const updatePricingPlanOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdatePricingPlan",
    method: "POST",
    path: "/pricingplan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePricingPlanRequest.mapFields(
        FxStruct_pick(["pricingMode", "bundleNames"]),
      ),
    },
    input: Schemas_UpdatePricingPlanRequest,
    output: Schemas_UpdatePricingPlanResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const updateSceneOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateScene",
    method: "PUT",
    path: "/workspaces/:workspaceId/scenes/:sceneId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSceneRequest.mapFields(
        FxStruct_pick(["sceneId", "workspaceId"]),
      ),
      payload: Schemas_UpdateSceneRequest.mapFields(
        FxStruct_pick([
          "capabilities",
          "sceneMetadata",
          "description",
          "contentLocation",
        ]),
      ),
    },
    input: Schemas_UpdateSceneRequest,
    output: Schemas_UpdateSceneResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

const updateWorkspaceOperation = () =>
  ({
    hostPrefix: "api.",
    name: "UpdateWorkspace",
    method: "PUT",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateWorkspaceRequest.mapFields(
        FxStruct_pick(["role", "description", "s3Location"]),
      ),
    },
    input: Schemas_UpdateWorkspaceRequest,
    output: Schemas_UpdateWorkspaceResponseContent,
    errors: [
      ioTTwinMakerErrorAccessDeniedException,
      ioTTwinMakerErrorInternalServerException,
      ioTTwinMakerErrorResourceNotFoundException,
      ioTTwinMakerErrorServiceQuotaExceededException,
      ioTTwinMakerErrorThrottlingException,
      ioTTwinMakerErrorValidationException,
    ],
  }) as const;

/** Sets values for multiple time series properties. */
export const makeBatchPutPropertyValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(batchPutPropertyValuesOperation()),
  );

/** Cancels the metadata transfer job. */
export const makeCancelMetadataTransferJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(
      cancelMetadataTransferJobOperation(),
    ),
  );

/** Creates a component type. */
export const makeCreateComponentType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(createComponentTypeOperation()),
  );

/** Creates an entity. */
export const makeCreateEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(createEntityOperation()),
  );

/** Creates a new metadata transfer job. */
export const makeCreateMetadataTransferJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(
      createMetadataTransferJobOperation(),
    ),
  );

/** Creates a scene. */
export const makeCreateScene = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(createSceneOperation()),
  );

/** This action creates a SyncJob. */
export const makeCreateSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(createSyncJobOperation()),
  );

/** Creates a workplace. */
export const makeCreateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(createWorkspaceOperation()),
  );

/** Deletes a component type. */
export const makeDeleteComponentType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(deleteComponentTypeOperation()),
  );

/** Deletes an entity. */
export const makeDeleteEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(deleteEntityOperation()),
  );

/** Deletes a scene. Success means AWS accepted the request. */
export const makeDeleteScene = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(deleteSceneOperation()),
  );

/** Delete the SyncJob. */
export const makeDeleteSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(deleteSyncJobOperation()),
  );

/** Deletes a workspace. */
export const makeDeleteWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(deleteWorkspaceOperation()),
  );

/** Run queries to access information from your knowledge graph of entities within individual workspaces. This call returns one page. Use executeQueryPages to read subsequent pages. */
export const makeExecuteQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(executeQueryOperation()),
  );

/** Retrieves information about a component type. */
export const makeGetComponentType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getComponentTypeOperation()),
  );

/** Retrieves information about an entity. */
export const makeGetEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getEntityOperation()),
  );

/** Gets a nmetadata transfer job. */
export const makeGetMetadataTransferJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getMetadataTransferJobOperation()),
  );

/** Gets the pricing plan. */
export const makeGetPricingPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getPricingPlanOperation()),
  );

/** Gets the property values for a component, component type, entity, or workspace. This call returns one page. Use getPropertyValuePages to read subsequent pages. */
export const makeGetPropertyValue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getPropertyValueOperation()),
  );

/** Retrieves information about the history of a time series property value for a component, component type, entity, or workspace. This call returns one page. Use getPropertyValueHistoryPages to read subsequent pages. */
export const makeGetPropertyValueHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getPropertyValueHistoryOperation()),
  );

/** Retrieves information about a scene. */
export const makeGetScene = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getSceneOperation()),
  );

/** Gets the SyncJob. */
export const makeGetSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getSyncJobOperation()),
  );

/** Retrieves information about a workspace. */
export const makeGetWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(getWorkspaceOperation()),
  );

/** Lists all component types in a workspace. This call returns one page. Use listComponentTypesPages to read subsequent pages. */
export const makeListComponentTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listComponentTypesOperation()),
  );

/** This API lists the components of an entity. This call returns one page. Use listComponentsPages to read subsequent pages. */
export const makeListComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listComponentsOperation()),
  );

/** Lists all entities in a workspace. This call returns one page. Use listEntitiesPages to read subsequent pages. */
export const makeListEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listEntitiesOperation()),
  );

/** Lists the metadata transfer jobs. This call returns one page. Use listMetadataTransferJobsPages to read subsequent pages. */
export const makeListMetadataTransferJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listMetadataTransferJobsOperation()),
  );

/** This API lists the properties of a component. This call returns one page. Use listPropertiesPages to read subsequent pages. */
export const makeListProperties = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listPropertiesOperation()),
  );

/** Lists all scenes in a workspace. This call returns one page. Use listScenesPages to read subsequent pages. */
export const makeListScenes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listScenesOperation()),
  );

/** List all SyncJobs. This call returns one page. Use listSyncJobsPages to read subsequent pages. */
export const makeListSyncJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listSyncJobsOperation()),
  );

/** Lists the sync resources. This call returns one page. Use listSyncResourcesPages to read subsequent pages. */
export const makeListSyncResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listSyncResourcesOperation()),
  );

/** Lists all tags associated with a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listTagsForResourceOperation()),
  );

/** Retrieves information about workspaces in the current account. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
export const makeListWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(listWorkspacesOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(untagResourceOperation()),
  );

/** Updates information in a component type. */
export const makeUpdateComponentType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(updateComponentTypeOperation()),
  );

/** Updates an entity. */
export const makeUpdateEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(updateEntityOperation()),
  );

/** Update the pricing plan. */
export const makeUpdatePricingPlan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(updatePricingPlanOperation()),
  );

/** Updates a scene. */
export const makeUpdateScene = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(updateSceneOperation()),
  );

/** Updates a workspace. */
export const makeUpdateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ioTTwinMakerService)(updateWorkspaceOperation()),
  );

/** The makeIoTTwinMakerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIoTTwinMakerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ioTTwinMakerService);
    const bindOperationPages = aws.bindOperationPages(ioTTwinMakerService);
    const executeQueryOperationDefinition = executeQueryOperation();
    const getPropertyValueOperationDefinition = getPropertyValueOperation();
    const getPropertyValueHistoryOperationDefinition =
      getPropertyValueHistoryOperation();
    const listComponentTypesOperationDefinition = listComponentTypesOperation();
    const listComponentsOperationDefinition = listComponentsOperation();
    const listEntitiesOperationDefinition = listEntitiesOperation();
    const listMetadataTransferJobsOperationDefinition =
      listMetadataTransferJobsOperation();
    const listPropertiesOperationDefinition = listPropertiesOperation();
    const listScenesOperationDefinition = listScenesOperation();
    const listSyncJobsOperationDefinition = listSyncJobsOperation();
    const listSyncResourcesOperationDefinition = listSyncResourcesOperation();
    const listWorkspacesOperationDefinition = listWorkspacesOperation();
    return {
      /** Sets values for multiple time series properties. */
      batchPutPropertyValues: bindOperation(batchPutPropertyValuesOperation()),
      /** Cancels the metadata transfer job. */
      cancelMetadataTransferJob: bindOperation(
        cancelMetadataTransferJobOperation(),
      ),
      /** Creates a component type. */
      createComponentType: bindOperation(createComponentTypeOperation()),
      /** Creates an entity. */
      createEntity: bindOperation(createEntityOperation()),
      /** Creates a new metadata transfer job. */
      createMetadataTransferJob: bindOperation(
        createMetadataTransferJobOperation(),
      ),
      /** Creates a scene. */
      createScene: bindOperation(createSceneOperation()),
      /** This action creates a SyncJob. */
      createSyncJob: bindOperation(createSyncJobOperation()),
      /** Creates a workplace. */
      createWorkspace: bindOperation(createWorkspaceOperation()),
      /** Deletes a component type. */
      deleteComponentType: bindOperation(deleteComponentTypeOperation()),
      /** Deletes an entity. */
      deleteEntity: bindOperation(deleteEntityOperation()),
      /** Deletes a scene. Success means AWS accepted the request. */
      deleteScene: bindOperation(deleteSceneOperation()),
      /** Delete the SyncJob. */
      deleteSyncJob: bindOperation(deleteSyncJobOperation()),
      /** Deletes a workspace. */
      deleteWorkspace: bindOperation(deleteWorkspaceOperation()),
      /** Run queries to access information from your knowledge graph of entities within individual workspaces. This call returns one page. Use executeQueryPages to read subsequent pages. */
      executeQuery: bindOperation(executeQueryOperationDefinition),
      /** Retrieves information about a component type. */
      getComponentType: bindOperation(getComponentTypeOperation()),
      /** Retrieves information about an entity. */
      getEntity: bindOperation(getEntityOperation()),
      /** Gets a nmetadata transfer job. */
      getMetadataTransferJob: bindOperation(getMetadataTransferJobOperation()),
      /** Gets the pricing plan. */
      getPricingPlan: bindOperation(getPricingPlanOperation()),
      /** Gets the property values for a component, component type, entity, or workspace. This call returns one page. Use getPropertyValuePages to read subsequent pages. */
      getPropertyValue: bindOperation(getPropertyValueOperationDefinition),
      /** Retrieves information about the history of a time series property value for a component, component type, entity, or workspace. This call returns one page. Use getPropertyValueHistoryPages to read subsequent pages. */
      getPropertyValueHistory: bindOperation(
        getPropertyValueHistoryOperationDefinition,
      ),
      /** Retrieves information about a scene. */
      getScene: bindOperation(getSceneOperation()),
      /** Gets the SyncJob. */
      getSyncJob: bindOperation(getSyncJobOperation()),
      /** Retrieves information about a workspace. */
      getWorkspace: bindOperation(getWorkspaceOperation()),
      /** Lists all component types in a workspace. This call returns one page. Use listComponentTypesPages to read subsequent pages. */
      listComponentTypes: bindOperation(listComponentTypesOperationDefinition),
      /** This API lists the components of an entity. This call returns one page. Use listComponentsPages to read subsequent pages. */
      listComponents: bindOperation(listComponentsOperationDefinition),
      /** Lists all entities in a workspace. This call returns one page. Use listEntitiesPages to read subsequent pages. */
      listEntities: bindOperation(listEntitiesOperationDefinition),
      /** Lists the metadata transfer jobs. This call returns one page. Use listMetadataTransferJobsPages to read subsequent pages. */
      listMetadataTransferJobs: bindOperation(
        listMetadataTransferJobsOperationDefinition,
      ),
      /** This API lists the properties of a component. This call returns one page. Use listPropertiesPages to read subsequent pages. */
      listProperties: bindOperation(listPropertiesOperationDefinition),
      /** Lists all scenes in a workspace. This call returns one page. Use listScenesPages to read subsequent pages. */
      listScenes: bindOperation(listScenesOperationDefinition),
      /** List all SyncJobs. This call returns one page. Use listSyncJobsPages to read subsequent pages. */
      listSyncJobs: bindOperation(listSyncJobsOperationDefinition),
      /** Lists the sync resources. This call returns one page. Use listSyncResourcesPages to read subsequent pages. */
      listSyncResources: bindOperation(listSyncResourcesOperationDefinition),
      /** Lists all tags associated with a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves information about workspaces in the current account. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
      listWorkspaces: bindOperation(listWorkspacesOperationDefinition),
      /** Adds tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates information in a component type. */
      updateComponentType: bindOperation(updateComponentTypeOperation()),
      /** Updates an entity. */
      updateEntity: bindOperation(updateEntityOperation()),
      /** Update the pricing plan. */
      updatePricingPlan: bindOperation(updatePricingPlanOperation()),
      /** Updates a scene. */
      updateScene: bindOperation(updateSceneOperation()),
      /** Updates a workspace. */
      updateWorkspace: bindOperation(updateWorkspaceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      executeQueryPages: bindOperationPages(executeQueryOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPropertyValuePages: bindOperationPages(
        getPropertyValueOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPropertyValueHistoryPages: bindOperationPages(
        getPropertyValueHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentTypesPages: bindOperationPages(
        listComponentTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listComponentsPages: bindOperationPages(
        listComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntitiesPages: bindOperationPages(listEntitiesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMetadataTransferJobsPages: bindOperationPages(
        listMetadataTransferJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPropertiesPages: bindOperationPages(
        listPropertiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScenesPages: bindOperationPages(listScenesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSyncJobsPages: bindOperationPages(listSyncJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSyncResourcesPages: bindOperationPages(
        listSyncResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkspacesPages: bindOperationPages(
        listWorkspacesOperationDefinition,
      ),
    };
  },
);
