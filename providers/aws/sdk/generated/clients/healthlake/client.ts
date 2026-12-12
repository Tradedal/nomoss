import { readAwsEventStream } from "@nomoss/aws-sdk-core/event-stream";
import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsJsonEventPayload,
  awsJsonRpcEmptyOutput,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  asJson as HttpApiSchema_asJson,
  StreamUint8Array as HttpApiSchema_StreamUint8Array,
} from "effect/http-api/HttpApiSchema";
import {
  Literal as FxSchema_Literal,
  Struct as FxSchema_Struct,
  toTaggedUnion as FxSchema_toTaggedUnion,
  Union as FxSchema_Union,
} from "effect/Schema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateDataTransformationProfileRequest as Schemas_CreateDataTransformationProfileRequest,
  CreateDataTransformationProfileResponse as Schemas_CreateDataTransformationProfileResponse,
  CreateFHIRDatastoreRequest as Schemas_CreateFHIRDatastoreRequest,
  CreateFHIRDatastoreResponse as Schemas_CreateFHIRDatastoreResponse,
  DeleteDataTransformationProfileRequest as Schemas_DeleteDataTransformationProfileRequest,
  DeleteDataTransformationProfileResponse as Schemas_DeleteDataTransformationProfileResponse,
  DeleteFHIRDatastoreRequest as Schemas_DeleteFHIRDatastoreRequest,
  DeleteFHIRDatastoreResponse as Schemas_DeleteFHIRDatastoreResponse,
  DescribeDataTransformationJobRequest as Schemas_DescribeDataTransformationJobRequest,
  DescribeDataTransformationJobResponse as Schemas_DescribeDataTransformationJobResponse,
  DescribeFHIRDatastoreRequest as Schemas_DescribeFHIRDatastoreRequest,
  DescribeFHIRDatastoreResponse as Schemas_DescribeFHIRDatastoreResponse,
  DescribeFHIRExportJobRequest as Schemas_DescribeFHIRExportJobRequest,
  DescribeFHIRExportJobResponse as Schemas_DescribeFHIRExportJobResponse,
  DescribeFHIRImportJobRequest as Schemas_DescribeFHIRImportJobRequest,
  DescribeFHIRImportJobResponse as Schemas_DescribeFHIRImportJobResponse,
  EndOfOutputEvent as Schemas_EndOfOutputEvent,
  ErrorEvent as Schemas_ErrorEvent,
  FailedDependencyException as Schemas_FailedDependencyException,
  GetDataTransformationProfileRequest as Schemas_GetDataTransformationProfileRequest,
  GetDataTransformationProfileResponse as Schemas_GetDataTransformationProfileResponse,
  HeartbeatEvent as Schemas_HeartbeatEvent,
  InternalServerException as Schemas_InternalServerException,
  ListDataTransformationJobsRequest as Schemas_ListDataTransformationJobsRequest,
  ListDataTransformationJobsResponse as Schemas_ListDataTransformationJobsResponse,
  ListDataTransformationProfilesRequest as Schemas_ListDataTransformationProfilesRequest,
  ListDataTransformationProfilesResponse as Schemas_ListDataTransformationProfilesResponse,
  ListDataTransformationProfileVersionsRequest as Schemas_ListDataTransformationProfileVersionsRequest,
  ListDataTransformationProfileVersionsResponse as Schemas_ListDataTransformationProfileVersionsResponse,
  ListFHIRDatastoresRequest as Schemas_ListFHIRDatastoresRequest,
  ListFHIRDatastoresResponse as Schemas_ListFHIRDatastoresResponse,
  ListFHIRExportJobsRequest as Schemas_ListFHIRExportJobsRequest,
  ListFHIRExportJobsResponse as Schemas_ListFHIRExportJobsResponse,
  ListFHIRImportJobsRequest as Schemas_ListFHIRImportJobsRequest,
  ListFHIRImportJobsResponse as Schemas_ListFHIRImportJobsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ProgressEvent as Schemas_ProgressEvent,
  PublishDataTransformationProfileRequest as Schemas_PublishDataTransformationProfileRequest,
  PublishDataTransformationProfileResponse as Schemas_PublishDataTransformationProfileResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreFHIRDatastoreRequest as Schemas_RestoreFHIRDatastoreRequest,
  RestoreFHIRDatastoreResponse as Schemas_RestoreFHIRDatastoreResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDataTransformationJobRequest as Schemas_StartDataTransformationJobRequest,
  StartDataTransformationJobResponse as Schemas_StartDataTransformationJobResponse,
  StartFHIRExportJobRequest as Schemas_StartFHIRExportJobRequest,
  StartFHIRExportJobResponse as Schemas_StartFHIRExportJobResponse,
  StartFHIRImportJobRequest as Schemas_StartFHIRImportJobRequest,
  StartFHIRImportJobResponse as Schemas_StartFHIRImportJobResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TextMessageEvent as Schemas_TextMessageEvent,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDataTransformationProfileRequest as Schemas_UpdateDataTransformationProfileRequest,
  UpdateDataTransformationProfileResponse as Schemas_UpdateDataTransformationProfileResponse,
  UpdateFHIRDatastoreRequest as Schemas_UpdateFHIRDatastoreRequest,
  UpdateFHIRDatastoreResponse as Schemas_UpdateFHIRDatastoreResponse,
  UpdateProfileWithAgentRequest as Schemas_UpdateProfileWithAgentRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const healthLakeService: AwsServiceDefinition = {
  service: "com.amazonaws.healthlake#HealthLake",
  version: "2017-07-01",
  protocol: "awsJson1_0",
  signingName: "healthlake",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://healthlake.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://healthlake.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://healthlake.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://healthlake.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://healthlake.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://healthlake.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://healthlake-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://healthlake-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://healthlake-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://healthlake-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://healthlake-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://healthlake-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://healthlake.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://healthlake.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://healthlake.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://healthlake.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://healthlake.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://healthlake.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://healthlake-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://healthlake-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://healthlake-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://healthlake-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://healthlake-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://healthlake-fips.{region}.api.amazonwebservices.eu",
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

const healthLakeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const healthLakeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const healthLakeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const healthLakeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const healthLakeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const healthLakeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const healthLakeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const healthLakeErrorFailedDependencyException = {
  name: "FailedDependencyException",
  retryable: null,
  schema: Schemas_FailedDependencyException,
};

const createDataTransformationProfileOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "CreateDataTransformationProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.CreateDataTransformationProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateDataTransformationProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDataTransformationProfileRequest,
    output: Schemas_CreateDataTransformationProfileResponse,
    errors: [
      healthLakeErrorServiceQuotaExceededException,
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorConflictException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const createFHIRDatastoreOperation = () =>
  ({
    name: "CreateFHIRDatastore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.CreateFHIRDatastore",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateFHIRDatastoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateFHIRDatastoreRequest,
    output: Schemas_CreateFHIRDatastoreResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const deleteDataTransformationProfileOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "DeleteDataTransformationProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.DeleteDataTransformationProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDataTransformationProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDataTransformationProfileRequest,
    output: Schemas_DeleteDataTransformationProfileResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const deleteFHIRDatastoreOperation = () =>
  ({
    name: "DeleteFHIRDatastore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.DeleteFHIRDatastore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteFHIRDatastoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteFHIRDatastoreRequest,
    output: Schemas_DeleteFHIRDatastoreResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorConflictException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const describeDataTransformationJobOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "DescribeDataTransformationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.DescribeDataTransformationJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeDataTransformationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeDataTransformationJobRequest,
    output: Schemas_DescribeDataTransformationJobResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const describeFHIRDatastoreOperation = () =>
  ({
    name: "DescribeFHIRDatastore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.DescribeFHIRDatastore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFHIRDatastoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFHIRDatastoreRequest,
    output: Schemas_DescribeFHIRDatastoreResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const describeFHIRExportJobOperation = () =>
  ({
    name: "DescribeFHIRExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.DescribeFHIRExportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFHIRExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFHIRExportJobRequest,
    output: Schemas_DescribeFHIRExportJobResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const describeFHIRImportJobOperation = () =>
  ({
    name: "DescribeFHIRImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.DescribeFHIRImportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DescribeFHIRImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeFHIRImportJobRequest,
    output: Schemas_DescribeFHIRImportJobResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const getDataTransformationProfileOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "GetDataTransformationProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.GetDataTransformationProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDataTransformationProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDataTransformationProfileRequest,
    output: Schemas_GetDataTransformationProfileResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listDataTransformationJobsOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "ListDataTransformationJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListDataTransformationJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataTransformationJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDataTransformationJobsRequest,
    output: Schemas_ListDataTransformationJobsResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listDataTransformationProfileVersionsOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "ListDataTransformationProfileVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListDataTransformationProfileVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataTransformationProfileVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDataTransformationProfileVersionsRequest,
    output: Schemas_ListDataTransformationProfileVersionsResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listDataTransformationProfilesOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "ListDataTransformationProfiles",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListDataTransformationProfiles",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataTransformationProfilesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDataTransformationProfilesRequest,
    output: Schemas_ListDataTransformationProfilesResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listFHIRDatastoresOperation = () =>
  ({
    name: "ListFHIRDatastores",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListFHIRDatastores",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFHIRDatastoresRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFHIRDatastoresRequest,
    output: Schemas_ListFHIRDatastoresResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listFHIRExportJobsOperation = () =>
  ({
    name: "ListFHIRExportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListFHIRExportJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFHIRExportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFHIRExportJobsRequest,
    output: Schemas_ListFHIRExportJobsResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listFHIRImportJobsOperation = () =>
  ({
    name: "ListFHIRImportJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListFHIRImportJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFHIRImportJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListFHIRImportJobsRequest,
    output: Schemas_ListFHIRImportJobsResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.ListTagsForResource",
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
      healthLakeErrorValidationException,
      healthLakeErrorResourceNotFoundException,
    ],
  }) as const;

const publishDataTransformationProfileOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "PublishDataTransformationProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.PublishDataTransformationProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PublishDataTransformationProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PublishDataTransformationProfileRequest,
    output: Schemas_PublishDataTransformationProfileResponse,
    errors: [
      healthLakeErrorServiceQuotaExceededException,
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const restoreFHIRDatastoreOperation = () =>
  ({
    name: "RestoreFHIRDatastore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.RestoreFHIRDatastore",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_RestoreFHIRDatastoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RestoreFHIRDatastoreRequest,
    output: Schemas_RestoreFHIRDatastoreResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorConflictException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const startDataTransformationJobOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "StartDataTransformationJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.StartDataTransformationJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_StartDataTransformationJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartDataTransformationJobRequest,
    output: Schemas_StartDataTransformationJobResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const startFHIRExportJobOperation = () =>
  ({
    name: "StartFHIRExportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.StartFHIRExportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartFHIRExportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartFHIRExportJobRequest,
    output: Schemas_StartFHIRExportJobResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorFailedDependencyException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const startFHIRImportJobOperation = () =>
  ({
    name: "StartFHIRImportJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.StartFHIRImportJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_StartFHIRImportJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartFHIRImportJobRequest,
    output: Schemas_StartFHIRImportJobResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorFailedDependencyException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.TagResource",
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
      healthLakeErrorValidationException,
      healthLakeErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.UntagResource",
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
      healthLakeErrorValidationException,
      healthLakeErrorResourceNotFoundException,
    ],
  }) as const;

const updateDataTransformationProfileOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "UpdateDataTransformationProfile",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.UpdateDataTransformationProfile",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDataTransformationProfileRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDataTransformationProfileRequest,
    output: Schemas_UpdateDataTransformationProfileResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const updateFHIRDatastoreOperation = () =>
  ({
    name: "UpdateFHIRDatastore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.UpdateFHIRDatastore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateFHIRDatastoreRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateFHIRDatastoreRequest,
    output: Schemas_UpdateFHIRDatastoreResponse,
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorConflictException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

const updateProfileWithAgentOperation = () =>
  ({
    hostPrefix: "datatransformation.",
    name: "UpdateProfileWithAgent",
    httpVersion: "h2",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "HealthLake.UpdateProfileWithAgent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProfileWithAgentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProfileWithAgentRequest,
    output: HttpApiSchema_StreamUint8Array({
      contentType: "application/vnd.amazon.eventstream",
    }),
    errors: [
      healthLakeErrorValidationException,
      healthLakeErrorAccessDeniedException,
      healthLakeErrorResourceNotFoundException,
      healthLakeErrorThrottlingException,
      healthLakeErrorInternalServerException,
    ],
  }) as const;

/** Creates a data transformation profile in DRAFT state. Specify a built-in starter profile, an existing profile version, raw profile content, or a sample data file as the source. */
export const makeCreateDataTransformationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      createDataTransformationProfileOperation(),
    ),
  );

/** Create a FHIR-enabled data store. */
export const makeCreateFHIRDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(createFHIRDatastoreOperation()),
  );

/** Deletes a data transformation profile and all its versions, including the DRAFT and all published versions. */
export const makeDeleteDataTransformationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      deleteDataTransformationProfileOperation(),
    ),
  );

/** Delete a FHIR-enabled data store. */
export const makeDeleteFHIRDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(deleteFHIRDatastoreOperation()),
  );

/** Describes a data transformation job, including its current status, configuration, and progress information. */
export const makeDescribeDataTransformationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      describeDataTransformationJobOperation(),
    ),
  );

/** Get properties for a FHIR-enabled data store. */
export const makeDescribeFHIRDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(describeFHIRDatastoreOperation()),
  );

/** Get FHIR export job properties. */
export const makeDescribeFHIRExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(describeFHIRExportJobOperation()),
  );

/** Get the import job properties to learn more about the job or job progress. */
export const makeDescribeFHIRImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(describeFHIRImportJobOperation()),
  );

/** Retrieves a data transformation profile's metadata and profile content at a specific version. Specify version 0 to retrieve the DRAFT, a version number between 1 and 99 to retrieve a specific published version, or omit the version to retrieve the latest published version. */
export const makeGetDataTransformationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      getDataTransformationProfileOperation(),
    ),
  );

/** Lists data transformation jobs for your Amazon Web Services account. Results can be filtered by status, job name, and submit time window. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationJobsPages to read subsequent pages. */
export const makeListDataTransformationJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listDataTransformationJobsOperation()),
  );

/** Lists all versions of a specific data transformation profile (DRAFT and published), in reverse chronological order (newest first). Use GetDataTransformationProfile to retrieve profile content. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationProfileVersionsPages to read subsequent pages. */
export const makeListDataTransformationProfileVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      listDataTransformationProfileVersionsOperation(),
    ),
  );

/** Lists all data transformation profiles in your account, returning the latest version summary for each. Use GetDataTransformationProfile to retrieve profile content. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationProfilesPages to read subsequent pages. */
export const makeListDataTransformationProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      listDataTransformationProfilesOperation(),
    ),
  );

/** List all FHIR-enabled data stores in a user’s account, regardless of data store status. This call returns one page. Use listFHIRDatastoresPages to read subsequent pages. */
export const makeListFHIRDatastores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listFHIRDatastoresOperation()),
  );

