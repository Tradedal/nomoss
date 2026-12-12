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
  ApplyArchiveRuleRequest as Schemas_ApplyArchiveRuleRequest,
  CancelPolicyGenerationRequest as Schemas_CancelPolicyGenerationRequest,
  CheckAccessNotGrantedRequest as Schemas_CheckAccessNotGrantedRequest,
  CheckAccessNotGrantedResponseContent as Schemas_CheckAccessNotGrantedResponseContent,
  CheckNoNewAccessRequest as Schemas_CheckNoNewAccessRequest,
  CheckNoNewAccessResponseContent as Schemas_CheckNoNewAccessResponseContent,
  CheckNoPublicAccessRequest as Schemas_CheckNoPublicAccessRequest,
  CheckNoPublicAccessResponseContent as Schemas_CheckNoPublicAccessResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAccessPreviewRequest as Schemas_CreateAccessPreviewRequest,
  CreateAccessPreviewResponseContent as Schemas_CreateAccessPreviewResponseContent,
  CreateAnalyzerRequest as Schemas_CreateAnalyzerRequest,
  CreateAnalyzerResponseContent as Schemas_CreateAnalyzerResponseContent,
  CreateArchiveRuleRequest as Schemas_CreateArchiveRuleRequest,
  CreateServiceLinkedAnalyzerRequest as Schemas_CreateServiceLinkedAnalyzerRequest,
  CreateServiceLinkedAnalyzerResponseContent as Schemas_CreateServiceLinkedAnalyzerResponseContent,
  DeleteAnalyzerRequest as Schemas_DeleteAnalyzerRequest,
  DeleteArchiveRuleRequest as Schemas_DeleteArchiveRuleRequest,
  DeleteServiceLinkedAnalyzerRequest as Schemas_DeleteServiceLinkedAnalyzerRequest,
  GenerateFindingRecommendationRequest as Schemas_GenerateFindingRecommendationRequest,
  GetAccessPreviewRequest as Schemas_GetAccessPreviewRequest,
  GetAccessPreviewResponseContent as Schemas_GetAccessPreviewResponseContent,
  GetAnalyzedResourceRequest as Schemas_GetAnalyzedResourceRequest,
  GetAnalyzedResourceResponseContent as Schemas_GetAnalyzedResourceResponseContent,
  GetAnalyzerRequest as Schemas_GetAnalyzerRequest,
  GetAnalyzerResponseContent as Schemas_GetAnalyzerResponseContent,
  GetArchiveRuleRequest as Schemas_GetArchiveRuleRequest,
  GetArchiveRuleResponseContent as Schemas_GetArchiveRuleResponseContent,
  GetFindingRecommendationRequest as Schemas_GetFindingRecommendationRequest,
  GetFindingRecommendationResponseContent as Schemas_GetFindingRecommendationResponseContent,
  GetFindingRequest as Schemas_GetFindingRequest,
  GetFindingResponseContent as Schemas_GetFindingResponseContent,
  GetFindingsStatisticsRequest as Schemas_GetFindingsStatisticsRequest,
  GetFindingsStatisticsResponseContent as Schemas_GetFindingsStatisticsResponseContent,
  GetFindingV2Request as Schemas_GetFindingV2Request,
  GetFindingV2ResponseContent as Schemas_GetFindingV2ResponseContent,
  GetGeneratedPolicyRequest as Schemas_GetGeneratedPolicyRequest,
  GetGeneratedPolicyResponseContent as Schemas_GetGeneratedPolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListAccessPreviewFindingsRequest as Schemas_ListAccessPreviewFindingsRequest,
  ListAccessPreviewFindingsResponseContent as Schemas_ListAccessPreviewFindingsResponseContent,
  ListAccessPreviewsRequest as Schemas_ListAccessPreviewsRequest,
  ListAccessPreviewsResponseContent as Schemas_ListAccessPreviewsResponseContent,
  ListAnalyzedResourcesRequest as Schemas_ListAnalyzedResourcesRequest,
  ListAnalyzedResourcesResponseContent as Schemas_ListAnalyzedResourcesResponseContent,
  ListAnalyzersRequest as Schemas_ListAnalyzersRequest,
  ListAnalyzersResponseContent as Schemas_ListAnalyzersResponseContent,
  ListArchiveRulesRequest as Schemas_ListArchiveRulesRequest,
  ListArchiveRulesResponseContent as Schemas_ListArchiveRulesResponseContent,
  ListFindingsRequest as Schemas_ListFindingsRequest,
  ListFindingsResponseContent as Schemas_ListFindingsResponseContent,
  ListFindingsV2Request as Schemas_ListFindingsV2Request,
  ListFindingsV2ResponseContent as Schemas_ListFindingsV2ResponseContent,
  ListPolicyGenerationsRequest as Schemas_ListPolicyGenerationsRequest,
  ListPolicyGenerationsResponseContent as Schemas_ListPolicyGenerationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartPolicyGenerationRequest as Schemas_StartPolicyGenerationRequest,
  StartPolicyGenerationResponseContent as Schemas_StartPolicyGenerationResponseContent,
  StartResourceScanRequest as Schemas_StartResourceScanRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAnalyzerRequest as Schemas_UpdateAnalyzerRequest,
  UpdateAnalyzerResponseContent as Schemas_UpdateAnalyzerResponseContent,
  UpdateArchiveRuleRequest as Schemas_UpdateArchiveRuleRequest,
  UpdateFindingsRequest as Schemas_UpdateFindingsRequest,
  ValidatePolicyRequest as Schemas_ValidatePolicyRequest,
  ValidatePolicyResponseContent as Schemas_ValidatePolicyResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const accessAnalyzerService: AwsServiceDefinition = {
  service: "com.amazonaws.accessanalyzer#AccessAnalyzer",
  version: "2019-11-01",
  protocol: "restJson1",
  signingName: "access-analyzer",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://access-analyzer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://access-analyzer.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://access-analyzer.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://access-analyzer.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://access-analyzer.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://access-analyzer.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://access-analyzer-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://access-analyzer.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://access-analyzer-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://access-analyzer-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://access-analyzer-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://access-analyzer-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://access-analyzer-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://access-analyzer.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://access-analyzer.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://access-analyzer.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://access-analyzer.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://access-analyzer.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://access-analyzer.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://access-analyzer-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://access-analyzer-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://access-analyzer-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://access-analyzer-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://access-analyzer-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://access-analyzer-fips.{region}.api.amazonwebservices.eu",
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

const accessAnalyzerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const accessAnalyzerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const accessAnalyzerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const accessAnalyzerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const accessAnalyzerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const accessAnalyzerErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const accessAnalyzerErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: {},
  schema: Schemas_UnprocessableEntityException,
};

const accessAnalyzerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const accessAnalyzerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const applyArchiveRuleOperation = () =>
  ({
    name: "ApplyArchiveRule",
    method: "PUT",
    path: "/archive-rule",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ApplyArchiveRuleRequest.mapFields(
        FxStruct_pick(["clientToken", "ruleName", "analyzerArn"]),
      ),
    },
    input: Schemas_ApplyArchiveRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const cancelPolicyGenerationOperation = () =>
  ({
    name: "CancelPolicyGeneration",
    method: "PUT",
    path: "/policy/generation/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelPolicyGenerationRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
    },
    input: Schemas_CancelPolicyGenerationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const checkAccessNotGrantedOperation = () =>
  ({
    name: "CheckAccessNotGranted",
    method: "POST",
    path: "/policy/check-access-not-granted",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CheckAccessNotGrantedRequest.mapFields(
        FxStruct_pick(["policyDocument", "access", "policyType"]),
      ),
    },
    input: Schemas_CheckAccessNotGrantedRequest,
    output: Schemas_CheckAccessNotGrantedResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorInvalidParameterException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorUnprocessableEntityException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const checkNoNewAccessOperation = () =>
  ({
    name: "CheckNoNewAccess",
    method: "POST",
    path: "/policy/check-no-new-access",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CheckNoNewAccessRequest.mapFields(
        FxStruct_pick([
          "newPolicyDocument",
          "policyType",
          "existingPolicyDocument",
        ]),
      ),
    },
    input: Schemas_CheckNoNewAccessRequest,
    output: Schemas_CheckNoNewAccessResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorInvalidParameterException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorUnprocessableEntityException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const checkNoPublicAccessOperation = () =>
  ({
    name: "CheckNoPublicAccess",
    method: "POST",
    path: "/policy/check-no-public-access",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CheckNoPublicAccessRequest.mapFields(
        FxStruct_pick(["policyDocument", "resourceType"]),
      ),
    },
    input: Schemas_CheckNoPublicAccessRequest,
    output: Schemas_CheckNoPublicAccessResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorInvalidParameterException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorUnprocessableEntityException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const createAccessPreviewOperation = () =>
  ({
    name: "CreateAccessPreview",
    method: "PUT",
    path: "/access-preview",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAccessPreviewRequest.mapFields(
        FxStruct_pick(["configurations", "clientToken", "analyzerArn"]),
      ),
    },
    input: Schemas_CreateAccessPreviewRequest,
    output: Schemas_CreateAccessPreviewResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorServiceQuotaExceededException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const createAnalyzerOperation = () =>
  ({
    name: "CreateAnalyzer",
    method: "PUT",
    path: "/analyzer",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAnalyzerRequest.mapFields(
        FxStruct_pick([
          "analyzerName",
          "configuration",
          "clientToken",
          "type",
          "archiveRules",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAnalyzerRequest,
    output: Schemas_CreateAnalyzerResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorServiceQuotaExceededException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const createArchiveRuleOperation = () =>
  ({
    name: "CreateArchiveRule",
    method: "PUT",
    path: "/analyzer/:analyzerName/archive-rule",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateArchiveRuleRequest.mapFields(
        FxStruct_pick(["analyzerName"]),
      ),
      payload: Schemas_CreateArchiveRuleRequest.mapFields(
        FxStruct_pick(["filter", "clientToken", "ruleName"]),
      ),
    },
    input: Schemas_CreateArchiveRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorServiceQuotaExceededException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const createServiceLinkedAnalyzerOperation = () =>
  ({
    name: "CreateServiceLinkedAnalyzer",
    method: "PUT",
    path: "/service-linked-analyzer",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceLinkedAnalyzerRequest.mapFields(
        FxStruct_pick(["configuration", "clientToken", "type", "archiveRules"]),
      ),
    },
    input: Schemas_CreateServiceLinkedAnalyzerRequest,
    output: Schemas_CreateServiceLinkedAnalyzerResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorServiceQuotaExceededException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const deleteAnalyzerOperation = () =>
  ({
    name: "DeleteAnalyzer",
    method: "DELETE",
    path: "/analyzer/:analyzerName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteAnalyzerRequest.mapFields(
        FxStruct_pick(["analyzerName"]),
      ),
      query: Schemas_DeleteAnalyzerRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAnalyzerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const deleteArchiveRuleOperation = () =>
  ({
    name: "DeleteArchiveRule",
    method: "DELETE",
    path: "/analyzer/:analyzerName/archive-rule/:ruleName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteArchiveRuleRequest.mapFields(
        FxStruct_pick(["analyzerName", "ruleName"]),
      ),
      query: Schemas_DeleteArchiveRuleRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteArchiveRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const deleteServiceLinkedAnalyzerOperation = () =>
  ({
    name: "DeleteServiceLinkedAnalyzer",
    method: "DELETE",
    path: "/service-linked-analyzer/:analyzerName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteServiceLinkedAnalyzerRequest.mapFields(
        FxStruct_pick(["analyzerName"]),
      ),
      query: Schemas_DeleteServiceLinkedAnalyzerRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteServiceLinkedAnalyzerRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const generateFindingRecommendationOperation = () =>
  ({
    name: "GenerateFindingRecommendation",
    method: "POST",
    path: "/recommendation/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GenerateFindingRecommendationRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_GenerateFindingRecommendationRequest.mapFields(
        FxStruct_pick(["analyzerArn"]),
      ),
    },
    input: Schemas_GenerateFindingRecommendationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getAccessPreviewOperation = () =>
  ({
    name: "GetAccessPreview",
    method: "GET",
    path: "/access-preview/:accessPreviewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccessPreviewRequest.mapFields(
        FxStruct_pick(["accessPreviewId"]),
      ),
      query: Schemas_GetAccessPreviewRequest.mapFields(
        FxStruct_pick(["analyzerArn"]),
      ),
    },
    input: Schemas_GetAccessPreviewRequest,
    output: Schemas_GetAccessPreviewResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getAnalyzedResourceOperation = () =>
  ({
    name: "GetAnalyzedResource",
    method: "GET",
    path: "/analyzed-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetAnalyzedResourceRequest.mapFields(
        FxStruct_pick(["resourceArn", "analyzerArn"]),
      ),
    },
    input: Schemas_GetAnalyzedResourceRequest,
    output: Schemas_GetAnalyzedResourceResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getAnalyzerOperation = () =>
  ({
    name: "GetAnalyzer",
    method: "GET",
    path: "/analyzer/:analyzerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAnalyzerRequest.mapFields(
        FxStruct_pick(["analyzerName"]),
      ),
    },
    input: Schemas_GetAnalyzerRequest,
    output: Schemas_GetAnalyzerResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getArchiveRuleOperation = () =>
  ({
    name: "GetArchiveRule",
    method: "GET",
    path: "/analyzer/:analyzerName/archive-rule/:ruleName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetArchiveRuleRequest.mapFields(
        FxStruct_pick(["analyzerName", "ruleName"]),
      ),
    },
    input: Schemas_GetArchiveRuleRequest,
    output: Schemas_GetArchiveRuleResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getFindingOperation = () =>
  ({
    name: "GetFinding",
    method: "GET",
    path: "/finding/:id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingRequest.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetFindingRequest.mapFields(
        FxStruct_pick(["analyzerArn"]),
      ),
    },
    input: Schemas_GetFindingRequest,
    output: Schemas_GetFindingResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getFindingRecommendationOperation = () =>
  ({
    name: "GetFindingRecommendation",
    method: "GET",
    path: "/recommendation/:id",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingRecommendationRequest.mapFields(
        FxStruct_pick(["id"]),
      ),
      query: Schemas_GetFindingRecommendationRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "analyzerArn"]),
      ),
    },
    input: Schemas_GetFindingRecommendationRequest,
    output: Schemas_GetFindingRecommendationResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getFindingV2Operation = () =>
  ({
    name: "GetFindingV2",
    method: "GET",
    path: "/findingv2/:id",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFindingV2Request.mapFields(FxStruct_pick(["id"])),
      query: Schemas_GetFindingV2Request.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "analyzerArn"]),
      ),
    },
    input: Schemas_GetFindingV2Request,
    output: Schemas_GetFindingV2ResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getFindingsStatisticsOperation = () =>
  ({
    name: "GetFindingsStatistics",
    method: "POST",
    path: "/analyzer/findings/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetFindingsStatisticsRequest.mapFields(
        FxStruct_pick(["analyzerArn"]),
      ),
    },
    input: Schemas_GetFindingsStatisticsRequest,
    output: Schemas_GetFindingsStatisticsResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const getGeneratedPolicyOperation = () =>
  ({
    name: "GetGeneratedPolicy",
    method: "GET",
    path: "/policy/generation/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGeneratedPolicyRequest.mapFields(
        FxStruct_pick(["jobId"]),
      ),
      query: Schemas_GetGeneratedPolicyRequest.mapFields(
        FxStruct_pick([
          "includeResourcePlaceholders",
          "includeServiceLevelTemplate",
        ]),
      ),
    },
    input: Schemas_GetGeneratedPolicyRequest,
    output: Schemas_GetGeneratedPolicyResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listAccessPreviewFindingsOperation = () =>
  ({
    name: "ListAccessPreviewFindings",
    method: "POST",
    path: "/access-preview/:accessPreviewId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAccessPreviewFindingsRequest.mapFields(
        FxStruct_pick(["accessPreviewId"]),
      ),
      payload: Schemas_ListAccessPreviewFindingsRequest.mapFields(
        FxStruct_pick(["filter", "nextToken", "maxResults", "analyzerArn"]),
      ),
    },
    input: Schemas_ListAccessPreviewFindingsRequest,
    output: Schemas_ListAccessPreviewFindingsResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listAccessPreviewsOperation = () =>
  ({
    name: "ListAccessPreviews",
    method: "GET",
    path: "/access-preview",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccessPreviewsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "analyzerArn"]),
      ),
    },
    input: Schemas_ListAccessPreviewsRequest,
    output: Schemas_ListAccessPreviewsResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listAnalyzedResourcesOperation = () =>
  ({
    name: "ListAnalyzedResources",
    method: "POST",
    path: "/analyzed-resource",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAnalyzedResourcesRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "analyzerArn",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_ListAnalyzedResourcesRequest,
    output: Schemas_ListAnalyzedResourcesResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listAnalyzersOperation = () =>
  ({
    name: "ListAnalyzers",
    method: "GET",
    path: "/analyzer",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAnalyzersRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "type"]),
      ),
    },
    input: Schemas_ListAnalyzersRequest,
    output: Schemas_ListAnalyzersResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listArchiveRulesOperation = () =>
  ({
    name: "ListArchiveRules",
    method: "GET",
    path: "/analyzer/:analyzerName/archive-rule",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListArchiveRulesRequest.mapFields(
        FxStruct_pick(["analyzerName"]),
      ),
      query: Schemas_ListArchiveRulesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListArchiveRulesRequest,
    output: Schemas_ListArchiveRulesResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listFindingsOperation = () =>
  ({
    name: "ListFindings",
    method: "POST",
    path: "/finding",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFindingsRequest.mapFields(
        FxStruct_pick([
          "filter",
          "nextToken",
          "maxResults",
          "sort",
          "analyzerArn",
        ]),
      ),
    },
    input: Schemas_ListFindingsRequest,
    output: Schemas_ListFindingsResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listFindingsV2Operation = () =>
  ({
    name: "ListFindingsV2",
    method: "POST",
    path: "/findingv2",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListFindingsV2Request.mapFields(
        FxStruct_pick([
          "filter",
          "maxResults",
          "nextToken",
          "sort",
          "analyzerArn",
        ]),
      ),
    },
    input: Schemas_ListFindingsV2Request,
    output: Schemas_ListFindingsV2ResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const listPolicyGenerationsOperation = () =>
  ({
    name: "ListPolicyGenerations",
    method: "GET",
    path: "/policy/generation",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPolicyGenerationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "principalArn"]),
      ),
    },
    input: Schemas_ListPolicyGenerationsRequest,
    output: Schemas_ListPolicyGenerationsResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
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
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const startPolicyGenerationOperation = () =>
  ({
    name: "StartPolicyGeneration",
    method: "PUT",
    path: "/policy/generation",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartPolicyGenerationRequest.mapFields(
        FxStruct_pick([
          "policyGenerationDetails",
          "cloudTrailDetails",
          "clientToken",
        ]),
      ),
    },
    input: Schemas_StartPolicyGenerationRequest,
    output: Schemas_StartPolicyGenerationResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorServiceQuotaExceededException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const startResourceScanOperation = () =>
  ({
    name: "StartResourceScan",
    method: "POST",
    path: "/resource/scan",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartResourceScanRequest.mapFields(
        FxStruct_pick(["resourceOwnerAccount", "resourceArn", "analyzerArn"]),
      ),
    },
    input: Schemas_StartResourceScanRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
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
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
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
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const updateAnalyzerOperation = () =>
  ({
    name: "UpdateAnalyzer",
    method: "PUT",
    path: "/analyzer/:analyzerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAnalyzerRequest.mapFields(
        FxStruct_pick(["analyzerName"]),
      ),
      payload: Schemas_UpdateAnalyzerRequest.mapFields(
        FxStruct_pick(["configuration"]),
      ),
    },
    input: Schemas_UpdateAnalyzerRequest,
    output: Schemas_UpdateAnalyzerResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorConflictException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const updateArchiveRuleOperation = () =>
  ({
    name: "UpdateArchiveRule",
    method: "PUT",
    path: "/analyzer/:analyzerName/archive-rule/:ruleName",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateArchiveRuleRequest.mapFields(
        FxStruct_pick(["analyzerName", "ruleName"]),
      ),
      payload: Schemas_UpdateArchiveRuleRequest.mapFields(
        FxStruct_pick(["filter", "clientToken"]),
      ),
    },
    input: Schemas_UpdateArchiveRuleRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const updateFindingsOperation = () =>
  ({
    name: "UpdateFindings",
    method: "PUT",
    path: "/finding",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFindingsRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "ids",
          "resourceArn",
          "analyzerArn",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateFindingsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorResourceNotFoundException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

const validatePolicyOperation = () =>
  ({
    name: "ValidatePolicy",
    method: "POST",
    path: "/policy/validation",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ValidatePolicyRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ValidatePolicyRequest.mapFields(
        FxStruct_pick([
          "policyDocument",
          "validatePolicyResourceType",
          "policyType",
          "locale",
        ]),
      ),
    },
    input: Schemas_ValidatePolicyRequest,
    output: Schemas_ValidatePolicyResponseContent,
    errors: [
      accessAnalyzerErrorAccessDeniedException,
      accessAnalyzerErrorInternalServerException,
      accessAnalyzerErrorThrottlingException,
      accessAnalyzerErrorValidationException,
    ],
  }) as const;

/** Retroactively applies the archive rule to existing findings that meet the archive rule criteria. Success means AWS accepted the request. */
export const makeApplyArchiveRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(applyArchiveRuleOperation()),
  );

/** Cancels the requested policy generation. Success means AWS accepted the request. */
export const makeCancelPolicyGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(cancelPolicyGenerationOperation()),
  );

/** Checks whether the specified access isn't allowed by a policy. */
export const makeCheckAccessNotGranted = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(checkAccessNotGrantedOperation()),
  );

/** Checks whether new access is allowed for an updated policy when compared to the existing policy. */
export const makeCheckNoNewAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(checkNoNewAccessOperation()),
  );

/** Checks whether a resource policy can grant public access to the specified resource type. */
export const makeCheckNoPublicAccess = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(checkNoPublicAccessOperation()),
  );

/** Creates an access preview that allows you to preview IAM Access Analyzer findings for your resource before deploying resource permissions. */
export const makeCreateAccessPreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(createAccessPreviewOperation()),
  );

/** Creates an analyzer for your account. */
export const makeCreateAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(createAnalyzerOperation()),
  );

/** Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule. Success means AWS accepted the request. */
export const makeCreateArchiveRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(createArchiveRuleOperation()),
  );

/** Creates a service-linked analyzer managed by an Amazon Web Services service. This operation can only be invoked by authorized Amazon Web Services services. Direct customer invocation returns AccessDeniedException. */
export const makeCreateServiceLinkedAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(
      createServiceLinkedAnalyzerOperation(),
    ),
  );

/** Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled for the account or organization in the current or specific Region. All findings that were generated by the analyzer are deleted. You cannot undo this action. Success means AWS accepted the request. */
export const makeDeleteAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(deleteAnalyzerOperation()),
  );

/** Deletes the specified archive rule. Success means AWS accepted the request. */
export const makeDeleteArchiveRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(deleteArchiveRuleOperation()),
  );

/** Deletes a service-linked analyzer. This operation can be invoked by both authorized Amazon Web Services services and customers. Success means AWS accepted the request. */
export const makeDeleteServiceLinkedAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(
      deleteServiceLinkedAnalyzerOperation(),
    ),
  );

/** Creates a recommendation for an unused permissions finding. Success means AWS accepted the request. */
export const makeGenerateFindingRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(
      generateFindingRecommendationOperation(),
    ),
  );

/** Retrieves information about an access preview for the specified analyzer. */
export const makeGetAccessPreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getAccessPreviewOperation()),
  );

/** Retrieves information about a resource that was analyzed. */
export const makeGetAnalyzedResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getAnalyzedResourceOperation()),
  );

