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
import { map } from "effect/Effect";
import { asJson, StreamUint8Array } from "effect/http-api/HttpApiSchema";
import { Literal, Struct, toTaggedUnion, Union } from "effect/Schema";
import {
  AccessDeniedException,
  ConflictException,
  CreateDataTransformationProfileRequest,
  CreateDataTransformationProfileResponse,
  CreateFHIRDatastoreRequest,
  CreateFHIRDatastoreResponse,
  DeleteDataTransformationProfileRequest,
  DeleteDataTransformationProfileResponse,
  DeleteFHIRDatastoreRequest,
  DeleteFHIRDatastoreResponse,
  DescribeDataTransformationJobRequest,
  DescribeDataTransformationJobResponse,
  DescribeFHIRDatastoreRequest,
  DescribeFHIRDatastoreResponse,
  DescribeFHIRExportJobRequest,
  DescribeFHIRExportJobResponse,
  DescribeFHIRImportJobRequest,
  DescribeFHIRImportJobResponse,
  EndOfOutputEvent,
  FailedDependencyException,
  GetDataTransformationProfileRequest,
  GetDataTransformationProfileResponse,
  HeartbeatEvent,
  InternalServerException,
  ListDataTransformationJobsRequest,
  ListDataTransformationJobsResponse,
  ListDataTransformationProfilesRequest,
  ListDataTransformationProfilesResponse,
  ListDataTransformationProfileVersionsRequest,
  ListDataTransformationProfileVersionsResponse,
  ListFHIRDatastoresRequest,
  ListFHIRDatastoresResponse,
  ListFHIRExportJobsRequest,
  ListFHIRExportJobsResponse,
  ListFHIRImportJobsRequest,
  ListFHIRImportJobsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PublishDataTransformationProfileRequest,
  PublishDataTransformationProfileResponse,
  ResourceNotFoundException,
  RestoreFHIRDatastoreRequest,
  RestoreFHIRDatastoreResponse,
  ErrorEvent as Schemas_ErrorEvent,
  ProgressEvent as Schemas_ProgressEvent,
  ServiceQuotaExceededException,
  StartDataTransformationJobRequest,
  StartDataTransformationJobResponse,
  StartFHIRExportJobRequest,
  StartFHIRExportJobResponse,
  StartFHIRImportJobRequest,
  StartFHIRImportJobResponse,
  TagResourceRequest,
  TextMessageEvent,
  ThrottlingException,
  UntagResourceRequest,
  UpdateDataTransformationProfileRequest,
  UpdateDataTransformationProfileResponse,
  UpdateFHIRDatastoreRequest,
  UpdateFHIRDatastoreResponse,
  UpdateProfileWithAgentRequest,
  ValidationException,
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
  schema: ServiceQuotaExceededException,
};

const healthLakeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const healthLakeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const healthLakeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const healthLakeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const healthLakeErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const healthLakeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const healthLakeErrorFailedDependencyException = {
  name: "FailedDependencyException",
  retryable: null,
  schema: FailedDependencyException,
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
      payload: CreateDataTransformationProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateDataTransformationProfileRequest,
    output: CreateDataTransformationProfileResponse,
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
      payload: CreateFHIRDatastoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateFHIRDatastoreRequest,
    output: CreateFHIRDatastoreResponse,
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
      payload: DeleteDataTransformationProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteDataTransformationProfileRequest,
    output: DeleteDataTransformationProfileResponse,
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
      payload: DeleteFHIRDatastoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteFHIRDatastoreRequest,
    output: DeleteFHIRDatastoreResponse,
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
      payload: DescribeDataTransformationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeDataTransformationJobRequest,
    output: DescribeDataTransformationJobResponse,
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
      payload: DescribeFHIRDatastoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFHIRDatastoreRequest,
    output: DescribeFHIRDatastoreResponse,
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
      payload: DescribeFHIRExportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFHIRExportJobRequest,
    output: DescribeFHIRExportJobResponse,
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
      payload: DescribeFHIRImportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeFHIRImportJobRequest,
    output: DescribeFHIRImportJobResponse,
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
      payload: GetDataTransformationProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetDataTransformationProfileRequest,
    output: GetDataTransformationProfileResponse,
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
      payload: ListDataTransformationJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDataTransformationJobsRequest,
    output: ListDataTransformationJobsResponse,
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
      payload: ListDataTransformationProfileVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDataTransformationProfileVersionsRequest,
    output: ListDataTransformationProfileVersionsResponse,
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
      payload: ListDataTransformationProfilesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListDataTransformationProfilesRequest,
    output: ListDataTransformationProfilesResponse,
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
      payload: ListFHIRDatastoresRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFHIRDatastoresRequest,
    output: ListFHIRDatastoresResponse,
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
      payload: ListFHIRExportJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFHIRExportJobsRequest,
    output: ListFHIRExportJobsResponse,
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
      payload: ListFHIRImportJobsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListFHIRImportJobsRequest,
    output: ListFHIRImportJobsResponse,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: PublishDataTransformationProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PublishDataTransformationProfileRequest,
    output: PublishDataTransformationProfileResponse,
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
      payload: RestoreFHIRDatastoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RestoreFHIRDatastoreRequest,
    output: RestoreFHIRDatastoreResponse,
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
      payload: StartDataTransformationJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartDataTransformationJobRequest,
    output: StartDataTransformationJobResponse,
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
      payload: StartFHIRExportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartFHIRExportJobRequest,
    output: StartFHIRExportJobResponse,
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
      payload: StartFHIRImportJobRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartFHIRImportJobRequest,
    output: StartFHIRImportJobResponse,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateDataTransformationProfileRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateDataTransformationProfileRequest,
    output: UpdateDataTransformationProfileResponse,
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
      payload: UpdateFHIRDatastoreRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateFHIRDatastoreRequest,
    output: UpdateFHIRDatastoreResponse,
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
      payload: UpdateProfileWithAgentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateProfileWithAgentRequest,
    output: StreamUint8Array({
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      createDataTransformationProfileOperation(),
    ),
  );

/** Create a FHIR-enabled data store. */
export const makeCreateFHIRDatastore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(createFHIRDatastoreOperation()),
  );

/** Deletes a data transformation profile and all its versions, including the DRAFT and all published versions. */
export const makeDeleteDataTransformationProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      deleteDataTransformationProfileOperation(),
    ),
  );

/** Delete a FHIR-enabled data store. */
export const makeDeleteFHIRDatastore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(deleteFHIRDatastoreOperation()),
  );

/** Describes a data transformation job, including its current status, configuration, and progress information. */
export const makeDescribeDataTransformationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      describeDataTransformationJobOperation(),
    ),
  );

/** Get properties for a FHIR-enabled data store. */
export const makeDescribeFHIRDatastore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(describeFHIRDatastoreOperation()),
  );

/** Get FHIR export job properties. */
export const makeDescribeFHIRExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(describeFHIRExportJobOperation()),
  );

/** Get the import job properties to learn more about the job or job progress. */
export const makeDescribeFHIRImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(describeFHIRImportJobOperation()),
  );

/** Retrieves a data transformation profile's metadata and profile content at a specific version. Specify version 0 to retrieve the DRAFT, a version number between 1 and 99 to retrieve a specific published version, or omit the version to retrieve the latest published version. */
export const makeGetDataTransformationProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      getDataTransformationProfileOperation(),
    ),
  );

/** Lists data transformation jobs for your Amazon Web Services account. Results can be filtered by status, job name, and submit time window. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationJobsPages to read subsequent pages. */
export const makeListDataTransformationJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listDataTransformationJobsOperation()),
  );

/** Lists all versions of a specific data transformation profile (DRAFT and published), in reverse chronological order (newest first). Use GetDataTransformationProfile to retrieve profile content. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationProfileVersionsPages to read subsequent pages. */
export const makeListDataTransformationProfileVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      listDataTransformationProfileVersionsOperation(),
    ),
  );

/** Lists all data transformation profiles in your account, returning the latest version summary for each. Use GetDataTransformationProfile to retrieve profile content. Results are paginated. Use the NextToken parameter to retrieve additional results. This call returns one page. Use listDataTransformationProfilesPages to read subsequent pages. */
export const makeListDataTransformationProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      listDataTransformationProfilesOperation(),
    ),
  );

/** List all FHIR-enabled data stores in a user’s account, regardless of data store status. This call returns one page. Use listFHIRDatastoresPages to read subsequent pages. */
export const makeListFHIRDatastores = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listFHIRDatastoresOperation()),
  );

