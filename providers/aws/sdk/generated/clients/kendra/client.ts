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
  AssociateEntitiesToExperienceRequest as Schemas_AssociateEntitiesToExperienceRequest,
  AssociateEntitiesToExperienceResponse as Schemas_AssociateEntitiesToExperienceResponse,
  AssociatePersonasToEntitiesRequest as Schemas_AssociatePersonasToEntitiesRequest,
  AssociatePersonasToEntitiesResponse as Schemas_AssociatePersonasToEntitiesResponse,
  BatchDeleteDocumentRequest as Schemas_BatchDeleteDocumentRequest,
  BatchDeleteDocumentResponse as Schemas_BatchDeleteDocumentResponse,
  BatchDeleteFeaturedResultsSetRequest as Schemas_BatchDeleteFeaturedResultsSetRequest,
  BatchDeleteFeaturedResultsSetResponse as Schemas_BatchDeleteFeaturedResultsSetResponse,
  BatchGetDocumentStatusRequest as Schemas_BatchGetDocumentStatusRequest,
  BatchGetDocumentStatusResponse as Schemas_BatchGetDocumentStatusResponse,
  BatchPutDocumentRequest as Schemas_BatchPutDocumentRequest,
  BatchPutDocumentResponse as Schemas_BatchPutDocumentResponse,
  ClearQuerySuggestionsRequest as Schemas_ClearQuerySuggestionsRequest,
  ConflictException as Schemas_ConflictException,
  CreateAccessControlConfigurationRequest as Schemas_CreateAccessControlConfigurationRequest,
  CreateAccessControlConfigurationResponse as Schemas_CreateAccessControlConfigurationResponse,
  CreateDataSourceRequest as Schemas_CreateDataSourceRequest,
  CreateDataSourceResponse as Schemas_CreateDataSourceResponse,
  CreateExperienceRequest as Schemas_CreateExperienceRequest,
  CreateExperienceResponse as Schemas_CreateExperienceResponse,
  CreateFaqRequest as Schemas_CreateFaqRequest,
  CreateFaqResponse as Schemas_CreateFaqResponse,
  CreateFeaturedResultsSetRequest as Schemas_CreateFeaturedResultsSetRequest,
  CreateFeaturedResultsSetResponse as Schemas_CreateFeaturedResultsSetResponse,
  CreateIndexRequest as Schemas_CreateIndexRequest,
  CreateIndexResponse as Schemas_CreateIndexResponse,
  CreateQuerySuggestionsBlockListRequest as Schemas_CreateQuerySuggestionsBlockListRequest,
  CreateQuerySuggestionsBlockListResponse as Schemas_CreateQuerySuggestionsBlockListResponse,
  CreateThesaurusRequest as Schemas_CreateThesaurusRequest,
  CreateThesaurusResponse as Schemas_CreateThesaurusResponse,
  DeleteAccessControlConfigurationRequest as Schemas_DeleteAccessControlConfigurationRequest,
  DeleteDataSourceRequest as Schemas_DeleteDataSourceRequest,
  DeleteExperienceRequest as Schemas_DeleteExperienceRequest,
  DeleteFaqRequest as Schemas_DeleteFaqRequest,
  DeleteIndexRequest as Schemas_DeleteIndexRequest,
  DeletePrincipalMappingRequest as Schemas_DeletePrincipalMappingRequest,
  DeleteQuerySuggestionsBlockListRequest as Schemas_DeleteQuerySuggestionsBlockListRequest,
  DeleteThesaurusRequest as Schemas_DeleteThesaurusRequest,
  DescribeAccessControlConfigurationRequest as Schemas_DescribeAccessControlConfigurationRequest,
  DescribeAccessControlConfigurationResponse as Schemas_DescribeAccessControlConfigurationResponse,
  DescribeDataSourceRequest as Schemas_DescribeDataSourceRequest,
  DescribeDataSourceResponse as Schemas_DescribeDataSourceResponse,
  DescribeExperienceRequest as Schemas_DescribeExperienceRequest,
  DescribeExperienceResponse as Schemas_DescribeExperienceResponse,
  DescribeFaqRequest as Schemas_DescribeFaqRequest,
  DescribeFaqResponse as Schemas_DescribeFaqResponse,
  DescribeFeaturedResultsSetRequest as Schemas_DescribeFeaturedResultsSetRequest,
  DescribeFeaturedResultsSetResponse as Schemas_DescribeFeaturedResultsSetResponse,
  DescribeIndexRequest as Schemas_DescribeIndexRequest,
  DescribeIndexResponse as Schemas_DescribeIndexResponse,
  DescribePrincipalMappingRequest as Schemas_DescribePrincipalMappingRequest,
  DescribePrincipalMappingResponse as Schemas_DescribePrincipalMappingResponse,
  DescribeQuerySuggestionsBlockListRequest as Schemas_DescribeQuerySuggestionsBlockListRequest,
  DescribeQuerySuggestionsBlockListResponse as Schemas_DescribeQuerySuggestionsBlockListResponse,
  DescribeQuerySuggestionsConfigRequest as Schemas_DescribeQuerySuggestionsConfigRequest,
  DescribeQuerySuggestionsConfigResponse as Schemas_DescribeQuerySuggestionsConfigResponse,
  DescribeThesaurusRequest as Schemas_DescribeThesaurusRequest,
  DescribeThesaurusResponse as Schemas_DescribeThesaurusResponse,
  DisassociateEntitiesFromExperienceRequest as Schemas_DisassociateEntitiesFromExperienceRequest,
  DisassociateEntitiesFromExperienceResponse as Schemas_DisassociateEntitiesFromExperienceResponse,
  DisassociatePersonasFromEntitiesRequest as Schemas_DisassociatePersonasFromEntitiesRequest,
  DisassociatePersonasFromEntitiesResponse as Schemas_DisassociatePersonasFromEntitiesResponse,
  FeaturedResultsConflictException as Schemas_FeaturedResultsConflictException,
  GetQuerySuggestionsRequest as Schemas_GetQuerySuggestionsRequest,
  GetQuerySuggestionsResponse as Schemas_GetQuerySuggestionsResponse,
  GetSnapshotsRequest as Schemas_GetSnapshotsRequest,
  GetSnapshotsResponse as Schemas_GetSnapshotsResponse,
  InternalServerException as Schemas_InternalServerException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListAccessControlConfigurationsRequest as Schemas_ListAccessControlConfigurationsRequest,
  ListAccessControlConfigurationsResponse as Schemas_ListAccessControlConfigurationsResponse,
  ListDataSourceSyncJobsRequest as Schemas_ListDataSourceSyncJobsRequest,
  ListDataSourceSyncJobsResponse as Schemas_ListDataSourceSyncJobsResponse,
  ListDataSourcesRequest as Schemas_ListDataSourcesRequest,
  ListDataSourcesResponse as Schemas_ListDataSourcesResponse,
  ListEntityPersonasRequest as Schemas_ListEntityPersonasRequest,
  ListEntityPersonasResponse as Schemas_ListEntityPersonasResponse,
  ListExperienceEntitiesRequest as Schemas_ListExperienceEntitiesRequest,
  ListExperienceEntitiesResponse as Schemas_ListExperienceEntitiesResponse,
  ListExperiencesRequest as Schemas_ListExperiencesRequest,
  ListExperiencesResponse as Schemas_ListExperiencesResponse,
  ListFaqsRequest as Schemas_ListFaqsRequest,
  ListFaqsResponse as Schemas_ListFaqsResponse,
  ListFeaturedResultsSetsRequest as Schemas_ListFeaturedResultsSetsRequest,
  ListFeaturedResultsSetsResponse as Schemas_ListFeaturedResultsSetsResponse,
  ListGroupsOlderThanOrderingIdRequest as Schemas_ListGroupsOlderThanOrderingIdRequest,
  ListGroupsOlderThanOrderingIdResponse as Schemas_ListGroupsOlderThanOrderingIdResponse,
  ListIndicesRequest as Schemas_ListIndicesRequest,
  ListIndicesResponse as Schemas_ListIndicesResponse,
  ListQuerySuggestionsBlockListsRequest as Schemas_ListQuerySuggestionsBlockListsRequest,
  ListQuerySuggestionsBlockListsResponse as Schemas_ListQuerySuggestionsBlockListsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListThesauriRequest as Schemas_ListThesauriRequest,
  ListThesauriResponse as Schemas_ListThesauriResponse,
  PutPrincipalMappingRequest as Schemas_PutPrincipalMappingRequest,
  QueryRequest as Schemas_QueryRequest,
  QueryResult as Schemas_QueryResult,
  ResourceAlreadyExistException as Schemas_ResourceAlreadyExistException,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceUnavailableException as Schemas_ResourceUnavailableException,
  RetrieveRequest as Schemas_RetrieveRequest,
  RetrieveResult as Schemas_RetrieveResult,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDataSourceSyncJobRequest as Schemas_StartDataSourceSyncJobRequest,
  StartDataSourceSyncJobResponse as Schemas_StartDataSourceSyncJobResponse,
  StopDataSourceSyncJobRequest as Schemas_StopDataSourceSyncJobRequest,
  SubmitFeedbackRequest as Schemas_SubmitFeedbackRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccessControlConfigurationRequest as Schemas_UpdateAccessControlConfigurationRequest,
  UpdateDataSourceRequest as Schemas_UpdateDataSourceRequest,
  UpdateExperienceRequest as Schemas_UpdateExperienceRequest,
  UpdateFeaturedResultsSetRequest as Schemas_UpdateFeaturedResultsSetRequest,
  UpdateFeaturedResultsSetResponse as Schemas_UpdateFeaturedResultsSetResponse,
  UpdateIndexRequest as Schemas_UpdateIndexRequest,
  UpdateQuerySuggestionsBlockListRequest as Schemas_UpdateQuerySuggestionsBlockListRequest,
  UpdateQuerySuggestionsConfigRequest as Schemas_UpdateQuerySuggestionsConfigRequest,
  UpdateThesaurusRequest as Schemas_UpdateThesaurusRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const kendraService: AwsServiceDefinition = {
  service: "com.amazonaws.kendra#AWSKendraFrontendService",
  version: "2019-02-03",
  protocol: "awsJson1_1",
  signingName: "kendra",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kendra.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kendra.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kendra.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kendra.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kendra.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kendra.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kendra-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://kendra-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kendra-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kendra-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kendra-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kendra-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kendra.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kendra.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kendra.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kendra.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kendra.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kendra.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://kendra-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://kendra-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://kendra-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://kendra-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://kendra-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://kendra-fips.{region}.api.amazonwebservices.eu",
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

const kendraErrorResourceAlreadyExistException = {
  name: "ResourceAlreadyExistException",
  retryable: null,
  schema: Schemas_ResourceAlreadyExistException,
};

const kendraErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const kendraErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const kendraErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const kendraErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const kendraErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const kendraErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const kendraErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const kendraErrorFeaturedResultsConflictException = {
  name: "FeaturedResultsConflictException",
  retryable: null,
  schema: Schemas_FeaturedResultsConflictException,
};

const kendraErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const kendraErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: Schemas_ResourceUnavailableException,
};

const kendraErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const associateEntitiesToExperienceOperation = () =>
  ({
    name: "AssociateEntitiesToExperience",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.AssociateEntitiesToExperience",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociateEntitiesToExperienceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociateEntitiesToExperienceRequest,
    output: Schemas_AssociateEntitiesToExperienceResponse,
    errors: [
      kendraErrorResourceAlreadyExistException,
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const associatePersonasToEntitiesOperation = () =>
  ({
    name: "AssociatePersonasToEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.AssociatePersonasToEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AssociatePersonasToEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AssociatePersonasToEntitiesRequest,
    output: Schemas_AssociatePersonasToEntitiesResponse,
    errors: [
      kendraErrorResourceAlreadyExistException,
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const batchDeleteDocumentOperation = () =>
  ({
    name: "BatchDeleteDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.BatchDeleteDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDeleteDocumentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDeleteDocumentRequest,
    output: Schemas_BatchDeleteDocumentResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const batchDeleteFeaturedResultsSetOperation = () =>
  ({
    name: "BatchDeleteFeaturedResultsSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.BatchDeleteFeaturedResultsSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDeleteFeaturedResultsSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDeleteFeaturedResultsSetRequest,
    output: Schemas_BatchDeleteFeaturedResultsSetResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const batchGetDocumentStatusOperation = () =>
  ({
    name: "BatchGetDocumentStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.BatchGetDocumentStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchGetDocumentStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchGetDocumentStatusRequest,
    output: Schemas_BatchGetDocumentStatusResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const batchPutDocumentOperation = () =>
  ({
    name: "BatchPutDocument",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.BatchPutDocument",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchPutDocumentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchPutDocumentRequest,
    output: Schemas_BatchPutDocumentResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const clearQuerySuggestionsOperation = () =>
  ({
    name: "ClearQuerySuggestions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ClearQuerySuggestions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ClearQuerySuggestionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ClearQuerySuggestionsRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createAccessControlConfigurationOperation = () =>
  ({
    name: "CreateAccessControlConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.CreateAccessControlConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateAccessControlConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAccessControlConfigurationRequest,
    output: Schemas_CreateAccessControlConfigurationResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createDataSourceOperation = () =>
  ({
    name: "CreateDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.CreateDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateDataSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateDataSourceRequest,
    output: Schemas_CreateDataSourceResponse,
    errors: [
      kendraErrorResourceAlreadyExistException,
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createExperienceOperation = () =>
  ({
    name: "CreateExperience",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.CreateExperience",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateExperienceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateExperienceRequest,
    output: Schemas_CreateExperienceResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createFaqOperation = () =>
  ({
    name: "CreateFaq",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.CreateFaq",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateFaqRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFaqRequest,
    output: Schemas_CreateFaqResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createFeaturedResultsSetOperation = () =>
  ({
    name: "CreateFeaturedResultsSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.CreateFeaturedResultsSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateFeaturedResultsSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateFeaturedResultsSetRequest,
    output: Schemas_CreateFeaturedResultsSetResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorFeaturedResultsConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.CreateIndex",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateIndexRequest,
    output: Schemas_CreateIndexResponse,
    errors: [
      kendraErrorResourceAlreadyExistException,
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createQuerySuggestionsBlockListOperation = () =>
  ({
    name: "CreateQuerySuggestionsBlockList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.CreateQuerySuggestionsBlockList",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateQuerySuggestionsBlockListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateQuerySuggestionsBlockListRequest,
    output: Schemas_CreateQuerySuggestionsBlockListResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const createThesaurusOperation = () =>
  ({
    name: "CreateThesaurus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.CreateThesaurus",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateThesaurusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateThesaurusRequest,
    output: Schemas_CreateThesaurusResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteAccessControlConfigurationOperation = () =>
  ({
    name: "DeleteAccessControlConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.DeleteAccessControlConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteAccessControlConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteAccessControlConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DeleteDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteDataSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteDataSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteExperienceOperation = () =>
  ({
    name: "DeleteExperience",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DeleteExperience",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteExperienceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteExperienceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteFaqOperation = () =>
  ({
    name: "DeleteFaq",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DeleteFaq",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteFaqRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteFaqRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteIndexOperation = () =>
  ({
    name: "DeleteIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DeleteIndex",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deletePrincipalMappingOperation = () =>
  ({
    name: "DeletePrincipalMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DeletePrincipalMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeletePrincipalMappingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeletePrincipalMappingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteQuerySuggestionsBlockListOperation = () =>
  ({
    name: "DeleteQuerySuggestionsBlockList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.DeleteQuerySuggestionsBlockList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteQuerySuggestionsBlockListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteQuerySuggestionsBlockListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const deleteThesaurusOperation = () =>
  ({
    name: "DeleteThesaurus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DeleteThesaurus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteThesaurusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteThesaurusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeAccessControlConfigurationOperation = () =>
  ({
    name: "DescribeAccessControlConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.DescribeAccessControlConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAccessControlConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAccessControlConfigurationRequest,
    output: Schemas_DescribeAccessControlConfigurationResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeDataSourceOperation = () =>
  ({
    name: "DescribeDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeDataSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeDataSourceRequest,
    output: Schemas_DescribeDataSourceResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeExperienceOperation = () =>
  ({
    name: "DescribeExperience",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeExperience",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeExperienceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeExperienceRequest,
    output: Schemas_DescribeExperienceResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeFaqOperation = () =>
  ({
    name: "DescribeFaq",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeFaq",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFaqRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFaqRequest,
    output: Schemas_DescribeFaqResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeFeaturedResultsSetOperation = () =>
  ({
    name: "DescribeFeaturedResultsSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeFeaturedResultsSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeFeaturedResultsSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeFeaturedResultsSetRequest,
    output: Schemas_DescribeFeaturedResultsSetResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeIndexOperation = () =>
  ({
    name: "DescribeIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeIndex",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeIndexRequest,
    output: Schemas_DescribeIndexResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describePrincipalMappingOperation = () =>
  ({
    name: "DescribePrincipalMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribePrincipalMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePrincipalMappingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePrincipalMappingRequest,
    output: Schemas_DescribePrincipalMappingResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeQuerySuggestionsBlockListOperation = () =>
  ({
    name: "DescribeQuerySuggestionsBlockList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.DescribeQuerySuggestionsBlockList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeQuerySuggestionsBlockListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeQuerySuggestionsBlockListRequest,
    output: Schemas_DescribeQuerySuggestionsBlockListResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeQuerySuggestionsConfigOperation = () =>
  ({
    name: "DescribeQuerySuggestionsConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeQuerySuggestionsConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeQuerySuggestionsConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeQuerySuggestionsConfigRequest,
    output: Schemas_DescribeQuerySuggestionsConfigResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const describeThesaurusOperation = () =>
  ({
    name: "DescribeThesaurus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.DescribeThesaurus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeThesaurusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeThesaurusRequest,
    output: Schemas_DescribeThesaurusResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const disassociateEntitiesFromExperienceOperation = () =>
  ({
    name: "DisassociateEntitiesFromExperience",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.DisassociateEntitiesFromExperience",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociateEntitiesFromExperienceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociateEntitiesFromExperienceRequest,
    output: Schemas_DisassociateEntitiesFromExperienceResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const disassociatePersonasFromEntitiesOperation = () =>
  ({
    name: "DisassociatePersonasFromEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.DisassociatePersonasFromEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DisassociatePersonasFromEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DisassociatePersonasFromEntitiesRequest,
    output: Schemas_DisassociatePersonasFromEntitiesResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const getQuerySuggestionsOperation = () =>
  ({
    name: "GetQuerySuggestions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.GetQuerySuggestions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetQuerySuggestionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetQuerySuggestionsRequest,
    output: Schemas_GetQuerySuggestionsResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const getSnapshotsOperation = () =>
  ({
    name: "GetSnapshots",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.GetSnapshots",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_GetSnapshotsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSnapshotsRequest,
    output: Schemas_GetSnapshotsResponse,
    errors: [
      kendraErrorInvalidRequestException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listAccessControlConfigurationsOperation = () =>
  ({
    name: "ListAccessControlConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.ListAccessControlConfigurations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAccessControlConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListAccessControlConfigurationsRequest,
    output: Schemas_ListAccessControlConfigurationsResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listDataSourceSyncJobsOperation = () =>
  ({
    name: "ListDataSourceSyncJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListDataSourceSyncJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataSourceSyncJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDataSourceSyncJobsRequest,
    output: Schemas_ListDataSourceSyncJobsResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
    name: "ListDataSources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListDataSources",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListDataSourcesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListDataSourcesRequest,
    output: Schemas_ListDataSourcesResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listEntityPersonasOperation = () =>
  ({
    name: "ListEntityPersonas",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListEntityPersonas",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEntityPersonasRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEntityPersonasRequest,
    output: Schemas_ListEntityPersonasResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listExperienceEntitiesOperation = () =>
  ({
    name: "ListExperienceEntities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListExperienceEntities",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExperienceEntitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExperienceEntitiesRequest,
    output: Schemas_ListExperienceEntitiesResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listExperiencesOperation = () =>
  ({
    name: "ListExperiences",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListExperiences",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListExperiencesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListExperiencesRequest,
    output: Schemas_ListExperiencesResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listFaqsOperation = () =>
  ({
    name: "ListFaqs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListFaqs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListFaqsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFaqsRequest,
    output: Schemas_ListFaqsResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listFeaturedResultsSetsOperation = () =>
  ({
    name: "ListFeaturedResultsSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListFeaturedResultsSets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListFeaturedResultsSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListFeaturedResultsSetsRequest,
    output: Schemas_ListFeaturedResultsSetsResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listGroupsOlderThanOrderingIdOperation = () =>
  ({
    name: "ListGroupsOlderThanOrderingId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListGroupsOlderThanOrderingId",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListGroupsOlderThanOrderingIdRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListGroupsOlderThanOrderingIdRequest,
    output: Schemas_ListGroupsOlderThanOrderingIdResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listIndicesOperation = () =>
  ({
    name: "ListIndices",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListIndices",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListIndicesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListIndicesRequest,
    output: Schemas_ListIndicesResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listQuerySuggestionsBlockListsOperation = () =>
  ({
    name: "ListQuerySuggestionsBlockLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListQuerySuggestionsBlockLists",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListQuerySuggestionsBlockListsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListQuerySuggestionsBlockListsRequest,
    output: Schemas_ListQuerySuggestionsBlockListsResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListTagsForResource",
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
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceUnavailableException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const listThesauriOperation = () =>
  ({
    name: "ListThesauri",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.ListThesauri",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListThesauriRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListThesauriRequest,
    output: Schemas_ListThesauriResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const putPrincipalMappingOperation = () =>
  ({
    name: "PutPrincipalMapping",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.PutPrincipalMapping",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutPrincipalMappingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutPrincipalMappingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const queryOperation = () =>
  ({
    name: "Query",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.Query",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_QueryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_QueryRequest,
    output: Schemas_QueryResult,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const retrieveOperation = () =>
  ({
    name: "Retrieve",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.Retrieve",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_RetrieveRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_RetrieveRequest,
    output: Schemas_RetrieveResult,
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const startDataSourceSyncJobOperation = () =>
  ({
    name: "StartDataSourceSyncJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.StartDataSourceSyncJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StartDataSourceSyncJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartDataSourceSyncJobRequest,
    output: Schemas_StartDataSourceSyncJobResponse,
    errors: [
      kendraErrorResourceInUseException,
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const stopDataSourceSyncJobOperation = () =>
  ({
    name: "StopDataSourceSyncJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.StopDataSourceSyncJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopDataSourceSyncJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopDataSourceSyncJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const submitFeedbackOperation = () =>
  ({
    name: "SubmitFeedback",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.SubmitFeedback",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SubmitFeedbackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SubmitFeedbackRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorResourceUnavailableException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.TagResource",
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
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceUnavailableException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UntagResource",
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
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceUnavailableException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateAccessControlConfigurationOperation = () =>
  ({
    name: "UpdateAccessControlConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.UpdateAccessControlConfiguration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateAccessControlConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateAccessControlConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UpdateDataSource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateDataSourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateDataSourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateExperienceOperation = () =>
  ({
    name: "UpdateExperience",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UpdateExperience",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateExperienceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateExperienceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateFeaturedResultsSetOperation = () =>
  ({
    name: "UpdateFeaturedResultsSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UpdateFeaturedResultsSet",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateFeaturedResultsSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateFeaturedResultsSetRequest,
    output: Schemas_UpdateFeaturedResultsSetResponse,
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorFeaturedResultsConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateIndexOperation = () =>
  ({
    name: "UpdateIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UpdateIndex",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorServiceQuotaExceededException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateQuerySuggestionsBlockListOperation = () =>
  ({
    name: "UpdateQuerySuggestionsBlockList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSKendraFrontendService.UpdateQuerySuggestionsBlockList",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateQuerySuggestionsBlockListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateQuerySuggestionsBlockListRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateQuerySuggestionsConfigOperation = () =>
  ({
    name: "UpdateQuerySuggestionsConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UpdateQuerySuggestionsConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateQuerySuggestionsConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateQuerySuggestionsConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

const updateThesaurusOperation = () =>
  ({
    name: "UpdateThesaurus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSKendraFrontendService.UpdateThesaurus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateThesaurusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateThesaurusRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      kendraErrorValidationException,
      kendraErrorAccessDeniedException,
      kendraErrorResourceNotFoundException,
      kendraErrorConflictException,
      kendraErrorThrottlingException,
      kendraErrorInternalServerException,
    ],
  }) as const;

/** Grants users or groups in your IAM Identity Center identity source access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
export const makeAssociateEntitiesToExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(associateEntitiesToExperienceOperation()),
  );

/** Defines the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
export const makeAssociatePersonasToEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(associatePersonasToEntitiesOperation()),
  );

/** Removes one or more documents from an index. The documents must have been added with the BatchPutDocument API. */
export const makeBatchDeleteDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(batchDeleteDocumentOperation()),
  );

/** Removes one or more sets of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results. */
export const makeBatchDeleteFeaturedResultsSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(batchDeleteFeaturedResultsSetOperation()),
  );

/** Returns the indexing status for one or more documents submitted with the BatchPutDocument API. */
export const makeBatchGetDocumentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(batchGetDocumentStatusOperation()),
  );

/** Adds one or more documents to an index. */
export const makeBatchPutDocument = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(batchPutDocumentOperation()),
  );

/** Clears existing query suggestions from an index. Success means AWS accepted the request. */
export const makeClearQuerySuggestions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(clearQuerySuggestionsOperation()),
  );

/** Creates an access configuration for your documents. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. */
export const makeCreateAccessControlConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      createAccessControlConfigurationOperation(),
    ),
  );

/** Creates a data source connector that you want to use with an Amazon Kendra index. */
export const makeCreateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(createDataSourceOperation()),
  );

/** Creates an Amazon Kendra experience such as a search application. For more information on creating a search application experience, including using the Python and Java SDKs, see Building a search experience with no code. */
export const makeCreateExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(createExperienceOperation()),
  );

/** Creates a set of frequently ask questions (FAQs) using a specified FAQ file stored in an Amazon S3 bucket. */
export const makeCreateFaq = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(createFaqOperation()),
  );

/** Creates a set of featured results to display at the top of the search results page. Featured results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the search results. */
export const makeCreateFeaturedResultsSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(createFeaturedResultsSetOperation()),
  );

/** Creates an Amazon Kendra index. Index creation is an asynchronous API. To determine if index creation has completed, check the Status field returned from a call to DescribeIndex. The Status field is set to ACTIVE when the index is ready to use. */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(createIndexOperation()),
  );

/** Creates a block list to exlcude certain queries from suggestions. */
export const makeCreateQuerySuggestionsBlockList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      createQuerySuggestionsBlockListOperation(),
    ),
  );

/** Creates a thesaurus for an index. The thesaurus contains a list of synonyms in Solr format. */
export const makeCreateThesaurus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(createThesaurusOperation()),
  );

/** Deletes an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. Success means AWS accepted the request. */
export const makeDeleteAccessControlConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      deleteAccessControlConfigurationOperation(),
    ),
  );

/** Deletes an Amazon Kendra data source connector. An exception is not thrown if the data source is already being deleted. While the data source is being deleted, the Status field returned by a call to the DescribeDataSource API is set to DELETING. For more information, see Deleting Data Sources. Success means AWS accepted the request. */
export const makeDeleteDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(deleteDataSourceOperation()),
  );

/** Deletes your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. Success means AWS accepted the request. */
export const makeDeleteExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(deleteExperienceOperation()),
  );

/** Removes a FAQ from an index. Success means AWS accepted the request. */
export const makeDeleteFaq = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(deleteFaqOperation()),
  );

/** Deletes an Amazon Kendra index. An exception is not thrown if the index is already being deleted. While the index is being deleted, the Status field returned by a call to the DescribeIndex API is set to DELETING. Success means AWS accepted the request. */
export const makeDeleteIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(deleteIndexOperation()),
  );

/** Deletes a group so that all users that belong to the group can no longer access documents only available to that group. Success means AWS accepted the request. */
export const makeDeletePrincipalMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(deletePrincipalMappingOperation()),
  );

/** Deletes a block list used for query suggestions for an index. Success means AWS accepted the request. */
export const makeDeleteQuerySuggestionsBlockList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      deleteQuerySuggestionsBlockListOperation(),
    ),
  );

/** Deletes an Amazon Kendra thesaurus. Success means AWS accepted the request. */
export const makeDeleteThesaurus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(deleteThesaurusOperation()),
  );

/** Gets information about an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. */
export const makeDescribeAccessControlConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      describeAccessControlConfigurationOperation(),
    ),
  );

/** Gets information about an Amazon Kendra data source connector. */
export const makeDescribeDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeDataSourceOperation()),
  );

/** Gets information about your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
export const makeDescribeExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeExperienceOperation()),
  );

/** Gets information about a FAQ. */
export const makeDescribeFaq = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeFaqOperation()),
  );

/** Gets information about a set of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results. */
export const makeDescribeFeaturedResultsSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeFeaturedResultsSetOperation()),
  );

/** Gets information about an Amazon Kendra index. */
export const makeDescribeIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeIndexOperation()),
  );

/** Describes the processing of PUT and DELETE actions for mapping users to their groups. This includes information on the status of actions currently processing or yet to be processed, when actions were last updated, when actions were received by Amazon Kendra, the latest action that should process and apply after other actions, and useful error messages if an action could not be processed. */
export const makeDescribePrincipalMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describePrincipalMappingOperation()),
  );

/** Gets information about a block list used for query suggestions for an index. */
export const makeDescribeQuerySuggestionsBlockList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      describeQuerySuggestionsBlockListOperation(),
    ),
  );

/** Gets information on the settings of query suggestions for an index. */
export const makeDescribeQuerySuggestionsConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeQuerySuggestionsConfigOperation()),
  );

/** Gets information about an Amazon Kendra thesaurus. */
export const makeDescribeThesaurus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(describeThesaurusOperation()),
  );

/** Prevents users or groups in your IAM Identity Center identity source from accessing your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
export const makeDisassociateEntitiesFromExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      disassociateEntitiesFromExperienceOperation(),
    ),
  );

/** Removes the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
export const makeDisassociatePersonasFromEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      disassociatePersonasFromEntitiesOperation(),
    ),
  );

/** Fetches the queries that are suggested to your users. */
export const makeGetQuerySuggestions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(getQuerySuggestionsOperation()),
  );

/** Retrieves search metrics data. The data provides a snapshot of how your users interact with your search application and how effective the application is. This call returns one page. Use getSnapshotsPages to read subsequent pages. */
export const makeGetSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(getSnapshotsOperation()),
  );

/** Lists one or more access control configurations for an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. This call returns one page. Use listAccessControlConfigurationsPages to read subsequent pages. */
export const makeListAccessControlConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      listAccessControlConfigurationsOperation(),
    ),
  );

/** Gets statistics about synchronizing a data source connector. This call returns one page. Use listDataSourceSyncJobsPages to read subsequent pages. */
export const makeListDataSourceSyncJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listDataSourceSyncJobsOperation()),
  );

/** Lists the data source connectors that you have created. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listDataSourcesOperation()),
  );

/** Lists specific permissions of users and groups with access to your Amazon Kendra experience. This call returns one page. Use listEntityPersonasPages to read subsequent pages. */
export const makeListEntityPersonas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listEntityPersonasOperation()),
  );

/** Lists users or groups in your IAM Identity Center identity source that are granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. This call returns one page. Use listExperienceEntitiesPages to read subsequent pages. */
export const makeListExperienceEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listExperienceEntitiesOperation()),
  );

/** Lists one or more Amazon Kendra experiences. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. This call returns one page. Use listExperiencesPages to read subsequent pages. */
export const makeListExperiences = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listExperiencesOperation()),
  );

/** Gets a list of FAQs associated with an index. This call returns one page. Use listFaqsPages to read subsequent pages. */
export const makeListFaqs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listFaqsOperation()),
  );

/** Lists all your sets of featured results for a given index. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results. */
export const makeListFeaturedResultsSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listFeaturedResultsSetsOperation()),
  );

/** Provides a list of groups that are mapped to users before a given ordering or timestamp identifier. This call returns one page. Use listGroupsOlderThanOrderingIdPages to read subsequent pages. */
export const makeListGroupsOlderThanOrderingId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listGroupsOlderThanOrderingIdOperation()),
  );

/** Lists the Amazon Kendra indexes that you created. This call returns one page. Use listIndicesPages to read subsequent pages. */
export const makeListIndices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listIndicesOperation()),
  );

/** Lists the block lists used for query suggestions for an index. This call returns one page. Use listQuerySuggestionsBlockListsPages to read subsequent pages. */
export const makeListQuerySuggestionsBlockLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listQuerySuggestionsBlockListsOperation()),
  );

/** Gets a list of tags associated with a resource. Indexes, FAQs, data sources, and other resources can have tags associated with them. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listTagsForResourceOperation()),
  );

/** Lists the thesauri for an index. This call returns one page. Use listThesauriPages to read subsequent pages. */
export const makeListThesauri = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(listThesauriOperation()),
  );

/** Maps users to their groups so that you only need to provide the user ID when you issue the query. Success means AWS accepted the request. */
export const makePutPrincipalMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(putPrincipalMappingOperation()),
  );

/** Searches an index given an input query. */
export const makeQuery = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(queryOperation()),
  );

/** Retrieves relevant passages or text excerpts given an input query. */
export const makeRetrieve = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(retrieveOperation()),
  );

/** Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a ResourceInUseException exception. */
export const makeStartDataSourceSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(startDataSourceSyncJobOperation()),
  );

/** Stops a synchronization job that is currently running. You can't stop a scheduled synchronization job. Success means AWS accepted the request. */
export const makeStopDataSourceSyncJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(stopDataSourceSyncJobOperation()),
  );

/** Enables you to provide feedback to Amazon Kendra to improve the performance of your index. Success means AWS accepted the request. */
export const makeSubmitFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(submitFeedbackOperation()),
  );

/** Adds the specified tag to the specified index, FAQ, data source, or other resource. If the tag already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(tagResourceOperation()),
  );

/** Removes a tag from an index, FAQ, data source, or other resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(untagResourceOperation()),
  );

/** Updates an access control configuration for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. Success means AWS accepted the request. */
export const makeUpdateAccessControlConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      updateAccessControlConfigurationOperation(),
    ),
  );

/** Updates an Amazon Kendra data source connector. Success means AWS accepted the request. */
export const makeUpdateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(updateDataSourceOperation()),
  );

/** Updates your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. Success means AWS accepted the request. */
export const makeUpdateExperience = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(updateExperienceOperation()),
  );

/** Updates a set of featured results. Features results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match of a query, then one or more specific documents are featured in the search results. */
export const makeUpdateFeaturedResultsSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(updateFeaturedResultsSetOperation()),
  );

/** Updates an Amazon Kendra index. Success means AWS accepted the request. */
export const makeUpdateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(updateIndexOperation()),
  );

/** Updates a block list used for query suggestions for an index. Success means AWS accepted the request. */
export const makeUpdateQuerySuggestionsBlockList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(
      updateQuerySuggestionsBlockListOperation(),
    ),
  );

/** Updates the settings of query suggestions for an index. Success means AWS accepted the request. */
export const makeUpdateQuerySuggestionsConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(updateQuerySuggestionsConfigOperation()),
  );

/** Updates a thesaurus for an index. Success means AWS accepted the request. */
export const makeUpdateThesaurus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(kendraService)(updateThesaurusOperation()),
  );

/** The makeKendraClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKendraClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(kendraService);
    const bindOperationPages = aws.bindOperationPages(kendraService);
    const getSnapshotsOperationDefinition = getSnapshotsOperation();
    const listAccessControlConfigurationsOperationDefinition =
      listAccessControlConfigurationsOperation();
    const listDataSourceSyncJobsOperationDefinition =
      listDataSourceSyncJobsOperation();
    const listDataSourcesOperationDefinition = listDataSourcesOperation();
    const listEntityPersonasOperationDefinition = listEntityPersonasOperation();
    const listExperienceEntitiesOperationDefinition =
      listExperienceEntitiesOperation();
    const listExperiencesOperationDefinition = listExperiencesOperation();
    const listFaqsOperationDefinition = listFaqsOperation();
    const listGroupsOlderThanOrderingIdOperationDefinition =
      listGroupsOlderThanOrderingIdOperation();
    const listIndicesOperationDefinition = listIndicesOperation();
    const listQuerySuggestionsBlockListsOperationDefinition =
      listQuerySuggestionsBlockListsOperation();
    const listThesauriOperationDefinition = listThesauriOperation();
    return {
      /** Grants users or groups in your IAM Identity Center identity source access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
      associateEntitiesToExperience: bindOperation(
        associateEntitiesToExperienceOperation(),
      ),
      /** Defines the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
      associatePersonasToEntities: bindOperation(
        associatePersonasToEntitiesOperation(),
      ),
      /** Removes one or more documents from an index. The documents must have been added with the BatchPutDocument API. */
      batchDeleteDocument: bindOperation(batchDeleteDocumentOperation()),
      /** Removes one or more sets of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results. */
      batchDeleteFeaturedResultsSet: bindOperation(
        batchDeleteFeaturedResultsSetOperation(),
      ),
      /** Returns the indexing status for one or more documents submitted with the BatchPutDocument API. */
      batchGetDocumentStatus: bindOperation(batchGetDocumentStatusOperation()),
      /** Adds one or more documents to an index. */
      batchPutDocument: bindOperation(batchPutDocumentOperation()),
      /** Clears existing query suggestions from an index. Success means AWS accepted the request. */
      clearQuerySuggestions: bindOperation(clearQuerySuggestionsOperation()),
      /** Creates an access configuration for your documents. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. */
      createAccessControlConfiguration: bindOperation(
        createAccessControlConfigurationOperation(),
      ),
      /** Creates a data source connector that you want to use with an Amazon Kendra index. */
      createDataSource: bindOperation(createDataSourceOperation()),
      /** Creates an Amazon Kendra experience such as a search application. For more information on creating a search application experience, including using the Python and Java SDKs, see Building a search experience with no code. */
      createExperience: bindOperation(createExperienceOperation()),
      /** Creates a set of frequently ask questions (FAQs) using a specified FAQ file stored in an Amazon S3 bucket. */
      createFaq: bindOperation(createFaqOperation()),
      /** Creates a set of featured results to display at the top of the search results page. Featured results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match, then one or more specific documents are featured in the search results. */
      createFeaturedResultsSet: bindOperation(
        createFeaturedResultsSetOperation(),
      ),
      /** Creates an Amazon Kendra index. Index creation is an asynchronous API. To determine if index creation has completed, check the Status field returned from a call to DescribeIndex. The Status field is set to ACTIVE when the index is ready to use. */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates a block list to exlcude certain queries from suggestions. */
      createQuerySuggestionsBlockList: bindOperation(
        createQuerySuggestionsBlockListOperation(),
      ),
      /** Creates a thesaurus for an index. The thesaurus contains a list of synonyms in Solr format. */
      createThesaurus: bindOperation(createThesaurusOperation()),
      /** Deletes an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. Success means AWS accepted the request. */
      deleteAccessControlConfiguration: bindOperation(
        deleteAccessControlConfigurationOperation(),
      ),
      /** Deletes an Amazon Kendra data source connector. An exception is not thrown if the data source is already being deleted. While the data source is being deleted, the Status field returned by a call to the DescribeDataSource API is set to DELETING. For more information, see Deleting Data Sources. Success means AWS accepted the request. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Deletes your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. Success means AWS accepted the request. */
      deleteExperience: bindOperation(deleteExperienceOperation()),
      /** Removes a FAQ from an index. Success means AWS accepted the request. */
      deleteFaq: bindOperation(deleteFaqOperation()),
      /** Deletes an Amazon Kendra index. An exception is not thrown if the index is already being deleted. While the index is being deleted, the Status field returned by a call to the DescribeIndex API is set to DELETING. Success means AWS accepted the request. */
      deleteIndex: bindOperation(deleteIndexOperation()),
      /** Deletes a group so that all users that belong to the group can no longer access documents only available to that group. Success means AWS accepted the request. */
      deletePrincipalMapping: bindOperation(deletePrincipalMappingOperation()),
      /** Deletes a block list used for query suggestions for an index. Success means AWS accepted the request. */
      deleteQuerySuggestionsBlockList: bindOperation(
        deleteQuerySuggestionsBlockListOperation(),
      ),
      /** Deletes an Amazon Kendra thesaurus. Success means AWS accepted the request. */
      deleteThesaurus: bindOperation(deleteThesaurusOperation()),
      /** Gets information about an access control configuration that you created for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. */
      describeAccessControlConfiguration: bindOperation(
        describeAccessControlConfigurationOperation(),
      ),
      /** Gets information about an Amazon Kendra data source connector. */
      describeDataSource: bindOperation(describeDataSourceOperation()),
      /** Gets information about your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
      describeExperience: bindOperation(describeExperienceOperation()),
      /** Gets information about a FAQ. */
      describeFaq: bindOperation(describeFaqOperation()),
      /** Gets information about a set of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results. */
      describeFeaturedResultsSet: bindOperation(
        describeFeaturedResultsSetOperation(),
      ),
      /** Gets information about an Amazon Kendra index. */
      describeIndex: bindOperation(describeIndexOperation()),
      /** Describes the processing of PUT and DELETE actions for mapping users to their groups. This includes information on the status of actions currently processing or yet to be processed, when actions were last updated, when actions were received by Amazon Kendra, the latest action that should process and apply after other actions, and useful error messages if an action could not be processed. */
      describePrincipalMapping: bindOperation(
        describePrincipalMappingOperation(),
      ),
      /** Gets information about a block list used for query suggestions for an index. */
      describeQuerySuggestionsBlockList: bindOperation(
        describeQuerySuggestionsBlockListOperation(),
      ),
      /** Gets information on the settings of query suggestions for an index. */
      describeQuerySuggestionsConfig: bindOperation(
        describeQuerySuggestionsConfigOperation(),
      ),
      /** Gets information about an Amazon Kendra thesaurus. */
      describeThesaurus: bindOperation(describeThesaurusOperation()),
      /** Prevents users or groups in your IAM Identity Center identity source from accessing your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
      disassociateEntitiesFromExperience: bindOperation(
        disassociateEntitiesFromExperienceOperation(),
      ),
      /** Removes the specific permissions of users or groups in your IAM Identity Center identity source with access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. */
      disassociatePersonasFromEntities: bindOperation(
        disassociatePersonasFromEntitiesOperation(),
      ),
      /** Fetches the queries that are suggested to your users. */
      getQuerySuggestions: bindOperation(getQuerySuggestionsOperation()),
      /** Retrieves search metrics data. The data provides a snapshot of how your users interact with your search application and how effective the application is. This call returns one page. Use getSnapshotsPages to read subsequent pages. */
      getSnapshots: bindOperation(getSnapshotsOperationDefinition),
      /** Lists one or more access control configurations for an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. This call returns one page. Use listAccessControlConfigurationsPages to read subsequent pages. */
      listAccessControlConfigurations: bindOperation(
        listAccessControlConfigurationsOperationDefinition,
      ),
      /** Gets statistics about synchronizing a data source connector. This call returns one page. Use listDataSourceSyncJobsPages to read subsequent pages. */
      listDataSourceSyncJobs: bindOperation(
        listDataSourceSyncJobsOperationDefinition,
      ),
      /** Lists the data source connectors that you have created. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
      listDataSources: bindOperation(listDataSourcesOperationDefinition),
      /** Lists specific permissions of users and groups with access to your Amazon Kendra experience. This call returns one page. Use listEntityPersonasPages to read subsequent pages. */
      listEntityPersonas: bindOperation(listEntityPersonasOperationDefinition),
      /** Lists users or groups in your IAM Identity Center identity source that are granted access to your Amazon Kendra experience. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. This call returns one page. Use listExperienceEntitiesPages to read subsequent pages. */
      listExperienceEntities: bindOperation(
        listExperienceEntitiesOperationDefinition,
      ),
      /** Lists one or more Amazon Kendra experiences. You can create an Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. This call returns one page. Use listExperiencesPages to read subsequent pages. */
      listExperiences: bindOperation(listExperiencesOperationDefinition),
      /** Gets a list of FAQs associated with an index. This call returns one page. Use listFaqsPages to read subsequent pages. */
      listFaqs: bindOperation(listFaqsOperationDefinition),
      /** Lists all your sets of featured results for a given index. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results. */
      listFeaturedResultsSets: bindOperation(
        listFeaturedResultsSetsOperation(),
      ),
      /** Provides a list of groups that are mapped to users before a given ordering or timestamp identifier. This call returns one page. Use listGroupsOlderThanOrderingIdPages to read subsequent pages. */
      listGroupsOlderThanOrderingId: bindOperation(
        listGroupsOlderThanOrderingIdOperationDefinition,
      ),
      /** Lists the Amazon Kendra indexes that you created. This call returns one page. Use listIndicesPages to read subsequent pages. */
      listIndices: bindOperation(listIndicesOperationDefinition),
      /** Lists the block lists used for query suggestions for an index. This call returns one page. Use listQuerySuggestionsBlockListsPages to read subsequent pages. */
      listQuerySuggestionsBlockLists: bindOperation(
        listQuerySuggestionsBlockListsOperationDefinition,
      ),
      /** Gets a list of tags associated with a resource. Indexes, FAQs, data sources, and other resources can have tags associated with them. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the thesauri for an index. This call returns one page. Use listThesauriPages to read subsequent pages. */
      listThesauri: bindOperation(listThesauriOperationDefinition),
      /** Maps users to their groups so that you only need to provide the user ID when you issue the query. Success means AWS accepted the request. */
      putPrincipalMapping: bindOperation(putPrincipalMappingOperation()),
      /** Searches an index given an input query. */
      query: bindOperation(queryOperation()),
      /** Retrieves relevant passages or text excerpts given an input query. */
      retrieve: bindOperation(retrieveOperation()),
      /** Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a ResourceInUseException exception. */
      startDataSourceSyncJob: bindOperation(startDataSourceSyncJobOperation()),
      /** Stops a synchronization job that is currently running. You can't stop a scheduled synchronization job. Success means AWS accepted the request. */
      stopDataSourceSyncJob: bindOperation(stopDataSourceSyncJobOperation()),
      /** Enables you to provide feedback to Amazon Kendra to improve the performance of your index. Success means AWS accepted the request. */
      submitFeedback: bindOperation(submitFeedbackOperation()),
      /** Adds the specified tag to the specified index, FAQ, data source, or other resource. If the tag already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from an index, FAQ, data source, or other resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an access control configuration for your documents in an index. This includes user and group access information for your documents. This is useful for user context filtering, where search results are filtered based on the user or their group access to documents. Success means AWS accepted the request. */
      updateAccessControlConfiguration: bindOperation(
        updateAccessControlConfigurationOperation(),
      ),
      /** Updates an Amazon Kendra data source connector. Success means AWS accepted the request. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Updates your Amazon Kendra experience such as a search application. For more information on creating a search application experience, see Building a search experience with no code. Success means AWS accepted the request. */
      updateExperience: bindOperation(updateExperienceOperation()),
      /** Updates a set of featured results. Features results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match of a query, then one or more specific documents are featured in the search results. */
      updateFeaturedResultsSet: bindOperation(
        updateFeaturedResultsSetOperation(),
      ),
      /** Updates an Amazon Kendra index. Success means AWS accepted the request. */
      updateIndex: bindOperation(updateIndexOperation()),
      /** Updates a block list used for query suggestions for an index. Success means AWS accepted the request. */
      updateQuerySuggestionsBlockList: bindOperation(
        updateQuerySuggestionsBlockListOperation(),
      ),
      /** Updates the settings of query suggestions for an index. Success means AWS accepted the request. */
      updateQuerySuggestionsConfig: bindOperation(
        updateQuerySuggestionsConfigOperation(),
      ),
      /** Updates a thesaurus for an index. Success means AWS accepted the request. */
      updateThesaurus: bindOperation(updateThesaurusOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSnapshotsPages: bindOperationPages(getSnapshotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessControlConfigurationsPages: bindOperationPages(
        listAccessControlConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourceSyncJobsPages: bindOperationPages(
        listDataSourceSyncJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourcesPages: bindOperationPages(
        listDataSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntityPersonasPages: bindOperationPages(
        listEntityPersonasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperienceEntitiesPages: bindOperationPages(
        listExperienceEntitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExperiencesPages: bindOperationPages(
        listExperiencesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFaqsPages: bindOperationPages(listFaqsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroupsOlderThanOrderingIdPages: bindOperationPages(
        listGroupsOlderThanOrderingIdOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIndicesPages: bindOperationPages(listIndicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQuerySuggestionsBlockListsPages: bindOperationPages(
        listQuerySuggestionsBlockListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listThesauriPages: bindOperationPages(listThesauriOperationDefinition),
    };
  },
);