/** Lists all FHIR export jobs associated with an account and their statuses. This call returns one page. Use listFHIRExportJobsPages to read subsequent pages. */
export const makeListFHIRExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listFHIRExportJobsOperation()),
  );

/** List all FHIR import jobs associated with an account and their statuses. This call returns one page. Use listFHIRImportJobsPages to read subsequent pages. */
export const makeListFHIRImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listFHIRImportJobsOperation()),
  );

/** Returns a list of all existing tags associated with a data store. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listTagsForResourceOperation()),
  );

/** Promotes the current DRAFT version of a data transformation profile to a new immutable published version. Also supports rollback by publishing from a previously published version. */
export const makePublishDataTransformationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      publishDataTransformationProfileOperation(),
    ),
  );

/** Restore a backup-enabled data store to a point in time. Creates a new data store from the backup. */
export const makeRestoreFHIRDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(restoreFHIRDatastoreOperation()),
  );

/** Starts an asynchronous data transformation job that converts source files from Amazon Simple Storage Service (Amazon S3) and writes the output to Amazon S3 or HealthLake. */
export const makeStartDataTransformationJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(startDataTransformationJobOperation()),
  );

/** Start a FHIR export job. */
export const makeStartFHIRExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(startFHIRExportJobOperation()),
  );

