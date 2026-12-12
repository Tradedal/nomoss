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
  AssociateFacesRequest as Schemas_AssociateFacesRequest,
  AssociateFacesResponse as Schemas_AssociateFacesResponse,
  CompareFacesRequest as Schemas_CompareFacesRequest,
  CompareFacesResponse as Schemas_CompareFacesResponse,
  ConflictException as Schemas_ConflictException,
  CopyProjectVersionRequest as Schemas_CopyProjectVersionRequest,
  CopyProjectVersionResponse as Schemas_CopyProjectVersionResponse,
  CreateCollectionRequest as Schemas_CreateCollectionRequest,
  CreateCollectionResponse as Schemas_CreateCollectionResponse,
  CreateDatasetRequest as Schemas_CreateDatasetRequest,
  CreateDatasetResponse as Schemas_CreateDatasetResponse,
  CreateFaceLivenessSessionRequest as Schemas_CreateFaceLivenessSessionRequest,
  CreateFaceLivenessSessionResponse as Schemas_CreateFaceLivenessSessionResponse,
  CreateProjectRequest as Schemas_CreateProjectRequest,
  CreateProjectResponse as Schemas_CreateProjectResponse,
  CreateProjectVersionRequest as Schemas_CreateProjectVersionRequest,
  CreateProjectVersionResponse as Schemas_CreateProjectVersionResponse,
  CreateStreamProcessorRequest as Schemas_CreateStreamProcessorRequest,
  CreateStreamProcessorResponse as Schemas_CreateStreamProcessorResponse,
  CreateUserRequest as Schemas_CreateUserRequest,
  DeleteCollectionRequest as Schemas_DeleteCollectionRequest,
  DeleteCollectionResponse as Schemas_DeleteCollectionResponse,
  DeleteDatasetRequest as Schemas_DeleteDatasetRequest,
  DeleteFacesRequest as Schemas_DeleteFacesRequest,
  DeleteFacesResponse as Schemas_DeleteFacesResponse,
  DeleteProjectPolicyRequest as Schemas_DeleteProjectPolicyRequest,
  DeleteProjectRequest as Schemas_DeleteProjectRequest,
  DeleteProjectResponse as Schemas_DeleteProjectResponse,
  DeleteProjectVersionRequest as Schemas_DeleteProjectVersionRequest,
  DeleteProjectVersionResponse as Schemas_DeleteProjectVersionResponse,
  DeleteStreamProcessorRequest as Schemas_DeleteStreamProcessorRequest,
  DeleteUserRequest as Schemas_DeleteUserRequest,
  DescribeCollectionRequest as Schemas_DescribeCollectionRequest,
  DescribeCollectionResponse as Schemas_DescribeCollectionResponse,
  DescribeDatasetRequest as Schemas_DescribeDatasetRequest,
  DescribeDatasetResponse as Schemas_DescribeDatasetResponse,
  DescribeProjectsRequest as Schemas_DescribeProjectsRequest,
  DescribeProjectsResponse as Schemas_DescribeProjectsResponse,
  DescribeProjectVersionsRequest as Schemas_DescribeProjectVersionsRequest,
  DescribeProjectVersionsResponse as Schemas_DescribeProjectVersionsResponse,
  DescribeStreamProcessorRequest as Schemas_DescribeStreamProcessorRequest,
  DescribeStreamProcessorResponse as Schemas_DescribeStreamProcessorResponse,
  DetectCustomLabelsRequest as Schemas_DetectCustomLabelsRequest,
  DetectCustomLabelsResponse as Schemas_DetectCustomLabelsResponse,
  DetectFacesRequest as Schemas_DetectFacesRequest,
  DetectFacesResponse as Schemas_DetectFacesResponse,
  DetectLabelsRequest as Schemas_DetectLabelsRequest,
  DetectLabelsResponse as Schemas_DetectLabelsResponse,
  DetectModerationLabelsRequest as Schemas_DetectModerationLabelsRequest,
  DetectModerationLabelsResponse as Schemas_DetectModerationLabelsResponse,
  DetectProtectiveEquipmentRequest as Schemas_DetectProtectiveEquipmentRequest,
  DetectProtectiveEquipmentResponse as Schemas_DetectProtectiveEquipmentResponse,
  DetectTextRequest as Schemas_DetectTextRequest,
  DetectTextResponse as Schemas_DetectTextResponse,
  DisassociateFacesRequest as Schemas_DisassociateFacesRequest,
  DisassociateFacesResponse as Schemas_DisassociateFacesResponse,
  DistributeDatasetEntriesRequest as Schemas_DistributeDatasetEntriesRequest,
  GetCelebrityInfoRequest as Schemas_GetCelebrityInfoRequest,
  GetCelebrityInfoResponse as Schemas_GetCelebrityInfoResponse,
  GetCelebrityRecognitionRequest as Schemas_GetCelebrityRecognitionRequest,
  GetCelebrityRecognitionResponse as Schemas_GetCelebrityRecognitionResponse,
  GetContentModerationRequest as Schemas_GetContentModerationRequest,
  GetContentModerationResponse as Schemas_GetContentModerationResponse,
  GetFaceDetectionRequest as Schemas_GetFaceDetectionRequest,
  GetFaceDetectionResponse as Schemas_GetFaceDetectionResponse,
  GetFaceLivenessSessionResultsRequest as Schemas_GetFaceLivenessSessionResultsRequest,
  GetFaceLivenessSessionResultsResponse as Schemas_GetFaceLivenessSessionResultsResponse,
  GetFaceSearchRequest as Schemas_GetFaceSearchRequest,
  GetFaceSearchResponse as Schemas_GetFaceSearchResponse,
  GetLabelDetectionRequest as Schemas_GetLabelDetectionRequest,
  GetLabelDetectionResponse as Schemas_GetLabelDetectionResponse,
  GetMediaAnalysisJobRequest as Schemas_GetMediaAnalysisJobRequest,
  GetMediaAnalysisJobResponse as Schemas_GetMediaAnalysisJobResponse,
  GetPersonTrackingRequest as Schemas_GetPersonTrackingRequest,
  GetPersonTrackingResponse as Schemas_GetPersonTrackingResponse,
  GetSegmentDetectionRequest as Schemas_GetSegmentDetectionRequest,
  GetSegmentDetectionResponse as Schemas_GetSegmentDetectionResponse,
  GetTextDetectionRequest as Schemas_GetTextDetectionRequest,
  GetTextDetectionResponse as Schemas_GetTextDetectionResponse,
  HumanLoopQuotaExceededException as Schemas_HumanLoopQuotaExceededException,
  IdempotentParameterMismatchException as Schemas_IdempotentParameterMismatchException,
  ImageTooLargeException as Schemas_ImageTooLargeException,
  IndexFacesRequest as Schemas_IndexFacesRequest,
  IndexFacesResponse as Schemas_IndexFacesResponse,
  InternalServerError as Schemas_InternalServerError,
  InvalidImageFormatException as Schemas_InvalidImageFormatException,
  InvalidManifestException as Schemas_InvalidManifestException,
  InvalidPaginationTokenException as Schemas_InvalidPaginationTokenException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidPolicyRevisionIdException as Schemas_InvalidPolicyRevisionIdException,
  InvalidS3ObjectException as Schemas_InvalidS3ObjectException,
  LimitExceededException as Schemas_LimitExceededException,
  ListCollectionsRequest as Schemas_ListCollectionsRequest,
  ListCollectionsResponse as Schemas_ListCollectionsResponse,
  ListDatasetEntriesRequest as Schemas_ListDatasetEntriesRequest,
  ListDatasetEntriesResponse as Schemas_ListDatasetEntriesResponse,
  ListDatasetLabelsRequest as Schemas_ListDatasetLabelsRequest,
  ListDatasetLabelsResponse as Schemas_ListDatasetLabelsResponse,
  ListFacesRequest as Schemas_ListFacesRequest,
  ListFacesResponse as Schemas_ListFacesResponse,
  ListMediaAnalysisJobsRequest as Schemas_ListMediaAnalysisJobsRequest,
  ListMediaAnalysisJobsResponse as Schemas_ListMediaAnalysisJobsResponse,
  ListProjectPoliciesRequest as Schemas_ListProjectPoliciesRequest,
  ListProjectPoliciesResponse as Schemas_ListProjectPoliciesResponse,
  ListStreamProcessorsRequest as Schemas_ListStreamProcessorsRequest,
  ListStreamProcessorsResponse as Schemas_ListStreamProcessorsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListUsersRequest as Schemas_ListUsersRequest,
  ListUsersResponse as Schemas_ListUsersResponse,
  MalformedPolicyDocumentException as Schemas_MalformedPolicyDocumentException,
  ProvisionedThroughputExceededException as Schemas_ProvisionedThroughputExceededException,
  PutProjectPolicyRequest as Schemas_PutProjectPolicyRequest,
  PutProjectPolicyResponse as Schemas_PutProjectPolicyResponse,
  RecognizeCelebritiesRequest as Schemas_RecognizeCelebritiesRequest,
  RecognizeCelebritiesResponse as Schemas_RecognizeCelebritiesResponse,
  ResourceAlreadyExistsException as Schemas_ResourceAlreadyExistsException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceNotReadyException as Schemas_ResourceNotReadyException,
  SearchFacesByImageRequest as Schemas_SearchFacesByImageRequest,
  SearchFacesByImageResponse as Schemas_SearchFacesByImageResponse,
  SearchFacesRequest as Schemas_SearchFacesRequest,
  SearchFacesResponse as Schemas_SearchFacesResponse,
  SearchUsersByImageRequest as Schemas_SearchUsersByImageRequest,
  SearchUsersByImageResponse as Schemas_SearchUsersByImageResponse,
  SearchUsersRequest as Schemas_SearchUsersRequest,
  SearchUsersResponse as Schemas_SearchUsersResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SessionNotFoundException as Schemas_SessionNotFoundException,
  StartCelebrityRecognitionRequest as Schemas_StartCelebrityRecognitionRequest,
  StartCelebrityRecognitionResponse as Schemas_StartCelebrityRecognitionResponse,
  StartContentModerationRequest as Schemas_StartContentModerationRequest,
  StartContentModerationResponse as Schemas_StartContentModerationResponse,
  StartFaceDetectionRequest as Schemas_StartFaceDetectionRequest,
  StartFaceDetectionResponse as Schemas_StartFaceDetectionResponse,
  StartFaceSearchRequest as Schemas_StartFaceSearchRequest,
  StartFaceSearchResponse as Schemas_StartFaceSearchResponse,
  StartLabelDetectionRequest as Schemas_StartLabelDetectionRequest,
  StartLabelDetectionResponse as Schemas_StartLabelDetectionResponse,
  StartMediaAnalysisJobRequest as Schemas_StartMediaAnalysisJobRequest,
  StartMediaAnalysisJobResponse as Schemas_StartMediaAnalysisJobResponse,
  StartPersonTrackingRequest as Schemas_StartPersonTrackingRequest,
  StartPersonTrackingResponse as Schemas_StartPersonTrackingResponse,
  StartProjectVersionRequest as Schemas_StartProjectVersionRequest,
  StartProjectVersionResponse as Schemas_StartProjectVersionResponse,
  StartSegmentDetectionRequest as Schemas_StartSegmentDetectionRequest,
  StartSegmentDetectionResponse as Schemas_StartSegmentDetectionResponse,
  StartStreamProcessorRequest as Schemas_StartStreamProcessorRequest,
  StartStreamProcessorResponse as Schemas_StartStreamProcessorResponse,
  StartTextDetectionRequest as Schemas_StartTextDetectionRequest,
  StartTextDetectionResponse as Schemas_StartTextDetectionResponse,
  StopProjectVersionRequest as Schemas_StopProjectVersionRequest,
  StopProjectVersionResponse as Schemas_StopProjectVersionResponse,
  StopStreamProcessorRequest as Schemas_StopStreamProcessorRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDatasetEntriesRequest as Schemas_UpdateDatasetEntriesRequest,
  UpdateStreamProcessorRequest as Schemas_UpdateStreamProcessorRequest,
  VideoTooLargeException as Schemas_VideoTooLargeException,
} from "./schemas.js";