/** Retrieves information about the specified analyzer. */
export const makeGetAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getAnalyzerOperation()),
  );

/** Retrieves information about an archive rule. */
export const makeGetArchiveRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getArchiveRuleOperation()),
  );

/** Retrieves information about the specified finding. GetFinding and GetFindingV2 both use access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:GetFinding action. */
export const makeGetFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getFindingOperation()),
  );

/** Retrieves information about a finding recommendation for the specified analyzer. This call returns one page. Use getFindingRecommendationPages to read subsequent pages. */
export const makeGetFindingRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(
      getFindingRecommendationOperation(),
    ),
  );

/** Retrieves information about the specified finding. GetFinding and GetFindingV2 both use access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:GetFinding action. This call returns one page. Use getFindingV2Pages to read subsequent pages. */
export const makeGetFindingV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getFindingV2Operation()),
  );

/** Retrieves a list of aggregated finding statistics for an external access or unused access analyzer. */
export const makeGetFindingsStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getFindingsStatisticsOperation()),
  );

/** Retrieves the policy that was generated using StartPolicyGeneration. */
export const makeGetGeneratedPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(getGeneratedPolicyOperation()),
  );

/** Retrieves a list of access preview findings generated by the specified access preview. This call returns one page. Use listAccessPreviewFindingsPages to read subsequent pages. */
export const makeListAccessPreviewFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(
      listAccessPreviewFindingsOperation(),
    ),
  );