/** Start importing bulk FHIR data into an ACTIVE data store. The import job imports FHIR data found in the InputDataConfig object and stores processing results in the JobOutputDataConfig object. */
export const makeStartFHIRImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(startFHIRImportJobOperation()),
  );

/** Add a user-specifed key and value tag to a data store. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(tagResourceOperation()),
  );

/** Remove a user-specifed key and value tag from a data store. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(untagResourceOperation()),
  );

/** Updates the DRAFT version (version 0) of a data transformation profile with new profile content. The update replaces all existing DRAFT content. */
export const makeUpdateDataTransformationProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      updateDataTransformationProfileOperation(),
    ),
  );

/** Update the properties of a FHIR-enabled data store. */
export const makeUpdateFHIRDatastore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(updateFHIRDatastoreOperation()),
  );

/** Updates a data transformation profile using chat-based interaction with an agent. Supports multi-turn conversations for iteratively customizing profiles. Reading the stream starts the request. Stop reading to release the response. */
export const makeUpdateProfileWithAgent = () =>
  FxEffect_map(AwsClient, (aws) =>
    aws.bindEventStreamOperation(healthLakeService)(
      updateProfileWithAgentOperation(),
      FxSchema_Union([
        FxSchema_Struct({
          eventType: FxSchema_Literal("EndOfOutputEvent"),
          payload: awsJsonEventPayload(Schemas_EndOfOutputEvent),
        }),
        FxSchema_Struct({
          eventType: FxSchema_Literal("ErrorEvent"),
          payload: awsJsonEventPayload(Schemas_ErrorEvent),
        }),
        FxSchema_Struct({
          eventType: FxSchema_Literal("HeartbeatEvent"),
          payload: awsJsonEventPayload(Schemas_HeartbeatEvent),
        }),
        FxSchema_Struct({
          eventType: FxSchema_Literal("ProgressEvent"),
          payload: awsJsonEventPayload(Schemas_ProgressEvent),
        }),
        FxSchema_Struct({
          eventType: FxSchema_Literal("TextMessageEvent"),
          payload: awsJsonEventPayload(Schemas_TextMessageEvent),
        }),
      ]).pipe(FxSchema_toTaggedUnion("eventType")),
      readAwsEventStream,
    ),
  );