export const rekognitionService: AwsServiceDefinition = {
  service: "com.amazonaws.rekognition#RekognitionService",
  version: "2016-06-27",
  protocol: "awsJson1_1",
  signingName: "rekognition",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rekognition.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rekognition.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rekognition.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rekognition.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rekognition.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rekognition.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rekognition-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://rekognition-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rekognition-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rekognition-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rekognition-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rekognition-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rekognition.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rekognition.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rekognition.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rekognition.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rekognition.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rekognition.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://rekognition-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://rekognition-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://rekognition-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://rekognition-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://rekognition-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://rekognition-fips.{region}.api.amazonwebservices.eu",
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

const rekognitionErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const rekognitionErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const rekognitionErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: Schemas_IdempotentParameterMismatchException,
};

const rekognitionErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const rekognitionErrorProvisionedThroughputExceededException = {
  name: "ProvisionedThroughputExceededException",
  retryable: null,
  schema: Schemas_ProvisionedThroughputExceededException,
};

const rekognitionErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const rekognitionErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const rekognitionErrorInternalServerError = {
  name: "InternalServerError",
  retryable: null,
  schema: Schemas_InternalServerError,
};

const rekognitionErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const rekognitionErrorImageTooLargeException = {
  name: "ImageTooLargeException",
  retryable: null,
  schema: Schemas_ImageTooLargeException,
};

const rekognitionErrorInvalidImageFormatException = {
  name: "InvalidImageFormatException",
  retryable: null,
  schema: Schemas_InvalidImageFormatException,
};

const rekognitionErrorInvalidS3ObjectException = {
  name: "InvalidS3ObjectException",
  retryable: null,
  schema: Schemas_InvalidS3ObjectException,
};

const rekognitionErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const rekognitionErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const rekognitionErrorResourceAlreadyExistsException = {
  name: "ResourceAlreadyExistsException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistsException,
};

const rekognitionErrorInvalidPolicyRevisionIdException = {
  name: "InvalidPolicyRevisionIdException",
  retryable: null,
  schema: Schemas_InvalidPolicyRevisionIdException,
};

const rekognitionErrorInvalidPaginationTokenException = {
  name: "InvalidPaginationTokenException",
  retryable: null,
  schema: Schemas_InvalidPaginationTokenException,
};

const rekognitionErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: Schemas_ResourceNotReadyException,
};

const rekognitionErrorHumanLoopQuotaExceededException = {
  name: "HumanLoopQuotaExceededException",
  retryable: null,
  schema: Schemas_HumanLoopQuotaExceededException,
};

const rekognitionErrorSessionNotFoundException = {
  name: "SessionNotFoundException",
  retryable: null,
  schema: Schemas_SessionNotFoundException,
};

const rekognitionErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: Schemas_MalformedPolicyDocumentException,
};

const rekognitionErrorVideoTooLargeException = {
  name: "VideoTooLargeException",
  retryable: null,
  schema: Schemas_VideoTooLargeException,
};

const rekognitionErrorInvalidManifestException = {
  name: "InvalidManifestException",
  retryable: null,
  schema: Schemas_InvalidManifestException,
};