/** Lists all FHIR export jobs associated with an account and their statuses. This call returns one page. Use listFHIRExportJobsPages to read subsequent pages. */
export const makeListFHIRExportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listFHIRExportJobsOperation()),
  );

/** List all FHIR import jobs associated with an account and their statuses. This call returns one page. Use listFHIRImportJobsPages to read subsequent pages. */
export const makeListFHIRImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listFHIRImportJobsOperation()),
  );

/** Returns a list of all existing tags associated with a data store. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(listTagsForResourceOperation()),
  );

/** Promotes the current DRAFT version of a data transformation profile to a new immutable published version. Also supports rollback by publishing from a previously published version. */
export const makePublishDataTransformationProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      publishDataTransformationProfileOperation(),
    ),
  );

/** Restore a backup-enabled data store to a point in time. Creates a new data store from the backup. This operation is in preview and is available only to allowlisted accounts. */
export const makeRestoreFHIRDatastore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(restoreFHIRDatastoreOperation()),
  );

/** Starts an asynchronous data transformation job that converts source files from Amazon Simple Storage Service (Amazon S3) and writes the output to Amazon S3 or HealthLake. */
export const makeStartDataTransformationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(startDataTransformationJobOperation()),
  );

/** Start a FHIR export job. */
export const makeStartFHIRExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(startFHIRExportJobOperation()),
  );

/** Start importing bulk FHIR data into an ACTIVE data store. The import job imports FHIR data found in the InputDataConfig object and stores processing results in the JobOutputDataConfig object. */
export const makeStartFHIRImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(startFHIRImportJobOperation()),
  );

/** Add a user-specifed key and value tag to a data store. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(tagResourceOperation()),
  );

/** Remove a user-specifed key and value tag from a data store. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(untagResourceOperation()),
  );

/** Updates the DRAFT version (version 0) of a data transformation profile with new profile content. The update replaces all existing DRAFT content. */
export const makeUpdateDataTransformationProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(
      updateDataTransformationProfileOperation(),
    ),
  );

/** Update the properties of a FHIR-enabled data store. */
export const makeUpdateFHIRDatastore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(healthLakeService)(updateFHIRDatastoreOperation()),
  );

/** Updates a data transformation profile using chat-based interaction with an agent. Supports multi-turn conversations for iteratively customizing profiles. Reading the stream starts the request. Stop reading to release the response. */
export const makeUpdateProfileWithAgent = () =>
  map(AwsClient, (aws) =>
    aws.bindEventStreamOperation(healthLakeService)(
      updateProfileWithAgentOperation(),
      Union([
        Struct({
          eventType: Literal("EndOfOutputEvent"),
          payload: awsJsonEventPayload(EndOfOutputEvent),
        }),
        Struct({
          eventType: Literal("ErrorEvent"),
          payload: awsJsonEventPayload(Schemas_ErrorEvent),
        }),
        Struct({
          eventType: Literal("HeartbeatEvent"),
          payload: awsJsonEventPayload(HeartbeatEvent),
        }),
        Struct({
          eventType: Literal("ProgressEvent"),
          payload: awsJsonEventPayload(Schemas_ProgressEvent),
        }),
        Struct({
          eventType: Literal("TextMessageEvent"),
          payload: awsJsonEventPayload(TextMessageEvent),
        }),
      ]).pipe(toTaggedUnion("eventType")),
      readAwsEventStream,
    ),
  );

/** The makeHealthLakeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeHealthLakeClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
    /** Restore a backup-enabled data store to a point in time. Creates a new data store from the backup. This operation is in preview and is available only to allowlisted accounts. */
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
      Union([
        Struct({
          eventType: Literal("EndOfOutputEvent"),
          payload: awsJsonEventPayload(EndOfOutputEvent),
        }),
        Struct({
          eventType: Literal("ErrorEvent"),
          payload: awsJsonEventPayload(Schemas_ErrorEvent),
        }),
        Struct({
          eventType: Literal("HeartbeatEvent"),
          payload: awsJsonEventPayload(HeartbeatEvent),
        }),
        Struct({
          eventType: Literal("ProgressEvent"),
          payload: awsJsonEventPayload(Schemas_ProgressEvent),
        }),
        Struct({
          eventType: Literal("TextMessageEvent"),
          payload: awsJsonEventPayload(TextMessageEvent),
        }),
      ]).pipe(toTaggedUnion("eventType")),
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
});
