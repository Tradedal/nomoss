import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  BatchCreateVariableRequest as Schemas_BatchCreateVariableRequest,
  BatchCreateVariableResult as Schemas_BatchCreateVariableResult,
  BatchGetVariableRequest as Schemas_BatchGetVariableRequest,
  BatchGetVariableResult as Schemas_BatchGetVariableResult,
  CancelBatchImportJobRequest as Schemas_CancelBatchImportJobRequest,
  CancelBatchPredictionJobRequest as Schemas_CancelBatchPredictionJobRequest,
  ConflictException as Schemas_ConflictException,
  CreateBatchImportJobRequest as Schemas_CreateBatchImportJobRequest,
  CreateBatchPredictionJobRequest as Schemas_CreateBatchPredictionJobRequest,
  CreateDetectorVersionRequest as Schemas_CreateDetectorVersionRequest,
  CreateDetectorVersionResult as Schemas_CreateDetectorVersionResult,
  CreateListRequest as Schemas_CreateListRequest,
  CreateModelRequest as Schemas_CreateModelRequest,
  CreateModelVersionRequest as Schemas_CreateModelVersionRequest,
  CreateModelVersionResult as Schemas_CreateModelVersionResult,
  CreateRuleRequest as Schemas_CreateRuleRequest,
  CreateRuleResult as Schemas_CreateRuleResult,
  CreateVariableRequest as Schemas_CreateVariableRequest,
  DeleteBatchImportJobRequest as Schemas_DeleteBatchImportJobRequest,
  DeleteBatchPredictionJobRequest as Schemas_DeleteBatchPredictionJobRequest,
  DeleteDetectorRequest as Schemas_DeleteDetectorRequest,
  DeleteDetectorVersionRequest as Schemas_DeleteDetectorVersionRequest,
  DeleteEntityTypeRequest as Schemas_DeleteEntityTypeRequest,
  DeleteEventRequest as Schemas_DeleteEventRequest,
  DeleteEventsByEventTypeRequest as Schemas_DeleteEventsByEventTypeRequest,
  DeleteEventsByEventTypeResult as Schemas_DeleteEventsByEventTypeResult,
  DeleteEventTypeRequest as Schemas_DeleteEventTypeRequest,
  DeleteExternalModelRequest as Schemas_DeleteExternalModelRequest,
  DeleteLabelRequest as Schemas_DeleteLabelRequest,
  DeleteListRequest as Schemas_DeleteListRequest,
  DeleteModelRequest as Schemas_DeleteModelRequest,
  DeleteModelVersionRequest as Schemas_DeleteModelVersionRequest,
  DeleteOutcomeRequest as Schemas_DeleteOutcomeRequest,
  DeleteRuleRequest as Schemas_DeleteRuleRequest,
  DeleteVariableRequest as Schemas_DeleteVariableRequest,
  DescribeDetectorRequest as Schemas_DescribeDetectorRequest,
  DescribeDetectorResult as Schemas_DescribeDetectorResult,
  DescribeModelVersionsRequest as Schemas_DescribeModelVersionsRequest,
  DescribeModelVersionsResult as Schemas_DescribeModelVersionsResult,
  GetBatchImportJobsRequest as Schemas_GetBatchImportJobsRequest,
  GetBatchImportJobsResult as Schemas_GetBatchImportJobsResult,
  GetBatchPredictionJobsRequest as Schemas_GetBatchPredictionJobsRequest,
  GetBatchPredictionJobsResult as Schemas_GetBatchPredictionJobsResult,
  GetDeleteEventsByEventTypeStatusRequest as Schemas_GetDeleteEventsByEventTypeStatusRequest,
  GetDeleteEventsByEventTypeStatusResult as Schemas_GetDeleteEventsByEventTypeStatusResult,
  GetDetectorsRequest as Schemas_GetDetectorsRequest,
  GetDetectorsResult as Schemas_GetDetectorsResult,
  GetDetectorVersionRequest as Schemas_GetDetectorVersionRequest,
  GetDetectorVersionResult as Schemas_GetDetectorVersionResult,
  GetEntityTypesRequest as Schemas_GetEntityTypesRequest,
  GetEntityTypesResult as Schemas_GetEntityTypesResult,
  GetEventPredictionMetadataRequest as Schemas_GetEventPredictionMetadataRequest,
  GetEventPredictionMetadataResult as Schemas_GetEventPredictionMetadataResult,
  GetEventPredictionRequest as Schemas_GetEventPredictionRequest,
  GetEventPredictionResult as Schemas_GetEventPredictionResult,
  GetEventRequest as Schemas_GetEventRequest,
  GetEventResult as Schemas_GetEventResult,
  GetEventTypesRequest as Schemas_GetEventTypesRequest,
  GetEventTypesResult as Schemas_GetEventTypesResult,
  GetExternalModelsRequest as Schemas_GetExternalModelsRequest,
  GetExternalModelsResult as Schemas_GetExternalModelsResult,
  GetKMSEncryptionKeyResult as Schemas_GetKMSEncryptionKeyResult,
  GetLabelsRequest as Schemas_GetLabelsRequest,
  GetLabelsResult as Schemas_GetLabelsResult,
  GetListElementsRequest as Schemas_GetListElementsRequest,
  GetListElementsResult as Schemas_GetListElementsResult,
  GetListsMetadataRequest as Schemas_GetListsMetadataRequest,
  GetListsMetadataResult as Schemas_GetListsMetadataResult,
  GetModelsRequest as Schemas_GetModelsRequest,
  GetModelsResult as Schemas_GetModelsResult,
  GetModelVersionRequest as Schemas_GetModelVersionRequest,
  GetModelVersionResult as Schemas_GetModelVersionResult,
  GetOutcomesRequest as Schemas_GetOutcomesRequest,
  GetOutcomesResult as Schemas_GetOutcomesResult,
  GetRulesRequest as Schemas_GetRulesRequest,
  GetRulesResult as Schemas_GetRulesResult,
  GetVariablesRequest as Schemas_GetVariablesRequest,
  GetVariablesResult as Schemas_GetVariablesResult,
  InternalServerException as Schemas_InternalServerException,
  ListEventPredictionsRequest as Schemas_ListEventPredictionsRequest,
  ListEventPredictionsResult as Schemas_ListEventPredictionsResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResult as Schemas_ListTagsForResourceResult,
  PutDetectorRequest as Schemas_PutDetectorRequest,
  PutEntityTypeRequest as Schemas_PutEntityTypeRequest,
  PutEventTypeRequest as Schemas_PutEventTypeRequest,
  PutExternalModelRequest as Schemas_PutExternalModelRequest,
  PutKMSEncryptionKeyRequest as Schemas_PutKMSEncryptionKeyRequest,
  PutLabelRequest as Schemas_PutLabelRequest,
  PutOutcomeRequest as Schemas_PutOutcomeRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceUnavailableException as Schemas_ResourceUnavailableException,
  SendEventRequest as Schemas_SendEventRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  Unit as Schemas_Unit,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDetectorVersionMetadataRequest as Schemas_UpdateDetectorVersionMetadataRequest,
  UpdateDetectorVersionRequest as Schemas_UpdateDetectorVersionRequest,
  UpdateDetectorVersionStatusRequest as Schemas_UpdateDetectorVersionStatusRequest,
  UpdateEventLabelRequest as Schemas_UpdateEventLabelRequest,
  UpdateListRequest as Schemas_UpdateListRequest,
  UpdateModelRequest as Schemas_UpdateModelRequest,
  UpdateModelVersionRequest as Schemas_UpdateModelVersionRequest,
  UpdateModelVersionResult as Schemas_UpdateModelVersionResult,
  UpdateModelVersionStatusRequest as Schemas_UpdateModelVersionStatusRequest,
  UpdateRuleMetadataRequest as Schemas_UpdateRuleMetadataRequest,
  UpdateRuleVersionRequest as Schemas_UpdateRuleVersionRequest,
  UpdateRuleVersionResult as Schemas_UpdateRuleVersionResult,
  UpdateVariableRequest as Schemas_UpdateVariableRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const fraudDetectorService: AwsServiceDefinition = {
  service: "com.amazonaws.frauddetector#AWSHawksNestServiceFacade",
  version: "2019-11-15",
  protocol: "awsJson1_1",
  signingName: "frauddetector",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://frauddetector.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://frauddetector.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://frauddetector.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://frauddetector.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://frauddetector.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://frauddetector.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://frauddetector-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://frauddetector-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://frauddetector-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://frauddetector-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://frauddetector-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://frauddetector-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://frauddetector.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://frauddetector.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://frauddetector.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://frauddetector.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://frauddetector.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://frauddetector.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://frauddetector-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://frauddetector-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://frauddetector-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://frauddetector-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://frauddetector-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://frauddetector-fips.{region}.api.amazonwebservices.eu",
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

const fraudDetectorErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const fraudDetectorErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const fraudDetectorErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const fraudDetectorErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const fraudDetectorErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const fraudDetectorErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const fraudDetectorErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas_ResourceUnavailableException,
};