const associateFacesOperation = () =>
  ({
    name: "AssociateFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.AssociateFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_AssociateFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateFacesRequest,
    output: Schemas_AssociateFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorConflictException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const compareFacesOperation = () =>
  ({
    name: "CompareFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CompareFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CompareFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CompareFacesRequest,
    output: Schemas_CompareFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const copyProjectVersionOperation = () =>
  ({
    name: "CopyProjectVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CopyProjectVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CopyProjectVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CopyProjectVersionRequest,
    output: Schemas_CopyProjectVersionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createCollectionOperation = () =>
  ({
    name: "CreateCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateCollection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateCollectionRequest,
    output: Schemas_CreateCollectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceAlreadyExistsException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createDatasetOperation = () =>
  ({
    name: "CreateDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDatasetRequest,
    output: Schemas_CreateDatasetResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceAlreadyExistsException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createFaceLivenessSessionOperation = () =>
  ({
    name: "CreateFaceLivenessSession",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateFaceLivenessSession",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFaceLivenessSessionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFaceLivenessSessionRequest,
    output: Schemas_CreateFaceLivenessSessionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProjectRequest,
    output: Schemas_CreateProjectResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createProjectVersionOperation = () =>
  ({
    name: "CreateProjectVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateProjectVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateProjectVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateProjectVersionRequest,
    output: Schemas_CreateProjectVersionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createStreamProcessorOperation = () =>
  ({
    name: "CreateStreamProcessor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateStreamProcessor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateStreamProcessorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateStreamProcessorRequest,
    output: Schemas_CreateStreamProcessorResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.CreateUser",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_CreateUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorConflictException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteCollectionOperation = () =>
  ({
    name: "DeleteCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteCollection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteCollectionRequest,
    output: Schemas_DeleteCollectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteDatasetOperation = () =>
  ({
    name: "DeleteDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDatasetRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteFacesOperation = () =>
  ({
    name: "DeleteFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFacesRequest,
    output: Schemas_DeleteFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteProject",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProjectRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProjectRequest,
    output: Schemas_DeleteProjectResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteProjectPolicyOperation = () =>
  ({
    name: "DeleteProjectPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteProjectPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProjectPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProjectPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidPolicyRevisionIdException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteProjectVersionOperation = () =>
  ({
    name: "DeleteProjectVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteProjectVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteProjectVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteProjectVersionRequest,
    output: Schemas_DeleteProjectVersionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteStreamProcessorOperation = () =>
  ({
    name: "DeleteStreamProcessor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteStreamProcessor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteStreamProcessorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteStreamProcessorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DeleteUser",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_DeleteUserRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteUserRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorConflictException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const describeCollectionOperation = () =>
  ({
    name: "DescribeCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DescribeCollection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeCollectionRequest,
    output: Schemas_DescribeCollectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const describeDatasetOperation = () =>
  ({
    name: "DescribeDataset",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DescribeDataset",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDatasetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDatasetRequest,
    output: Schemas_DescribeDatasetResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const describeProjectVersionsOperation = () =>
  ({
    name: "DescribeProjectVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DescribeProjectVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeProjectVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProjectVersionsRequest,
    output: Schemas_DescribeProjectVersionsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const describeProjectsOperation = () =>
  ({
    name: "DescribeProjects",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DescribeProjects",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeProjectsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeProjectsRequest,
    output: Schemas_DescribeProjectsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const describeStreamProcessorOperation = () =>
  ({
    name: "DescribeStreamProcessor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DescribeStreamProcessor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeStreamProcessorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeStreamProcessorRequest,
    output: Schemas_DescribeStreamProcessorResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const detectCustomLabelsOperation = () =>
  ({
    name: "DetectCustomLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DetectCustomLabels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectCustomLabelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectCustomLabelsRequest,
    output: Schemas_DetectCustomLabelsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorResourceNotReadyException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const detectFacesOperation = () =>
  ({
    name: "DetectFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DetectFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectFacesRequest,
    output: Schemas_DetectFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const detectLabelsOperation = () =>
  ({
    name: "DetectLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DetectLabels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectLabelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectLabelsRequest,
    output: Schemas_DetectLabelsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const detectModerationLabelsOperation = () =>
  ({
    name: "DetectModerationLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DetectModerationLabels",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectModerationLabelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectModerationLabelsRequest,
    output: Schemas_DetectModerationLabelsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorResourceNotReadyException,
      rekognitionErrorHumanLoopQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const detectProtectiveEquipmentOperation = () =>
  ({
    name: "DetectProtectiveEquipment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DetectProtectiveEquipment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectProtectiveEquipmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectProtectiveEquipmentRequest,
    output: Schemas_DetectProtectiveEquipmentResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const detectTextOperation = () =>
  ({
    name: "DetectText",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DetectText",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DetectTextRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DetectTextRequest,
    output: Schemas_DetectTextResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const disassociateFacesOperation = () =>
  ({
    name: "DisassociateFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DisassociateFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_DisassociateFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateFacesRequest,
    output: Schemas_DisassociateFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorConflictException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const distributeDatasetEntriesOperation = () =>
  ({
    name: "DistributeDatasetEntries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.DistributeDatasetEntries",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DistributeDatasetEntriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DistributeDatasetEntriesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorResourceNotReadyException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getCelebrityInfoOperation = () =>
  ({
    name: "GetCelebrityInfo",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetCelebrityInfo",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetCelebrityInfoRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCelebrityInfoRequest,
    output: Schemas_GetCelebrityInfoResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getCelebrityRecognitionOperation = () =>
  ({
    name: "GetCelebrityRecognition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetCelebrityRecognition",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetCelebrityRecognitionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetCelebrityRecognitionRequest,
    output: Schemas_GetCelebrityRecognitionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getContentModerationOperation = () =>
  ({
    name: "GetContentModeration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetContentModeration",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetContentModerationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContentModerationRequest,
    output: Schemas_GetContentModerationResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getFaceDetectionOperation = () =>
  ({
    name: "GetFaceDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetFaceDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetFaceDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFaceDetectionRequest,
    output: Schemas_GetFaceDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getFaceLivenessSessionResultsOperation = () =>
  ({
    name: "GetFaceLivenessSessionResults",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetFaceLivenessSessionResults",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetFaceLivenessSessionResultsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFaceLivenessSessionResultsRequest,
    output: Schemas_GetFaceLivenessSessionResultsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorSessionNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getFaceSearchOperation = () =>
  ({
    name: "GetFaceSearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetFaceSearch",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetFaceSearchRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetFaceSearchRequest,
    output: Schemas_GetFaceSearchResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getLabelDetectionOperation = () =>
  ({
    name: "GetLabelDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetLabelDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetLabelDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetLabelDetectionRequest,
    output: Schemas_GetLabelDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getMediaAnalysisJobOperation = () =>
  ({
    name: "GetMediaAnalysisJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetMediaAnalysisJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetMediaAnalysisJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetMediaAnalysisJobRequest,
    output: Schemas_GetMediaAnalysisJobResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getPersonTrackingOperation = () =>
  ({
    name: "GetPersonTracking",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetPersonTracking",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetPersonTrackingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetPersonTrackingRequest,
    output: Schemas_GetPersonTrackingResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getSegmentDetectionOperation = () =>
  ({
    name: "GetSegmentDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetSegmentDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetSegmentDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSegmentDetectionRequest,
    output: Schemas_GetSegmentDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const getTextDetectionOperation = () =>
  ({
    name: "GetTextDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.GetTextDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetTextDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetTextDetectionRequest,
    output: Schemas_GetTextDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const indexFacesOperation = () =>
  ({
    name: "IndexFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.IndexFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_IndexFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_IndexFacesRequest,
    output: Schemas_IndexFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listCollectionsOperation = () =>
  ({
    name: "ListCollections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListCollections",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCollectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCollectionsRequest,
    output: Schemas_ListCollectionsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listDatasetEntriesOperation = () =>
  ({
    name: "ListDatasetEntries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListDatasetEntries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetEntriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatasetEntriesRequest,
    output: Schemas_ListDatasetEntriesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorResourceNotReadyException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listDatasetLabelsOperation = () =>
  ({
    name: "ListDatasetLabels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListDatasetLabels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDatasetLabelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDatasetLabelsRequest,
    output: Schemas_ListDatasetLabelsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorResourceNotReadyException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listFacesOperation = () =>
  ({
    name: "ListFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFacesRequest,
    output: Schemas_ListFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listMediaAnalysisJobsOperation = () =>
  ({
    name: "ListMediaAnalysisJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListMediaAnalysisJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListMediaAnalysisJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListMediaAnalysisJobsRequest,
    output: Schemas_ListMediaAnalysisJobsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listProjectPoliciesOperation = () =>
  ({
    name: "ListProjectPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListProjectPolicies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListProjectPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListProjectPoliciesRequest,
    output: Schemas_ListProjectPoliciesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listStreamProcessorsOperation = () =>
  ({
    name: "ListStreamProcessors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListStreamProcessors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListStreamProcessorsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListStreamProcessorsRequest,
    output: Schemas_ListStreamProcessorsResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListTagsForResource",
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
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.ListUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListUsersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListUsersRequest,
    output: Schemas_ListUsersResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidPaginationTokenException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const putProjectPolicyOperation = () =>
  ({
    name: "PutProjectPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.PutProjectPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutProjectPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutProjectPolicyRequest,
    output: Schemas_PutProjectPolicyResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidPolicyRevisionIdException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorMalformedPolicyDocumentException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceAlreadyExistsException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const recognizeCelebritiesOperation = () =>
  ({
    name: "RecognizeCelebrities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.RecognizeCelebrities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RecognizeCelebritiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RecognizeCelebritiesRequest,
    output: Schemas_RecognizeCelebritiesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const searchFacesOperation = () =>
  ({
    name: "SearchFaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.SearchFaces",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SearchFacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchFacesRequest,
    output: Schemas_SearchFacesResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const searchFacesByImageOperation = () =>
  ({
    name: "SearchFacesByImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.SearchFacesByImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SearchFacesByImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchFacesByImageRequest,
    output: Schemas_SearchFacesByImageResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const searchUsersOperation = () =>
  ({
    name: "SearchUsers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.SearchUsers",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SearchUsersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchUsersRequest,
    output: Schemas_SearchUsersResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const searchUsersByImageOperation = () =>
  ({
    name: "SearchUsersByImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.SearchUsersByImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SearchUsersByImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SearchUsersByImageRequest,
    output: Schemas_SearchUsersByImageResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorImageTooLargeException,
      rekognitionErrorInvalidImageFormatException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startCelebrityRecognitionOperation = () =>
  ({
    name: "StartCelebrityRecognition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartCelebrityRecognition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartCelebrityRecognitionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartCelebrityRecognitionRequest,
    output: Schemas_StartCelebrityRecognitionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startContentModerationOperation = () =>
  ({
    name: "StartContentModeration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartContentModeration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartContentModerationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartContentModerationRequest,
    output: Schemas_StartContentModerationResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startFaceDetectionOperation = () =>
  ({
    name: "StartFaceDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartFaceDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartFaceDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartFaceDetectionRequest,
    output: Schemas_StartFaceDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startFaceSearchOperation = () =>
  ({
    name: "StartFaceSearch",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartFaceSearch",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartFaceSearchRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartFaceSearchRequest,
    output: Schemas_StartFaceSearchResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startLabelDetectionOperation = () =>
  ({
    name: "StartLabelDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartLabelDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartLabelDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartLabelDetectionRequest,
    output: Schemas_StartLabelDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startMediaAnalysisJobOperation = () =>
  ({
    name: "StartMediaAnalysisJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartMediaAnalysisJob",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientRequestToken"],
    requestFields: {
      payload: Schemas_StartMediaAnalysisJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartMediaAnalysisJobRequest,
    output: Schemas_StartMediaAnalysisJobResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidManifestException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorResourceNotReadyException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startPersonTrackingOperation = () =>
  ({
    name: "StartPersonTracking",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartPersonTracking",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartPersonTrackingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartPersonTrackingRequest,
    output: Schemas_StartPersonTrackingResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startProjectVersionOperation = () =>
  ({
    name: "StartProjectVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartProjectVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartProjectVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartProjectVersionRequest,
    output: Schemas_StartProjectVersionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startSegmentDetectionOperation = () =>
  ({
    name: "StartSegmentDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartSegmentDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartSegmentDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartSegmentDetectionRequest,
    output: Schemas_StartSegmentDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startStreamProcessorOperation = () =>
  ({
    name: "StartStreamProcessor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartStreamProcessor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartStreamProcessorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartStreamProcessorRequest,
    output: Schemas_StartStreamProcessorResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const startTextDetectionOperation = () =>
  ({
    name: "StartTextDetection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StartTextDetection",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartTextDetectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartTextDetectionRequest,
    output: Schemas_StartTextDetectionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorIdempotentParameterMismatchException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorInvalidS3ObjectException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorVideoTooLargeException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const stopProjectVersionOperation = () =>
  ({
    name: "StopProjectVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StopProjectVersion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopProjectVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopProjectVersionRequest,
    output: Schemas_StopProjectVersionResponse,
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const stopStreamProcessorOperation = () =>
  ({
    name: "StopStreamProcessor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.StopStreamProcessor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopStreamProcessorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopStreamProcessorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.TagResource",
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
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorServiceQuotaExceededException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.UntagResource",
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
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const updateDatasetEntriesOperation = () =>
  ({
    name: "UpdateDatasetEntries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.UpdateDatasetEntries",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDatasetEntriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDatasetEntriesRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorLimitExceededException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

const updateStreamProcessorOperation = () =>
  ({
    name: "UpdateStreamProcessor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "RekognitionService.UpdateStreamProcessor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateStreamProcessorRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateStreamProcessorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      rekognitionErrorAccessDeniedException,
      rekognitionErrorInvalidParameterException,
      rekognitionErrorProvisionedThroughputExceededException,
      rekognitionErrorResourceInUseException,
      rekognitionErrorResourceNotFoundException,
      rekognitionErrorInternalServerError,
      rekognitionErrorThrottlingException,
    ],
  }) as const;

/** Associates one or more faces with an existing UserID. Takes an array of FaceIds. Each FaceId that are present in the FaceIds list is associated with the provided UserID. The number of FaceIds that can be used as input in a single request is limited to 100. */
export const makeAssociateFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(associateFacesOperation()),
  );

/** Compares a face in the source input image with each of the 100 largest faces detected in the target input image. */
export const makeCompareFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(compareFacesOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makeCopyProjectVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(copyProjectVersionOperation()),
  );

/** Creates a collection in an AWS Region. You can add faces to the collection using the IndexFaces operation. */
export const makeCreateCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createCollectionOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makeCreateDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createDatasetOperation()),
  );

/** This API operation initiates a Face Liveness session. It returns a SessionId, which you can use to start streaming Face Liveness video and get the results for a Face Liveness session. */
export const makeCreateFaceLivenessSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createFaceLivenessSessionOperation()),
  );

/** Creates a new Amazon Rekognition project. A project is a group of resources (datasets, model versions) that you use to create and manage a Amazon Rekognition Custom Labels Model or custom adapter. You can specify a feature to create the project with, if no feature is specified then Custom Labels is used by default. For adapters, you can also choose whether or not to have the project auto update by using the AutoUpdate argument. This operation requires permissions to perform the rekognition:CreateProject action. */
export const makeCreateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createProjectOperation()),
  );

/** Creates a new version of Amazon Rekognition project (like a Custom Labels model or a custom adapter) and begins training. Models and adapters are managed as part of a Rekognition project. The response from CreateProjectVersion is an Amazon Resource Name (ARN) for the project version. */
export const makeCreateProjectVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createProjectVersionOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
export const makeCreateStreamProcessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createStreamProcessorOperation()),
  );

/** Creates a new User within a collection specified by CollectionId. Takes UserId as a parameter, which is a user provided ID which should be unique within the collection. The provided UserId will alias the system generated UUID to make the UserId more user friendly. Success means AWS accepted the request. */
export const makeCreateUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(createUserOperation()),
  );

/** Deletes the specified collection. Note that this operation removes all faces in the collection. For an example, see Deleting a collection. */
export const makeDeleteCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteCollectionOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
export const makeDeleteDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteDatasetOperation()),
  );

/** Deletes faces from a collection. You specify a collection ID and an array of face IDs to remove from the collection. */
export const makeDeleteFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteFacesOperation()),
  );

/** Deletes a Amazon Rekognition project. To delete a project you must first delete all models or adapters associated with the project. To delete a model or adapter, see DeleteProjectVersion. */
export const makeDeleteProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteProjectOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
export const makeDeleteProjectPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteProjectPolicyOperation()),
  );

/** Deletes a Rekognition project model or project version, like a Amazon Rekognition Custom Labels model or a custom adapter. */
export const makeDeleteProjectVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteProjectVersionOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. Success means AWS accepted the request. */
export const makeDeleteStreamProcessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteStreamProcessorOperation()),
  );

/** Deletes the specified UserID within the collection. Faces that are associated with the UserID are disassociated from the UserID before deleting the specified UserID. If the specified Collection or UserID is already deleted or not found, a ResourceNotFoundException will be thrown. If the action is successful with a 200 response, an empty HTTP body is returned. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(deleteUserOperation()),
  );

/** Describes the specified collection. You can use DescribeCollection to get information, such as the number of faces indexed into a collection and the version of the model used by the collection for face detection. */
export const makeDescribeCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(describeCollectionOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makeDescribeDataset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(describeDatasetOperation()),
  );

/** Lists and describes the versions of an Amazon Rekognition project. You can specify up to 10 model or adapter versions in ProjectVersionArns. If you don't specify a value, descriptions for all model/adapter versions in the project are returned. This call returns one page. Use describeProjectVersionsPages to read subsequent pages. */
export const makeDescribeProjectVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(describeProjectVersionsOperation()),
  );

/** Gets information about your Rekognition projects. This call returns one page. Use describeProjectsPages to read subsequent pages. */
export const makeDescribeProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(describeProjectsOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
export const makeDescribeStreamProcessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(describeStreamProcessorOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makeDetectCustomLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(detectCustomLabelsOperation()),
  );

/** Detects faces within an image that is provided as input. */
export const makeDetectFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(detectFacesOperation()),
  );

/** Detects instances of real-world entities within an image (JPEG or PNG) provided as input. This includes objects like flower, tree, and table; events like wedding, graduation, and birthday party; and concepts like landscape, evening, and nature. */
export const makeDetectLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(detectLabelsOperation()),
  );

/** Detects unsafe content in a specified JPEG or PNG format image. Use DetectModerationLabels to moderate images depending on your requirements. For example, you might want to filter images that contain nudity, but not images containing suggestive content. */
export const makeDetectModerationLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(detectModerationLabelsOperation()),
  );

/** Detects Personal Protective Equipment (PPE) worn by people detected in an image. Amazon Rekognition can detect the following types of PPE. */
export const makeDetectProtectiveEquipment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(detectProtectiveEquipmentOperation()),
  );

/** Detects text in the input image and converts it into machine-readable text. */
export const makeDetectText = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(detectTextOperation()),
  );

/** Removes the association between a Face supplied in an array of FaceIds and the User. If the User is not present already, then a ResourceNotFound exception is thrown. If successful, an array of faces that are disassociated from the User is returned. If a given face is already disassociated from the given UserID, it will be ignored and not be returned in the response. If a given face is already associated with a different User or not found in the collection it will be returned as part of UnsuccessfulDisassociations. You can remove 1 - 100 face IDs from a user at one time. */
export const makeDisassociateFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(disassociateFacesOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
export const makeDistributeDatasetEntries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(distributeDatasetEntriesOperation()),
  );

/** Gets the name and additional information about a celebrity based on their Amazon Rekognition ID. The additional information is returned as an array of URLs. If there is no additional information about the celebrity, this list is empty. */
export const makeGetCelebrityInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getCelebrityInfoOperation()),
  );

/** Gets the celebrity recognition results for a Amazon Rekognition Video analysis started by StartCelebrityRecognition. This call returns one page. Use getCelebrityRecognitionPages to read subsequent pages. */
export const makeGetCelebrityRecognition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getCelebrityRecognitionOperation()),
  );

/** Gets the inappropriate, unwanted, or offensive content analysis results for a Amazon Rekognition Video analysis started by StartContentModeration. For a list of moderation labels in Amazon Rekognition, see Using the image and video moderation APIs. This call returns one page. Use getContentModerationPages to read subsequent pages. */
export const makeGetContentModeration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getContentModerationOperation()),
  );

/** Gets face detection results for a Amazon Rekognition Video analysis started by StartFaceDetection. This call returns one page. Use getFaceDetectionPages to read subsequent pages. */
export const makeGetFaceDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getFaceDetectionOperation()),
  );

/** Retrieves the results of a specific Face Liveness session. It requires the sessionId as input, which was created using CreateFaceLivenessSession. Returns the corresponding Face Liveness confidence score, a reference image that includes a face bounding box, and audit images that also contain face bounding boxes. The Face Liveness confidence score ranges from 0 to 100. */
export const makeGetFaceLivenessSessionResults = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(
      getFaceLivenessSessionResultsOperation(),
    ),
  );

/** Gets the face search results for Amazon Rekognition Video face search started by StartFaceSearch. The search returns faces in a collection that match the faces of persons detected in a video. It also includes the time(s) that faces are matched in the video. This call returns one page. Use getFaceSearchPages to read subsequent pages. */
export const makeGetFaceSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getFaceSearchOperation()),
  );

/** Gets the label detection results of a Amazon Rekognition Video analysis started by StartLabelDetection. This call returns one page. Use getLabelDetectionPages to read subsequent pages. */
export const makeGetLabelDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getLabelDetectionOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
export const makeGetMediaAnalysisJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getMediaAnalysisJobOperation()),
  );

/** End of support notice: On October 31, 2025, AWS will discontinue support for Amazon Rekognition People Pathing. After October 31, 2025, you will no longer be able to use the Rekognition People Pathing capability. For more information, visit this blog post. This call returns one page. Use getPersonTrackingPages to read subsequent pages. */
export const makeGetPersonTracking = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getPersonTrackingOperation()),
  );

/** Gets the segment detection results of a Amazon Rekognition Video analysis started by StartSegmentDetection. This call returns one page. Use getSegmentDetectionPages to read subsequent pages. */
export const makeGetSegmentDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getSegmentDetectionOperation()),
  );

/** Gets the text detection results of a Amazon Rekognition Video analysis started by StartTextDetection. This call returns one page. Use getTextDetectionPages to read subsequent pages. */
export const makeGetTextDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(getTextDetectionOperation()),
  );

/** Detects faces in the input image and adds them to the specified collection. */
export const makeIndexFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(indexFacesOperation()),
  );

/** Returns list of collection IDs in your account. If the result is truncated, the response also provides a NextToken that you can use in the subsequent request to fetch the next set of collection IDs. This call returns one page. Use listCollectionsPages to read subsequent pages. */
export const makeListCollections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listCollectionsOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. This call returns one page. Use listDatasetEntriesPages to read subsequent pages. */
export const makeListDatasetEntries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listDatasetEntriesOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. This call returns one page. Use listDatasetLabelsPages to read subsequent pages. */
export const makeListDatasetLabels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listDatasetLabelsOperation()),
  );

/** Returns metadata for faces in the specified collection. This metadata includes information such as the bounding box coordinates, the confidence (that the bounding box contains a face), and face ID. For an example, see Listing Faces in a Collection in the Amazon Rekognition Developer Guide. This call returns one page. Use listFacesPages to read subsequent pages. */
export const makeListFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listFacesOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. This call returns one page. Use listMediaAnalysisJobsPages to read subsequent pages. */
export const makeListMediaAnalysisJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listMediaAnalysisJobsOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. This call returns one page. Use listProjectPoliciesPages to read subsequent pages. */
export const makeListProjectPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listProjectPoliciesOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. This call returns one page. Use listStreamProcessorsPages to read subsequent pages. */
export const makeListStreamProcessors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listStreamProcessorsOperation()),
  );

/** Returns a list of tags in an Amazon Rekognition collection, stream processor, or Custom Labels model. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listTagsForResourceOperation()),
  );

/** Returns metadata of the User such as UserID in the specified collection. Anonymous User (to reserve faces without any identity) is not returned as part of this request. The results are sorted by system generated primary key ID. If the response is truncated, NextToken is returned in the response that can be used in the subsequent request to retrieve the next set of identities. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(listUsersOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makePutProjectPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(putProjectPolicyOperation()),
  );

/** Returns an array of celebrities recognized in the input image. For more information, see Recognizing celebrities in the Amazon Rekognition Developer Guide. */
export const makeRecognizeCelebrities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(recognizeCelebritiesOperation()),
  );

/** For a given input face ID, searches for matching faces in the collection the face belongs to. You get a face ID when you add a face to the collection using the IndexFaces operation. The operation compares the features of the input face with faces in the specified collection. */
export const makeSearchFaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(searchFacesOperation()),
  );

/** For a given input image, first detects the largest face in the image, and then searches the specified collection for matching faces. The operation compares the features of the input face with faces in the specified collection. */
export const makeSearchFacesByImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(searchFacesByImageOperation()),
  );

/** Searches for UserIDs within a collection based on a FaceId or UserId. This API can be used to find the closest UserID (with a highest similarity) to associate a face. The request must be provided with either FaceId or UserId. The operation returns an array of UserID that match the FaceId or UserId, ordered by similarity score with the highest similarity first. */
export const makeSearchUsers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(searchUsersOperation()),
  );

/** Searches for UserIDs using a supplied image. It first detects the largest face in the image, and then searches a specified collection for matching UserIDs. */
export const makeSearchUsersByImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(searchUsersByImageOperation()),
  );

/** Starts asynchronous recognition of celebrities in a stored video. */
export const makeStartCelebrityRecognition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startCelebrityRecognitionOperation()),
  );

/** Starts asynchronous detection of inappropriate, unwanted, or offensive content in a stored video. For a list of moderation labels in Amazon Rekognition, see Using the image and video moderation APIs. */
export const makeStartContentModeration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startContentModerationOperation()),
  );

/** Starts asynchronous detection of faces in a stored video. */
export const makeStartFaceDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startFaceDetectionOperation()),
  );

/** Starts the asynchronous search for faces in a collection that match the faces of persons detected in a stored video. */
export const makeStartFaceSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startFaceSearchOperation()),
  );

/** Starts asynchronous detection of labels in a stored video. */
export const makeStartLabelDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startLabelDetectionOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
export const makeStartMediaAnalysisJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startMediaAnalysisJobOperation()),
  );

/** End of support notice: On October 31, 2025, AWS will discontinue support for Amazon Rekognition People Pathing. After October 31, 2025, you will no longer be able to use the Rekognition People Pathing capability. For more information, visit this blog post. */
export const makeStartPersonTracking = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startPersonTrackingOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makeStartProjectVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startProjectVersionOperation()),
  );

/** Starts asynchronous detection of segment detection in a stored video. */
export const makeStartSegmentDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startSegmentDetectionOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
export const makeStartStreamProcessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startStreamProcessorOperation()),
  );

/** Starts asynchronous detection of text in a stored video. */
export const makeStartTextDetection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(startTextDetectionOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. */
export const makeStopProjectVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(stopProjectVersionOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. Success means AWS accepted the request. */
export const makeStopStreamProcessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(stopStreamProcessorOperation()),
  );

/** Adds one or more key-value tags to an Amazon Rekognition collection, stream processor, or Custom Labels model. For more information, see Tagging AWS Resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(tagResourceOperation()),
  );

/** Removes one or more tags from an Amazon Rekognition collection, stream processor, or Custom Labels model. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(untagResourceOperation()),
  );

/** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
export const makeUpdateDatasetEntries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(updateDatasetEntriesOperation()),
  );

/** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. Success means AWS accepted the request. */
export const makeUpdateStreamProcessor = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(rekognitionService)(updateStreamProcessorOperation()),
  );

/** The makeRekognitionClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeRekognitionClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(rekognitionService);
    const bindOperationPages = aws.bindOperationPages(rekognitionService);
    const describeProjectVersionsOperationDefinition =
      describeProjectVersionsOperation();
    const describeProjectsOperationDefinition = describeProjectsOperation();
    const getCelebrityRecognitionOperationDefinition =
      getCelebrityRecognitionOperation();
    const getContentModerationOperationDefinition =
      getContentModerationOperation();
    const getFaceDetectionOperationDefinition = getFaceDetectionOperation();
    const getFaceSearchOperationDefinition = getFaceSearchOperation();
    const getLabelDetectionOperationDefinition = getLabelDetectionOperation();
    const getPersonTrackingOperationDefinition = getPersonTrackingOperation();
    const getSegmentDetectionOperationDefinition =
      getSegmentDetectionOperation();
    const getTextDetectionOperationDefinition = getTextDetectionOperation();
    const listCollectionsOperationDefinition = listCollectionsOperation();
    const listDatasetEntriesOperationDefinition = listDatasetEntriesOperation();
    const listDatasetLabelsOperationDefinition = listDatasetLabelsOperation();
    const listFacesOperationDefinition = listFacesOperation();
    const listMediaAnalysisJobsOperationDefinition =
      listMediaAnalysisJobsOperation();
    const listProjectPoliciesOperationDefinition =
      listProjectPoliciesOperation();
    const listStreamProcessorsOperationDefinition =
      listStreamProcessorsOperation();
    const listUsersOperationDefinition = listUsersOperation();
    return {
      /** Associates one or more faces with an existing UserID. Takes an array of FaceIds. Each FaceId that are present in the FaceIds list is associated with the provided UserID. The number of FaceIds that can be used as input in a single request is limited to 100. */
      associateFaces: bindOperation(associateFacesOperation()),
      /** Compares a face in the source input image with each of the 100 largest faces detected in the target input image. */
      compareFaces: bindOperation(compareFacesOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      copyProjectVersion: bindOperation(copyProjectVersionOperation()),
      /** Creates a collection in an AWS Region. You can add faces to the collection using the IndexFaces operation. */
      createCollection: bindOperation(createCollectionOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      createDataset: bindOperation(createDatasetOperation()),
      /** This API operation initiates a Face Liveness session. It returns a SessionId, which you can use to start streaming Face Liveness video and get the results for a Face Liveness session. */
      createFaceLivenessSession: bindOperation(
        createFaceLivenessSessionOperation(),
      ),
      /** Creates a new Amazon Rekognition project. A project is a group of resources (datasets, model versions) that you use to create and manage a Amazon Rekognition Custom Labels Model or custom adapter. You can specify a feature to create the project with, if no feature is specified then Custom Labels is used by default. For adapters, you can also choose whether or not to have the project auto update by using the AutoUpdate argument. This operation requires permissions to perform the rekognition:CreateProject action. */
      createProject: bindOperation(createProjectOperation()),
      /** Creates a new version of Amazon Rekognition project (like a Custom Labels model or a custom adapter) and begins training. Models and adapters are managed as part of a Rekognition project. The response from CreateProjectVersion is an Amazon Resource Name (ARN) for the project version. */
      createProjectVersion: bindOperation(createProjectVersionOperation()),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
      createStreamProcessor: bindOperation(createStreamProcessorOperation()),
      /** Creates a new User within a collection specified by CollectionId. Takes UserId as a parameter, which is a user provided ID which should be unique within the collection. The provided UserId will alias the system generated UUID to make the UserId more user friendly. Success means AWS accepted the request. */
      createUser: bindOperation(createUserOperation()),
      /** Deletes the specified collection. Note that this operation removes all faces in the collection. For an example, see Deleting a collection. */
      deleteCollection: bindOperation(deleteCollectionOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
      deleteDataset: bindOperation(deleteDatasetOperation()),
      /** Deletes faces from a collection. You specify a collection ID and an array of face IDs to remove from the collection. */
      deleteFaces: bindOperation(deleteFacesOperation()),
      /** Deletes a Amazon Rekognition project. To delete a project you must first delete all models or adapters associated with the project. To delete a model or adapter, see DeleteProjectVersion. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
      deleteProjectPolicy: bindOperation(deleteProjectPolicyOperation()),
      /** Deletes a Rekognition project model or project version, like a Amazon Rekognition Custom Labels model or a custom adapter. */
      deleteProjectVersion: bindOperation(deleteProjectVersionOperation()),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. Success means AWS accepted the request. */
      deleteStreamProcessor: bindOperation(deleteStreamProcessorOperation()),
      /** Deletes the specified UserID within the collection. Faces that are associated with the UserID are disassociated from the UserID before deleting the specified UserID. If the specified Collection or UserID is already deleted or not found, a ResourceNotFoundException will be thrown. If the action is successful with a 200 response, an empty HTTP body is returned. Success means AWS accepted the request. */
      deleteUser: bindOperation(deleteUserOperation()),
      /** Describes the specified collection. You can use DescribeCollection to get information, such as the number of faces indexed into a collection and the version of the model used by the collection for face detection. */
      describeCollection: bindOperation(describeCollectionOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      describeDataset: bindOperation(describeDatasetOperation()),
      /** Lists and describes the versions of an Amazon Rekognition project. You can specify up to 10 model or adapter versions in ProjectVersionArns. If you don't specify a value, descriptions for all model/adapter versions in the project are returned. This call returns one page. Use describeProjectVersionsPages to read subsequent pages. */
      describeProjectVersions: bindOperation(
        describeProjectVersionsOperationDefinition,
      ),
      /** Gets information about your Rekognition projects. This call returns one page. Use describeProjectsPages to read subsequent pages. */
      describeProjects: bindOperation(describeProjectsOperationDefinition),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
      describeStreamProcessor: bindOperation(
        describeStreamProcessorOperation(),
      ),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      detectCustomLabels: bindOperation(detectCustomLabelsOperation()),
      /** Detects faces within an image that is provided as input. */
      detectFaces: bindOperation(detectFacesOperation()),
      /** Detects instances of real-world entities within an image (JPEG or PNG) provided as input. This includes objects like flower, tree, and table; events like wedding, graduation, and birthday party; and concepts like landscape, evening, and nature. */
      detectLabels: bindOperation(detectLabelsOperation()),
      /** Detects unsafe content in a specified JPEG or PNG format image. Use DetectModerationLabels to moderate images depending on your requirements. For example, you might want to filter images that contain nudity, but not images containing suggestive content. */
      detectModerationLabels: bindOperation(detectModerationLabelsOperation()),
      /** Detects Personal Protective Equipment (PPE) worn by people detected in an image. Amazon Rekognition can detect the following types of PPE. */
      detectProtectiveEquipment: bindOperation(
        detectProtectiveEquipmentOperation(),
      ),
      /** Detects text in the input image and converts it into machine-readable text. */
      detectText: bindOperation(detectTextOperation()),
      /** Removes the association between a Face supplied in an array of FaceIds and the User. If the User is not present already, then a ResourceNotFound exception is thrown. If successful, an array of faces that are disassociated from the User is returned. If a given face is already disassociated from the given UserID, it will be ignored and not be returned in the response. If a given face is already associated with a different User or not found in the collection it will be returned as part of UnsuccessfulDisassociations. You can remove 1 - 100 face IDs from a user at one time. */
      disassociateFaces: bindOperation(disassociateFacesOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
      distributeDatasetEntries: bindOperation(
        distributeDatasetEntriesOperation(),
      ),
      /** Gets the name and additional information about a celebrity based on their Amazon Rekognition ID. The additional information is returned as an array of URLs. If there is no additional information about the celebrity, this list is empty. */
      getCelebrityInfo: bindOperation(getCelebrityInfoOperation()),
      /** Gets the celebrity recognition results for a Amazon Rekognition Video analysis started by StartCelebrityRecognition. This call returns one page. Use getCelebrityRecognitionPages to read subsequent pages. */
      getCelebrityRecognition: bindOperation(
        getCelebrityRecognitionOperationDefinition,
      ),
      /** Gets the inappropriate, unwanted, or offensive content analysis results for a Amazon Rekognition Video analysis started by StartContentModeration. For a list of moderation labels in Amazon Rekognition, see Using the image and video moderation APIs. This call returns one page. Use getContentModerationPages to read subsequent pages. */
      getContentModeration: bindOperation(
        getContentModerationOperationDefinition,
      ),
      /** Gets face detection results for a Amazon Rekognition Video analysis started by StartFaceDetection. This call returns one page. Use getFaceDetectionPages to read subsequent pages. */
      getFaceDetection: bindOperation(getFaceDetectionOperationDefinition),
      /** Retrieves the results of a specific Face Liveness session. It requires the sessionId as input, which was created using CreateFaceLivenessSession. Returns the corresponding Face Liveness confidence score, a reference image that includes a face bounding box, and audit images that also contain face bounding boxes. The Face Liveness confidence score ranges from 0 to 100. */
      getFaceLivenessSessionResults: bindOperation(
        getFaceLivenessSessionResultsOperation(),
      ),
      /** Gets the face search results for Amazon Rekognition Video face search started by StartFaceSearch. The search returns faces in a collection that match the faces of persons detected in a video. It also includes the time(s) that faces are matched in the video. This call returns one page. Use getFaceSearchPages to read subsequent pages. */
      getFaceSearch: bindOperation(getFaceSearchOperationDefinition),
      /** Gets the label detection results of a Amazon Rekognition Video analysis started by StartLabelDetection. This call returns one page. Use getLabelDetectionPages to read subsequent pages. */
      getLabelDetection: bindOperation(getLabelDetectionOperationDefinition),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
      getMediaAnalysisJob: bindOperation(getMediaAnalysisJobOperation()),
      /** End of support notice: On October 31, 2025, AWS will discontinue support for Amazon Rekognition People Pathing. After October 31, 2025, you will no longer be able to use the Rekognition People Pathing capability. For more information, visit this blog post. This call returns one page. Use getPersonTrackingPages to read subsequent pages. */
      getPersonTracking: bindOperation(getPersonTrackingOperationDefinition),
      /** Gets the segment detection results of a Amazon Rekognition Video analysis started by StartSegmentDetection. This call returns one page. Use getSegmentDetectionPages to read subsequent pages. */
      getSegmentDetection: bindOperation(
        getSegmentDetectionOperationDefinition,
      ),
      /** Gets the text detection results of a Amazon Rekognition Video analysis started by StartTextDetection. This call returns one page. Use getTextDetectionPages to read subsequent pages. */
      getTextDetection: bindOperation(getTextDetectionOperationDefinition),
      /** Detects faces in the input image and adds them to the specified collection. */
      indexFaces: bindOperation(indexFacesOperation()),
      /** Returns list of collection IDs in your account. If the result is truncated, the response also provides a NextToken that you can use in the subsequent request to fetch the next set of collection IDs. This call returns one page. Use listCollectionsPages to read subsequent pages. */
      listCollections: bindOperation(listCollectionsOperationDefinition),
      /** This operation applies only to Amazon Rekognition Custom Labels. This call returns one page. Use listDatasetEntriesPages to read subsequent pages. */
      listDatasetEntries: bindOperation(listDatasetEntriesOperationDefinition),
      /** This operation applies only to Amazon Rekognition Custom Labels. This call returns one page. Use listDatasetLabelsPages to read subsequent pages. */
      listDatasetLabels: bindOperation(listDatasetLabelsOperationDefinition),
      /** Returns metadata for faces in the specified collection. This metadata includes information such as the bounding box coordinates, the confidence (that the bounding box contains a face), and face ID. For an example, see Listing Faces in a Collection in the Amazon Rekognition Developer Guide. This call returns one page. Use listFacesPages to read subsequent pages. */
      listFaces: bindOperation(listFacesOperationDefinition),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. This call returns one page. Use listMediaAnalysisJobsPages to read subsequent pages. */
      listMediaAnalysisJobs: bindOperation(
        listMediaAnalysisJobsOperationDefinition,
      ),
      /** This operation applies only to Amazon Rekognition Custom Labels. This call returns one page. Use listProjectPoliciesPages to read subsequent pages. */
      listProjectPolicies: bindOperation(
        listProjectPoliciesOperationDefinition,
      ),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. This call returns one page. Use listStreamProcessorsPages to read subsequent pages. */
      listStreamProcessors: bindOperation(
        listStreamProcessorsOperationDefinition,
      ),
      /** Returns a list of tags in an Amazon Rekognition collection, stream processor, or Custom Labels model. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns metadata of the User such as UserID in the specified collection. Anonymous User (to reserve faces without any identity) is not returned as part of this request. The results are sorted by system generated primary key ID. If the response is truncated, NextToken is returned in the response that can be used in the subsequent request to retrieve the next set of identities. This call returns one page. Use listUsersPages to read subsequent pages. */
      listUsers: bindOperation(listUsersOperationDefinition),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      putProjectPolicy: bindOperation(putProjectPolicyOperation()),
      /** Returns an array of celebrities recognized in the input image. For more information, see Recognizing celebrities in the Amazon Rekognition Developer Guide. */
      recognizeCelebrities: bindOperation(recognizeCelebritiesOperation()),
      /** For a given input face ID, searches for matching faces in the collection the face belongs to. You get a face ID when you add a face to the collection using the IndexFaces operation. The operation compares the features of the input face with faces in the specified collection. */
      searchFaces: bindOperation(searchFacesOperation()),
      /** For a given input image, first detects the largest face in the image, and then searches the specified collection for matching faces. The operation compares the features of the input face with faces in the specified collection. */
      searchFacesByImage: bindOperation(searchFacesByImageOperation()),
      /** Searches for UserIDs within a collection based on a FaceId or UserId. This API can be used to find the closest UserID (with a highest similarity) to associate a face. The request must be provided with either FaceId or UserId. The operation returns an array of UserID that match the FaceId or UserId, ordered by similarity score with the highest similarity first. */
      searchUsers: bindOperation(searchUsersOperation()),
      /** Searches for UserIDs using a supplied image. It first detects the largest face in the image, and then searches a specified collection for matching UserIDs. */
      searchUsersByImage: bindOperation(searchUsersByImageOperation()),
      /** Starts asynchronous recognition of celebrities in a stored video. */
      startCelebrityRecognition: bindOperation(
        startCelebrityRecognitionOperation(),
      ),
      /** Starts asynchronous detection of inappropriate, unwanted, or offensive content in a stored video. For a list of moderation labels in Amazon Rekognition, see Using the image and video moderation APIs. */
      startContentModeration: bindOperation(startContentModerationOperation()),
      /** Starts asynchronous detection of faces in a stored video. */
      startFaceDetection: bindOperation(startFaceDetectionOperation()),
      /** Starts the asynchronous search for faces in a collection that match the faces of persons detected in a stored video. */
      startFaceSearch: bindOperation(startFaceSearchOperation()),
      /** Starts asynchronous detection of labels in a stored video. */
      startLabelDetection: bindOperation(startLabelDetectionOperation()),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
      startMediaAnalysisJob: bindOperation(startMediaAnalysisJobOperation()),
      /** End of support notice: On October 31, 2025, AWS will discontinue support for Amazon Rekognition People Pathing. After October 31, 2025, you will no longer be able to use the Rekognition People Pathing capability. For more information, visit this blog post. */
      startPersonTracking: bindOperation(startPersonTrackingOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      startProjectVersion: bindOperation(startProjectVersionOperation()),
      /** Starts asynchronous detection of segment detection in a stored video. */
      startSegmentDetection: bindOperation(startSegmentDetectionOperation()),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. */
      startStreamProcessor: bindOperation(startStreamProcessorOperation()),
      /** Starts asynchronous detection of text in a stored video. */
      startTextDetection: bindOperation(startTextDetectionOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. */
      stopProjectVersion: bindOperation(stopProjectVersionOperation()),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. Success means AWS accepted the request. */
      stopStreamProcessor: bindOperation(stopStreamProcessorOperation()),
      /** Adds one or more key-value tags to an Amazon Rekognition collection, stream processor, or Custom Labels model. For more information, see Tagging AWS Resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from an Amazon Rekognition collection, stream processor, or Custom Labels model. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** This operation applies only to Amazon Rekognition Custom Labels. Success means AWS accepted the request. */
      updateDatasetEntries: bindOperation(updateDatasetEntriesOperation()),
      /** Service availability notice: Streaming Video and Bulk Image Analysis is no longer available to new customers. For more information, see Rekognition feature availability changes. Success means AWS accepted the request. */
      updateStreamProcessor: bindOperation(updateStreamProcessorOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeProjectVersionsPages: bindOperationPages(
        describeProjectVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeProjectsPages: bindOperationPages(
        describeProjectsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getCelebrityRecognitionPages: bindOperationPages(
        getCelebrityRecognitionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getContentModerationPages: bindOperationPages(
        getContentModerationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFaceDetectionPages: bindOperationPages(
        getFaceDetectionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFaceSearchPages: bindOperationPages(getFaceSearchOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getLabelDetectionPages: bindOperationPages(
        getLabelDetectionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getPersonTrackingPages: bindOperationPages(
        getPersonTrackingOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSegmentDetectionPages: bindOperationPages(
        getSegmentDetectionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getTextDetectionPages: bindOperationPages(
        getTextDetectionOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollectionsPages: bindOperationPages(
        listCollectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetEntriesPages: bindOperationPages(
        listDatasetEntriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDatasetLabelsPages: bindOperationPages(
        listDatasetLabelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFacesPages: bindOperationPages(listFacesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMediaAnalysisJobsPages: bindOperationPages(
        listMediaAnalysisJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectPoliciesPages: bindOperationPages(
        listProjectPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamProcessorsPages: bindOperationPages(
        listStreamProcessorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUsersPages: bindOperationPages(listUsersOperationDefinition),
    };
  },
);
