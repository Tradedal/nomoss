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
  ConflictException as Schemas_ConflictException,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponse as Schemas_CreateDatasetResponse,
  CreateInferenceSchedulerRequest as Schemas_CreateInferenceSchedulerRequest,
  CreateInferenceSchedulerResponse as Schemas_CreateInferenceSchedulerResponse,
  CreateLabelGroupRequest as Schemas_CreateLabelGroupRequest,
  CreateLabelGroupResponse as Schemas_CreateLabelGroupResponse,
  CreateLabelRequest as Schemas_CreateLabelRequest,
  CreateLabelResponse as Schemas_CreateLabelResponse,
  CreateModelRequest as Schemas_CreateModelRequest,
  CreateModelResponse as Schemas_CreateModelResponse,
  CreateRetrainingSchedulerRequest as Schemas_CreateRetrainingSchedulerRequest,
  CreateRetrainingSchedulerResponse as Schemas_CreateRetrainingSchedulerResponse,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteInferenceSchedulerRequest as Schemas_DeleteInferenceSchedulerRequest,
  DeleteLabelGroupRequest as Schemas_DeleteLabelGroupRequest,
  DeleteLabelRequest as Schemas_DeleteLabelRequest,
  DeleteModelRequest as Schemas_DeleteModelRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteRetrainingSchedulerRequest as Schemas_DeleteRetrainingSchedulerRequest,
  DescribeDataIngestionJobRequest as Schemas_DescribeDataIngestionJobRequest,
  DescribeDataIngestionJobResponse as Schemas_DescribeDataIngestionJobResponse,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponse as Schemas_DescribeDatasetResponse,
  DescribeInferenceSchedulerRequest as Schemas_DescribeInferenceSchedulerRequest,
  DescribeInferenceSchedulerResponse as Schemas_DescribeInferenceSchedulerResponse,
  DescribeLabelGroupRequest as Schemas_DescribeLabelGroupRequest,
  DescribeLabelGroupResponse as Schemas_DescribeLabelGroupResponse,
  DescribeLabelRequest as Schemas_DescribeLabelRequest,
  DescribeLabelResponse as Schemas_DescribeLabelResponse,
  DescribeModelRequest as Schemas_DescribeModelRequest,
  DescribeModelResponse as Schemas_DescribeModelResponse,
  DescribeModelVersionRequest as Schemas_DescribeModelVersionRequest,
  DescribeModelVersionResponse as Schemas_DescribeModelVersionResponse,
  DescribeResourcePolicyRequest as Schemas_DescribeResourcePolicyRequest,
  DescribeResourcePolicyResponse as Schemas_DescribeResourcePolicyResponse,
  DescribeRetrainingSchedulerRequest as Schemas_DescribeRetrainingSchedulerRequest,
  DescribeRetrainingSchedulerResponse as Schemas_DescribeRetrainingSchedulerResponse,
  ImportDatasetRequest as Schemas_ImportDatasetRequest,
  ImportDatasetResponse as Schemas_ImportDatasetResponse,
  ImportModelVersionRequest as Schemas_ImportModelVersionRequest,
  ImportModelVersionResponse as Schemas_ImportModelVersionResponse,
  InternalServerException as Schemas_InternalServerException,
  ListDataIngestionJobsRequest as Schemas_ListDataIngestionJobsRequest,
  ListDataIngestionJobsResponse as Schemas_ListDataIngestionJobsResponse,
  ListDatasetsRequest as Schemas_ListDatasetsRequest,
  ListDatasetsResponse as Schemas_ListDatasetsResponse,
  ListInferenceEventsRequest as Schemas_ListInferenceEventsRequest,
  ListInferenceEventsResponse as Schemas_ListInferenceEventsResponse,
  ListInferenceExecutionsRequest as Schemas_ListInferenceExecutionsRequest,
  ListInferenceExecutionsResponse as Schemas_ListInferenceExecutionsResponse,
  ListInferenceSchedulersRequest as Schemas_ListInferenceSchedulersRequest,
  ListInferenceSchedulersResponse as Schemas_ListInferenceSchedulersResponse,
  ListLabelGroupsRequest as Schemas_ListLabelGroupsRequest,
  ListLabelGroupsResponse as Schemas_ListLabelGroupsResponse,
  ListLabelsRequest as Schemas_ListLabelsRequest,
  ListLabelsResponse as Schemas_ListLabelsResponse,
  ListModelsRequest as Schemas_ListModelsRequest,
  ListModelsResponse as Schemas_ListModelsResponse,
  ListModelVersionsRequest as Schemas_ListModelVersionsRequest,
  ListModelVersionsResponse as Schemas_ListModelVersionsResponse,
  ListRetrainingSchedulersRequest as Schemas_ListRetrainingSchedulersRequest,
  ListRetrainingSchedulersResponse as Schemas_ListRetrainingSchedulersResponse,
  ListSensorStatisticsRequest as Schemas_ListSensorStatisticsRequest,
  ListSensorStatisticsResponse as Schemas_ListSensorStatisticsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponse as Schemas_PutResourcePolicyResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDataIngestionJobRequest as Schemas_StartDataIngestionJobRequest,
  StartDataIngestionJobResponse as Schemas_StartDataIngestionJobResponse,
  StartInferenceSchedulerRequest as Schemas_StartInferenceSchedulerRequest,
  StartInferenceSchedulerResponse as Schemas_StartInferenceSchedulerResponse,
  StartRetrainingSchedulerRequest as Schemas_StartRetrainingSchedulerRequest,
  StartRetrainingSchedulerResponse as Schemas_StartRetrainingSchedulerResponse,
  StopInferenceSchedulerRequest as Schemas_StopInferenceSchedulerRequest,
  StopInferenceSchedulerResponse as Schemas_StopInferenceSchedulerResponse,
  StopRetrainingSchedulerRequest as Schemas_StopRetrainingSchedulerRequest,
  StopRetrainingSchedulerResponse as Schemas_StopRetrainingSchedulerResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateActiveModelVersionRequest as Schemas_UpdateActiveModelVersionRequest,
  UpdateActiveModelVersionResponse as Schemas_UpdateActiveModelVersionResponse,
  UpdateInferenceSchedulerRequest as Schemas_UpdateInferenceSchedulerRequest,
  UpdateLabelGroupRequest as Schemas_UpdateLabelGroupRequest,
  UpdateModelRequest as Schemas_UpdateModelRequest,
  UpdateRetrainingSchedulerRequest as Schemas_UpdateRetrainingSchedulerRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const lookoutEquipmentService: AwsServiceDefinition = {
  service: "com.amazonaws.lookoutequipment#AWSLookoutEquipmentFrontendService",
  version: "2020-12-15",
  protocol: "awsJson1_0",
  signingName: "lookoutequipment",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lookoutequipment.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lookoutequipment.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lookoutequipment.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lookoutequipment.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lookoutequipment.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lookoutequipment.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lookoutequipment-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://lookoutequipment-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lookoutequipment-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lookoutequipment-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lookoutequipment-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lookoutequipment-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lookoutequipment.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lookoutequipment.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lookoutequipment.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lookoutequipment.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lookoutequipment.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lookoutequipment.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://lookoutequipment-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://lookoutequipment-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://lookoutequipment-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://lookoutequipment-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://lookoutequipment-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://lookoutequipment-fips.{region}.api.amazonwebservices.eu",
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

const lookoutEquipmentErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const lookoutEquipmentErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const lookoutEquipmentErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const lookoutEquipmentErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lookoutEquipmentErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const lookoutEquipmentErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const lookoutEquipmentErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.CreateDataset",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDatasetRequest,
    output: Schemas_CreateDatasetResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const createInferenceSchedulerOperation = () =>
  ({
    name: "CreateInferenceScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.CreateInferenceScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateInferenceSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateInferenceSchedulerRequest,
    output: Schemas_CreateInferenceSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const createLabelOperation = () =>
  ({
    name: "CreateLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.CreateLabel",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateLabelRequest,
    output: Schemas_CreateLabelResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const createLabelGroupOperation = () =>
  ({
    name: "CreateLabelGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.CreateLabelGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateLabelGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateLabelGroupRequest,
    output: Schemas_CreateLabelGroupResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const createModelOperation = () =>
  ({
    name: "CreateModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.CreateModel",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateModelRequest,
    output: Schemas_CreateModelResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const createRetrainingSchedulerOperation = () =>
  ({
    name: "CreateRetrainingScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.CreateRetrainingScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRetrainingSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRetrainingSchedulerRequest,
    output: Schemas_CreateRetrainingSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DeleteDataset",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDatasetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteInferenceSchedulerOperation = () =>
  ({
    name: "DeleteInferenceScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteInferenceSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteInferenceSchedulerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteLabelOperation = () =>
  ({
    name: "DeleteLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DeleteLabel",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteLabelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteLabelGroupOperation = () =>
  ({
    name: "DeleteLabelGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DeleteLabelGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteLabelGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteLabelGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteModelOperation = () =>
  ({
    name: "DeleteModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DeleteModel",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const deleteRetrainingSchedulerOperation = () =>
  ({
    name: "DeleteRetrainingScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.DeleteRetrainingScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRetrainingSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRetrainingSchedulerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeDataIngestionJobOperation = () =>
  ({
    name: "DescribeDataIngestionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeDataIngestionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeDataIngestionJobRequest,
    output: Schemas_DescribeDataIngestionJobResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DescribeDataset",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeDatasetRequest,
    output: Schemas_DescribeDatasetResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeInferenceSchedulerOperation = () =>
  ({
    name: "DescribeInferenceScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeInferenceSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeInferenceSchedulerRequest,
    output: Schemas_DescribeInferenceSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeLabelOperation = () =>
  ({
    name: "DescribeLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DescribeLabel",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeLabelRequest,
    output: Schemas_DescribeLabelResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeLabelGroupOperation = () =>
  ({
    name: "DescribeLabelGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DescribeLabelGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeLabelGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeLabelGroupRequest,
    output: Schemas_DescribeLabelGroupResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeModelOperation = () =>
  ({
    name: "DescribeModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DescribeModel",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeModelRequest,
    output: Schemas_DescribeModelResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeModelVersionOperation = () =>
  ({
    name: "DescribeModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.DescribeModelVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeModelVersionRequest,
    output: Schemas_DescribeModelVersionResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeResourcePolicyOperation = () =>
  ({
    name: "DescribeResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.DescribeResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeResourcePolicyRequest,
    output: Schemas_DescribeResourcePolicyResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const describeRetrainingSchedulerOperation = () =>
  ({
    name: "DescribeRetrainingScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.DescribeRetrainingScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeRetrainingSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRetrainingSchedulerRequest,
    output: Schemas_DescribeRetrainingSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const importDatasetOperation = () =>
  ({
    name: "ImportDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ImportDataset",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_ImportDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ImportDatasetRequest,
    output: Schemas_ImportDatasetResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const importModelVersionOperation = () =>
  ({
    name: "ImportModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ImportModelVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_ImportModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ImportModelVersionRequest,
    output: Schemas_ImportModelVersionResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listDataIngestionJobsOperation = () =>
  ({
    name: "ListDataIngestionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.ListDataIngestionJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataIngestionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDataIngestionJobsRequest,
    output: Schemas_ListDataIngestionJobsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listDatasetsOperation = () =>
  ({
    name: "ListDatasets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListDatasets",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDatasetsRequest,
    output: Schemas_ListDatasetsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listInferenceEventsOperation = () =>
  ({
    name: "ListInferenceEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListInferenceEvents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListInferenceEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListInferenceEventsRequest,
    output: Schemas_ListInferenceEventsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listInferenceExecutionsOperation = () =>
  ({
    name: "ListInferenceExecutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.ListInferenceExecutions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListInferenceExecutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListInferenceExecutionsRequest,
    output: Schemas_ListInferenceExecutionsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listInferenceSchedulersOperation = () =>
  ({
    name: "ListInferenceSchedulers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.ListInferenceSchedulers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListInferenceSchedulersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListInferenceSchedulersRequest,
    output: Schemas_ListInferenceSchedulersResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listLabelGroupsOperation = () =>
  ({
    name: "ListLabelGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListLabelGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLabelGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListLabelGroupsRequest,
    output: Schemas_ListLabelGroupsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listLabelsOperation = () =>
  ({
    name: "ListLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListLabels",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLabelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListLabelsRequest,
    output: Schemas_ListLabelsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listModelVersionsOperation = () =>
  ({
    name: "ListModelVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListModelVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListModelVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListModelVersionsRequest,
    output: Schemas_ListModelVersionsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listModelsOperation = () =>
  ({
    name: "ListModels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListModels",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListModelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListModelsRequest,
    output: Schemas_ListModelsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listRetrainingSchedulersOperation = () =>
  ({
    name: "ListRetrainingSchedulers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.ListRetrainingSchedulers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRetrainingSchedulersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRetrainingSchedulersRequest,
    output: Schemas_ListRetrainingSchedulersResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listSensorStatisticsOperation = () =>
  ({
    name: "ListSensorStatistics",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListSensorStatistics",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListSensorStatisticsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSensorStatisticsRequest,
    output: Schemas_ListSensorStatisticsResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const startDataIngestionJobOperation = () =>
  ({
    name: "StartDataIngestionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.StartDataIngestionJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartDataIngestionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartDataIngestionJobRequest,
    output: Schemas_StartDataIngestionJobResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const startInferenceSchedulerOperation = () =>
  ({
    name: "StartInferenceScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.StartInferenceScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartInferenceSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartInferenceSchedulerRequest,
    output: Schemas_StartInferenceSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const startRetrainingSchedulerOperation = () =>
  ({
    name: "StartRetrainingScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.StartRetrainingScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartRetrainingSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartRetrainingSchedulerRequest,
    output: Schemas_StartRetrainingSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const stopInferenceSchedulerOperation = () =>
  ({
    name: "StopInferenceScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.StopInferenceScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopInferenceSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopInferenceSchedulerRequest,
    output: Schemas_StopInferenceSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const stopRetrainingSchedulerOperation = () =>
  ({
    name: "StopRetrainingScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.StopRetrainingScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StopRetrainingSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StopRetrainingSchedulerRequest,
    output: Schemas_StopRetrainingSchedulerResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorServiceQuotaExceededException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const updateActiveModelVersionOperation = () =>
  ({
    name: "UpdateActiveModelVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.UpdateActiveModelVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateActiveModelVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateActiveModelVersionRequest,
    output: Schemas_UpdateActiveModelVersionResponse,
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const updateInferenceSchedulerOperation = () =>
  ({
    name: "UpdateInferenceScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateInferenceSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateInferenceSchedulerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const updateLabelGroupOperation = () =>
  ({
    name: "UpdateLabelGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.UpdateLabelGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateLabelGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateLabelGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const updateModelOperation = () =>
  ({
    name: "UpdateModel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSLookoutEquipmentFrontendService.UpdateModel",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateModelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateModelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

const updateRetrainingSchedulerOperation = () =>
  ({
    name: "UpdateRetrainingScheduler",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSLookoutEquipmentFrontendService.UpdateRetrainingScheduler",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRetrainingSchedulerRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRetrainingSchedulerRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      lookoutEquipmentErrorValidationException,
      lookoutEquipmentErrorAccessDeniedException,
      lookoutEquipmentErrorResourceNotFoundException,
      lookoutEquipmentErrorConflictException,
      lookoutEquipmentErrorThrottlingException,
      lookoutEquipmentErrorInternalServerException,
    ],
  }) as const;

/** Creates a container for a collection of data being ingested for analysis. The dataset contains the metadata describing where the data is and what the data actually looks like. For example, it contains the location of the data source, the data schema, and other information. A dataset also contains any tags associated with the ingested data. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(createDatasetOperation()),
  );

/** Creates a scheduled inference. Scheduling an inference is setting up a continuous real-time inference plan to analyze new measurement data. When setting up the schedule, you provide an S3 bucket location for the input data, assign it a delimiter between separate entries in the data, set an offset delay if desired, and set the frequency of inferencing. You must also provide an S3 bucket location for the output data. */
export const makeCreateInferenceScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      createInferenceSchedulerOperation(),
    ),
  );

/** Creates a label for an event. */
export const makeCreateLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(createLabelOperation()),
  );

/** Creates a group of labels. */
export const makeCreateLabelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(createLabelGroupOperation()),
  );

/** Creates a machine learning model for data inference. */
export const makeCreateModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(createModelOperation()),
  );

/** Creates a retraining scheduler on the specified model. */
export const makeCreateRetrainingScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      createRetrainingSchedulerOperation(),
    ),
  );

/** Deletes a dataset and associated artifacts. The operation will check to see if any inference scheduler or data ingestion job is currently using the dataset, and if there isn't, the dataset, its metadata, and any associated data stored in S3 will be deleted. This does not affect any models that used this dataset for training and evaluation, but does prevent it from being used in the future. Success means AWS accepted the request. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(deleteDatasetOperation()),
  );

/** Deletes an inference scheduler that has been set up. Prior inference results will not be deleted. Success means AWS accepted the request. */
export const makeDeleteInferenceScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      deleteInferenceSchedulerOperation(),
    ),
  );

/** Deletes a label. Success means AWS accepted the request. */
export const makeDeleteLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(deleteLabelOperation()),
  );

/** Deletes a group of labels. Success means AWS accepted the request. */
export const makeDeleteLabelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(deleteLabelGroupOperation()),
  );

/** Deletes a machine learning model currently available for Amazon Lookout for Equipment. This will prevent it from being used with an inference scheduler, even one that is already set up. Success means AWS accepted the request. */
export const makeDeleteModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(deleteModelOperation()),
  );

/** Deletes the resource policy attached to the resource. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(deleteResourcePolicyOperation()),
  );

/** Deletes a retraining scheduler from a model. The retraining scheduler must be in the STOPPED status. Success means AWS accepted the request. */
export const makeDeleteRetrainingScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      deleteRetrainingSchedulerOperation(),
    ),
  );

/** Provides information on a specific data ingestion job such as creation time, dataset ARN, and status. */
export const makeDescribeDataIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      describeDataIngestionJobOperation(),
    ),
  );

/** Provides a JSON description of the data in each time series dataset, including names, column names, and data types. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(describeDatasetOperation()),
  );

/** Specifies information about the inference scheduler being used, including name, model, status, and associated metadata */
export const makeDescribeInferenceScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      describeInferenceSchedulerOperation(),
    ),
  );

/** Returns the name of the label. */
export const makeDescribeLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(describeLabelOperation()),
  );

/** Returns information about the label group. */
export const makeDescribeLabelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(describeLabelGroupOperation()),
  );

/** Provides a JSON containing the overall information about a specific machine learning model, including model name and ARN, dataset, training and evaluation information, status, and so on. */
export const makeDescribeModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(describeModelOperation()),
  );

/** Retrieves information about a specific machine learning model version. */
export const makeDescribeModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(describeModelVersionOperation()),
  );

/** Provides the details of a resource policy attached to a resource. */
export const makeDescribeResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      describeResourcePolicyOperation(),
    ),
  );

/** Provides a description of the retraining scheduler, including information such as the model name and retraining parameters. */
export const makeDescribeRetrainingScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      describeRetrainingSchedulerOperation(),
    ),
  );

/** Imports a dataset. */
export const makeImportDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(importDatasetOperation()),
  );

/** Imports a model that has been trained successfully. */
export const makeImportModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(importModelVersionOperation()),
  );

/** Provides a list of all data ingestion jobs, including dataset name and ARN, S3 location of the input data, status, and so on. This call returns one page. Use listDataIngestionJobsPages to read subsequent pages. */
export const makeListDataIngestionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      listDataIngestionJobsOperation(),
    ),
  );

/** Lists all datasets currently available in your account, filtering on the dataset name. This call returns one page. Use listDatasetsPages to read subsequent pages. */
export const makeListDatasets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listDatasetsOperation()),
  );

/** Lists all inference events that have been found for the specified inference scheduler. This call returns one page. Use listInferenceEventsPages to read subsequent pages. */
export const makeListInferenceEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listInferenceEventsOperation()),
  );

/** Lists all inference executions that have been performed by the specified inference scheduler. This call returns one page. Use listInferenceExecutionsPages to read subsequent pages. */
export const makeListInferenceExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      listInferenceExecutionsOperation(),
    ),
  );

/** Retrieves a list of all inference schedulers currently available for your account. This call returns one page. Use listInferenceSchedulersPages to read subsequent pages. */
export const makeListInferenceSchedulers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      listInferenceSchedulersOperation(),
    ),
  );

/** Returns a list of the label groups. This call returns one page. Use listLabelGroupsPages to read subsequent pages. */
export const makeListLabelGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listLabelGroupsOperation()),
  );

/** Provides a list of labels. This call returns one page. Use listLabelsPages to read subsequent pages. */
export const makeListLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listLabelsOperation()),
  );

/** Generates a list of all model versions for a given model, including the model version, model version ARN, and status. To list a subset of versions, use the MaxModelVersion and MinModelVersion fields. This call returns one page. Use listModelVersionsPages to read subsequent pages. */
export const makeListModelVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listModelVersionsOperation()),
  );

/** Generates a list of all models in the account, including model name and ARN, dataset, and status. This call returns one page. Use listModelsPages to read subsequent pages. */
export const makeListModels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listModelsOperation()),
  );

/** Lists all retraining schedulers in your account, filtering by model name prefix and status. This call returns one page. Use listRetrainingSchedulersPages to read subsequent pages. */
export const makeListRetrainingSchedulers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      listRetrainingSchedulersOperation(),
    ),
  );

/** Lists statistics about the data collected for each of the sensors that have been successfully ingested in the particular dataset. Can also be used to retreive Sensor Statistics for a previous ingestion job. This call returns one page. Use listSensorStatisticsPages to read subsequent pages. */
export const makeListSensorStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listSensorStatisticsOperation()),
  );

/** Lists all the tags for a specified resource, including key and value. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(listTagsForResourceOperation()),
  );

/** Creates a resource control policy for a given resource. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(putResourcePolicyOperation()),
  );

/** Starts a data ingestion job. Amazon Lookout for Equipment returns the job status. */
export const makeStartDataIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      startDataIngestionJobOperation(),
    ),
  );

/** Starts an inference scheduler. */
export const makeStartInferenceScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      startInferenceSchedulerOperation(),
    ),
  );

/** Starts a retraining scheduler. */
export const makeStartRetrainingScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      startRetrainingSchedulerOperation(),
    ),
  );

/** Stops an inference scheduler. */
export const makeStopInferenceScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      stopInferenceSchedulerOperation(),
    ),
  );

/** Stops a retraining scheduler. */
export const makeStopRetrainingScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      stopRetrainingSchedulerOperation(),
    ),
  );

/** Associates a given tag to a resource in your account. A tag is a key-value pair which can be added to an Amazon Lookout for Equipment resource as metadata. Tags can be used for organizing your resources as well as helping you to search and filter by tag. Multiple tags can be added to a resource, either when you create it, or later. Up to 50 tags can be associated with each resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(tagResourceOperation()),
  );

/** Removes a specific tag from a given resource. The tag is specified by its key. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(untagResourceOperation()),
  );

/** Sets the active model version for a given machine learning model. */
export const makeUpdateActiveModelVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      updateActiveModelVersionOperation(),
    ),
  );

/** Updates an inference scheduler. Success means AWS accepted the request. */
export const makeUpdateInferenceScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      updateInferenceSchedulerOperation(),
    ),
  );

/** Updates the label group. Success means AWS accepted the request. */
export const makeUpdateLabelGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(updateLabelGroupOperation()),
  );

/** Updates a model in the account. Success means AWS accepted the request. */
export const makeUpdateModel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(updateModelOperation()),
  );

/** Updates a retraining scheduler. Success means AWS accepted the request. */
export const makeUpdateRetrainingScheduler = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lookoutEquipmentService)(
      updateRetrainingSchedulerOperation(),
    ),
  );

/** The makeLookoutEquipmentClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLookoutEquipmentClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lookoutEquipmentService);
    const bindOperationPages = aws.bindOperationPages(lookoutEquipmentService);
    const listDataIngestionJobsOperationDefinition =
      listDataIngestionJobsOperation();
    const listDatasetsOperationDefinition = listDatasetsOperation();
    const listInferenceEventsOperationDefinition =
      listInferenceEventsOperation();
    const listInferenceExecutionsOperationDefinition =
      listInferenceExecutionsOperation();
    const listInferenceSchedulersOperationDefinition =
      listInferenceSchedulersOperation();
    const listLabelGroupsOperationDefinition = listLabelGroupsOperation();
    const listLabelsOperationDefinition = listLabelsOperation();
    const listModelVersionsOperationDefinition = listModelVersionsOperation();
    const listModelsOperationDefinition = listModelsOperation();
    const listRetrainingSchedulersOperationDefinition =
      listRetrainingSchedulersOperation();
    const listSensorStatisticsOperationDefinition =
      listSensorStatisticsOperation();
    return {
      /** Creates a container for a collection of data being ingested for analysis. The dataset contains the metadata describing where the data is and what the data actually looks like. For example, it contains the location of the data source, the data schema, and other information. A dataset also contains any tags associated with the ingested data. */
      createDataset: bindOperation(createDatasetOperation()),
      /** Creates a scheduled inference. Scheduling an inference is setting up a continuous real-time inference plan to analyze new measurement data. When setting up the schedule, you provide an S3 bucket location for the input data, assign it a delimiter between separate entries in the data, set an offset delay if desired, and set the frequency of inferencing. You must also provide an S3 bucket location for the output data. */
      createInferenceScheduler: bindOperation(
        createInferenceSchedulerOperation(),
      ),
      /** Creates a label for an event. */
      createLabel: bindOperation(createLabelOperation()),
      /** Creates a group of labels. */
      createLabelGroup: bindOperation(createLabelGroupOperation()),
      /** Creates a machine learning model for data inference. */
      createModel: bindOperation(createModelOperation()),
      /** Creates a retraining scheduler on the specified model. */
      createRetrainingScheduler: bindOperation(
        createRetrainingSchedulerOperation(),
      ),
      /** Deletes a dataset and associated artifacts. The operation will check to see if any inference scheduler or data ingestion job is currently using the dataset, and if there isn't, the dataset, its metadata, and any associated data stored in S3 will be deleted. This does not affect any models that used this dataset for training and evaluation, but does prevent it from being used in the future. Success means AWS accepted the request. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes an inference scheduler that has been set up. Prior inference results will not be deleted. Success means AWS accepted the request. */
      deleteInferenceScheduler: bindOperation(
        deleteInferenceSchedulerOperation(),
      ),
      /** Deletes a label. Success means AWS accepted the request. */
      deleteLabel: bindOperation(deleteLabelOperation()),
      /** Deletes a group of labels. Success means AWS accepted the request. */
      deleteLabelGroup: bindOperation(deleteLabelGroupOperation()),
      /** Deletes a machine learning model currently available for Amazon Lookout for Equipment. This will prevent it from being used with an inference scheduler, even one that is already set up. Success means AWS accepted the request. */
      deleteModel: bindOperation(deleteModelOperation()),
      /** Deletes the resource policy attached to the resource. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a retraining scheduler from a model. The retraining scheduler must be in the STOPPED status. Success means AWS accepted the request. */
      deleteRetrainingScheduler: bindOperation(
        deleteRetrainingSchedulerOperation(),
      ),
      /** Provides information on a specific data ingestion job such as creation time, dataset ARN, and status. */
      describeDataIngestionJob: bindOperation(
        describeDataIngestionJobOperation(),
      ),
      /** Provides a JSON description of the data in each time series dataset, including names, column names, and data types. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Specifies information about the inference scheduler being used, including name, model, status, and associated metadata */
      describeInferenceScheduler: bindOperation(
        describeInferenceSchedulerOperation(),
      ),
      /** Returns the name of the label. */
      describeLabel: bindOperation(describeLabelOperation()),
      /** Returns information about the label group. */
      describeLabelGroup: bindOperation(describeLabelGroupOperation()),
      /** Provides a JSON containing the overall information about a specific machine learning model, including model name and ARN, dataset, training and evaluation information, status, and so on. */
      describeModel: bindOperation(describeModelOperation()),
      /** Retrieves information about a specific machine learning model version. */
      describeModelVersion: bindOperation(describeModelVersionOperation()),
      /** Provides the details of a resource policy attached to a resource. */
      describeResourcePolicy: bindOperation(describeResourcePolicyOperation()),
      /** Provides a description of the retraining scheduler, including information such as the model name and retraining parameters. */
      describeRetrainingScheduler: bindOperation(
        describeRetrainingSchedulerOperation(),
      ),
      /** Imports a dataset. */
      importDataset: bindOperation(importDatasetOperation()),
      /** Imports a model that has been trained successfully. */
      importModelVersion: bindOperation(importModelVersionOperation()),
      /** Provides a list of all data ingestion jobs, including dataset name and ARN, S3 location of the input data, status, and so on. This call returns one page. Use listDataIngestionJobsPages to read subsequent pages. */
      listDataIngestionJobs: bindOperation(
        listDataIngestionJobsOperationDefinition,
      ),
      /** Lists all datasets currently available in your account, filtering on the dataset name. This call returns one page. Use listDatasetsPages to read subsequent pages. */
      listDatasets: bindOperation(listDatasetsOperationDefinition),
      /** Lists all inference events that have been found for the specified inference scheduler. This call returns one page. Use listInferenceEventsPages to read subsequent pages. */
      listInferenceEvents: bindOperation(
        listInferenceEventsOperationDefinition,
      ),
      /** Lists all inference executions that have been performed by the specified inference scheduler. This call returns one page. Use listInferenceExecutionsPages to read subsequent pages. */
      listInferenceExecutions: bindOperation(
        listInferenceExecutionsOperationDefinition,
      ),
      /** Retrieves a list of all inference schedulers currently available for your account. This call returns one page. Use listInferenceSchedulersPages to read subsequent pages. */
      listInferenceSchedulers: bindOperation(
        listInferenceSchedulersOperationDefinition,
      ),
      /** Returns a list of the label groups. This call returns one page. Use listLabelGroupsPages to read subsequent pages. */
      listLabelGroups: bindOperation(listLabelGroupsOperationDefinition),
      /** Provides a list of labels. This call returns one page. Use listLabelsPages to read subsequent pages. */
      listLabels: bindOperation(listLabelsOperationDefinition),
      /** Generates a list of all model versions for a given model, including the model version, model version ARN, and status. To list a subset of versions, use the MaxModelVersion and MinModelVersion fields. This call returns one page. Use listModelVersionsPages to read subsequent pages. */
      listModelVersions: bindOperation(listModelVersionsOperationDefinition),
      /** Generates a list of all models in the account, including model name and ARN, dataset, and status. This call returns one page. Use listModelsPages to read subsequent pages. */
      listModels: bindOperation(listModelsOperationDefinition),
      /** Lists all retraining schedulers in your account, filtering by model name prefix and status. This call returns one page. Use listRetrainingSchedulersPages to read subsequent pages. */
      listRetrainingSchedulers: bindOperation(
        listRetrainingSchedulersOperationDefinition,
      ),
      /** Lists statistics about the data collected for each of the sensors that have been successfully ingested in the particular dataset. Can also be used to retreive Sensor Statistics for a previous ingestion job. This call returns one page. Use listSensorStatisticsPages to read subsequent pages. */
      listSensorStatistics: bindOperation(
        listSensorStatisticsOperationDefinition,
      ),
      /** Lists all the tags for a specified resource, including key and value. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates a resource control policy for a given resource. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Starts a data ingestion job. Amazon Lookout for Equipment returns the job status. */
      startDataIngestionJob: bindOperation(startDataIngestionJobOperation()),
      /** Starts an inference scheduler. */
      startInferenceScheduler: bindOperation(
        startInferenceSchedulerOperation(),
      ),
      /** Starts a retraining scheduler. */
      startRetrainingScheduler: bindOperation(
        startRetrainingSchedulerOperation(),
      ),
      /** Stops an inference scheduler. */
      stopInferenceScheduler: bindOperation(stopInferenceSchedulerOperation()),
      /** Stops a retraining scheduler. */
      stopRetrainingScheduler: bindOperation(
        stopRetrainingSchedulerOperation(),
      ),
      /** Associates a given tag to a resource in your account. A tag is a key-value pair which can be added to an Amazon Lookout for Equipment resource as metadata. Tags can be used for organizing your resources as well as helping you to search and filter by tag. Multiple tags can be added to a resource, either when you create it, or later. Up to 50 tags can be associated with each resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a specific tag from a given resource. The tag is specified by its key. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Sets the active model version for a given machine learning model. */
      updateActiveModelVersion: bindOperation(
        updateActiveModelVersionOperation(),
      ),
      /** Updates an inference scheduler. Success means AWS accepted the request. */
      updateInferenceScheduler: bindOperation(
        updateInferenceSchedulerOperation(),
      ),
      /** Updates the label group. Success means AWS accepted the request. */
      updateLabelGroup: bindOperation(updateLabelGroupOperation()),
      /** Updates a model in the account. Success means AWS accepted the request. */
      updateModel: bindOperation(updateModelOperation()),
      /** Updates a retraining scheduler. Success means AWS accepted the request. */
      updateRetrainingScheduler: bindOperation(
        updateRetrainingSchedulerOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataIngestionJobsPages: bindOperationPages(
        listDataIngestionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetsPages: bindOperationPages(listDatasetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInferenceEventsPages: bindOperationPages(
        listInferenceEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInferenceExecutionsPages: bindOperationPages(
        listInferenceExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInferenceSchedulersPages: bindOperationPages(
        listInferenceSchedulersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLabelGroupsPages: bindOperationPages(
        listLabelGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLabelsPages: bindOperationPages(listLabelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelVersionsPages: bindOperationPages(
        listModelVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listModelsPages: bindOperationPages(listModelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRetrainingSchedulersPages: bindOperationPages(
        listRetrainingSchedulersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSensorStatisticsPages: bindOperationPages(
        listSensorStatisticsOperationDefinition,
      ),
    };
  },
);