/** Retrieves a list of access previews for the specified analyzer. This call returns one page. Use listAccessPreviewsPages to read subsequent pages. */
export const makeListAccessPreviews = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listAccessPreviewsOperation()),
  );

/** Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer. This call returns one page. Use listAnalyzedResourcesPages to read subsequent pages. */
export const makeListAnalyzedResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listAnalyzedResourcesOperation()),
  );

/** Retrieves a list of analyzers. This call returns one page. Use listAnalyzersPages to read subsequent pages. */
export const makeListAnalyzers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listAnalyzersOperation()),
  );

/** Retrieves a list of archive rules created for the specified analyzer. This call returns one page. Use listArchiveRulesPages to read subsequent pages. */
export const makeListArchiveRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listArchiveRulesOperation()),
  );

/** Retrieves a list of findings generated by the specified analyzer. ListFindings and ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:ListFindings action. This call returns one page. Use listFindingsPages to read subsequent pages. */
export const makeListFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listFindingsOperation()),
  );

/** Retrieves a list of findings generated by the specified analyzer. ListFindings and ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:ListFindings action. This call returns one page. Use listFindingsV2Pages to read subsequent pages. */
export const makeListFindingsV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listFindingsV2Operation()),
  );

/** Lists all of the policy generations requested in the last seven days. This call returns one page. Use listPolicyGenerationsPages to read subsequent pages. */
export const makeListPolicyGenerations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listPolicyGenerationsOperation()),
  );

