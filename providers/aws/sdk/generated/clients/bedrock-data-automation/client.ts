import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CopyBlueprintStageRequest as Schemas_CopyBlueprintStageRequest,
  CreateBlueprintRequest as Schemas_CreateBlueprintRequest,
  CreateBlueprintResponseContent as Schemas_CreateBlueprintResponseContent,
  CreateBlueprintVersionRequest as Schemas_CreateBlueprintVersionRequest,
  CreateBlueprintVersionResponseContent as Schemas_CreateBlueprintVersionResponseContent,
  CreateDataAutomationLibraryRequest as Schemas_CreateDataAutomationLibraryRequest,
  CreateDataAutomationLibraryResponseContent as Schemas_CreateDataAutomationLibraryResponseContent,
  CreateDataAutomationProjectRequest as Schemas_CreateDataAutomationProjectRequest,
  CreateDataAutomationProjectResponseContent as Schemas_CreateDataAutomationProjectResponseContent,
  DeleteBlueprintRequest as Schemas_DeleteBlueprintRequest,
  DeleteDataAutomationLibraryRequest as Schemas_DeleteDataAutomationLibraryRequest,
  DeleteDataAutomationLibraryResponseContent as Schemas_DeleteDataAutomationLibraryResponseContent,
  DeleteDataAutomationProjectRequest as Schemas_DeleteDataAutomationProjectRequest,
  DeleteDataAutomationProjectResponseContent as Schemas_DeleteDataAutomationProjectResponseContent,
  GetBlueprintOptimizationStatusRequest as Schemas_GetBlueprintOptimizationStatusRequest,
  GetBlueprintOptimizationStatusResponseContent as Schemas_GetBlueprintOptimizationStatusResponseContent,
  GetBlueprintRequest as Schemas_GetBlueprintRequest,
  GetBlueprintResponseContent as Schemas_GetBlueprintResponseContent,
  GetDataAutomationLibraryEntityRequest as Schemas_GetDataAutomationLibraryEntityRequest,
  GetDataAutomationLibraryEntityResponseContent as Schemas_GetDataAutomationLibraryEntityResponseContent,
  GetDataAutomationLibraryIngestionJobRequest as Schemas_GetDataAutomationLibraryIngestionJobRequest,
  GetDataAutomationLibraryIngestionJobResponseContent as Schemas_GetDataAutomationLibraryIngestionJobResponseContent,
  GetDataAutomationLibraryRequest as Schemas_GetDataAutomationLibraryRequest,
  GetDataAutomationLibraryResponseContent as Schemas_GetDataAutomationLibraryResponseContent,
  GetDataAutomationProjectRequest as Schemas_GetDataAutomationProjectRequest,
  GetDataAutomationProjectResponseContent as Schemas_GetDataAutomationProjectResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvokeBlueprintOptimizationAsyncRequest as Schemas_InvokeBlueprintOptimizationAsyncRequest,
  InvokeBlueprintOptimizationAsyncResponseContent as Schemas_InvokeBlueprintOptimizationAsyncResponseContent,
  InvokeDataAutomationLibraryIngestionJobRequest as Schemas_InvokeDataAutomationLibraryIngestionJobRequest,
  InvokeDataAutomationLibraryIngestionJobResponseContent as Schemas_InvokeDataAutomationLibraryIngestionJobResponseContent,
  ListBlueprintsRequest as Schemas_ListBlueprintsRequest,
  ListBlueprintsResponseContent as Schemas_ListBlueprintsResponseContent,
  ListDataAutomationLibrariesRequest as Schemas_ListDataAutomationLibrariesRequest,
  ListDataAutomationLibrariesResponseContent as Schemas_ListDataAutomationLibrariesResponseContent,
  ListDataAutomationLibraryEntitiesRequest as Schemas_ListDataAutomationLibraryEntitiesRequest,
  ListDataAutomationLibraryEntitiesResponseContent as Schemas_ListDataAutomationLibraryEntitiesResponseContent,
  ListDataAutomationLibraryIngestionJobsRequest as Schemas_ListDataAutomationLibraryIngestionJobsRequest,
  ListDataAutomationLibraryIngestionJobsResponseContent as Schemas_ListDataAutomationLibraryIngestionJobsResponseContent,
  ListDataAutomationProjectsRequest as Schemas_ListDataAutomationProjectsRequest,
  ListDataAutomationProjectsResponseContent as Schemas_ListDataAutomationProjectsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBlueprintRequest as Schemas_UpdateBlueprintRequest,
  UpdateBlueprintResponseContent as Schemas_UpdateBlueprintResponseContent,
  UpdateDataAutomationLibraryRequest as Schemas_UpdateDataAutomationLibraryRequest,
  UpdateDataAutomationLibraryResponseContent as Schemas_UpdateDataAutomationLibraryResponseContent,
  UpdateDataAutomationProjectRequest as Schemas_UpdateDataAutomationProjectRequest,
  UpdateDataAutomationProjectResponseContent as Schemas_UpdateDataAutomationProjectResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const bedrockDataAutomationService: AwsServiceDefinition = {
  service:
    "com.amazonaws.bedrockdataautomation#AmazonBedrockKeystoneBuildTimeService",
  version: "2023-07-26",
  protocol: "restJson1",
  signingName: "bedrock",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://bedrock-data-automation-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://bedrock-data-automation-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://bedrock-data-automation-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://bedrock-data-automation-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://bedrock-data-automation-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://bedrock-data-automation-fips.{region}.api.amazonwebservices.eu",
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

const bedrockDataAutomationErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const bedrockDataAutomationErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const bedrockDataAutomationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const bedrockDataAutomationErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const bedrockDataAutomationErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const bedrockDataAutomationErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const bedrockDataAutomationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const copyBlueprintStageOperation = () =>
  ({
    name: "CopyBlueprintStage",
    method: "PUT",
    path: "/blueprints/:blueprintArn/copy-stage",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CopyBlueprintStageRequest.mapFields(
        FxStruct_pick(["blueprintArn"]),
      ),
      payload: Schemas_CopyBlueprintStageRequest.mapFields(
        FxStruct_pick(["clientToken", "sourceStage", "targetStage"]),
      ),
    },
    input: Schemas_CopyBlueprintStageRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const createBlueprintOperation = () =>
  ({
    name: "CreateBlueprint",
    method: "PUT",
    path: "/blueprints/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateBlueprintRequest.mapFields(
        FxStruct_pick([
          "schema",
          "blueprintName",
          "clientToken",
          "encryptionConfiguration",
          "type",
          "blueprintStage",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateBlueprintRequest,
    output: Schemas_CreateBlueprintResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const createBlueprintVersionOperation = () =>
  ({
    name: "CreateBlueprintVersion",
    method: "POST",
    path: "/blueprints/:blueprintArn/versions/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateBlueprintVersionRequest.mapFields(
        FxStruct_pick(["blueprintArn"]),
      ),
      payload: Schemas_CreateBlueprintVersionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_CreateBlueprintVersionRequest,
    output: Schemas_CreateBlueprintVersionResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const createDataAutomationLibraryOperation = () =>
  ({
    name: "CreateDataAutomationLibrary",
    method: "PUT",
    path: "/data-automation-libraries/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDataAutomationLibraryRequest.mapFields(
        FxStruct_pick([
          "libraryName",
          "clientToken",
          "encryptionConfiguration",
          "libraryDescription",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDataAutomationLibraryRequest,
    output: Schemas_CreateDataAutomationLibraryResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const createDataAutomationProjectOperation = () =>
  ({
    name: "CreateDataAutomationProject",
    method: "PUT",
    path: "/data-automation-projects/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDataAutomationProjectRequest.mapFields(
        FxStruct_pick([
          "projectStage",
          "customOutputConfiguration",
          "overrideConfiguration",
          "clientToken",
          "projectDescription",
          "projectType",
          "dataAutomationLibraryConfiguration",
          "standardOutputConfiguration",
          "encryptionConfiguration",
          "projectName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDataAutomationProjectRequest,
    output: Schemas_CreateDataAutomationProjectResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const deleteBlueprintOperation = () =>
  ({
    name: "DeleteBlueprint",
    method: "DELETE",
    path: "/blueprints/:blueprintArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBlueprintRequest.mapFields(
        FxStruct_pick(["blueprintArn"]),
      ),
      query: Schemas_DeleteBlueprintRequest.mapFields(
        FxStruct_pick(["blueprintVersion"]),
      ),
    },
    input: Schemas_DeleteBlueprintRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const deleteDataAutomationLibraryOperation = () =>
  ({
    name: "DeleteDataAutomationLibrary",
    method: "DELETE",
    path: "/data-automation-libraries/:libraryArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataAutomationLibraryRequest.mapFields(
        FxStruct_pick(["libraryArn"]),
      ),
    },
    input: Schemas_DeleteDataAutomationLibraryRequest,
    output: Schemas_DeleteDataAutomationLibraryResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const deleteDataAutomationProjectOperation = () =>
  ({
    name: "DeleteDataAutomationProject",
    method: "DELETE",
    path: "/data-automation-projects/:projectArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataAutomationProjectRequest.mapFields(
        FxStruct_pick(["projectArn"]),
      ),
    },
    input: Schemas_DeleteDataAutomationProjectRequest,
    output: Schemas_DeleteDataAutomationProjectResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const getBlueprintOperation = () =>
  ({
    name: "GetBlueprint",
    method: "POST",
    path: "/blueprints/:blueprintArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBlueprintRequest.mapFields(
        FxStruct_pick(["blueprintArn"]),
      ),
      payload: Schemas_GetBlueprintRequest.mapFields(
        FxStruct_pick(["blueprintVersion", "blueprintStage"]),
      ),
    },
    input: Schemas_GetBlueprintRequest,
    output: Schemas_GetBlueprintResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const getBlueprintOptimizationStatusOperation = () =>
  ({
    name: "GetBlueprintOptimizationStatus",
    method: "POST",
    path: "/getBlueprintOptimizationStatus/:invocationArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBlueprintOptimizationStatusRequest.mapFields(
        FxStruct_pick(["invocationArn"]),
      ),
    },
    input: Schemas_GetBlueprintOptimizationStatusRequest,
    output: Schemas_GetBlueprintOptimizationStatusResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const getDataAutomationLibraryOperation = () =>
  ({
    name: "GetDataAutomationLibrary",
    method: "POST",
    path: "/data-automation-libraries/:libraryArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataAutomationLibraryRequest.mapFields(
        FxStruct_pick(["libraryArn"]),
      ),
    },
    input: Schemas_GetDataAutomationLibraryRequest,
    output: Schemas_GetDataAutomationLibraryResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const getDataAutomationLibraryEntityOperation = () =>
  ({
    name: "GetDataAutomationLibraryEntity",
    method: "POST",
    path: "/data-automation-libraries/:libraryArn/entityType/:entityType/entities/:entityId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataAutomationLibraryEntityRequest.mapFields(
        FxStruct_pick(["entityType", "libraryArn", "entityId"]),
      ),
    },
    input: Schemas_GetDataAutomationLibraryEntityRequest,
    output: Schemas_GetDataAutomationLibraryEntityResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const getDataAutomationLibraryIngestionJobOperation = () =>
  ({
    name: "GetDataAutomationLibraryIngestionJob",
    method: "POST",
    path: "/data-automation-libraries/:libraryArn/library-ingestion-jobs/:jobArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataAutomationLibraryIngestionJobRequest.mapFields(
        FxStruct_pick(["libraryArn", "jobArn"]),
      ),
    },
    input: Schemas_GetDataAutomationLibraryIngestionJobRequest,
    output: Schemas_GetDataAutomationLibraryIngestionJobResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const getDataAutomationProjectOperation = () =>
  ({
    name: "GetDataAutomationProject",
    method: "POST",
    path: "/data-automation-projects/:projectArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataAutomationProjectRequest.mapFields(
        FxStruct_pick(["projectArn"]),
      ),
      payload: Schemas_GetDataAutomationProjectRequest.mapFields(
        FxStruct_pick(["projectStage"]),
      ),
    },
    input: Schemas_GetDataAutomationProjectRequest,
    output: Schemas_GetDataAutomationProjectResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const invokeBlueprintOptimizationAsyncOperation = () =>
  ({
    name: "InvokeBlueprintOptimizationAsync",
    method: "POST",
    path: "/invokeBlueprintOptimizationAsync",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_InvokeBlueprintOptimizationAsyncRequest.mapFields(
        FxStruct_pick([
          "blueprint",
          "dataAutomationProfileArn",
          "encryptionConfiguration",
          "outputConfiguration",
          "samples",
          "tags",
        ]),
      ),
    },
    input: Schemas_InvokeBlueprintOptimizationAsyncRequest,
    output: Schemas_InvokeBlueprintOptimizationAsyncResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const invokeDataAutomationLibraryIngestionJobOperation = () =>
  ({
    name: "InvokeDataAutomationLibraryIngestionJob",
    method: "PUT",
    path: "/data-automation-libraries/:libraryArn/library-ingestion-jobs/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_InvokeDataAutomationLibraryIngestionJobRequest.mapFields(
        FxStruct_pick(["libraryArn"]),
      ),
      payload: Schemas_InvokeDataAutomationLibraryIngestionJobRequest.mapFields(
        FxStruct_pick([
          "inputConfiguration",
          "clientToken",
          "entityType",
          "notificationConfiguration",
          "operationType",
          "outputConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_InvokeDataAutomationLibraryIngestionJobRequest,
    output: Schemas_InvokeDataAutomationLibraryIngestionJobResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const listBlueprintsOperation = () =>
  ({
    name: "ListBlueprints",
    method: "POST",
    path: "/blueprints/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListBlueprintsRequest.mapFields(
        FxStruct_pick([
          "blueprintStageFilter",
          "projectFilter",
          "resourceOwner",
          "maxResults",
          "nextToken",
          "blueprintArn",
        ]),
      ),
    },
    input: Schemas_ListBlueprintsRequest,
    output: Schemas_ListBlueprintsResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const listDataAutomationLibrariesOperation = () =>
  ({
    name: "ListDataAutomationLibraries",
    method: "POST",
    path: "/data-automation-libraries/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDataAutomationLibrariesRequest.mapFields(
        FxStruct_pick(["projectFilter", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataAutomationLibrariesRequest,
    output: Schemas_ListDataAutomationLibrariesResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const listDataAutomationLibraryEntitiesOperation = () =>
  ({
    name: "ListDataAutomationLibraryEntities",
    method: "POST",
    path: "/data-automation-libraries/:libraryArn/entityType/:entityType/entities/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataAutomationLibraryEntitiesRequest.mapFields(
        FxStruct_pick(["entityType", "libraryArn"]),
      ),
      payload: Schemas_ListDataAutomationLibraryEntitiesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataAutomationLibraryEntitiesRequest,
    output: Schemas_ListDataAutomationLibraryEntitiesResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const listDataAutomationLibraryIngestionJobsOperation = () =>
  ({
    name: "ListDataAutomationLibraryIngestionJobs",
    method: "POST",
    path: "/data-automation-libraries/:libraryArn/library-ingestion-jobs/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataAutomationLibraryIngestionJobsRequest.mapFields(
        FxStruct_pick(["libraryArn"]),
      ),
      payload: Schemas_ListDataAutomationLibraryIngestionJobsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataAutomationLibraryIngestionJobsRequest,
    output: Schemas_ListDataAutomationLibraryIngestionJobsResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const listDataAutomationProjectsOperation = () =>
  ({
    name: "ListDataAutomationProjects",
    method: "POST",
    path: "/data-automation-projects/",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListDataAutomationProjectsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "blueprintFilter",
          "resourceOwner",
          "libraryFilter",
          "projectStageFilter",
        ]),
      ),
    },
    input: Schemas_ListDataAutomationProjectsRequest,
    output: Schemas_ListDataAutomationProjectsResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/listTagsForResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tagResource",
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
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/untagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["tagKeys", "resourceARN"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const updateBlueprintOperation = () =>
  ({
    name: "UpdateBlueprint",
    method: "PUT",
    path: "/blueprints/:blueprintArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBlueprintRequest.mapFields(
        FxStruct_pick(["blueprintArn"]),
      ),
      payload: Schemas_UpdateBlueprintRequest.mapFields(
        FxStruct_pick(["schema", "encryptionConfiguration", "blueprintStage"]),
      ),
    },
    input: Schemas_UpdateBlueprintRequest,
    output: Schemas_UpdateBlueprintResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const updateDataAutomationLibraryOperation = () =>
  ({
    name: "UpdateDataAutomationLibrary",
    method: "PUT",
    path: "/data-automation-libraries/:libraryArn/",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataAutomationLibraryRequest.mapFields(
        FxStruct_pick(["libraryArn"]),
      ),
      payload: Schemas_UpdateDataAutomationLibraryRequest.mapFields(
        FxStruct_pick(["clientToken", "libraryDescription"]),
      ),
    },
    input: Schemas_UpdateDataAutomationLibraryRequest,
    output: Schemas_UpdateDataAutomationLibraryResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

const updateDataAutomationProjectOperation = () =>
  ({
    name: "UpdateDataAutomationProject",
    method: "PUT",
    path: "/data-automation-projects/:projectArn/",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataAutomationProjectRequest.mapFields(
        FxStruct_pick(["projectArn"]),
      ),
      payload: Schemas_UpdateDataAutomationProjectRequest.mapFields(
        FxStruct_pick([
          "projectStage",
          "customOutputConfiguration",
          "overrideConfiguration",
          "projectDescription",
          "dataAutomationLibraryConfiguration",
          "standardOutputConfiguration",
          "encryptionConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateDataAutomationProjectRequest,
    output: Schemas_UpdateDataAutomationProjectResponseContent,
    errors: [
      bedrockDataAutomationErrorAccessDeniedException,
      bedrockDataAutomationErrorConflictException,
      bedrockDataAutomationErrorInternalServerException,
      bedrockDataAutomationErrorResourceNotFoundException,
      bedrockDataAutomationErrorServiceQuotaExceededException,
      bedrockDataAutomationErrorThrottlingException,
      bedrockDataAutomationErrorValidationException,
    ],
  }) as const;

/** Copies a Blueprint from one stage to another Success means AWS accepted the request. */
export const makeCopyBlueprintStage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      copyBlueprintStageOperation(),
    ),
  );

/** Creates an Amazon Bedrock Data Automation Blueprint */
export const makeCreateBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(createBlueprintOperation()),
  );

/** Creates a new version of an existing Amazon Bedrock Data Automation Blueprint */
export const makeCreateBlueprintVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      createBlueprintVersionOperation(),
    ),
  );

/** Creates an Amazon Bedrock Data Automation Library */
export const makeCreateDataAutomationLibrary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      createDataAutomationLibraryOperation(),
    ),
  );

/** Creates an Amazon Bedrock Data Automation Project */
export const makeCreateDataAutomationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      createDataAutomationProjectOperation(),
    ),
  );

/** Deletes an existing Amazon Bedrock Data Automation Blueprint Success means AWS accepted the request. */
export const makeDeleteBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(deleteBlueprintOperation()),
  );

/** Deletes an existing Amazon Bedrock Data Automation Library */
export const makeDeleteDataAutomationLibrary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      deleteDataAutomationLibraryOperation(),
    ),
  );

/** Deletes an existing Amazon Bedrock Data Automation Project */
export const makeDeleteDataAutomationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      deleteDataAutomationProjectOperation(),
    ),
  );

/** Gets an existing Amazon Bedrock Data Automation Blueprint */
export const makeGetBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(getBlueprintOperation()),
  );

/** API used to get blueprint optimization status. */
export const makeGetBlueprintOptimizationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      getBlueprintOptimizationStatusOperation(),
    ),
  );

/** Gets an existing Amazon Bedrock Data Automation Library */
export const makeGetDataAutomationLibrary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      getDataAutomationLibraryOperation(),
    ),
  );

/** Gets an existing entity based on entity type from the library */
export const makeGetDataAutomationLibraryEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      getDataAutomationLibraryEntityOperation(),
    ),
  );

/** API used to get status of data automation library ingestion job */
export const makeGetDataAutomationLibraryIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      getDataAutomationLibraryIngestionJobOperation(),
    ),
  );

/** Gets an existing Amazon Bedrock Data Automation Project */
export const makeGetDataAutomationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      getDataAutomationProjectOperation(),
    ),
  );

/** Invoke an async job to perform Blueprint Optimization */
export const makeInvokeBlueprintOptimizationAsync = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      invokeBlueprintOptimizationAsyncOperation(),
    ),
  );

/** Async API: Invoke data automation library ingestion job */
export const makeInvokeDataAutomationLibraryIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      invokeDataAutomationLibraryIngestionJobOperation(),
    ),
  );