const batchCreateVariableOperation = () =>
  ({
    name: "BatchCreateVariable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.BatchCreateVariable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchCreateVariableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchCreateVariableRequest,
    output: Schemas_BatchCreateVariableResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const batchGetVariableOperation = () =>
  ({
    name: "BatchGetVariable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.BatchGetVariable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetVariableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetVariableRequest,
    output: Schemas_BatchGetVariableResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const cancelBatchImportJobOperation = () =>
  ({
    name: "CancelBatchImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CancelBatchImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelBatchImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelBatchImportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const cancelBatchPredictionJobOperation = () =>
  ({
    name: "CancelBatchPredictionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CancelBatchPredictionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelBatchPredictionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelBatchPredictionJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createBatchImportJobOperation = () =>
  ({
    name: "CreateBatchImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateBatchImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBatchImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBatchImportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createBatchPredictionJobOperation = () =>
  ({
    name: "CreateBatchPredictionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateBatchPredictionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateBatchPredictionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateBatchPredictionJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createDetectorVersionOperation = () =>
  ({
    name: "CreateDetectorVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateDetectorVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDetectorVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDetectorVersionRequest,
    output: Schemas_CreateDetectorVersionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createListOperation = () =>
  ({
    name: "CreateList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createModelOperation = () =>
  ({
    name: "CreateModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createModelVersionOperation = () =>
  ({
    name: "CreateModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateModelVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateModelVersionRequest,
    output: Schemas_CreateModelVersionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRuleRequest,
    output: Schemas_CreateRuleResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const createVariableOperation = () =>
  ({
    name: "CreateVariable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.CreateVariable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateVariableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateVariableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteBatchImportJobOperation = () =>
  ({
    name: "DeleteBatchImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteBatchImportJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBatchImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBatchImportJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteBatchPredictionJobOperation = () =>
  ({
    name: "DeleteBatchPredictionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteBatchPredictionJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteBatchPredictionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteBatchPredictionJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteDetectorOperation = () =>
  ({
    name: "DeleteDetector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteDetector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDetectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDetectorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteDetectorVersionOperation = () =>
  ({
    name: "DeleteDetectorVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteDetectorVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDetectorVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDetectorVersionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteEntityTypeOperation = () =>
  ({
    name: "DeleteEntityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteEntityType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEntityTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEntityTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteEventOperation = () =>
  ({
    name: "DeleteEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEventRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteEventTypeOperation = () =>
  ({
    name: "DeleteEventType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteEventType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEventTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEventTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteEventsByEventTypeOperation = () =>
  ({
    name: "DeleteEventsByEventType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteEventsByEventType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteEventsByEventTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteEventsByEventTypeRequest,
    output: Schemas_DeleteEventsByEventTypeResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteExternalModelOperation = () =>
  ({
    name: "DeleteExternalModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteExternalModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteExternalModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteExternalModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteLabelOperation = () =>
  ({
    name: "DeleteLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteLabel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteLabelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteListOperation = () =>
  ({
    name: "DeleteList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteModelOperation = () =>
  ({
    name: "DeleteModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteModelVersionOperation = () =>
  ({
    name: "DeleteModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteModelVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteModelVersionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteOutcomeOperation = () =>
  ({
    name: "DeleteOutcome",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteOutcome",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteOutcomeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteOutcomeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteRule",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const deleteVariableOperation = () =>
  ({
    name: "DeleteVariable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DeleteVariable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteVariableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteVariableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const describeDetectorOperation = () =>
  ({
    name: "DescribeDetector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DescribeDetector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDetectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDetectorRequest,
    output: Schemas_DescribeDetectorResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const describeModelVersionsOperation = () =>
  ({
    name: "DescribeModelVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.DescribeModelVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeModelVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeModelVersionsRequest,
    output: Schemas_DescribeModelVersionsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getBatchImportJobsOperation = () =>
  ({
    name: "GetBatchImportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetBatchImportJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetBatchImportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBatchImportJobsRequest,
    output: Schemas_GetBatchImportJobsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getBatchPredictionJobsOperation = () =>
  ({
    name: "GetBatchPredictionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetBatchPredictionJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetBatchPredictionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetBatchPredictionJobsRequest,
    output: Schemas_GetBatchPredictionJobsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getDeleteEventsByEventTypeStatusOperation = () =>
  ({
    name: "GetDeleteEventsByEventTypeStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDeleteEventsByEventTypeStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDeleteEventsByEventTypeStatusRequest,
    output: Schemas_GetDeleteEventsByEventTypeStatusResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getDetectorVersionOperation = () =>
  ({
    name: "GetDetectorVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetDetectorVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetDetectorVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDetectorVersionRequest,
    output: Schemas_GetDetectorVersionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getDetectorsOperation = () =>
  ({
    name: "GetDetectors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetDetectors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetDetectorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetDetectorsRequest,
    output: Schemas_GetDetectorsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getEntityTypesOperation = () =>
  ({
    name: "GetEntityTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetEntityTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetEntityTypesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEntityTypesRequest,
    output: Schemas_GetEntityTypesResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getEventOperation = () =>
  ({
    name: "GetEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEventRequest,
    output: Schemas_GetEventResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getEventPredictionOperation = () =>
  ({
    name: "GetEventPrediction",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetEventPrediction",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetEventPredictionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEventPredictionRequest,
    output: Schemas_GetEventPredictionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorResourceUnavailableException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getEventPredictionMetadataOperation = () =>
  ({
    name: "GetEventPredictionMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetEventPredictionMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetEventPredictionMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEventPredictionMetadataRequest,
    output: Schemas_GetEventPredictionMetadataResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getEventTypesOperation = () =>
  ({
    name: "GetEventTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetEventTypes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetEventTypesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetEventTypesRequest,
    output: Schemas_GetEventTypesResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getExternalModelsOperation = () =>
  ({
    name: "GetExternalModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetExternalModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetExternalModelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetExternalModelsRequest,
    output: Schemas_GetExternalModelsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getKMSEncryptionKeyOperation = () =>
  ({
    name: "GetKMSEncryptionKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetKMSEncryptionKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_Unit.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_Unit,
    output: Schemas_GetKMSEncryptionKeyResult,
    errors: [
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getLabelsOperation = () =>
  ({
    name: "GetLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetLabels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetLabelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLabelsRequest,
    output: Schemas_GetLabelsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getListElementsOperation = () =>
  ({
    name: "GetListElements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetListElements",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetListElementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetListElementsRequest,
    output: Schemas_GetListElementsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getListsMetadataOperation = () =>
  ({
    name: "GetListsMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetListsMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetListsMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetListsMetadataRequest,
    output: Schemas_GetListsMetadataResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getModelVersionOperation = () =>
  ({
    name: "GetModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetModelVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetModelVersionRequest,
    output: Schemas_GetModelVersionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getModelsOperation = () =>
  ({
    name: "GetModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetModels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetModelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetModelsRequest,
    output: Schemas_GetModelsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getOutcomesOperation = () =>
  ({
    name: "GetOutcomes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetOutcomes",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetOutcomesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetOutcomesRequest,
    output: Schemas_GetOutcomesResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getRulesOperation = () =>
  ({
    name: "GetRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetRules",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRulesRequest,
    output: Schemas_GetRulesResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const getVariablesOperation = () =>
  ({
    name: "GetVariables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.GetVariables",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_GetVariablesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetVariablesRequest,
    output: Schemas_GetVariablesResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const listEventPredictionsOperation = () =>
  ({
    name: "ListEventPredictions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.ListEventPredictions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListEventPredictionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEventPredictionsRequest,
    output: Schemas_ListEventPredictionsResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
    ],
  }) as const;

const putDetectorOperation = () =>
  ({
    name: "PutDetector",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutDetector",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutDetectorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutDetectorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const putEntityTypeOperation = () =>
  ({
    name: "PutEntityType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutEntityType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutEntityTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutEntityTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const putEventTypeOperation = () =>
  ({
    name: "PutEventType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutEventType",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutEventTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutEventTypeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const putExternalModelOperation = () =>
  ({
    name: "PutExternalModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutExternalModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutExternalModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutExternalModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const putKMSEncryptionKeyOperation = () =>
  ({
    name: "PutKMSEncryptionKey",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutKMSEncryptionKey",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutKMSEncryptionKeyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutKMSEncryptionKeyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const putLabelOperation = () =>
  ({
    name: "PutLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutLabel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutLabelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const putOutcomeOperation = () =>
  ({
    name: "PutOutcome",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.PutOutcome",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutOutcomeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutOutcomeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const sendEventOperation = () =>
  ({
    name: "SendEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.SendEvent",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendEventRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.TagResource",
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
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UntagResource",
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
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorThrottlingException,
    ],
  }) as const;

const updateDetectorVersionOperation = () =>
  ({
    name: "UpdateDetectorVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateDetectorVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDetectorVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDetectorVersionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateDetectorVersionMetadataOperation = () =>
  ({
    name: "UpdateDetectorVersionMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDetectorVersionMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDetectorVersionMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateDetectorVersionStatusOperation = () =>
  ({
    name: "UpdateDetectorVersionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateDetectorVersionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDetectorVersionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDetectorVersionStatusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateEventLabelOperation = () =>
  ({
    name: "UpdateEventLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateEventLabel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateEventLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateEventLabelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateListOperation = () =>
  ({
    name: "UpdateList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateModelOperation = () =>
  ({
    name: "UpdateModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateModel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateModelVersionOperation = () =>
  ({
    name: "UpdateModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateModelVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateModelVersionRequest,
    output: Schemas_UpdateModelVersionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateModelVersionStatusOperation = () =>
  ({
    name: "UpdateModelVersionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateModelVersionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateModelVersionStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateModelVersionStatusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateRuleMetadataOperation = () =>
  ({
    name: "UpdateRuleMetadata",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateRuleMetadata",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRuleMetadataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRuleMetadataRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateRuleVersionOperation = () =>
  ({
    name: "UpdateRuleVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateRuleVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRuleVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRuleVersionRequest,
    output: Schemas_UpdateRuleVersionResult,
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

const updateVariableOperation = () =>
  ({
    name: "UpdateVariable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSHawksNestServiceFacade.UpdateVariable",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateVariableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateVariableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      fraudDetectorErrorValidationException,
      fraudDetectorErrorAccessDeniedException,
      fraudDetectorErrorResourceNotFoundException,
      fraudDetectorErrorConflictException,
      fraudDetectorErrorThrottlingException,
      fraudDetectorErrorInternalServerException,
    ],
  }) as const;

/** Creates a batch of variables. */
export const makeBatchCreateVariable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(batchCreateVariableOperation()),
  );

/** Gets a batch of variables. */
export const makeBatchGetVariable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(batchGetVariableOperation()),
  );

/** Cancels an in-progress batch import job. Success means AWS accepted the request. */
export const makeCancelBatchImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(cancelBatchImportJobOperation()),
  );

/** Cancels the specified batch prediction job. Success means AWS accepted the request. */
export const makeCancelBatchPredictionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      cancelBatchPredictionJobOperation(),
    ),
  );

/** Creates a batch import job. Success means AWS accepted the request. */
export const makeCreateBatchImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createBatchImportJobOperation()),
  );

/** Creates a batch prediction job. Success means AWS accepted the request. */
export const makeCreateBatchPredictionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      createBatchPredictionJobOperation(),
    ),
  );

/** Creates a detector version. The detector version starts in a DRAFT status. */
export const makeCreateDetectorVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createDetectorVersionOperation()),
  );

/** Creates a list. Success means AWS accepted the request. */
export const makeCreateList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createListOperation()),
  );

/** Creates a model using the specified model type. Success means AWS accepted the request. */
export const makeCreateModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createModelOperation()),
  );

/** Creates a version of the model using the specified model type and model id. */
export const makeCreateModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createModelVersionOperation()),
  );

/** Creates a rule for use with the specified detector. */
export const makeCreateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createRuleOperation()),
  );

/** Creates a variable. Success means AWS accepted the request. */
export const makeCreateVariable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(createVariableOperation()),
  );

/** Deletes the specified batch import job ID record. This action does not delete the data that was batch imported. Success means AWS accepted the request. */
export const makeDeleteBatchImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteBatchImportJobOperation()),
  );

/** Deletes a batch prediction job. Success means AWS accepted the request. */
export const makeDeleteBatchPredictionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      deleteBatchPredictionJobOperation(),
    ),
  );

/** Deletes the detector. Before deleting a detector, you must first delete all detector versions and rule versions associated with the detector. Success means AWS accepted the request. */
export const makeDeleteDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteDetectorOperation()),
  );

/** Deletes the detector version. You cannot delete detector versions that are in ACTIVE status. Success means AWS accepted the request. */
export const makeDeleteDetectorVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteDetectorVersionOperation()),
  );

/** Deletes an entity type. Success means AWS accepted the request. */
export const makeDeleteEntityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteEntityTypeOperation()),
  );

/** Deletes the specified event. Success means AWS accepted the request. */
export const makeDeleteEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteEventOperation()),
  );

/** Deletes an event type. Success means AWS accepted the request. */
export const makeDeleteEventType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteEventTypeOperation()),
  );

/** Deletes all events of a particular event type. */
export const makeDeleteEventsByEventType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteEventsByEventTypeOperation()),
  );

/** Removes a SageMaker model from Amazon Fraud Detector. Success means AWS accepted the request. */
export const makeDeleteExternalModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteExternalModelOperation()),
  );

/** Deletes a label. Success means AWS accepted the request. */
export const makeDeleteLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteLabelOperation()),
  );

/** Deletes the list, provided it is not used in a rule. Success means AWS accepted the request. */
export const makeDeleteList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteListOperation()),
  );

/** Deletes a model. Success means AWS accepted the request. */
export const makeDeleteModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteModelOperation()),
  );

/** Deletes a model version. Success means AWS accepted the request. */
export const makeDeleteModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteModelVersionOperation()),
  );

/** Deletes an outcome. Success means AWS accepted the request. */
export const makeDeleteOutcome = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteOutcomeOperation()),
  );

/** Deletes the rule. You cannot delete a rule if it is used by an ACTIVE or INACTIVE detector version. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteRuleOperation()),
  );

/** Deletes a variable. Success means AWS accepted the request. */
export const makeDeleteVariable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(deleteVariableOperation()),
  );

/** Gets all versions for a specified detector. */
export const makeDescribeDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(describeDetectorOperation()),
  );

/** Gets all of the model versions for the specified model type or for the specified model type and model ID. You can also get details for a single, specified model version. This call returns one page. Use describeModelVersionsPages to read subsequent pages. */
export const makeDescribeModelVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(describeModelVersionsOperation()),
  );

/** Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchImportJobsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getBatchImportJobsPages to read subsequent pages. */
export const makeGetBatchImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getBatchImportJobsOperation()),
  );

/** Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getBatchPredictionJobsPages to read subsequent pages. */
export const makeGetBatchPredictionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getBatchPredictionJobsOperation()),
  );

/** Retrieves the status of a DeleteEventsByEventType action. */
export const makeGetDeleteEventsByEventTypeStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      getDeleteEventsByEventTypeStatusOperation(),
    ),
  );

/** Gets a particular detector version. */
export const makeGetDetectorVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getDetectorVersionOperation()),
  );

/** Gets all detectors or a single detector if a detectorId is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetDetectorsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getDetectorsPages to read subsequent pages. */
export const makeGetDetectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getDetectorsOperation()),
  );

/** Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetEntityTypesResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getEntityTypesPages to read subsequent pages. */
export const makeGetEntityTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getEntityTypesOperation()),
  );

/** Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results. */
export const makeGetEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getEventOperation()),
  );

/** Evaluates an event against a detector version. If a version ID is not provided, the detector’s (ACTIVE) version is used. */
export const makeGetEventPrediction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getEventPredictionOperation()),
  );

/** Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period. */
export const makeGetEventPredictionMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      getEventPredictionMetadataOperation(),
    ),
  );

/** Gets all event types or a specific event type if name is provided. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetEventTypesResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getEventTypesPages to read subsequent pages. */
export const makeGetEventTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getEventTypesOperation()),
  );

/** Gets the details for one or more Amazon SageMaker models that have been imported into the service. This is a paginated API. If you provide a null maxResults, this actions retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetExternalModelsResult as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getExternalModelsPages to read subsequent pages. */
export const makeGetExternalModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getExternalModelsOperation()),
  );

/** Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector. */
export const makeGetKMSEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getKMSEncryptionKeyOperation()),
  );

/** Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 10 and 50. To get the next page results, provide the pagination token from the GetGetLabelsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getLabelsPages to read subsequent pages. */
export const makeGetLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getLabelsOperation()),
  );

/** Gets all the elements in the specified list. This call returns one page. Use getListElementsPages to read subsequent pages. */
export const makeGetListElements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getListElementsOperation()),
  );

/** Gets the metadata of either all the lists under the account or the specified list. This call returns one page. Use getListsMetadataPages to read subsequent pages. */
export const makeGetListsMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getListsMetadataOperation()),
  );

/** Gets the details of the specified model version. */
export const makeGetModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getModelVersionOperation()),
  );

/** Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. This call returns one page. Use getModelsPages to read subsequent pages. */
export const makeGetModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getModelsOperation()),
  );

/** Gets one or more outcomes. This is a paginated API. If you provide a null maxResults, this actions retrieves a maximum of 100 records per page. If you provide a maxResults, the value must be between 50 and 100. To get the next page results, provide the pagination token from the GetOutcomesResult as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getOutcomesPages to read subsequent pages. */
export const makeGetOutcomes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getOutcomesOperation()),
  );

/** Get all rules for a detector (paginated) if ruleId and ruleVersion are not specified. Gets all rules for the detector and the ruleId if present (paginated). Gets a specific rule if both the ruleId and the ruleVersion are specified. This call returns one page. Use getRulesPages to read subsequent pages. */
export const makeGetRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getRulesOperation()),
  );

/** Gets all of the variables or the specific variable. This is a paginated API. Providing null maxSizePerPage results in retrieving maximum of 100 records per page. If you provide maxSizePerPage the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetVariablesResult as part of your request. Null pagination token fetches the records from the beginning. This call returns one page. Use getVariablesPages to read subsequent pages. */
export const makeGetVariables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(getVariablesOperation()),
  );

/** Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned. This call returns one page. Use listEventPredictionsPages to read subsequent pages. */
export const makeListEventPredictions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(listEventPredictionsOperation()),
  );

/** Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(listTagsForResourceOperation()),
  );

/** Creates or updates a detector. Success means AWS accepted the request. */
export const makePutDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putDetectorOperation()),
  );

/** Creates or updates an entity type. An entity represents who is performing the event. As part of a fraud prediction, you pass the entity ID to indicate the specific entity who performed the event. An entity type classifies the entity. Example classifications include customer, merchant, or account. Success means AWS accepted the request. */
export const makePutEntityType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putEntityTypeOperation()),
  );

/** Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications. Success means AWS accepted the request. */
export const makePutEventType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putEventTypeOperation()),
  );

/** Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update the configuration of the model endpoint, including the IAM role and/or the mapped variables. Success means AWS accepted the request. */
export const makePutExternalModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putExternalModelOperation()),
  );

/** Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector. Success means AWS accepted the request. */
export const makePutKMSEncryptionKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putKMSEncryptionKeyOperation()),
  );

/** Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector. Success means AWS accepted the request. */
export const makePutLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putLabelOperation()),
  );

/** Creates or updates an outcome. Success means AWS accepted the request. */
export const makePutOutcome = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(putOutcomeOperation()),
  );

/** Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use SendEvent to upload a historical dataset, which you can then later use to train a model. Success means AWS accepted the request. */
export const makeSendEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(sendEventOperation()),
  );

/** Assigns tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(untagResourceOperation()),
  );

/** Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a DRAFT detector version. Success means AWS accepted the request. */
export const makeUpdateDetectorVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateDetectorVersionOperation()),
  );

/** Updates the detector version's description. You can update the metadata for any detector version (DRAFT, ACTIVE, or INACTIVE). Success means AWS accepted the request. */
export const makeUpdateDetectorVersionMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      updateDetectorVersionMetadataOperation(),
    ),
  );

/** Updates the detector version’s status. You can perform the following promotions or demotions using UpdateDetectorVersionStatus: DRAFT to ACTIVE, ACTIVE to INACTIVE, and INACTIVE to ACTIVE. Success means AWS accepted the request. */
export const makeUpdateDetectorVersionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      updateDetectorVersionStatusOperation(),
    ),
  );

/** Updates the specified event with a new label. Success means AWS accepted the request. */
export const makeUpdateEventLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateEventLabelOperation()),
  );

/** Updates a list. Success means AWS accepted the request. */
export const makeUpdateList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateListOperation()),
  );

/** Updates model description. Success means AWS accepted the request. */
export const makeUpdateModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateModelOperation()),
  );

/** Updates a model version. Updating a model version retrains an existing model version using updated training data and produces a new minor version of the model. You can update the training data set location and data access role attributes using this action. This action creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03. */
export const makeUpdateModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateModelVersionOperation()),
  );

/** Updates the status of a model version. Success means AWS accepted the request. */
export const makeUpdateModelVersionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(
      updateModelVersionStatusOperation(),
    ),
  );

/** Updates a rule's metadata. The description attribute can be updated. Success means AWS accepted the request. */
export const makeUpdateRuleMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateRuleMetadataOperation()),
  );

/** Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...). */
export const makeUpdateRuleVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateRuleVersionOperation()),
  );

/** Updates a variable. Success means AWS accepted the request. */
export const makeUpdateVariable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(fraudDetectorService)(updateVariableOperation()),
  );

/** The makeFraudDetectorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeFraudDetectorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(fraudDetectorService);
    const bindOperationPages = aws.bindOperationPages(fraudDetectorService);
    const describeModelVersionsOperationDefinition =
      describeModelVersionsOperation();
    const getBatchImportJobsOperationDefinition = getBatchImportJobsOperation();
    const getBatchPredictionJobsOperationDefinition =
      getBatchPredictionJobsOperation();
    const getDetectorsOperationDefinition = getDetectorsOperation();
    const getEntityTypesOperationDefinition = getEntityTypesOperation();
    const getEventTypesOperationDefinition = getEventTypesOperation();
    const getExternalModelsOperationDefinition = getExternalModelsOperation();
    const getLabelsOperationDefinition = getLabelsOperation();
    const getListElementsOperationDefinition = getListElementsOperation();
    const getListsMetadataOperationDefinition = getListsMetadataOperation();
    const getModelsOperationDefinition = getModelsOperation();
    const getOutcomesOperationDefinition = getOutcomesOperation();
    const getRulesOperationDefinition = getRulesOperation();
    const getVariablesOperationDefinition = getVariablesOperation();
    const listEventPredictionsOperationDefinition =
      listEventPredictionsOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    return {
      /** Creates a batch of variables. */
      batchCreateVariable: bindOperation(batchCreateVariableOperation()),
      /** Gets a batch of variables. */
      batchGetVariable: bindOperation(batchGetVariableOperation()),
      /** Cancels an in-progress batch import job. Success means AWS accepted the request. */
      cancelBatchImportJob: bindOperation(cancelBatchImportJobOperation()),
      /** Cancels the specified batch prediction job. Success means AWS accepted the request. */
      cancelBatchPredictionJob: bindOperation(
        cancelBatchPredictionJobOperation(),
      ),
      /** Creates a batch import job. Success means AWS accepted the request. */
      createBatchImportJob: bindOperation(createBatchImportJobOperation()),
      /** Creates a batch prediction job. Success means AWS accepted the request. */
      createBatchPredictionJob: bindOperation(
        createBatchPredictionJobOperation(),
      ),
      /** Creates a detector version. The detector version starts in a DRAFT status. */
      createDetectorVersion: bindOperation(createDetectorVersionOperation()),
      /** Creates a list. Success means AWS accepted the request. */
      createList: bindOperation(createListOperation()),
      /** Creates a model using the specified model type. Success means AWS accepted the request. */
      createModel: bindOperation(createModelOperation()),
      /** Creates a version of the model using the specified model type and model id. */
      createModelVersion: bindOperation(createModelVersionOperation()),
      /** Creates a rule for use with the specified detector. */
      createRule: bindOperation(createRuleOperation()),
      /** Creates a variable. Success means AWS accepted the request. */
      createVariable: bindOperation(createVariableOperation()),
      /** Deletes the specified batch import job ID record. This action does not delete the data that was batch imported. Success means AWS accepted the request. */
      deleteBatchImportJob: bindOperation(deleteBatchImportJobOperation()),
      /** Deletes a batch prediction job. Success means AWS accepted the request. */
      deleteBatchPredictionJob: bindOperation(
        deleteBatchPredictionJobOperation(),
      ),
      /** Deletes the detector. Before deleting a detector, you must first delete all detector versions and rule versions associated with the detector. Success means AWS accepted the request. */
      deleteDetector: bindOperation(deleteDetectorOperation()),
      /** Deletes the detector version. You cannot delete detector versions that are in ACTIVE status. Success means AWS accepted the request. */
      deleteDetectorVersion: bindOperation(deleteDetectorVersionOperation()),
      /** Deletes an entity type. Success means AWS accepted the request. */
      deleteEntityType: bindOperation(deleteEntityTypeOperation()),
      /** Deletes the specified event. Success means AWS accepted the request. */
      deleteEvent: bindOperation(deleteEventOperation()),
      /** Deletes an event type. Success means AWS accepted the request. */
      deleteEventType: bindOperation(deleteEventTypeOperation()),
      /** Deletes all events of a particular event type. */
      deleteEventsByEventType: bindOperation(
        deleteEventsByEventTypeOperation(),
      ),
      /** Removes a SageMaker model from Amazon Fraud Detector. Success means AWS accepted the request. */
      deleteExternalModel: bindOperation(deleteExternalModelOperation()),
      /** Deletes a label. Success means AWS accepted the request. */
      deleteLabel: bindOperation(deleteLabelOperation()),
      /** Deletes the list, provided it is not used in a rule. Success means AWS accepted the request. */
      deleteList: bindOperation(deleteListOperation()),
      /** Deletes a model. Success means AWS accepted the request. */
      deleteModel: bindOperation(deleteModelOperation()),
      /** Deletes a model version. Success means AWS accepted the request. */
      deleteModelVersion: bindOperation(deleteModelVersionOperation()),
      /** Deletes an outcome. Success means AWS accepted the request. */
      deleteOutcome: bindOperation(deleteOutcomeOperation()),
      /** Deletes the rule. You cannot delete a rule if it is used by an ACTIVE or INACTIVE detector version. Success means AWS accepted the request. */
      deleteRule: bindOperation(deleteRuleOperation()),
      /** Deletes a variable. Success means AWS accepted the request. */
      deleteVariable: bindOperation(deleteVariableOperation()),
      /** Gets all versions for a specified detector. */
      describeDetector: bindOperation(describeDetectorOperation()),
      /** Gets all of the model versions for the specified model type or for the specified model type and model ID. You can also get details for a single, specified model version. This call returns one page. Use describeModelVersionsPages to read subsequent pages. */
      describeModelVersions: bindOperation(
        describeModelVersionsOperationDefinition,
      ),
      /** Gets all batch import jobs or a specific job of the specified ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchImportJobsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getBatchImportJobsPages to read subsequent pages. */
      getBatchImportJobs: bindOperation(getBatchImportJobsOperationDefinition),
      /** Gets all batch prediction jobs or a specific job if you specify a job ID. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 1 and 50. To get the next page results, provide the pagination token from the GetBatchPredictionJobsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getBatchPredictionJobsPages to read subsequent pages. */
      getBatchPredictionJobs: bindOperation(
        getBatchPredictionJobsOperationDefinition,
      ),
      /** Retrieves the status of a DeleteEventsByEventType action. */
      getDeleteEventsByEventTypeStatus: bindOperation(
        getDeleteEventsByEventTypeStatusOperation(),
      ),
      /** Gets a particular detector version. */
      getDetectorVersion: bindOperation(getDetectorVersionOperation()),
      /** Gets all detectors or a single detector if a detectorId is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetDetectorsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getDetectorsPages to read subsequent pages. */
      getDetectors: bindOperation(getDetectorsOperationDefinition),
      /** Gets all entity types or a specific entity type if a name is specified. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetEntityTypesResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getEntityTypesPages to read subsequent pages. */
      getEntityTypes: bindOperation(getEntityTypesOperationDefinition),
      /** Retrieves details of events stored with Amazon Fraud Detector. This action does not retrieve prediction results. */
      getEvent: bindOperation(getEventOperation()),
      /** Evaluates an event against a detector version. If a version ID is not provided, the detector’s (ACTIVE) version is used. */
      getEventPrediction: bindOperation(getEventPredictionOperation()),
      /** Gets details of the past fraud predictions for the specified event ID, event type, detector ID, and detector version ID that was generated in the specified time period. */
      getEventPredictionMetadata: bindOperation(
        getEventPredictionMetadataOperation(),
      ),
      /** Gets all event types or a specific event type if name is provided. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetEventTypesResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getEventTypesPages to read subsequent pages. */
      getEventTypes: bindOperation(getEventTypesOperationDefinition),
      /** Gets the details for one or more Amazon SageMaker models that have been imported into the service. This is a paginated API. If you provide a null maxResults, this actions retrieves a maximum of 10 records per page. If you provide a maxResults, the value must be between 5 and 10. To get the next page results, provide the pagination token from the GetExternalModelsResult as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getExternalModelsPages to read subsequent pages. */
      getExternalModels: bindOperation(getExternalModelsOperationDefinition),
      /** Gets the encryption key if a KMS key has been specified to be used to encrypt content in Amazon Fraud Detector. */
      getKMSEncryptionKey: bindOperation(getKMSEncryptionKeyOperation()),
      /** Gets all labels or a specific label if name is provided. This is a paginated API. If you provide a null maxResults, this action retrieves a maximum of 50 records per page. If you provide a maxResults, the value must be between 10 and 50. To get the next page results, provide the pagination token from the GetGetLabelsResponse as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getLabelsPages to read subsequent pages. */
      getLabels: bindOperation(getLabelsOperationDefinition),
      /** Gets all the elements in the specified list. This call returns one page. Use getListElementsPages to read subsequent pages. */
      getListElements: bindOperation(getListElementsOperationDefinition),
      /** Gets the metadata of either all the lists under the account or the specified list. This call returns one page. Use getListsMetadataPages to read subsequent pages. */
      getListsMetadata: bindOperation(getListsMetadataOperationDefinition),
      /** Gets the details of the specified model version. */
      getModelVersion: bindOperation(getModelVersionOperation()),
      /** Gets one or more models. Gets all models for the Amazon Web Services account if no model type and no model id provided. Gets all models for the Amazon Web Services account and model type, if the model type is specified but model id is not provided. Gets a specific model if (model type, model id) tuple is specified. This call returns one page. Use getModelsPages to read subsequent pages. */
      getModels: bindOperation(getModelsOperationDefinition),
      /** Gets one or more outcomes. This is a paginated API. If you provide a null maxResults, this actions retrieves a maximum of 100 records per page. If you provide a maxResults, the value must be between 50 and 100. To get the next page results, provide the pagination token from the GetOutcomesResult as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use getOutcomesPages to read subsequent pages. */
      getOutcomes: bindOperation(getOutcomesOperationDefinition),
      /** Get all rules for a detector (paginated) if ruleId and ruleVersion are not specified. Gets all rules for the detector and the ruleId if present (paginated). Gets a specific rule if both the ruleId and the ruleVersion are specified. This call returns one page. Use getRulesPages to read subsequent pages. */
      getRules: bindOperation(getRulesOperationDefinition),
      /** Gets all of the variables or the specific variable. This is a paginated API. Providing null maxSizePerPage results in retrieving maximum of 100 records per page. If you provide maxSizePerPage the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetVariablesResult as part of your request. Null pagination token fetches the records from the beginning. This call returns one page. Use getVariablesPages to read subsequent pages. */
      getVariables: bindOperation(getVariablesOperationDefinition),
      /** Gets a list of past predictions. The list can be filtered by detector ID, detector version ID, event ID, event type, or by specifying a time period. If filter is not specified, the most recent prediction is returned. This call returns one page. Use listEventPredictionsPages to read subsequent pages. */
      listEventPredictions: bindOperation(
        listEventPredictionsOperationDefinition,
      ),
      /** Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** Creates or updates a detector. Success means AWS accepted the request. */
      putDetector: bindOperation(putDetectorOperation()),
      /** Creates or updates an entity type. An entity represents who is performing the event. As part of a fraud prediction, you pass the entity ID to indicate the specific entity who performed the event. An entity type classifies the entity. Example classifications include customer, merchant, or account. Success means AWS accepted the request. */
      putEntityType: bindOperation(putEntityTypeOperation()),
      /** Creates or updates an event type. An event is a business activity that is evaluated for fraud risk. With Amazon Fraud Detector, you generate fraud predictions for events. An event type defines the structure for an event sent to Amazon Fraud Detector. This includes the variables sent as part of the event, the entity performing the event (such as a customer), and the labels that classify the event. Example event types include online payment transactions, account registrations, and authentications. Success means AWS accepted the request. */
      putEventType: bindOperation(putEventTypeOperation()),
      /** Creates or updates an Amazon SageMaker model endpoint. You can also use this action to update the configuration of the model endpoint, including the IAM role and/or the mapped variables. Success means AWS accepted the request. */
      putExternalModel: bindOperation(putExternalModelOperation()),
      /** Specifies the KMS key to be used to encrypt content in Amazon Fraud Detector. Success means AWS accepted the request. */
      putKMSEncryptionKey: bindOperation(putKMSEncryptionKeyOperation()),
      /** Creates or updates label. A label classifies an event as fraudulent or legitimate. Labels are associated with event types and used to train supervised machine learning models in Amazon Fraud Detector. Success means AWS accepted the request. */
      putLabel: bindOperation(putLabelOperation()),
      /** Creates or updates an outcome. Success means AWS accepted the request. */
      putOutcome: bindOperation(putOutcomeOperation()),
      /** Stores events in Amazon Fraud Detector without generating fraud predictions for those events. For example, you can use SendEvent to upload a historical dataset, which you can then later use to train a model. Success means AWS accepted the request. */
      sendEvent: bindOperation(sendEventOperation()),
      /** Assigns tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a DRAFT detector version. Success means AWS accepted the request. */
      updateDetectorVersion: bindOperation(updateDetectorVersionOperation()),
      /** Updates the detector version's description. You can update the metadata for any detector version (DRAFT, ACTIVE, or INACTIVE). Success means AWS accepted the request. */
      updateDetectorVersionMetadata: bindOperation(
        updateDetectorVersionMetadataOperation(),
      ),
      /** Updates the detector version’s status. You can perform the following promotions or demotions using UpdateDetectorVersionStatus: DRAFT to ACTIVE, ACTIVE to INACTIVE, and INACTIVE to ACTIVE. Success means AWS accepted the request. */
      updateDetectorVersionStatus: bindOperation(
        updateDetectorVersionStatusOperation(),
      ),
      /** Updates the specified event with a new label. Success means AWS accepted the request. */
      updateEventLabel: bindOperation(updateEventLabelOperation()),
      /** Updates a list. Success means AWS accepted the request. */
      updateList: bindOperation(updateListOperation()),
      /** Updates model description. Success means AWS accepted the request. */
      updateModel: bindOperation(updateModelOperation()),
      /** Updates a model version. Updating a model version retrains an existing model version using updated training data and produces a new minor version of the model. You can update the training data set location and data access role attributes using this action. This action creates and trains a new minor version of the model, for example version 1.01, 1.02, 1.03. */
      updateModelVersion: bindOperation(updateModelVersionOperation()),
      /** Updates the status of a model version. Success means AWS accepted the request. */
      updateModelVersionStatus: bindOperation(
        updateModelVersionStatusOperation(),
      ),
      /** Updates a rule's metadata. The description attribute can be updated. Success means AWS accepted the request. */
      updateRuleMetadata: bindOperation(updateRuleMetadataOperation()),
      /** Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...). */
      updateRuleVersion: bindOperation(updateRuleVersionOperation()),
      /** Updates a variable. Success means AWS accepted the request. */
      updateVariable: bindOperation(updateVariableOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeModelVersionsPages: bindOperationPages(
        describeModelVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBatchImportJobsPages: bindOperationPages(
        getBatchImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getBatchPredictionJobsPages: bindOperationPages(
        getBatchPredictionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDetectorsPages: bindOperationPages(getDetectorsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEntityTypesPages: bindOperationPages(
        getEntityTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getEventTypesPages: bindOperationPages(getEventTypesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getExternalModelsPages: bindOperationPages(
        getExternalModelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getLabelsPages: bindOperationPages(getLabelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getListElementsPages: bindOperationPages(
        getListElementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getListsMetadataPages: bindOperationPages(
        getListsMetadataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getModelsPages: bindOperationPages(getModelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getOutcomesPages: bindOperationPages(getOutcomesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getRulesPages: bindOperationPages(getRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getVariablesPages: bindOperationPages(getVariablesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventPredictionsPages: bindOperationPages(
        listEventPredictionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
    };
  },
);