/** The makeHealthLakeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeHealthLakeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(healthLakeService);
    const bindEventStreamOperation =
      aws.bindEventStreamOperation(healthLakeService);
    const bindOperationPages = aws.bindOperationPages(healthLakeService);
    const listDataTransformationJobsOperationDefinition =
      listDataTransformationJobsOperation();
    const listDataTransformationProfileVersionsOperationDefinition =
      listDataTransformationProfileVersionsOperation();
    const listDataTransformationProfilesOperationDefinition =
      listDataTransformationProfilesOperation();
    const listFHIRDatastoresOperationDefinition = listFHIRDatastoresOperation();
    const listFHIRExportJobsOperationDefinition = listFHIRExportJobsOperation();
    const listFHIRImportJobsOperationDefinition = listFHIRImportJobsOperation();
    return {
      /** Creates a data transformation profile in DRAFT state. Specify a built-in starter profile, an existing profile version, raw profile content, or a sample data file as the source. */
      createDataTransformationProfile: bindOperation(
        createDataTransformationProfileOperation(),
      ),
      /** Create a FHIR-enabled data store. */
      createFHIRDatastore: bindOperation(createFHIRDatastoreOperation()),
      /** Deletes a data transformation profile and all its versions, including the DRAFT and all published versions. */
      deleteDataTransformationProfile: bindOperation(
        deleteDataTransformationProfileOperation(),
      ),
      /** Delete a FHIR-enabled data store. */
      deleteFHIRDatastore: bindOperation(deleteFHIRDatastoreOperation()),
      /** Describes a data transformation job, including its current status, configuration, and progress information. */
      describeDataTransformationJob: bindOperation(
        describeDataTransformationJobOperation(),
      ),
      /** Get properties for a FHIR-enabled data store. */
      describeFHIRDatastore: bindOperation(describeFHIRDatastoreOperation()),
      /** Get FHIR export job properties. */
      describeFHIRExportJob: bindOperation(describeFHIRExportJobOperation()),
      /** Get the import job properties to learn more about the job or job progress. */
      describeFHIRImportJob: bindOperation(describeFHIRImportJobOperation()),
      /** Retrieves a data transformation profile's metadata and profile content at a specific version. Specify version 0 to retrieve the DRAFT, a version number between 1 and 99 to retrieve a specific published version, or omit the version to retrieve the latest published version. */
      getDataTransformationProfile: bindOperation(
        getDataTransformationProfileOperation(),
      ),
      /** Lists data transformation jobs for your Amazon Web Services account. Results can be filtered by status, job name, and submit time window. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationJobsPages to read subsequent pages. */
      listDataTransformationJobs: bindOperation(
        listDataTransformationJobsOperationDefinition,
      ),
      /** Lists all versions of a specific data transformation profile (DRAFT and published), in reverse chronological order (newest first). Use GetDataTransformationProfile to retrieve profile content. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationProfileVersionsPages to read subsequent pages. */
      listDataTransformationProfileVersions: bindOperation(
        listDataTransformationProfileVersionsOperationDefinition,
      ),
      /** Lists all data transformation profiles in your account, returning the latest version summary for each. Use GetDataTransformationProfile to retrieve profile content. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationProfilesPages to read subsequent pages. */
      listDataTransformationProfiles: bindOperation(
        listDataTransformationProfilesOperationDefinition,
      ),
      /** List all FHIR-enabled data stores in a user’s account, regardless of data store status. This call returns one page. Use listFHIRDatastoresPages to read subsequent pages. */
      listFHIRDatastores: bindOperation(listFHIRDatastoresOperationDefinition),
      /** Lists all FHIR export jobs associated with an account and their statuses. This call returns one page. Use listFHIRExportJobsPages to read subsequent pages. */
      listFHIRExportJobs: bindOperation(listFHIRExportJobsOperationDefinition),
      /** List all FHIR import jobs associated with an account and their statuses. This call returns one page. Use listFHIRImportJobsPages to read subsequent pages. */
      listFHIRImportJobs: bindOperation(listFHIRImportJobsOperationDefinition),
      /** Returns a list of all existing tags associated with a data store. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Promotes the current DRAFT version of a data transformation profile to a new immutable published version. Also supports rollback by publishing from a previously published version. */
      publishDataTransformationProfile: bindOperation(
        publishDataTransformationProfileOperation(),
      ),
      /** Restore a backup-enabled data store to a point in time. Creates a new data store from the backup. */
      restoreFHIRDatastore: bindOperation(restoreFHIRDatastoreOperation()),
      /** Starts an asynchronous data transformation job that converts source files from Amazon Simple Storage Service (Amazon S3) and writes the output to Amazon S3 or HealthLake. */
      startDataTransformationJob: bindOperation(
        startDataTransformationJobOperation(),
      ),
      /** Start a FHIR export job. */
      startFHIRExportJob: bindOperation(startFHIRExportJobOperation()),
      /** Start importing bulk FHIR data into an ACTIVE data store. The import job imports FHIR data found in the InputDataConfig object and stores processing results in the JobOutputDataConfig object. */
      startFHIRImportJob: bindOperation(startFHIRImportJobOperation()),
      /** Add a user-specifed key and value tag to a data store. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove a user-specifed key and value tag from a data store. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the DRAFT version (version 0) of a data transformation profile with new profile content. The update replaces all existing DRAFT content. */
      updateDataTransformationProfile: bindOperation(
        updateDataTransformationProfileOperation(),
      ),
      /** Update the properties of a FHIR-enabled data store. */
      updateFHIRDatastore: bindOperation(updateFHIRDatastoreOperation()),
      /** Updates a data transformation profile using chat-based interaction with an agent. Supports multi-turn conversations for iteratively customizing profiles. Reading the stream starts the request. Stop reading to release the response. */
      updateProfileWithAgent: bindEventStreamOperation(
        updateProfileWithAgentOperation(),
        FxSchema_Union([
          FxSchema_Struct({
            eventType: FxSchema_Literal("EndOfOutputEvent"),
            payload: awsJsonEventPayload(Schemas_EndOfOutputEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ErrorEvent"),
            payload: awsJsonEventPayload(Schemas_ErrorEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("HeartbeatEvent"),
            payload: awsJsonEventPayload(Schemas_HeartbeatEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("ProgressEvent"),
            payload: awsJsonEventPayload(Schemas_ProgressEvent),
          }),
          FxSchema_Struct({
            eventType: FxSchema_Literal("TextMessageEvent"),
            payload: awsJsonEventPayload(Schemas_TextMessageEvent),
          }),
        ]).pipe(FxSchema_toTaggedUnion("eventType")),
        readAwsEventStream,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataTransformationJobsPages: bindOperationPages(
        listDataTransformationJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataTransformationProfileVersionsPages: bindOperationPages(
        listDataTransformationProfileVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataTransformationProfilesPages: bindOperationPages(
        listDataTransformationProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFHIRDatastoresPages: bindOperationPages(
        listFHIRDatastoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFHIRExportJobsPages: bindOperationPages(
        listFHIRExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFHIRImportJobsPages: bindOperationPages(
        listFHIRImportJobsOperationDefinition,
      ),
    };
  },
);