/** Lists all existing Amazon Bedrock Data Automation Blueprints This call returns one page. Use listBlueprintsPages to read subsequent pages. */
export const makeListBlueprints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(listBlueprintsOperation()),
  );

/** Lists all existing Amazon Bedrock Data Automation Libraries This call returns one page. Use listDataAutomationLibrariesPages to read subsequent pages. */
export const makeListDataAutomationLibraries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      listDataAutomationLibrariesOperation(),
    ),
  );

/** Lists all stored entities in the library This call returns one page. Use listDataAutomationLibraryEntitiesPages to read subsequent pages. */
export const makeListDataAutomationLibraryEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      listDataAutomationLibraryEntitiesOperation(),
    ),
  );

/** Lists all data automation library ingestion jobs This call returns one page. Use listDataAutomationLibraryIngestionJobsPages to read subsequent pages. */
export const makeListDataAutomationLibraryIngestionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      listDataAutomationLibraryIngestionJobsOperation(),
    ),
  );

/** Lists all existing Amazon Bedrock Data Automation Projects This call returns one page. Use listDataAutomationProjectsPages to read subsequent pages. */
export const makeListDataAutomationProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      listDataAutomationProjectsOperation(),
    ),
  );

/** List tags for an Amazon Bedrock Data Automation resource */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      listTagsForResourceOperation(),
    ),
  );