/** Retrieves a list of tags applied to the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(listTagsForResourceOperation()),
  );

/** Starts the policy generation request. */
export const makeStartPolicyGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(startPolicyGenerationOperation()),
  );

/** Immediately starts a scan of the policies applied to the specified resource. Success means AWS accepted the request. */
export const makeStartResourceScan = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(startResourceScanOperation()),
  );

/** Adds a tag to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(tagResourceOperation()),
  );

/** Removes a tag from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(untagResourceOperation()),
  );

/** Modifies the configuration of an existing analyzer. */
export const makeUpdateAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(updateAnalyzerOperation()),
  );

/** Updates the criteria and values for the specified archive rule. Success means AWS accepted the request. */
export const makeUpdateArchiveRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(updateArchiveRuleOperation()),
  );

/** Updates the status for the specified findings. Success means AWS accepted the request. */
export const makeUpdateFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(updateFindingsOperation()),
  );

/** Requests the validation of a policy and returns a list of findings. The findings help you identify issues and provide actionable recommendations to resolve the issue and enable you to author functional policies that meet security best practices. This call returns one page. Use validatePolicyPages to read subsequent pages. */
export const makeValidatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(accessAnalyzerService)(validatePolicyOperation()),
  );

/** The makeAccessAnalyzerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAccessAnalyzerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(accessAnalyzerService);
    const bindOperationPages = aws.bindOperationPages(accessAnalyzerService);
    const getFindingRecommendationOperationDefinition =
      getFindingRecommendationOperation();
    const getFindingV2OperationDefinition = getFindingV2Operation();
    const listAccessPreviewFindingsOperationDefinition =
      listAccessPreviewFindingsOperation();
    const listAccessPreviewsOperationDefinition = listAccessPreviewsOperation();
    const listAnalyzedResourcesOperationDefinition =
      listAnalyzedResourcesOperation();
    const listAnalyzersOperationDefinition = listAnalyzersOperation();
    const listArchiveRulesOperationDefinition = listArchiveRulesOperation();
    const listFindingsOperationDefinition = listFindingsOperation();
    const listFindingsV2OperationDefinition = listFindingsV2Operation();
    const listPolicyGenerationsOperationDefinition =
      listPolicyGenerationsOperation();
    const validatePolicyOperationDefinition = validatePolicyOperation();
    return {
      /** Retroactively applies the archive rule to existing findings that meet the archive rule criteria. Success means AWS accepted the request. */
      applyArchiveRule: bindOperation(applyArchiveRuleOperation()),
      /** Cancels the requested policy generation. Success means AWS accepted the request. */
      cancelPolicyGeneration: bindOperation(cancelPolicyGenerationOperation()),
      /** Checks whether the specified access isn't allowed by a policy. */
      checkAccessNotGranted: bindOperation(checkAccessNotGrantedOperation()),
      /** Checks whether new access is allowed for an updated policy when compared to the existing policy. */
      checkNoNewAccess: bindOperation(checkNoNewAccessOperation()),
      /** Checks whether a resource policy can grant public access to the specified resource type. */
      checkNoPublicAccess: bindOperation(checkNoPublicAccessOperation()),
      /** Creates an access preview that allows you to preview IAM Access Analyzer findings for your resource before deploying resource permissions. */
      createAccessPreview: bindOperation(createAccessPreviewOperation()),
      /** Creates an analyzer for your account. */
      createAnalyzer: bindOperation(createAnalyzerOperation()),
      /** Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule. Success means AWS accepted the request. */
      createArchiveRule: bindOperation(createArchiveRuleOperation()),
      /** Creates a service-linked analyzer managed by an Amazon Web Services service. This operation can only be invoked by authorized Amazon Web Services services. Direct customer invocation returns AccessDeniedException. */
      createServiceLinkedAnalyzer: bindOperation(
        createServiceLinkedAnalyzerOperation(),
      ),
      /** Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled for the account or organization in the current or specific Region. All findings that were generated by the analyzer are deleted. You cannot undo this action. Success means AWS accepted the request. */
      deleteAnalyzer: bindOperation(deleteAnalyzerOperation()),
      /** Deletes the specified archive rule. Success means AWS accepted the request. */
      deleteArchiveRule: bindOperation(deleteArchiveRuleOperation()),
      /** Deletes a service-linked analyzer. This operation can be invoked by both authorized Amazon Web Services services and customers. Success means AWS accepted the request. */
      deleteServiceLinkedAnalyzer: bindOperation(
        deleteServiceLinkedAnalyzerOperation(),
      ),
      /** Creates a recommendation for an unused permissions finding. Success means AWS accepted the request. */
      generateFindingRecommendation: bindOperation(
        generateFindingRecommendationOperation(),
      ),
      /** Retrieves information about an access preview for the specified analyzer. */
      getAccessPreview: bindOperation(getAccessPreviewOperation()),
      /** Retrieves information about a resource that was analyzed. */
      getAnalyzedResource: bindOperation(getAnalyzedResourceOperation()),
      /** Retrieves information about the specified analyzer. */
      getAnalyzer: bindOperation(getAnalyzerOperation()),
      /** Retrieves information about an archive rule. */
      getArchiveRule: bindOperation(getArchiveRuleOperation()),
      /** Retrieves information about the specified finding. GetFinding and GetFindingV2 both use access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:GetFinding action. */
      getFinding: bindOperation(getFindingOperation()),
      /** Retrieves information about a finding recommendation for the specified analyzer. This call returns one page. Use getFindingRecommendationPages to read subsequent pages. */
      getFindingRecommendation: bindOperation(
        getFindingRecommendationOperationDefinition,
      ),
      /** Retrieves information about the specified finding. GetFinding and GetFindingV2 both use access-analyzer:GetFinding in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:GetFinding action. This call returns one page. Use getFindingV2Pages to read subsequent pages. */
      getFindingV2: bindOperation(getFindingV2OperationDefinition),
      /** Retrieves a list of aggregated finding statistics for an external access or unused access analyzer. */
      getFindingsStatistics: bindOperation(getFindingsStatisticsOperation()),
      /** Retrieves the policy that was generated using StartPolicyGeneration. */
      getGeneratedPolicy: bindOperation(getGeneratedPolicyOperation()),
      /** Retrieves a list of access preview findings generated by the specified access preview. This call returns one page. Use listAccessPreviewFindingsPages to read subsequent pages. */
      listAccessPreviewFindings: bindOperation(
        listAccessPreviewFindingsOperationDefinition,
      ),
      /** Retrieves a list of access previews for the specified analyzer. This call returns one page. Use listAccessPreviewsPages to read subsequent pages. */
      listAccessPreviews: bindOperation(listAccessPreviewsOperationDefinition),
      /** Retrieves a list of resources of the specified type that have been analyzed by the specified analyzer. This call returns one page. Use listAnalyzedResourcesPages to read subsequent pages. */
      listAnalyzedResources: bindOperation(
        listAnalyzedResourcesOperationDefinition,
      ),
      /** Retrieves a list of analyzers. This call returns one page. Use listAnalyzersPages to read subsequent pages. */
      listAnalyzers: bindOperation(listAnalyzersOperationDefinition),
      /** Retrieves a list of archive rules created for the specified analyzer. This call returns one page. Use listArchiveRulesPages to read subsequent pages. */
      listArchiveRules: bindOperation(listArchiveRulesOperationDefinition),
      /** Retrieves a list of findings generated by the specified analyzer. ListFindings and ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:ListFindings action. This call returns one page. Use listFindingsPages to read subsequent pages. */
      listFindings: bindOperation(listFindingsOperationDefinition),
      /** Retrieves a list of findings generated by the specified analyzer. ListFindings and ListFindingsV2 both use access-analyzer:ListFindings in the Action element of an IAM policy statement. You must have permission to perform the access-analyzer:ListFindings action. This call returns one page. Use listFindingsV2Pages to read subsequent pages. */
      listFindingsV2: bindOperation(listFindingsV2OperationDefinition),
      /** Lists all of the policy generations requested in the last seven days. This call returns one page. Use listPolicyGenerationsPages to read subsequent pages. */
      listPolicyGenerations: bindOperation(
        listPolicyGenerationsOperationDefinition,
      ),
      /** Retrieves a list of tags applied to the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Starts the policy generation request. */
      startPolicyGeneration: bindOperation(startPolicyGenerationOperation()),
      /** Immediately starts a scan of the policies applied to the specified resource. Success means AWS accepted the request. */
      startResourceScan: bindOperation(startResourceScanOperation()),
      /** Adds a tag to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies the configuration of an existing analyzer. */
      updateAnalyzer: bindOperation(updateAnalyzerOperation()),
      /** Updates the criteria and values for the specified archive rule. Success means AWS accepted the request. */
      updateArchiveRule: bindOperation(updateArchiveRuleOperation()),
      /** Updates the status for the specified findings. Success means AWS accepted the request. */
      updateFindings: bindOperation(updateFindingsOperation()),
      /** Requests the validation of a policy and returns a list of findings. The findings help you identify issues and provide actionable recommendations to resolve the issue and enable you to author functional policies that meet security best practices. This call returns one page. Use validatePolicyPages to read subsequent pages. */
      validatePolicy: bindOperation(validatePolicyOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingRecommendationPages: bindOperationPages(
        getFindingRecommendationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingV2Pages: bindOperationPages(getFindingV2OperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPreviewFindingsPages: bindOperationPages(
        listAccessPreviewFindingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPreviewsPages: bindOperationPages(
        listAccessPreviewsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnalyzedResourcesPages: bindOperationPages(
        listAnalyzedResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAnalyzersPages: bindOperationPages(listAnalyzersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listArchiveRulesPages: bindOperationPages(
        listArchiveRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsPages: bindOperationPages(listFindingsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsV2Pages: bindOperationPages(
        listFindingsV2OperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyGenerationsPages: bindOperationPages(
        listPolicyGenerationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      validatePolicyPages: bindOperationPages(
        validatePolicyOperationDefinition,
      ),
    };
  },
);