/** Tag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(tagResourceOperation()),
  );

/** Untag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(untagResourceOperation()),
  );

/** Updates an existing Amazon Bedrock Data Automation Blueprint */
export const makeUpdateBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(updateBlueprintOperation()),
  );

/** Updates an existing Amazon Bedrock Data Automation Library */
export const makeUpdateDataAutomationLibrary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      updateDataAutomationLibraryOperation(),
    ),
  );

/** Updates an existing Amazon Bedrock Data Automation Project */
export const makeUpdateDataAutomationProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(bedrockDataAutomationService)(
      updateDataAutomationProjectOperation(),
    ),
  );

/** The makeBedrockDataAutomationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeBedrockDataAutomationClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(bedrockDataAutomationService);
    const bindOperationPages = aws.bindOperationPages(
      bedrockDataAutomationService,
    );
    const listBlueprintsOperationDefinition = listBlueprintsOperation();
    const listDataAutomationLibrariesOperationDefinition =
      listDataAutomationLibrariesOperation();
    const listDataAutomationLibraryEntitiesOperationDefinition =
      listDataAutomationLibraryEntitiesOperation();
    const listDataAutomationLibraryIngestionJobsOperationDefinition =
      listDataAutomationLibraryIngestionJobsOperation();
    const listDataAutomationProjectsOperationDefinition =
      listDataAutomationProjectsOperation();
    return {
      /** Copies a Blueprint from one stage to another Success means AWS accepted the request. */
      copyBlueprintStage: bindOperation(copyBlueprintStageOperation()),
      /** Creates an Amazon Bedrock Data Automation Blueprint */
      createBlueprint: bindOperation(createBlueprintOperation()),
      /** Creates a new version of an existing Amazon Bedrock Data Automation Blueprint */
      createBlueprintVersion: bindOperation(createBlueprintVersionOperation()),
      /** Creates an Amazon Bedrock Data Automation Library */
      createDataAutomationLibrary: bindOperation(
        createDataAutomationLibraryOperation(),
      ),
      /** Creates an Amazon Bedrock Data Automation Project */
      createDataAutomationProject: bindOperation(
        createDataAutomationProjectOperation(),
      ),
      /** Deletes an existing Amazon Bedrock Data Automation Blueprint Success means AWS accepted the request. */
      deleteBlueprint: bindOperation(deleteBlueprintOperation()),
      /** Deletes an existing Amazon Bedrock Data Automation Library */
      deleteDataAutomationLibrary: bindOperation(
        deleteDataAutomationLibraryOperation(),
      ),
      /** Deletes an existing Amazon Bedrock Data Automation Project */
      deleteDataAutomationProject: bindOperation(
        deleteDataAutomationProjectOperation(),
      ),
      /** Gets an existing Amazon Bedrock Data Automation Blueprint */
      getBlueprint: bindOperation(getBlueprintOperation()),
      /** API used to get blueprint optimization status. */
      getBlueprintOptimizationStatus: bindOperation(
        getBlueprintOptimizationStatusOperation(),
      ),
      /** Gets an existing Amazon Bedrock Data Automation Library */
      getDataAutomationLibrary: bindOperation(
        getDataAutomationLibraryOperation(),
      ),
      /** Gets an existing entity based on entity type from the library */
      getDataAutomationLibraryEntity: bindOperation(
        getDataAutomationLibraryEntityOperation(),
      ),
      /** API used to get status of data automation library ingestion job */
      getDataAutomationLibraryIngestionJob: bindOperation(
        getDataAutomationLibraryIngestionJobOperation(),
      ),
      /** Gets an existing Amazon Bedrock Data Automation Project */
      getDataAutomationProject: bindOperation(
        getDataAutomationProjectOperation(),
      ),
      /** Invoke an async job to perform Blueprint Optimization */
      invokeBlueprintOptimizationAsync: bindOperation(
        invokeBlueprintOptimizationAsyncOperation(),
      ),
      /** Async API: Invoke data automation library ingestion job */
      invokeDataAutomationLibraryIngestionJob: bindOperation(
        invokeDataAutomationLibraryIngestionJobOperation(),
      ),
      /** Lists all existing Amazon Bedrock Data Automation Blueprints This call returns one page. Use listBlueprintsPages to read subsequent pages. */
      listBlueprints: bindOperation(listBlueprintsOperationDefinition),
      /** Lists all existing Amazon Bedrock Data Automation Libraries This call returns one page. Use listDataAutomationLibrariesPages to read subsequent pages. */
      listDataAutomationLibraries: bindOperation(
        listDataAutomationLibrariesOperationDefinition,
      ),
      /** Lists all stored entities in the library This call returns one page. Use listDataAutomationLibraryEntitiesPages to read subsequent pages. */
      listDataAutomationLibraryEntities: bindOperation(
        listDataAutomationLibraryEntitiesOperationDefinition,
      ),
      /** Lists all data automation library ingestion jobs This call returns one page. Use listDataAutomationLibraryIngestionJobsPages to read subsequent pages. */
      listDataAutomationLibraryIngestionJobs: bindOperation(
        listDataAutomationLibraryIngestionJobsOperationDefinition,
      ),
      /** Lists all existing Amazon Bedrock Data Automation Projects This call returns one page. Use listDataAutomationProjectsPages to read subsequent pages. */
      listDataAutomationProjects: bindOperation(
        listDataAutomationProjectsOperationDefinition,
      ),
      /** List tags for an Amazon Bedrock Data Automation resource */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Tag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untag an Amazon Bedrock Data Automation resource Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing Amazon Bedrock Data Automation Blueprint */
      updateBlueprint: bindOperation(updateBlueprintOperation()),
      /** Updates an existing Amazon Bedrock Data Automation Library */
      updateDataAutomationLibrary: bindOperation(
        updateDataAutomationLibraryOperation(),
      ),
      /** Updates an existing Amazon Bedrock Data Automation Project */
      updateDataAutomationProject: bindOperation(
        updateDataAutomationProjectOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBlueprintsPages: bindOperationPages(
        listBlueprintsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataAutomationLibrariesPages: bindOperationPages(
        listDataAutomationLibrariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataAutomationLibraryEntitiesPages: bindOperationPages(
        listDataAutomationLibraryEntitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataAutomationLibraryIngestionJobsPages: bindOperationPages(
        listDataAutomationLibraryIngestionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataAutomationProjectsPages: bindOperationPages(
        listDataAutomationProjectsOperationDefinition,
      ),
    };
  },
);
