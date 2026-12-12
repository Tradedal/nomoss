import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BatchCreateCustomVocabularyItemRequest as Schemas_BatchCreateCustomVocabularyItemRequest,
  BatchCreateCustomVocabularyItemResponseContent as Schemas_BatchCreateCustomVocabularyItemResponseContent,
  BatchDeleteCustomVocabularyItemRequest as Schemas_BatchDeleteCustomVocabularyItemRequest,
  BatchDeleteCustomVocabularyItemResponseContent as Schemas_BatchDeleteCustomVocabularyItemResponseContent,
  BatchUpdateCustomVocabularyItemRequest as Schemas_BatchUpdateCustomVocabularyItemRequest,
  BatchUpdateCustomVocabularyItemResponseContent as Schemas_BatchUpdateCustomVocabularyItemResponseContent,
  BuildBotLocaleRequest as Schemas_BuildBotLocaleRequest,
  BuildBotLocaleResponseContent as Schemas_BuildBotLocaleResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateBotAliasRequest as Schemas_CreateBotAliasRequest,
  CreateBotAliasResponseContent as Schemas_CreateBotAliasResponseContent,
  CreateBotLocaleRequest as Schemas_CreateBotLocaleRequest,
  CreateBotLocaleResponseContent as Schemas_CreateBotLocaleResponseContent,
  CreateBotReplicaRequest as Schemas_CreateBotReplicaRequest,
  CreateBotReplicaResponseContent as Schemas_CreateBotReplicaResponseContent,
  CreateBotRequest as Schemas_CreateBotRequest,
  CreateBotResponseContent as Schemas_CreateBotResponseContent,
  CreateBotVersionRequest as Schemas_CreateBotVersionRequest,
  CreateBotVersionResponseContent as Schemas_CreateBotVersionResponseContent,
  CreateExportRequest as Schemas_CreateExportRequest,
  CreateExportResponseContent as Schemas_CreateExportResponseContent,
  CreateIntentRequest as Schemas_CreateIntentRequest,
  CreateIntentResponseContent as Schemas_CreateIntentResponseContent,
  CreateResourcePolicyRequest as Schemas_CreateResourcePolicyRequest,
  CreateResourcePolicyResponseContent as Schemas_CreateResourcePolicyResponseContent,
  CreateResourcePolicyStatementRequest as Schemas_CreateResourcePolicyStatementRequest,
  CreateResourcePolicyStatementResponseContent as Schemas_CreateResourcePolicyStatementResponseContent,
  CreateSlotRequest as Schemas_CreateSlotRequest,
  CreateSlotResponseContent as Schemas_CreateSlotResponseContent,
  CreateSlotTypeRequest as Schemas_CreateSlotTypeRequest,
  CreateSlotTypeResponseContent as Schemas_CreateSlotTypeResponseContent,
  CreateTestSetDiscrepancyReportRequest as Schemas_CreateTestSetDiscrepancyReportRequest,
  CreateTestSetDiscrepancyReportResponseContent as Schemas_CreateTestSetDiscrepancyReportResponseContent,
  CreateUploadUrlRequest as Schemas_CreateUploadUrlRequest,
  CreateUploadUrlResponseContent as Schemas_CreateUploadUrlResponseContent,
  DeleteBotAliasRequest as Schemas_DeleteBotAliasRequest,
  DeleteBotAliasResponseContent as Schemas_DeleteBotAliasResponseContent,
  DeleteBotAnalyzerRecommendationRequest as Schemas_DeleteBotAnalyzerRecommendationRequest,
  DeleteBotLocaleRequest as Schemas_DeleteBotLocaleRequest,
  DeleteBotLocaleResponseContent as Schemas_DeleteBotLocaleResponseContent,
  DeleteBotReplicaRequest as Schemas_DeleteBotReplicaRequest,
  DeleteBotReplicaResponseContent as Schemas_DeleteBotReplicaResponseContent,
  DeleteBotRequest as Schemas_DeleteBotRequest,
  DeleteBotResponseContent as Schemas_DeleteBotResponseContent,
  DeleteBotVersionRequest as Schemas_DeleteBotVersionRequest,
  DeleteBotVersionResponseContent as Schemas_DeleteBotVersionResponseContent,
  DeleteCustomVocabularyRequest as Schemas_DeleteCustomVocabularyRequest,
  DeleteCustomVocabularyResponseContent as Schemas_DeleteCustomVocabularyResponseContent,
  DeleteExportRequest as Schemas_DeleteExportRequest,
  DeleteExportResponseContent as Schemas_DeleteExportResponseContent,
  DeleteImportRequest as Schemas_DeleteImportRequest,
  DeleteImportResponseContent as Schemas_DeleteImportResponseContent,
  DeleteIntentRequest as Schemas_DeleteIntentRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponseContent as Schemas_DeleteResourcePolicyResponseContent,
  DeleteResourcePolicyStatementRequest as Schemas_DeleteResourcePolicyStatementRequest,
  DeleteResourcePolicyStatementResponseContent as Schemas_DeleteResourcePolicyStatementResponseContent,
  DeleteSlotRequest as Schemas_DeleteSlotRequest,
  DeleteSlotTypeRequest as Schemas_DeleteSlotTypeRequest,
  DeleteTestSetRequest as Schemas_DeleteTestSetRequest,
  DeleteUtterancesRequest as Schemas_DeleteUtterancesRequest,
  DescribeBotAliasRequest as Schemas_DescribeBotAliasRequest,
  DescribeBotAliasResponseContent as Schemas_DescribeBotAliasResponseContent,
  DescribeBotAnalyzerRecommendationRequest as Schemas_DescribeBotAnalyzerRecommendationRequest,
  DescribeBotAnalyzerRecommendationResponseContent as Schemas_DescribeBotAnalyzerRecommendationResponseContent,
  DescribeBotLocaleRequest as Schemas_DescribeBotLocaleRequest,
  DescribeBotLocaleResponseContent as Schemas_DescribeBotLocaleResponseContent,
  DescribeBotRecommendationRequest as Schemas_DescribeBotRecommendationRequest,
  DescribeBotRecommendationResponseContent as Schemas_DescribeBotRecommendationResponseContent,
  DescribeBotReplicaRequest as Schemas_DescribeBotReplicaRequest,
  DescribeBotReplicaResponseContent as Schemas_DescribeBotReplicaResponseContent,
  DescribeBotRequest as Schemas_DescribeBotRequest,
  DescribeBotResourceGenerationRequest as Schemas_DescribeBotResourceGenerationRequest,
  DescribeBotResourceGenerationResponseContent as Schemas_DescribeBotResourceGenerationResponseContent,
  DescribeBotResponseContent as Schemas_DescribeBotResponseContent,
  DescribeBotVersionRequest as Schemas_DescribeBotVersionRequest,
  DescribeBotVersionResponseContent as Schemas_DescribeBotVersionResponseContent,
  DescribeCustomVocabularyMetadataRequest as Schemas_DescribeCustomVocabularyMetadataRequest,
  DescribeCustomVocabularyMetadataResponseContent as Schemas_DescribeCustomVocabularyMetadataResponseContent,
  DescribeExportRequest as Schemas_DescribeExportRequest,
  DescribeExportResponseContent as Schemas_DescribeExportResponseContent,
  DescribeImportRequest as Schemas_DescribeImportRequest,
  DescribeImportResponseContent as Schemas_DescribeImportResponseContent,
  DescribeIntentRequest as Schemas_DescribeIntentRequest,
  DescribeIntentResponseContent as Schemas_DescribeIntentResponseContent,
  DescribeResourcePolicyRequest as Schemas_DescribeResourcePolicyRequest,
  DescribeResourcePolicyResponseContent as Schemas_DescribeResourcePolicyResponseContent,
  DescribeSlotRequest as Schemas_DescribeSlotRequest,
  DescribeSlotResponseContent as Schemas_DescribeSlotResponseContent,
  DescribeSlotTypeRequest as Schemas_DescribeSlotTypeRequest,
  DescribeSlotTypeResponseContent as Schemas_DescribeSlotTypeResponseContent,
  DescribeTestExecutionRequest as Schemas_DescribeTestExecutionRequest,
  DescribeTestExecutionResponseContent as Schemas_DescribeTestExecutionResponseContent,
  DescribeTestSetDiscrepancyReportRequest as Schemas_DescribeTestSetDiscrepancyReportRequest,
  DescribeTestSetDiscrepancyReportResponseContent as Schemas_DescribeTestSetDiscrepancyReportResponseContent,
  DescribeTestSetGenerationRequest as Schemas_DescribeTestSetGenerationRequest,
  DescribeTestSetGenerationResponseContent as Schemas_DescribeTestSetGenerationResponseContent,
  DescribeTestSetRequest as Schemas_DescribeTestSetRequest,
  DescribeTestSetResponseContent as Schemas_DescribeTestSetResponseContent,
  GenerateBotElementRequest as Schemas_GenerateBotElementRequest,
  GenerateBotElementResponseContent as Schemas_GenerateBotElementResponseContent,
  GetTestExecutionArtifactsUrlRequest as Schemas_GetTestExecutionArtifactsUrlRequest,
  GetTestExecutionArtifactsUrlResponseContent as Schemas_GetTestExecutionArtifactsUrlResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAggregatedUtterancesRequest as Schemas_ListAggregatedUtterancesRequest,
  ListAggregatedUtterancesResponseContent as Schemas_ListAggregatedUtterancesResponseContent,
  ListBotAliasesRequest as Schemas_ListBotAliasesRequest,
  ListBotAliasesResponseContent as Schemas_ListBotAliasesResponseContent,
  ListBotAliasReplicasRequest as Schemas_ListBotAliasReplicasRequest,
  ListBotAliasReplicasResponseContent as Schemas_ListBotAliasReplicasResponseContent,
  ListBotAnalyzerHistoryRequest as Schemas_ListBotAnalyzerHistoryRequest,
  ListBotAnalyzerHistoryResponseContent as Schemas_ListBotAnalyzerHistoryResponseContent,
  ListBotLocalesRequest as Schemas_ListBotLocalesRequest,
  ListBotLocalesResponseContent as Schemas_ListBotLocalesResponseContent,
  ListBotRecommendationsRequest as Schemas_ListBotRecommendationsRequest,
  ListBotRecommendationsResponseContent as Schemas_ListBotRecommendationsResponseContent,
  ListBotReplicasRequest as Schemas_ListBotReplicasRequest,
  ListBotReplicasResponseContent as Schemas_ListBotReplicasResponseContent,
  ListBotResourceGenerationsRequest as Schemas_ListBotResourceGenerationsRequest,
  ListBotResourceGenerationsResponseContent as Schemas_ListBotResourceGenerationsResponseContent,
  ListBotsRequest as Schemas_ListBotsRequest,
  ListBotsResponseContent as Schemas_ListBotsResponseContent,
  ListBotVersionReplicasRequest as Schemas_ListBotVersionReplicasRequest,
  ListBotVersionReplicasResponseContent as Schemas_ListBotVersionReplicasResponseContent,
  ListBotVersionsRequest as Schemas_ListBotVersionsRequest,
  ListBotVersionsResponseContent as Schemas_ListBotVersionsResponseContent,
  ListBuiltInIntentsRequest as Schemas_ListBuiltInIntentsRequest,
  ListBuiltInIntentsResponseContent as Schemas_ListBuiltInIntentsResponseContent,
  ListBuiltInSlotTypesRequest as Schemas_ListBuiltInSlotTypesRequest,
  ListBuiltInSlotTypesResponseContent as Schemas_ListBuiltInSlotTypesResponseContent,
  ListCustomVocabularyItemsRequest as Schemas_ListCustomVocabularyItemsRequest,
  ListCustomVocabularyItemsResponseContent as Schemas_ListCustomVocabularyItemsResponseContent,
  ListExportsRequest as Schemas_ListExportsRequest,
  ListExportsResponseContent as Schemas_ListExportsResponseContent,
  ListImportsRequest as Schemas_ListImportsRequest,
  ListImportsResponseContent as Schemas_ListImportsResponseContent,
  ListIntentMetricsRequest as Schemas_ListIntentMetricsRequest,
  ListIntentMetricsResponseContent as Schemas_ListIntentMetricsResponseContent,
  ListIntentPathsRequest as Schemas_ListIntentPathsRequest,
  ListIntentPathsResponseContent as Schemas_ListIntentPathsResponseContent,
  ListIntentStageMetricsRequest as Schemas_ListIntentStageMetricsRequest,
  ListIntentStageMetricsResponseContent as Schemas_ListIntentStageMetricsResponseContent,
  ListIntentsRequest as Schemas_ListIntentsRequest,
  ListIntentsResponseContent as Schemas_ListIntentsResponseContent,
  ListRecommendedIntentsRequest as Schemas_ListRecommendedIntentsRequest,
  ListRecommendedIntentsResponseContent as Schemas_ListRecommendedIntentsResponseContent,
  ListSessionAnalyticsDataRequest as Schemas_ListSessionAnalyticsDataRequest,
  ListSessionAnalyticsDataResponseContent as Schemas_ListSessionAnalyticsDataResponseContent,
  ListSessionMetricsRequest as Schemas_ListSessionMetricsRequest,
  ListSessionMetricsResponseContent as Schemas_ListSessionMetricsResponseContent,
  ListSlotsRequest as Schemas_ListSlotsRequest,
  ListSlotsResponseContent as Schemas_ListSlotsResponseContent,
  ListSlotTypesRequest as Schemas_ListSlotTypesRequest,
  ListSlotTypesResponseContent as Schemas_ListSlotTypesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTestExecutionResultItemsRequest as Schemas_ListTestExecutionResultItemsRequest,
  ListTestExecutionResultItemsResponseContent as Schemas_ListTestExecutionResultItemsResponseContent,
  ListTestExecutionsRequest as Schemas_ListTestExecutionsRequest,
  ListTestExecutionsResponseContent as Schemas_ListTestExecutionsResponseContent,
  ListTestSetRecordsRequest as Schemas_ListTestSetRecordsRequest,
  ListTestSetRecordsResponseContent as Schemas_ListTestSetRecordsResponseContent,
  ListTestSetsRequest as Schemas_ListTestSetsRequest,
  ListTestSetsResponseContent as Schemas_ListTestSetsResponseContent,
  ListUtteranceAnalyticsDataRequest as Schemas_ListUtteranceAnalyticsDataRequest,
  ListUtteranceAnalyticsDataResponseContent as Schemas_ListUtteranceAnalyticsDataResponseContent,
  ListUtteranceMetricsRequest as Schemas_ListUtteranceMetricsRequest,
  ListUtteranceMetricsResponseContent as Schemas_ListUtteranceMetricsResponseContent,
  PreconditionFailedException as Schemas_PreconditionFailedException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchAssociatedTranscriptsRequest as Schemas_SearchAssociatedTranscriptsRequest,
  SearchAssociatedTranscriptsResponseContent as Schemas_SearchAssociatedTranscriptsResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartBotAnalyzerRequest as Schemas_StartBotAnalyzerRequest,
  StartBotAnalyzerResponseContent as Schemas_StartBotAnalyzerResponseContent,
  StartBotRecommendationRequest as Schemas_StartBotRecommendationRequest,
  StartBotRecommendationResponseContent as Schemas_StartBotRecommendationResponseContent,
  StartBotResourceGenerationRequest as Schemas_StartBotResourceGenerationRequest,
  StartBotResourceGenerationResponseContent as Schemas_StartBotResourceGenerationResponseContent,
  StartImportRequest as Schemas_StartImportRequest,
  StartImportResponseContent as Schemas_StartImportResponseContent,
  StartTestExecutionRequest as Schemas_StartTestExecutionRequest,
  StartTestExecutionResponseContent as Schemas_StartTestExecutionResponseContent,
  StartTestSetGenerationRequest as Schemas_StartTestSetGenerationRequest,
  StartTestSetGenerationResponseContent as Schemas_StartTestSetGenerationResponseContent,
  StopBotAnalyzerRequest as Schemas_StopBotAnalyzerRequest,
  StopBotAnalyzerResponseContent as Schemas_StopBotAnalyzerResponseContent,
  StopBotRecommendationRequest as Schemas_StopBotRecommendationRequest,
  StopBotRecommendationResponseContent as Schemas_StopBotRecommendationResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateBotAliasRequest as Schemas_UpdateBotAliasRequest,
  UpdateBotAliasResponseContent as Schemas_UpdateBotAliasResponseContent,
  UpdateBotLocaleRequest as Schemas_UpdateBotLocaleRequest,
  UpdateBotLocaleResponseContent as Schemas_UpdateBotLocaleResponseContent,
  UpdateBotRecommendationRequest as Schemas_UpdateBotRecommendationRequest,
  UpdateBotRecommendationResponseContent as Schemas_UpdateBotRecommendationResponseContent,
  UpdateBotRequest as Schemas_UpdateBotRequest,
  UpdateBotResponseContent as Schemas_UpdateBotResponseContent,
  UpdateExportRequest as Schemas_UpdateExportRequest,
  UpdateExportResponseContent as Schemas_UpdateExportResponseContent,
  UpdateIntentRequest as Schemas_UpdateIntentRequest,
  UpdateIntentResponseContent as Schemas_UpdateIntentResponseContent,
  UpdateResourcePolicyRequest as Schemas_UpdateResourcePolicyRequest,
  UpdateResourcePolicyResponseContent as Schemas_UpdateResourcePolicyResponseContent,
  UpdateSlotRequest as Schemas_UpdateSlotRequest,
  UpdateSlotResponseContent as Schemas_UpdateSlotResponseContent,
  UpdateSlotTypeRequest as Schemas_UpdateSlotTypeRequest,
  UpdateSlotTypeResponseContent as Schemas_UpdateSlotTypeResponseContent,
  UpdateTestSetRequest as Schemas_UpdateTestSetRequest,
  UpdateTestSetResponseContent as Schemas_UpdateTestSetResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const lexModelsV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.lexmodelsv2#LexModelBuildingServiceV2",
  version: "2020-08-07",
  protocol: "restJson1",
  signingName: "lex",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models-v2-lex.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://models-v2-lex.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models-v2-lex.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models-v2-lex.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models-v2-lex.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models-v2-lex.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models-v2-lex-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://models-v2-lex-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models-v2-lex-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models-v2-lex-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models-v2-lex-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models-v2-lex-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models-v2-lex.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://models-v2-lex.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models-v2-lex.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models-v2-lex.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models-v2-lex.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models-v2-lex.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://models-v2-lex-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://models-v2-lex-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://models-v2-lex-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://models-v2-lex-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://models-v2-lex-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://models-v2-lex-fips.{region}.api.amazonwebservices.eu",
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

const lexModelsV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const lexModelsV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const lexModelsV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const lexModelsV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const lexModelsV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const lexModelsV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const lexModelsV2ErrorPreconditionFailedException = {
  name: "PreconditionFailedException",
  retryable: null,
  schema: Schemas_PreconditionFailedException,
};

const batchCreateCustomVocabularyItemOperation = () =>
  ({
    name: "BatchCreateCustomVocabularyItem",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchcreate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchCreateCustomVocabularyItemRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_BatchCreateCustomVocabularyItemRequest.mapFields(
        FxStruct_pick(["customVocabularyItemList"]),
      ),
    },
    input: Schemas_BatchCreateCustomVocabularyItemRequest,
    output: Schemas_BatchCreateCustomVocabularyItemResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const batchDeleteCustomVocabularyItemOperation = () =>
  ({
    name: "BatchDeleteCustomVocabularyItem",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchdelete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteCustomVocabularyItemRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_BatchDeleteCustomVocabularyItemRequest.mapFields(
        FxStruct_pick(["customVocabularyItemList"]),
      ),
    },
    input: Schemas_BatchDeleteCustomVocabularyItemRequest,
    output: Schemas_BatchDeleteCustomVocabularyItemResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const batchUpdateCustomVocabularyItemOperation = () =>
  ({
    name: "BatchUpdateCustomVocabularyItem",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/batchupdate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchUpdateCustomVocabularyItemRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_BatchUpdateCustomVocabularyItemRequest.mapFields(
        FxStruct_pick(["customVocabularyItemList"]),
      ),
    },
    input: Schemas_BatchUpdateCustomVocabularyItemRequest,
    output: Schemas_BatchUpdateCustomVocabularyItemResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const buildBotLocaleOperation = () =>
  ({
    name: "BuildBotLocale",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_BuildBotLocaleRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_BuildBotLocaleRequest,
    output: Schemas_BuildBotLocaleResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createBotOperation = () =>
  ({
    name: "CreateBot",
    method: "PUT",
    path: "/bots",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateBotRequest.mapFields(
        FxStruct_pick([
          "testBotAliasTags",
          "botName",
          "roleArn",
          "botTags",
          "botType",
          "description",
          "dataPrivacy",
          "idleSessionTTLInSeconds",
          "botMembers",
          "errorLogSettings",
        ]),
      ),
    },
    input: Schemas_CreateBotRequest,
    output: Schemas_CreateBotResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createBotAliasOperation = () =>
  ({
    name: "CreateBotAlias",
    method: "PUT",
    path: "/bots/:botId/botaliases",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateBotAliasRequest.mapFields(FxStruct_pick(["botId"])),
      payload: Schemas_CreateBotAliasRequest.mapFields(
        FxStruct_pick([
          "botAliasLocaleSettings",
          "sentimentAnalysisSettings",
          "description",
          "botAliasName",
          "botVersion",
          "conversationLogSettings",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateBotAliasRequest,
    output: Schemas_CreateBotAliasResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createBotLocaleOperation = () =>
  ({
    name: "CreateBotLocale",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateBotLocaleRequest.mapFields(
        FxStruct_pick(["botId", "botVersion"]),
      ),
      payload: Schemas_CreateBotLocaleRequest.mapFields(
        FxStruct_pick([
          "nluIntentConfidenceThreshold",
          "speakerDiarizationSettings",
          "generativeAISettings",
          "speechDetectionSensitivity",
          "audioFillerSettings",
          "unifiedSpeechSettings",
          "description",
          "voiceSettings",
          "localeId",
          "speechRecognitionSettings",
        ]),
      ),
    },
    input: Schemas_CreateBotLocaleRequest,
    output: Schemas_CreateBotLocaleResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createBotReplicaOperation = () =>
  ({
    name: "CreateBotReplica",
    method: "PUT",
    path: "/bots/:botId/replicas",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateBotReplicaRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_CreateBotReplicaRequest.mapFields(
        FxStruct_pick(["replicaRegion"]),
      ),
    },
    input: Schemas_CreateBotReplicaRequest,
    output: Schemas_CreateBotReplicaResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createBotVersionOperation = () =>
  ({
    name: "CreateBotVersion",
    method: "PUT",
    path: "/bots/:botId/botversions",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateBotVersionRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_CreateBotVersionRequest.mapFields(
        FxStruct_pick(["botVersionLocaleSpecification", "description"]),
      ),
    },
    input: Schemas_CreateBotVersionRequest,
    output: Schemas_CreateBotVersionResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createExportOperation = () =>
  ({
    name: "CreateExport",
    method: "PUT",
    path: "/exports",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateExportRequest.mapFields(
        FxStruct_pick(["filePassword", "resourceSpecification", "fileFormat"]),
      ),
    },
    input: Schemas_CreateExportRequest,
    output: Schemas_CreateExportResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createIntentOperation = () =>
  ({
    name: "CreateIntent",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateIntentRequest.mapFields(
        FxStruct_pick(["botVersion", "botId", "localeId"]),
      ),
      payload: Schemas_CreateIntentRequest.mapFields(
        FxStruct_pick([
          "sampleUtterances",
          "parentIntentSignature",
          "qInConnectIntentConfiguration",
          "intentConfirmationSetting",
          "intentName",
          "description",
          "qnAIntentConfiguration",
          "intentClosingSetting",
          "initialResponseSetting",
          "inputContexts",
          "outputContexts",
          "intentDisplayName",
          "kendraConfiguration",
          "fulfillmentCodeHook",
          "dialogCodeHook",
        ]),
      ),
    },
    input: Schemas_CreateIntentRequest,
    output: Schemas_CreateIntentResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createResourcePolicyOperation = () =>
  ({
    name: "CreateResourcePolicy",
    method: "POST",
    path: "/policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_CreateResourcePolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_CreateResourcePolicyRequest,
    output: Schemas_CreateResourcePolicyResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createResourcePolicyStatementOperation = () =>
  ({
    name: "CreateResourcePolicyStatement",
    method: "POST",
    path: "/policy/:resourceArn/statements",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateResourcePolicyStatementRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_CreateResourcePolicyStatementRequest.mapFields(
        FxStruct_pick(["expectedRevisionId"]),
      ),
      payload: Schemas_CreateResourcePolicyStatementRequest.mapFields(
        FxStruct_pick([
          "principal",
          "condition",
          "effect",
          "statementId",
          "action",
        ]),
      ),
    },
    input: Schemas_CreateResourcePolicyStatementRequest,
    output: Schemas_CreateResourcePolicyStatementResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createSlotOperation = () =>
  ({
    name: "CreateSlot",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSlotRequest.mapFields(
        FxStruct_pick(["intentId", "botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_CreateSlotRequest.mapFields(
        FxStruct_pick([
          "slotName",
          "subSlotSetting",
          "slotTypeId",
          "description",
          "valueElicitationSetting",
          "obfuscationSetting",
          "multipleValuesSetting",
        ]),
      ),
    },
    input: Schemas_CreateSlotRequest,
    output: Schemas_CreateSlotResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createSlotTypeOperation = () =>
  ({
    name: "CreateSlotType",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSlotTypeRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_CreateSlotTypeRequest.mapFields(
        FxStruct_pick([
          "externalSourceSetting",
          "parentSlotTypeSignature",
          "slotTypeName",
          "description",
          "valueSelectionSetting",
          "compositeSlotTypeSetting",
          "slotTypeValues",
        ]),
      ),
    },
    input: Schemas_CreateSlotTypeRequest,
    output: Schemas_CreateSlotTypeResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createTestSetDiscrepancyReportOperation = () =>
  ({
    name: "CreateTestSetDiscrepancyReport",
    method: "POST",
    path: "/testsets/:testSetId/testsetdiscrepancy",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateTestSetDiscrepancyReportRequest.mapFields(
        FxStruct_pick(["testSetId"]),
      ),
      payload: Schemas_CreateTestSetDiscrepancyReportRequest.mapFields(
        FxStruct_pick(["target"]),
      ),
    },
    input: Schemas_CreateTestSetDiscrepancyReportRequest,
    output: Schemas_CreateTestSetDiscrepancyReportResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const createUploadUrlOperation = () =>
  ({
    name: "CreateUploadUrl",
    method: "POST",
    path: "/createuploadurl",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_CreateUploadUrlRequest,
    output: Schemas_CreateUploadUrlResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteBotOperation = () =>
  ({
    name: "DeleteBot",
    method: "DELETE",
    path: "/bots/:botId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBotRequest.mapFields(FxStruct_pick(["botId"])),
      query: Schemas_DeleteBotRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteBotRequest,
    output: Schemas_DeleteBotResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteBotAliasOperation = () =>
  ({
    name: "DeleteBotAlias",
    method: "DELETE",
    path: "/bots/:botId/botaliases/:botAliasId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBotAliasRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId"]),
      ),
      query: Schemas_DeleteBotAliasRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteBotAliasRequest,
    output: Schemas_DeleteBotAliasResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteBotAnalyzerRecommendationOperation = () =>
  ({
    name: "DeleteBotAnalyzerRecommendation",
    method: "DELETE",
    path: "/bots/:botId/botanalyzer/:botAnalyzerRequestId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteBotAnalyzerRecommendationRequest.mapFields(
        FxStruct_pick(["botId", "botAnalyzerRequestId"]),
      ),
    },
    input: Schemas_DeleteBotAnalyzerRecommendationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteBotLocaleOperation = () =>
  ({
    name: "DeleteBotLocale",
    method: "DELETE",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBotLocaleRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DeleteBotLocaleRequest,
    output: Schemas_DeleteBotLocaleResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteBotReplicaOperation = () =>
  ({
    name: "DeleteBotReplica",
    method: "DELETE",
    path: "/bots/:botId/replicas/:replicaRegion",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBotReplicaRequest.mapFields(
        FxStruct_pick(["replicaRegion", "botId"]),
      ),
    },
    input: Schemas_DeleteBotReplicaRequest,
    output: Schemas_DeleteBotReplicaResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteBotVersionOperation = () =>
  ({
    name: "DeleteBotVersion",
    method: "DELETE",
    path: "/bots/:botId/botversions/:botVersion",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteBotVersionRequest.mapFields(
        FxStruct_pick(["botId", "botVersion"]),
      ),
      query: Schemas_DeleteBotVersionRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteBotVersionRequest,
    output: Schemas_DeleteBotVersionResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteCustomVocabularyOperation = () =>
  ({
    name: "DeleteCustomVocabulary",
    method: "DELETE",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteCustomVocabularyRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DeleteCustomVocabularyRequest,
    output: Schemas_DeleteCustomVocabularyResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteExportOperation = () =>
  ({
    name: "DeleteExport",
    method: "DELETE",
    path: "/exports/:exportId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteExportRequest.mapFields(
        FxStruct_pick(["exportId"]),
      ),
    },
    input: Schemas_DeleteExportRequest,
    output: Schemas_DeleteExportResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteImportOperation = () =>
  ({
    name: "DeleteImport",
    method: "DELETE",
    path: "/imports/:importId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteImportRequest.mapFields(
        FxStruct_pick(["importId"]),
      ),
    },
    input: Schemas_DeleteImportRequest,
    output: Schemas_DeleteImportResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteIntentOperation = () =>
  ({
    name: "DeleteIntent",
    method: "DELETE",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteIntentRequest.mapFields(
        FxStruct_pick(["intentId", "botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DeleteIntentRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/policy/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["expectedRevisionId"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: Schemas_DeleteResourcePolicyResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
    ],
  }) as const;

const deleteResourcePolicyStatementOperation = () =>
  ({
    name: "DeleteResourcePolicyStatement",
    method: "DELETE",
    path: "/policy/:resourceArn/statements/:statementId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyStatementRequest.mapFields(
        FxStruct_pick(["statementId", "resourceArn"]),
      ),
      query: Schemas_DeleteResourcePolicyStatementRequest.mapFields(
        FxStruct_pick(["expectedRevisionId"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyStatementRequest,
    output: Schemas_DeleteResourcePolicyStatementResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
    ],
  }) as const;

const deleteSlotOperation = () =>
  ({
    name: "DeleteSlot",
    method: "DELETE",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSlotRequest.mapFields(
        FxStruct_pick([
          "intentId",
          "slotId",
          "botId",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_DeleteSlotRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteSlotTypeOperation = () =>
  ({
    name: "DeleteSlotType",
    method: "DELETE",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSlotTypeRequest.mapFields(
        FxStruct_pick(["slotTypeId", "botId", "botVersion", "localeId"]),
      ),
      query: Schemas_DeleteSlotTypeRequest.mapFields(
        FxStruct_pick(["skipResourceInUseCheck"]),
      ),
    },
    input: Schemas_DeleteSlotTypeRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteTestSetOperation = () =>
  ({
    name: "DeleteTestSet",
    method: "DELETE",
    path: "/testsets/:testSetId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteTestSetRequest.mapFields(
        FxStruct_pick(["testSetId"]),
      ),
    },
    input: Schemas_DeleteTestSetRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const deleteUtterancesOperation = () =>
  ({
    name: "DeleteUtterances",
    method: "DELETE",
    path: "/bots/:botId/utterances",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteUtterancesRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      query: Schemas_DeleteUtterancesRequest.mapFields(
        FxStruct_pick(["sessionId", "localeId"]),
      ),
    },
    input: Schemas_DeleteUtterancesRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotOperation = () =>
  ({
    name: "DescribeBot",
    method: "GET",
    path: "/bots/:botId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotRequest.mapFields(FxStruct_pick(["botId"])),
    },
    input: Schemas_DescribeBotRequest,
    output: Schemas_DescribeBotResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotAliasOperation = () =>
  ({
    name: "DescribeBotAlias",
    method: "GET",
    path: "/bots/:botId/botaliases/:botAliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotAliasRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId"]),
      ),
    },
    input: Schemas_DescribeBotAliasRequest,
    output: Schemas_DescribeBotAliasResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotAnalyzerRecommendationOperation = () =>
  ({
    name: "DescribeBotAnalyzerRecommendation",
    method: "POST",
    path: "/bots/:botId/botanalyzer/describe/:botAnalyzerRequestId",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotAnalyzerRecommendationRequest.mapFields(
        FxStruct_pick(["botId", "botAnalyzerRequestId"]),
      ),
      payload: Schemas_DescribeBotAnalyzerRecommendationRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_DescribeBotAnalyzerRecommendationRequest,
    output: Schemas_DescribeBotAnalyzerRecommendationResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotLocaleOperation = () =>
  ({
    name: "DescribeBotLocale",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotLocaleRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DescribeBotLocaleRequest,
    output: Schemas_DescribeBotLocaleResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotRecommendationOperation = () =>
  ({
    name: "DescribeBotRecommendation",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotRecommendationRequest.mapFields(
        FxStruct_pick([
          "botId",
          "botRecommendationId",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_DescribeBotRecommendationRequest,
    output: Schemas_DescribeBotRecommendationResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotReplicaOperation = () =>
  ({
    name: "DescribeBotReplica",
    method: "GET",
    path: "/bots/:botId/replicas/:replicaRegion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotReplicaRequest.mapFields(
        FxStruct_pick(["replicaRegion", "botId"]),
      ),
    },
    input: Schemas_DescribeBotReplicaRequest,
    output: Schemas_DescribeBotReplicaResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotResourceGenerationOperation = () =>
  ({
    name: "DescribeBotResourceGeneration",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/generations/:generationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotResourceGenerationRequest.mapFields(
        FxStruct_pick(["generationId", "botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DescribeBotResourceGenerationRequest,
    output: Schemas_DescribeBotResourceGenerationResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeBotVersionOperation = () =>
  ({
    name: "DescribeBotVersion",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeBotVersionRequest.mapFields(
        FxStruct_pick(["botId", "botVersion"]),
      ),
    },
    input: Schemas_DescribeBotVersionRequest,
    output: Schemas_DescribeBotVersionResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeCustomVocabularyMetadataOperation = () =>
  ({
    name: "DescribeCustomVocabularyMetadata",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeCustomVocabularyMetadataRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DescribeCustomVocabularyMetadataRequest,
    output: Schemas_DescribeCustomVocabularyMetadataResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeExportOperation = () =>
  ({
    name: "DescribeExport",
    method: "GET",
    path: "/exports/:exportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeExportRequest.mapFields(
        FxStruct_pick(["exportId"]),
      ),
    },
    input: Schemas_DescribeExportRequest,
    output: Schemas_DescribeExportResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeImportOperation = () =>
  ({
    name: "DescribeImport",
    method: "GET",
    path: "/imports/:importId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeImportRequest.mapFields(
        FxStruct_pick(["importId"]),
      ),
    },
    input: Schemas_DescribeImportRequest,
    output: Schemas_DescribeImportResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeIntentOperation = () =>
  ({
    name: "DescribeIntent",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeIntentRequest.mapFields(
        FxStruct_pick(["intentId", "botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DescribeIntentRequest,
    output: Schemas_DescribeIntentResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeResourcePolicyOperation = () =>
  ({
    name: "DescribeResourcePolicy",
    method: "GET",
    path: "/policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_DescribeResourcePolicyRequest,
    output: Schemas_DescribeResourcePolicyResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
    ],
  }) as const;

const describeSlotOperation = () =>
  ({
    name: "DescribeSlot",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSlotRequest.mapFields(
        FxStruct_pick([
          "intentId",
          "slotId",
          "botId",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_DescribeSlotRequest,
    output: Schemas_DescribeSlotResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeSlotTypeOperation = () =>
  ({
    name: "DescribeSlotType",
    method: "GET",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSlotTypeRequest.mapFields(
        FxStruct_pick(["slotTypeId", "botId", "botVersion", "localeId"]),
      ),
    },
    input: Schemas_DescribeSlotTypeRequest,
    output: Schemas_DescribeSlotTypeResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeTestExecutionOperation = () =>
  ({
    name: "DescribeTestExecution",
    method: "GET",
    path: "/testexecutions/:testExecutionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTestExecutionRequest.mapFields(
        FxStruct_pick(["testExecutionId"]),
      ),
    },
    input: Schemas_DescribeTestExecutionRequest,
    output: Schemas_DescribeTestExecutionResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeTestSetOperation = () =>
  ({
    name: "DescribeTestSet",
    method: "GET",
    path: "/testsets/:testSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTestSetRequest.mapFields(
        FxStruct_pick(["testSetId"]),
      ),
    },
    input: Schemas_DescribeTestSetRequest,
    output: Schemas_DescribeTestSetResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeTestSetDiscrepancyReportOperation = () =>
  ({
    name: "DescribeTestSetDiscrepancyReport",
    method: "GET",
    path: "/testsetdiscrepancy/:testSetDiscrepancyReportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTestSetDiscrepancyReportRequest.mapFields(
        FxStruct_pick(["testSetDiscrepancyReportId"]),
      ),
    },
    input: Schemas_DescribeTestSetDiscrepancyReportRequest,
    output: Schemas_DescribeTestSetDiscrepancyReportResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const describeTestSetGenerationOperation = () =>
  ({
    name: "DescribeTestSetGeneration",
    method: "GET",
    path: "/testsetgenerations/:testSetGenerationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeTestSetGenerationRequest.mapFields(
        FxStruct_pick(["testSetGenerationId"]),
      ),
    },
    input: Schemas_DescribeTestSetGenerationRequest,
    output: Schemas_DescribeTestSetGenerationResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const generateBotElementOperation = () =>
  ({
    name: "GenerateBotElement",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/generate",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_GenerateBotElementRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_GenerateBotElementRequest.mapFields(
        FxStruct_pick(["intentId"]),
      ),
    },
    input: Schemas_GenerateBotElementRequest,
    output: Schemas_GenerateBotElementResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const getTestExecutionArtifactsUrlOperation = () =>
  ({
    name: "GetTestExecutionArtifactsUrl",
    method: "GET",
    path: "/testexecutions/:testExecutionId/artifacturl",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTestExecutionArtifactsUrlRequest.mapFields(
        FxStruct_pick(["testExecutionId"]),
      ),
    },
    input: Schemas_GetTestExecutionArtifactsUrlRequest,
    output: Schemas_GetTestExecutionArtifactsUrlResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listAggregatedUtterancesOperation = () =>
  ({
    name: "ListAggregatedUtterances",
    method: "POST",
    path: "/bots/:botId/aggregatedutterances",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAggregatedUtterancesRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListAggregatedUtterancesRequest.mapFields(
        FxStruct_pick([
          "botAliasId",
          "maxResults",
          "nextToken",
          "sortBy",
          "filters",
          "aggregationDuration",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_ListAggregatedUtterancesRequest,
    output: Schemas_ListAggregatedUtterancesResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotAliasReplicasOperation = () =>
  ({
    name: "ListBotAliasReplicas",
    method: "POST",
    path: "/bots/:botId/replicas/:replicaRegion/botaliases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotAliasReplicasRequest.mapFields(
        FxStruct_pick(["replicaRegion", "botId"]),
      ),
      payload: Schemas_ListBotAliasReplicasRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListBotAliasReplicasRequest,
    output: Schemas_ListBotAliasReplicasResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotAliasesOperation = () =>
  ({
    name: "ListBotAliases",
    method: "POST",
    path: "/bots/:botId/botaliases",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotAliasesRequest.mapFields(FxStruct_pick(["botId"])),
      payload: Schemas_ListBotAliasesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListBotAliasesRequest,
    output: Schemas_ListBotAliasesResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotAnalyzerHistoryOperation = () =>
  ({
    name: "ListBotAnalyzerHistory",
    method: "POST",
    path: "/bots/:botId/botanalyzer/history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotAnalyzerHistoryRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListBotAnalyzerHistoryRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "localeId", "botVersion"]),
      ),
    },
    input: Schemas_ListBotAnalyzerHistoryRequest,
    output: Schemas_ListBotAnalyzerHistoryResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotLocalesOperation = () =>
  ({
    name: "ListBotLocales",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotLocalesRequest.mapFields(
        FxStruct_pick(["botId", "botVersion"]),
      ),
      payload: Schemas_ListBotLocalesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: Schemas_ListBotLocalesRequest,
    output: Schemas_ListBotLocalesResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotRecommendationsOperation = () =>
  ({
    name: "ListBotRecommendations",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotRecommendationsRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_ListBotRecommendationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListBotRecommendationsRequest,
    output: Schemas_ListBotRecommendationsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotReplicasOperation = () =>
  ({
    name: "ListBotReplicas",
    method: "POST",
    path: "/bots/:botId/replicas",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotReplicasRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
    },
    input: Schemas_ListBotReplicasRequest,
    output: Schemas_ListBotReplicasResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotResourceGenerationsOperation = () =>
  ({
    name: "ListBotResourceGenerations",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/generations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotResourceGenerationsRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_ListBotResourceGenerationsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListBotResourceGenerationsRequest,
    output: Schemas_ListBotResourceGenerationsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotVersionReplicasOperation = () =>
  ({
    name: "ListBotVersionReplicas",
    method: "POST",
    path: "/bots/:botId/replicas/:replicaRegion/botversions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotVersionReplicasRequest.mapFields(
        FxStruct_pick(["replicaRegion", "botId"]),
      ),
      payload: Schemas_ListBotVersionReplicasRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListBotVersionReplicasRequest,
    output: Schemas_ListBotVersionReplicasResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotVersionsOperation = () =>
  ({
    name: "ListBotVersions",
    method: "POST",
    path: "/bots/:botId/botversions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBotVersionsRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListBotVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListBotVersionsRequest,
    output: Schemas_ListBotVersionsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBotsOperation = () =>
  ({
    name: "ListBots",
    method: "POST",
    path: "/bots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListBotsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: Schemas_ListBotsRequest,
    output: Schemas_ListBotsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBuiltInIntentsOperation = () =>
  ({
    name: "ListBuiltInIntents",
    method: "POST",
    path: "/builtins/locales/:localeId/intents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBuiltInIntentsRequest.mapFields(
        FxStruct_pick(["localeId"]),
      ),
      payload: Schemas_ListBuiltInIntentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListBuiltInIntentsRequest,
    output: Schemas_ListBuiltInIntentsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listBuiltInSlotTypesOperation = () =>
  ({
    name: "ListBuiltInSlotTypes",
    method: "POST",
    path: "/builtins/locales/:localeId/slottypes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBuiltInSlotTypesRequest.mapFields(
        FxStruct_pick(["localeId"]),
      ),
      payload: Schemas_ListBuiltInSlotTypesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListBuiltInSlotTypesRequest,
    output: Schemas_ListBuiltInSlotTypesResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listCustomVocabularyItemsOperation = () =>
  ({
    name: "ListCustomVocabularyItems",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/customvocabulary/DEFAULT/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCustomVocabularyItemsRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_ListCustomVocabularyItemsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListCustomVocabularyItemsRequest,
    output: Schemas_ListCustomVocabularyItemsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listExportsOperation = () =>
  ({
    name: "ListExports",
    method: "POST",
    path: "/exports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListExportsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sortBy",
          "botId",
          "filters",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_ListExportsRequest,
    output: Schemas_ListExportsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listImportsOperation = () =>
  ({
    name: "ListImports",
    method: "POST",
    path: "/imports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListImportsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "sortBy",
          "botId",
          "filters",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_ListImportsRequest,
    output: Schemas_ListImportsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listIntentMetricsOperation = () =>
  ({
    name: "ListIntentMetrics",
    method: "POST",
    path: "/bots/:botId/analytics/intentmetrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIntentMetricsRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListIntentMetricsRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "maxResults",
          "nextToken",
          "binBy",
          "metrics",
          "groupBy",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListIntentMetricsRequest,
    output: Schemas_ListIntentMetricsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listIntentPathsOperation = () =>
  ({
    name: "ListIntentPaths",
    method: "POST",
    path: "/bots/:botId/analytics/intentpaths",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIntentPathsRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListIntentPathsRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "intentPath",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListIntentPathsRequest,
    output: Schemas_ListIntentPathsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listIntentStageMetricsOperation = () =>
  ({
    name: "ListIntentStageMetrics",
    method: "POST",
    path: "/bots/:botId/analytics/intentstagemetrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIntentStageMetricsRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListIntentStageMetricsRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "maxResults",
          "nextToken",
          "binBy",
          "metrics",
          "groupBy",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListIntentStageMetricsRequest,
    output: Schemas_ListIntentStageMetricsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listIntentsOperation = () =>
  ({
    name: "ListIntents",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIntentsRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_ListIntentsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: Schemas_ListIntentsRequest,
    output: Schemas_ListIntentsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listRecommendedIntentsOperation = () =>
  ({
    name: "ListRecommendedIntents",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/intents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendedIntentsRequest.mapFields(
        FxStruct_pick([
          "botId",
          "botRecommendationId",
          "botVersion",
          "localeId",
        ]),
      ),
      payload: Schemas_ListRecommendedIntentsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListRecommendedIntentsRequest,
    output: Schemas_ListRecommendedIntentsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listSessionAnalyticsDataOperation = () =>
  ({
    name: "ListSessionAnalyticsData",
    method: "POST",
    path: "/bots/:botId/analytics/sessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionAnalyticsDataRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListSessionAnalyticsDataRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "maxResults",
          "nextToken",
          "sortBy",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListSessionAnalyticsDataRequest,
    output: Schemas_ListSessionAnalyticsDataResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listSessionMetricsOperation = () =>
  ({
    name: "ListSessionMetrics",
    method: "POST",
    path: "/bots/:botId/analytics/sessionmetrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSessionMetricsRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListSessionMetricsRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "maxResults",
          "nextToken",
          "binBy",
          "metrics",
          "groupBy",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListSessionMetricsRequest,
    output: Schemas_ListSessionMetricsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listSlotTypesOperation = () =>
  ({
    name: "ListSlotTypes",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSlotTypesRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_ListSlotTypesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: Schemas_ListSlotTypesRequest,
    output: Schemas_ListSlotTypesResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listSlotsOperation = () =>
  ({
    name: "ListSlots",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSlotsRequest.mapFields(
        FxStruct_pick(["intentId", "botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_ListSlotsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy", "filters"]),
      ),
    },
    input: Schemas_ListSlotsRequest,
    output: Schemas_ListSlotsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listTestExecutionResultItemsOperation = () =>
  ({
    name: "ListTestExecutionResultItems",
    method: "POST",
    path: "/testexecutions/:testExecutionId/results",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestExecutionResultItemsRequest.mapFields(
        FxStruct_pick(["testExecutionId"]),
      ),
      payload: Schemas_ListTestExecutionResultItemsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "resultFilterBy"]),
      ),
    },
    input: Schemas_ListTestExecutionResultItemsRequest,
    output: Schemas_ListTestExecutionResultItemsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listTestExecutionsOperation = () =>
  ({
    name: "ListTestExecutions",
    method: "POST",
    path: "/testexecutions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTestExecutionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListTestExecutionsRequest,
    output: Schemas_ListTestExecutionsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listTestSetRecordsOperation = () =>
  ({
    name: "ListTestSetRecords",
    method: "POST",
    path: "/testsets/:testSetId/records",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestSetRecordsRequest.mapFields(
        FxStruct_pick(["testSetId"]),
      ),
      payload: Schemas_ListTestSetRecordsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTestSetRecordsRequest,
    output: Schemas_ListTestSetRecordsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listTestSetsOperation = () =>
  ({
    name: "ListTestSets",
    method: "POST",
    path: "/testsets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTestSetsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortBy"]),
      ),
    },
    input: Schemas_ListTestSetsRequest,
    output: Schemas_ListTestSetsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listUtteranceAnalyticsDataOperation = () =>
  ({
    name: "ListUtteranceAnalyticsData",
    method: "POST",
    path: "/bots/:botId/analytics/utterances",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListUtteranceAnalyticsDataRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListUtteranceAnalyticsDataRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "maxResults",
          "nextToken",
          "sortBy",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListUtteranceAnalyticsDataRequest,
    output: Schemas_ListUtteranceAnalyticsDataResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const listUtteranceMetricsOperation = () =>
  ({
    name: "ListUtteranceMetrics",
    method: "POST",
    path: "/bots/:botId/analytics/utterancemetrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListUtteranceMetricsRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_ListUtteranceMetricsRequest.mapFields(
        FxStruct_pick([
          "startDateTime",
          "maxResults",
          "nextToken",
          "binBy",
          "attributes",
          "metrics",
          "groupBy",
          "filters",
          "endDateTime",
        ]),
      ),
    },
    input: Schemas_ListUtteranceMetricsRequest,
    output: Schemas_ListUtteranceMetricsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const searchAssociatedTranscriptsOperation = () =>
  ({
    name: "SearchAssociatedTranscripts",
    method: "POST",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/associatedtranscripts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchAssociatedTranscriptsRequest.mapFields(
        FxStruct_pick([
          "botId",
          "botRecommendationId",
          "botVersion",
          "localeId",
        ]),
      ),
      payload: Schemas_SearchAssociatedTranscriptsRequest.mapFields(
        FxStruct_pick(["maxResults", "filters", "nextIndex", "searchOrder"]),
      ),
    },
    input: Schemas_SearchAssociatedTranscriptsRequest,
    output: Schemas_SearchAssociatedTranscriptsResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const startBotAnalyzerOperation = () =>
  ({
    name: "StartBotAnalyzer",
    method: "POST",
    path: "/bots/:botId/botanalyzer",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartBotAnalyzerRequest.mapFields(
        FxStruct_pick(["botId"]),
      ),
      payload: Schemas_StartBotAnalyzerRequest.mapFields(
        FxStruct_pick(["analysisScope", "localeId", "botVersion"]),
      ),
    },
    input: Schemas_StartBotAnalyzerRequest,
    output: Schemas_StartBotAnalyzerResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const startBotRecommendationOperation = () =>
  ({
    name: "StartBotRecommendation",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartBotRecommendationRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_StartBotRecommendationRequest.mapFields(
        FxStruct_pick(["encryptionSetting", "transcriptSourceSetting"]),
      ),
    },
    input: Schemas_StartBotRecommendationRequest,
    output: Schemas_StartBotRecommendationResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const startBotResourceGenerationOperation = () =>
  ({
    name: "StartBotResourceGeneration",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/startgeneration",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartBotResourceGenerationRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_StartBotResourceGenerationRequest.mapFields(
        FxStruct_pick(["generationInputPrompt"]),
      ),
    },
    input: Schemas_StartBotResourceGenerationRequest,
    output: Schemas_StartBotResourceGenerationResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const startImportOperation = () =>
  ({
    name: "StartImport",
    method: "PUT",
    path: "/imports",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartImportRequest.mapFields(
        FxStruct_pick([
          "importId",
          "filePassword",
          "mergeStrategy",
          "resourceSpecification",
        ]),
      ),
    },
    input: Schemas_StartImportRequest,
    output: Schemas_StartImportResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const startTestExecutionOperation = () =>
  ({
    name: "StartTestExecution",
    method: "POST",
    path: "/testsets/:testSetId/testexecutions",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StartTestExecutionRequest.mapFields(
        FxStruct_pick(["testSetId"]),
      ),
      payload: Schemas_StartTestExecutionRequest.mapFields(
        FxStruct_pick(["testExecutionModality", "apiMode", "target"]),
      ),
    },
    input: Schemas_StartTestExecutionRequest,
    output: Schemas_StartTestExecutionResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const startTestSetGenerationOperation = () =>
  ({
    name: "StartTestSetGeneration",
    method: "PUT",
    path: "/testsetgenerations",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartTestSetGenerationRequest.mapFields(
        FxStruct_pick([
          "testSetTags",
          "roleArn",
          "description",
          "storageLocation",
          "generationDataSource",
          "testSetName",
        ]),
      ),
    },
    input: Schemas_StartTestSetGenerationRequest,
    output: Schemas_StartTestSetGenerationResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const stopBotAnalyzerOperation = () =>
  ({
    name: "StopBotAnalyzer",
    method: "PUT",
    path: "/bots/:botId/botanalyzer/:botAnalyzerRequestId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopBotAnalyzerRequest.mapFields(
        FxStruct_pick(["botId", "botAnalyzerRequestId"]),
      ),
    },
    input: Schemas_StopBotAnalyzerRequest,
    output: Schemas_StopBotAnalyzerResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const stopBotRecommendationOperation = () =>
  ({
    name: "StopBotRecommendation",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId/stopbotrecommendation",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_StopBotRecommendationRequest.mapFields(
        FxStruct_pick([
          "botId",
          "botRecommendationId",
          "botVersion",
          "localeId",
        ]),
      ),
    },
    input: Schemas_StopBotRecommendationRequest,
    output: Schemas_StopBotRecommendationResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceARN",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceARN"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateBotOperation = () =>
  ({
    name: "UpdateBot",
    method: "PUT",
    path: "/bots/:botId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBotRequest.mapFields(FxStruct_pick(["botId"])),
      payload: Schemas_UpdateBotRequest.mapFields(
        FxStruct_pick([
          "botName",
          "roleArn",
          "botType",
          "description",
          "dataPrivacy",
          "idleSessionTTLInSeconds",
          "botMembers",
          "errorLogSettings",
        ]),
      ),
    },
    input: Schemas_UpdateBotRequest,
    output: Schemas_UpdateBotResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateBotAliasOperation = () =>
  ({
    name: "UpdateBotAlias",
    method: "PUT",
    path: "/bots/:botId/botaliases/:botAliasId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBotAliasRequest.mapFields(
        FxStruct_pick(["botAliasId", "botId"]),
      ),
      payload: Schemas_UpdateBotAliasRequest.mapFields(
        FxStruct_pick([
          "botAliasLocaleSettings",
          "sentimentAnalysisSettings",
          "description",
          "botAliasName",
          "botVersion",
          "conversationLogSettings",
        ]),
      ),
    },
    input: Schemas_UpdateBotAliasRequest,
    output: Schemas_UpdateBotAliasResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateBotLocaleOperation = () =>
  ({
    name: "UpdateBotLocale",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBotLocaleRequest.mapFields(
        FxStruct_pick(["botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_UpdateBotLocaleRequest.mapFields(
        FxStruct_pick([
          "nluIntentConfidenceThreshold",
          "speakerDiarizationSettings",
          "generativeAISettings",
          "speechDetectionSensitivity",
          "audioFillerSettings",
          "unifiedSpeechSettings",
          "description",
          "voiceSettings",
          "speechRecognitionSettings",
        ]),
      ),
    },
    input: Schemas_UpdateBotLocaleRequest,
    output: Schemas_UpdateBotLocaleResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateBotRecommendationOperation = () =>
  ({
    name: "UpdateBotRecommendation",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/botrecommendations/:botRecommendationId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateBotRecommendationRequest.mapFields(
        FxStruct_pick([
          "botId",
          "botRecommendationId",
          "botVersion",
          "localeId",
        ]),
      ),
      payload: Schemas_UpdateBotRecommendationRequest.mapFields(
        FxStruct_pick(["encryptionSetting"]),
      ),
    },
    input: Schemas_UpdateBotRecommendationRequest,
    output: Schemas_UpdateBotRecommendationResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateExportOperation = () =>
  ({
    name: "UpdateExport",
    method: "PUT",
    path: "/exports/:exportId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateExportRequest.mapFields(
        FxStruct_pick(["exportId"]),
      ),
      payload: Schemas_UpdateExportRequest.mapFields(
        FxStruct_pick(["filePassword"]),
      ),
    },
    input: Schemas_UpdateExportRequest,
    output: Schemas_UpdateExportResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateIntentOperation = () =>
  ({
    name: "UpdateIntent",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIntentRequest.mapFields(
        FxStruct_pick(["intentId", "botVersion", "botId", "localeId"]),
      ),
      payload: Schemas_UpdateIntentRequest.mapFields(
        FxStruct_pick([
          "sampleUtterances",
          "parentIntentSignature",
          "qInConnectIntentConfiguration",
          "intentConfirmationSetting",
          "intentName",
          "description",
          "qnAIntentConfiguration",
          "intentClosingSetting",
          "initialResponseSetting",
          "slotPriorities",
          "inputContexts",
          "outputContexts",
          "intentDisplayName",
          "kendraConfiguration",
          "fulfillmentCodeHook",
          "dialogCodeHook",
        ]),
      ),
    },
    input: Schemas_UpdateIntentRequest,
    output: Schemas_UpdateIntentResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateResourcePolicyOperation = () =>
  ({
    name: "UpdateResourcePolicy",
    method: "PUT",
    path: "/policy/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateResourcePolicyRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UpdateResourcePolicyRequest.mapFields(
        FxStruct_pick(["expectedRevisionId"]),
      ),
      payload: Schemas_UpdateResourcePolicyRequest.mapFields(
        FxStruct_pick(["policy"]),
      ),
    },
    input: Schemas_UpdateResourcePolicyRequest,
    output: Schemas_UpdateResourcePolicyResponseContent,
    errors: [
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorResourceNotFoundException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateSlotOperation = () =>
  ({
    name: "UpdateSlot",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/intents/:intentId/slots/:slotId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSlotRequest.mapFields(
        FxStruct_pick([
          "intentId",
          "slotId",
          "botId",
          "botVersion",
          "localeId",
        ]),
      ),
      payload: Schemas_UpdateSlotRequest.mapFields(
        FxStruct_pick([
          "slotName",
          "subSlotSetting",
          "slotTypeId",
          "description",
          "valueElicitationSetting",
          "obfuscationSetting",
          "multipleValuesSetting",
        ]),
      ),
    },
    input: Schemas_UpdateSlotRequest,
    output: Schemas_UpdateSlotResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateSlotTypeOperation = () =>
  ({
    name: "UpdateSlotType",
    method: "PUT",
    path: "/bots/:botId/botversions/:botVersion/botlocales/:localeId/slottypes/:slotTypeId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateSlotTypeRequest.mapFields(
        FxStruct_pick(["slotTypeId", "botId", "botVersion", "localeId"]),
      ),
      payload: Schemas_UpdateSlotTypeRequest.mapFields(
        FxStruct_pick([
          "externalSourceSetting",
          "parentSlotTypeSignature",
          "slotTypeName",
          "description",
          "valueSelectionSetting",
          "compositeSlotTypeSetting",
          "slotTypeValues",
        ]),
      ),
    },
    input: Schemas_UpdateSlotTypeRequest,
    output: Schemas_UpdateSlotTypeResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

const updateTestSetOperation = () =>
  ({
    name: "UpdateTestSet",
    method: "PUT",
    path: "/testsets/:testSetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTestSetRequest.mapFields(
        FxStruct_pick(["testSetId"]),
      ),
      payload: Schemas_UpdateTestSetRequest.mapFields(
        FxStruct_pick(["description", "testSetName"]),
      ),
    },
    input: Schemas_UpdateTestSetRequest,
    output: Schemas_UpdateTestSetResponseContent,
    errors: [
      lexModelsV2ErrorConflictException,
      lexModelsV2ErrorInternalServerException,
      lexModelsV2ErrorPreconditionFailedException,
      lexModelsV2ErrorServiceQuotaExceededException,
      lexModelsV2ErrorThrottlingException,
      lexModelsV2ErrorValidationException,
    ],
  }) as const;

/** Create a batch of custom vocabulary items for a given bot locale's custom vocabulary. */
export const makeBatchCreateCustomVocabularyItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      batchCreateCustomVocabularyItemOperation(),
    ),
  );

/** Delete a batch of custom vocabulary items for a given bot locale's custom vocabulary. */
export const makeBatchDeleteCustomVocabularyItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      batchDeleteCustomVocabularyItemOperation(),
    ),
  );

/** Update a batch of custom vocabulary items for a given bot locale's custom vocabulary. */
export const makeBatchUpdateCustomVocabularyItem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      batchUpdateCustomVocabularyItemOperation(),
    ),
  );

/** Builds a bot, its intents, and its slot types into a specific locale. A bot can be built into multiple locales. At runtime the locale is used to choose a specific build of the bot. */
export const makeBuildBotLocale = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(buildBotLocaleOperation()),
  );

/** Creates an Amazon Lex conversational bot. */
export const makeCreateBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createBotOperation()),
  );

/** Creates an alias for the specified version of a bot. Use an alias to enable you to change the version of a bot without updating applications that use the bot. */
export const makeCreateBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createBotAliasOperation()),
  );

/** Creates a locale in the bot. The locale contains the intents and slot types that the bot uses in conversations with users in the specified language and locale. You must add a locale to a bot before you can add intents and slot types to the bot. */
export const makeCreateBotLocale = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createBotLocaleOperation()),
  );

/** Action to create a replication of the source bot in the secondary region. */
export const makeCreateBotReplica = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createBotReplicaOperation()),
  );

/** Creates an immutable version of the bot. When you create the first version of a bot, Amazon Lex sets the version number to 1. Subsequent bot versions increase in an increment of 1. The version number will always represent the total number of versions created of the bot, not the current number of versions. If a bot version is deleted, that bot version number will not be reused. */
export const makeCreateBotVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createBotVersionOperation()),
  );

/** Creates a zip archive containing the contents of a bot or a bot locale. The archive contains a directory structure that contains JSON files that define the bot. */
export const makeCreateExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createExportOperation()),
  );

/** Creates an intent. */
export const makeCreateIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createIntentOperation()),
  );

/** Creates a new resource policy with the specified policy statements. */
export const makeCreateResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createResourcePolicyOperation()),
  );

/** Adds a new resource policy statement to a bot or bot alias. If a resource policy exists, the statement is added to the current resource policy. If a policy doesn't exist, a new policy is created. */
export const makeCreateResourcePolicyStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      createResourcePolicyStatementOperation(),
    ),
  );

/** Creates a slot in an intent. A slot is a variable needed to fulfill an intent. For example, an OrderPizza intent might need slots for size, crust, and number of pizzas. For each slot, you define one or more utterances that Amazon Lex uses to elicit a response from the user. */
export const makeCreateSlot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createSlotOperation()),
  );

/** Creates a custom slot type */
export const makeCreateSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createSlotTypeOperation()),
  );

/** Create a report that describes the differences between the bot and the test set. */
export const makeCreateTestSetDiscrepancyReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      createTestSetDiscrepancyReportOperation(),
    ),
  );

/** Gets a pre-signed S3 write URL that you use to upload the zip archive when importing a bot or a bot locale. */
export const makeCreateUploadUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(createUploadUrlOperation()),
  );

/** Deletes all versions of a bot, including the Draft version. To delete a specific version, use the DeleteBotVersion operation. */
export const makeDeleteBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteBotOperation()),
  );

/** Deletes the specified bot alias. */
export const makeDeleteBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteBotAliasOperation()),
  );

/** Permanently deletes the recommendations and analysis results for a specific bot analysis request. This operation is provided for GDPR compliance and cannot be undone. Success means AWS accepted the request. */
export const makeDeleteBotAnalyzerRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      deleteBotAnalyzerRecommendationOperation(),
    ),
  );

/** Removes a locale from a bot. */
export const makeDeleteBotLocale = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteBotLocaleOperation()),
  );

/** The action to delete the replicated bot in the secondary region. */
export const makeDeleteBotReplica = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteBotReplicaOperation()),
  );

/** Deletes a specific version of a bot. To delete all versions of a bot, use the DeleteBot operation. */
export const makeDeleteBotVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteBotVersionOperation()),
  );

/** Removes a custom vocabulary from the specified locale in the specified bot. */
export const makeDeleteCustomVocabulary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteCustomVocabularyOperation()),
  );

/** Removes a previous export and the associated files stored in an S3 bucket. */
export const makeDeleteExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteExportOperation()),
  );

/** Removes a previous import and the associated file stored in an S3 bucket. */
export const makeDeleteImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteImportOperation()),
  );

/** Removes the specified intent. Success means AWS accepted the request. */
export const makeDeleteIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteIntentOperation()),
  );

/** Removes an existing policy from a bot or bot alias. If the resource doesn't have a policy attached, Amazon Lex returns an exception. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteResourcePolicyOperation()),
  );

/** Deletes a policy statement from a resource policy. If you delete the last statement from a policy, the policy is deleted. If you specify a statement ID that doesn't exist in the policy, or if the bot or bot alias doesn't have a policy attached, Amazon Lex returns an exception. */
export const makeDeleteResourcePolicyStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      deleteResourcePolicyStatementOperation(),
    ),
  );

/** Deletes the specified slot from an intent. Success means AWS accepted the request. */
export const makeDeleteSlot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteSlotOperation()),
  );

/** Deletes a slot type from a bot locale. Success means AWS accepted the request. */
export const makeDeleteSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteSlotTypeOperation()),
  );

/** The action to delete the selected test set. Success means AWS accepted the request. */
export const makeDeleteTestSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteTestSetOperation()),
  );

/** Deletes stored utterances. Success means AWS accepted the request. */
export const makeDeleteUtterances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(deleteUtterancesOperation()),
  );

/** Provides metadata information about a bot. */
export const makeDescribeBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeBotOperation()),
  );

/** Get information about a specific bot alias. */
export const makeDescribeBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeBotAliasOperation()),
  );

/** Retrieves the analysis results and recommendations for bot optimization. The analysis must be in Available status before recommendations can be retrieved. This call returns one page. Use describeBotAnalyzerRecommendationPages to read subsequent pages. */
export const makeDescribeBotAnalyzerRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      describeBotAnalyzerRecommendationOperation(),
    ),
  );

/** Describes the settings that a bot has for a specific locale. */
export const makeDescribeBotLocale = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeBotLocaleOperation()),
  );

/** Provides metadata information about a bot recommendation. This information will enable you to get a description on the request inputs, to download associated transcripts after processing is complete, and to download intents and slot-types generated by the bot recommendation. */
export const makeDescribeBotRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeBotRecommendationOperation()),
  );

/** Monitors the bot replication status through the UI console. */
export const makeDescribeBotReplica = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeBotReplicaOperation()),
  );

/** Returns information about a request to generate a bot through natural language description, made through the StartBotResource API. Use the generatedBotLocaleUrl to retrieve the Amazon S3 object containing the bot locale configuration. You can then modify and import this configuration. */
export const makeDescribeBotResourceGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      describeBotResourceGenerationOperation(),
    ),
  );

/** Provides metadata about a version of a bot. */
export const makeDescribeBotVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeBotVersionOperation()),
  );

/** Provides metadata information about a custom vocabulary. */
export const makeDescribeCustomVocabularyMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      describeCustomVocabularyMetadataOperation(),
    ),
  );

/** Gets information about a specific export. */
export const makeDescribeExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeExportOperation()),
  );

/** Gets information about a specific import. */
export const makeDescribeImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeImportOperation()),
  );

/** Returns metadata about an intent. */
export const makeDescribeIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeIntentOperation()),
  );

/** Gets the resource policy and policy revision for a bot or bot alias. */
export const makeDescribeResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeResourcePolicyOperation()),
  );

/** Gets metadata information about a slot. */
export const makeDescribeSlot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeSlotOperation()),
  );

/** Gets metadata information about a slot type. */
export const makeDescribeSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeSlotTypeOperation()),
  );

/** Gets metadata information about the test execution. */
export const makeDescribeTestExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeTestExecutionOperation()),
  );

/** Gets metadata information about the test set. */
export const makeDescribeTestSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeTestSetOperation()),
  );

/** Gets metadata information about the test set discrepancy report. */
export const makeDescribeTestSetDiscrepancyReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      describeTestSetDiscrepancyReportOperation(),
    ),
  );

/** Gets metadata information about the test set generation. */
export const makeDescribeTestSetGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(describeTestSetGenerationOperation()),
  );

/** Generates sample utterances for an intent. */
export const makeGenerateBotElement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(generateBotElementOperation()),
  );

/** The pre-signed Amazon S3 URL to download the test execution result artifacts. */
export const makeGetTestExecutionArtifactsUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      getTestExecutionArtifactsUrlOperation(),
    ),
  );

/** Provides a list of utterances that users have sent to the bot. This call returns one page. Use listAggregatedUtterancesPages to read subsequent pages. */
export const makeListAggregatedUtterances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listAggregatedUtterancesOperation()),
  );

/** The action to list the replicated bots created from the source bot alias. This call returns one page. Use listBotAliasReplicasPages to read subsequent pages. */
export const makeListBotAliasReplicas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotAliasReplicasOperation()),
  );

/** Gets a list of aliases for the specified bot. This call returns one page. Use listBotAliasesPages to read subsequent pages. */
export const makeListBotAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotAliasesOperation()),
  );

/** Retrieves a list of historical bot analysis executions for a specific bot. You can filter the results by locale and bot version. This call returns one page. Use listBotAnalyzerHistoryPages to read subsequent pages. */
export const makeListBotAnalyzerHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotAnalyzerHistoryOperation()),
  );

/** Gets a list of locales for the specified bot. This call returns one page. Use listBotLocalesPages to read subsequent pages. */
export const makeListBotLocales = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotLocalesOperation()),
  );

/** Get a list of bot recommendations that meet the specified criteria. This call returns one page. Use listBotRecommendationsPages to read subsequent pages. */
export const makeListBotRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotRecommendationsOperation()),
  );

/** The action to list the replicated bots. */
export const makeListBotReplicas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotReplicasOperation()),
  );

/** Lists the generation requests made for a bot locale. This call returns one page. Use listBotResourceGenerationsPages to read subsequent pages. */
export const makeListBotResourceGenerations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      listBotResourceGenerationsOperation(),
    ),
  );

/** Contains information about all the versions replication statuses applicable for Global Resiliency. This call returns one page. Use listBotVersionReplicasPages to read subsequent pages. */
export const makeListBotVersionReplicas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotVersionReplicasOperation()),
  );

/** Gets information about all of the versions of a bot. This call returns one page. Use listBotVersionsPages to read subsequent pages. */
export const makeListBotVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotVersionsOperation()),
  );

/** Gets a list of available bots. This call returns one page. Use listBotsPages to read subsequent pages. */
export const makeListBots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBotsOperation()),
  );

/** Gets a list of built-in intents provided by Amazon Lex that you can use in your bot. This call returns one page. Use listBuiltInIntentsPages to read subsequent pages. */
export const makeListBuiltInIntents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBuiltInIntentsOperation()),
  );

/** Gets a list of built-in slot types that meet the specified criteria. This call returns one page. Use listBuiltInSlotTypesPages to read subsequent pages. */
export const makeListBuiltInSlotTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listBuiltInSlotTypesOperation()),
  );

/** Paginated list of custom vocabulary items for a given bot locale's custom vocabulary. This call returns one page. Use listCustomVocabularyItemsPages to read subsequent pages. */
export const makeListCustomVocabularyItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listCustomVocabularyItemsOperation()),
  );

/** Lists the exports for a bot, bot locale, or custom vocabulary. Exports are kept in the list for 7 days. This call returns one page. Use listExportsPages to read subsequent pages. */
export const makeListExports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listExportsOperation()),
  );

/** Lists the imports for a bot, bot locale, or custom vocabulary. Imports are kept in the list for 7 days. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listImportsOperation()),
  );

/** Retrieves summary metrics for the intents in your bot. The following fields are required: This call returns one page. Use listIntentMetricsPages to read subsequent pages. */
export const makeListIntentMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listIntentMetricsOperation()),
  );

/** Retrieves summary statistics for a path of intents that users take over sessions with your bot. The following fields are required: */
export const makeListIntentPaths = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listIntentPathsOperation()),
  );

/** Retrieves summary metrics for the stages within intents in your bot. The following fields are required: This call returns one page. Use listIntentStageMetricsPages to read subsequent pages. */
export const makeListIntentStageMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listIntentStageMetricsOperation()),
  );

/** Get a list of intents that meet the specified criteria. This call returns one page. Use listIntentsPages to read subsequent pages. */
export const makeListIntents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listIntentsOperation()),
  );

/** Gets a list of recommended intents provided by the bot recommendation that you can use in your bot. Intents in the response are ordered by relevance. This call returns one page. Use listRecommendedIntentsPages to read subsequent pages. */
export const makeListRecommendedIntents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listRecommendedIntentsOperation()),
  );

/** Retrieves a list of metadata for individual user sessions with your bot. The startDateTime and endDateTime fields are required. These fields define a time range for which you want to retrieve results. Of the optional fields, you can organize the results in the following ways: This call returns one page. Use listSessionAnalyticsDataPages to read subsequent pages. */
export const makeListSessionAnalyticsData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listSessionAnalyticsDataOperation()),
  );

/** Retrieves summary metrics for the user sessions with your bot. The following fields are required: This call returns one page. Use listSessionMetricsPages to read subsequent pages. */
export const makeListSessionMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listSessionMetricsOperation()),
  );

/** Gets a list of slot types that match the specified criteria. This call returns one page. Use listSlotTypesPages to read subsequent pages. */
export const makeListSlotTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listSlotTypesOperation()),
  );

/** Gets a list of slots that match the specified criteria. This call returns one page. Use listSlotsPages to read subsequent pages. */
export const makeListSlots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listSlotsOperation()),
  );

/** Gets a list of tags associated with a resource. Only bots, bot aliases, and bot channels can have tags associated with them. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listTagsForResourceOperation()),
  );

/** Gets a list of test execution result items. This call returns one page. Use listTestExecutionResultItemsPages to read subsequent pages. */
export const makeListTestExecutionResultItems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      listTestExecutionResultItemsOperation(),
    ),
  );

/** The list of test set executions. This call returns one page. Use listTestExecutionsPages to read subsequent pages. */
export const makeListTestExecutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listTestExecutionsOperation()),
  );

/** The list of test set records. This call returns one page. Use listTestSetRecordsPages to read subsequent pages. */
export const makeListTestSetRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listTestSetRecordsOperation()),
  );

/** The list of the test sets This call returns one page. Use listTestSetsPages to read subsequent pages. */
export const makeListTestSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listTestSetsOperation()),
  );

/** To use this API operation, your IAM role must have permissions to perform the ListAggregatedUtterances operation, which provides access to utterance-related analytics. See Viewing utterance statistics for the IAM policy to apply to the IAM role. This call returns one page. Use listUtteranceAnalyticsDataPages to read subsequent pages. */
export const makeListUtteranceAnalyticsData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      listUtteranceAnalyticsDataOperation(),
    ),
  );

/** To use this API operation, your IAM role must have permissions to perform the ListAggregatedUtterances operation, which provides access to utterance-related analytics. See Viewing utterance statistics for the IAM policy to apply to the IAM role. This call returns one page. Use listUtteranceMetricsPages to read subsequent pages. */
export const makeListUtteranceMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(listUtteranceMetricsOperation()),
  );

/** Search for associated transcripts that meet the specified criteria. */
export const makeSearchAssociatedTranscripts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      searchAssociatedTranscriptsOperation(),
    ),
  );

/** Initiates an asynchronous analysis of your bot configuration using AI-powered analysis to identify potential issues and recommend improvements based on AWS best practices. */
export const makeStartBotAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(startBotAnalyzerOperation()),
  );

/** Use this to provide your transcript data, and to start the bot recommendation process. */
export const makeStartBotRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(startBotRecommendationOperation()),
  );

/** Starts a request for the descriptive bot builder to generate a bot locale configuration based on the prompt you provide it. After you make this call, use the DescribeBotResourceGeneration operation to check on the status of the generation and for the generatedBotLocaleUrl when the generation is complete. Use that value to retrieve the Amazon S3 object containing the bot locale configuration. You can then modify and import this configuration. */
export const makeStartBotResourceGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(
      startBotResourceGenerationOperation(),
    ),
  );

/** Starts importing a bot, bot locale, or custom vocabulary from a zip archive that you uploaded to an S3 bucket. */
export const makeStartImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(startImportOperation()),
  );

/** The action to start test set execution. */
export const makeStartTestExecution = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(startTestExecutionOperation()),
  );

/** The action to start the generation of test set. */
export const makeStartTestSetGeneration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(startTestSetGenerationOperation()),
  );

/** Cancels an ongoing bot analysis execution. Once stopped, the analysis cannot be resumed and no recommendations will be generated. */
export const makeStopBotAnalyzer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(stopBotAnalyzerOperation()),
  );

/** Stop an already running Bot Recommendation request. */
export const makeStopBotRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(stopBotRecommendationOperation()),
  );

/** Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(tagResourceOperation()),
  );

/** Removes tags from a bot, bot alias, or bot channel. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(untagResourceOperation()),
  );

/** Updates the configuration of an existing bot. */
export const makeUpdateBot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateBotOperation()),
  );

/** Updates the configuration of an existing bot alias. */
export const makeUpdateBotAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateBotAliasOperation()),
  );

/** Updates the settings that a bot has for a specific locale. */
export const makeUpdateBotLocale = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateBotLocaleOperation()),
  );

/** Updates an existing bot recommendation request. */
export const makeUpdateBotRecommendation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateBotRecommendationOperation()),
  );

/** Updates the password used to protect an export zip archive. */
export const makeUpdateExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateExportOperation()),
  );

/** Updates the settings for an intent. */
export const makeUpdateIntent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateIntentOperation()),
  );

/** Replaces the existing resource policy for a bot or bot alias with a new one. If the policy doesn't exist, Amazon Lex returns an exception. */
export const makeUpdateResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateResourcePolicyOperation()),
  );

/** Updates the settings for a slot. */
export const makeUpdateSlot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateSlotOperation()),
  );

/** Updates the configuration of an existing slot type. */
export const makeUpdateSlotType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateSlotTypeOperation()),
  );

/** The action to update the test set. */
export const makeUpdateTestSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(lexModelsV2Service)(updateTestSetOperation()),
  );

/** The makeLexModelsV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeLexModelsV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(lexModelsV2Service);
    const bindOperationPages = aws.bindOperationPages(lexModelsV2Service);
    const describeBotAnalyzerRecommendationOperationDefinition =
      describeBotAnalyzerRecommendationOperation();
    const listAggregatedUtterancesOperationDefinition =
      listAggregatedUtterancesOperation();
    const listBotAliasReplicasOperationDefinition =
      listBotAliasReplicasOperation();
    const listBotAliasesOperationDefinition = listBotAliasesOperation();
    const listBotAnalyzerHistoryOperationDefinition =
      listBotAnalyzerHistoryOperation();
    const listBotLocalesOperationDefinition = listBotLocalesOperation();
    const listBotRecommendationsOperationDefinition =
      listBotRecommendationsOperation();
    const listBotResourceGenerationsOperationDefinition =
      listBotResourceGenerationsOperation();
    const listBotVersionReplicasOperationDefinition =
      listBotVersionReplicasOperation();
    const listBotVersionsOperationDefinition = listBotVersionsOperation();
    const listBotsOperationDefinition = listBotsOperation();
    const listBuiltInIntentsOperationDefinition = listBuiltInIntentsOperation();
    const listBuiltInSlotTypesOperationDefinition =
      listBuiltInSlotTypesOperation();
    const listCustomVocabularyItemsOperationDefinition =
      listCustomVocabularyItemsOperation();
    const listExportsOperationDefinition = listExportsOperation();
    const listImportsOperationDefinition = listImportsOperation();
    const listIntentMetricsOperationDefinition = listIntentMetricsOperation();
    const listIntentStageMetricsOperationDefinition =
      listIntentStageMetricsOperation();
    const listIntentsOperationDefinition = listIntentsOperation();
    const listRecommendedIntentsOperationDefinition =
      listRecommendedIntentsOperation();
    const listSessionAnalyticsDataOperationDefinition =
      listSessionAnalyticsDataOperation();
    const listSessionMetricsOperationDefinition = listSessionMetricsOperation();
    const listSlotTypesOperationDefinition = listSlotTypesOperation();
    const listSlotsOperationDefinition = listSlotsOperation();
    const listTestExecutionResultItemsOperationDefinition =
      listTestExecutionResultItemsOperation();
    const listTestExecutionsOperationDefinition = listTestExecutionsOperation();
    const listTestSetRecordsOperationDefinition = listTestSetRecordsOperation();
    const listTestSetsOperationDefinition = listTestSetsOperation();
    const listUtteranceAnalyticsDataOperationDefinition =
      listUtteranceAnalyticsDataOperation();
    const listUtteranceMetricsOperationDefinition =
      listUtteranceMetricsOperation();
    return {
      /** Create a batch of custom vocabulary items for a given bot locale's custom vocabulary. */
      batchCreateCustomVocabularyItem: bindOperation(
        batchCreateCustomVocabularyItemOperation(),
      ),
      /** Delete a batch of custom vocabulary items for a given bot locale's custom vocabulary. */
      batchDeleteCustomVocabularyItem: bindOperation(
        batchDeleteCustomVocabularyItemOperation(),
      ),
      /** Update a batch of custom vocabulary items for a given bot locale's custom vocabulary. */
      batchUpdateCustomVocabularyItem: bindOperation(
        batchUpdateCustomVocabularyItemOperation(),
      ),
      /** Builds a bot, its intents, and its slot types into a specific locale. A bot can be built into multiple locales. At runtime the locale is used to choose a specific build of the bot. */
      buildBotLocale: bindOperation(buildBotLocaleOperation()),
      /** Creates an Amazon Lex conversational bot. */
      createBot: bindOperation(createBotOperation()),
      /** Creates an alias for the specified version of a bot. Use an alias to enable you to change the version of a bot without updating applications that use the bot. */
      createBotAlias: bindOperation(createBotAliasOperation()),
      /** Creates a locale in the bot. The locale contains the intents and slot types that the bot uses in conversations with users in the specified language and locale. You must add a locale to a bot before you can add intents and slot types to the bot. */
      createBotLocale: bindOperation(createBotLocaleOperation()),
      /** Action to create a replication of the source bot in the secondary region. */
      createBotReplica: bindOperation(createBotReplicaOperation()),
      /** Creates an immutable version of the bot. When you create the first version of a bot, Amazon Lex sets the version number to 1. Subsequent bot versions increase in an increment of 1. The version number will always represent the total number of versions created of the bot, not the current number of versions. If a bot version is deleted, that bot version number will not be reused. */
      createBotVersion: bindOperation(createBotVersionOperation()),
      /** Creates a zip archive containing the contents of a bot or a bot locale. The archive contains a directory structure that contains JSON files that define the bot. */
      createExport: bindOperation(createExportOperation()),
      /** Creates an intent. */
      createIntent: bindOperation(createIntentOperation()),
      /** Creates a new resource policy with the specified policy statements. */
      createResourcePolicy: bindOperation(createResourcePolicyOperation()),
      /** Adds a new resource policy statement to a bot or bot alias. If a resource policy exists, the statement is added to the current resource policy. If a policy doesn't exist, a new policy is created. */
      createResourcePolicyStatement: bindOperation(
        createResourcePolicyStatementOperation(),
      ),
      /** Creates a slot in an intent. A slot is a variable needed to fulfill an intent. For example, an OrderPizza intent might need slots for size, crust, and number of pizzas. For each slot, you define one or more utterances that Amazon Lex uses to elicit a response from the user. */
      createSlot: bindOperation(createSlotOperation()),
      /** Creates a custom slot type */
      createSlotType: bindOperation(createSlotTypeOperation()),
      /** Create a report that describes the differences between the bot and the test set. */
      createTestSetDiscrepancyReport: bindOperation(
        createTestSetDiscrepancyReportOperation(),
      ),
      /** Gets a pre-signed S3 write URL that you use to upload the zip archive when importing a bot or a bot locale. */
      createUploadUrl: bindOperation(createUploadUrlOperation()),
      /** Deletes all versions of a bot, including the Draft version. To delete a specific version, use the DeleteBotVersion operation. */
      deleteBot: bindOperation(deleteBotOperation()),
      /** Deletes the specified bot alias. */
      deleteBotAlias: bindOperation(deleteBotAliasOperation()),
      /** Permanently deletes the recommendations and analysis results for a specific bot analysis request. This operation is provided for GDPR compliance and cannot be undone. Success means AWS accepted the request. */
      deleteBotAnalyzerRecommendation: bindOperation(
        deleteBotAnalyzerRecommendationOperation(),
      ),
      /** Removes a locale from a bot. */
      deleteBotLocale: bindOperation(deleteBotLocaleOperation()),
      /** The action to delete the replicated bot in the secondary region. */
      deleteBotReplica: bindOperation(deleteBotReplicaOperation()),
      /** Deletes a specific version of a bot. To delete all versions of a bot, use the DeleteBot operation. */
      deleteBotVersion: bindOperation(deleteBotVersionOperation()),
      /** Removes a custom vocabulary from the specified locale in the specified bot. */
      deleteCustomVocabulary: bindOperation(deleteCustomVocabularyOperation()),
      /** Removes a previous export and the associated files stored in an S3 bucket. */
      deleteExport: bindOperation(deleteExportOperation()),
      /** Removes a previous import and the associated file stored in an S3 bucket. */
      deleteImport: bindOperation(deleteImportOperation()),
      /** Removes the specified intent. Success means AWS accepted the request. */
      deleteIntent: bindOperation(deleteIntentOperation()),
      /** Removes an existing policy from a bot or bot alias. If the resource doesn't have a policy attached, Amazon Lex returns an exception. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a policy statement from a resource policy. If you delete the last statement from a policy, the policy is deleted. If you specify a statement ID that doesn't exist in the policy, or if the bot or bot alias doesn't have a policy attached, Amazon Lex returns an exception. */
      deleteResourcePolicyStatement: bindOperation(
        deleteResourcePolicyStatementOperation(),
      ),
      /** Deletes the specified slot from an intent. Success means AWS accepted the request. */
      deleteSlot: bindOperation(deleteSlotOperation()),
      /** Deletes a slot type from a bot locale. Success means AWS accepted the request. */
      deleteSlotType: bindOperation(deleteSlotTypeOperation()),
      /** The action to delete the selected test set. Success means AWS accepted the request. */
      deleteTestSet: bindOperation(deleteTestSetOperation()),
      /** Deletes stored utterances. Success means AWS accepted the request. */
      deleteUtterances: bindOperation(deleteUtterancesOperation()),
      /** Provides metadata information about a bot. */
      describeBot: bindOperation(describeBotOperation()),
      /** Get information about a specific bot alias. */
      describeBotAlias: bindOperation(describeBotAliasOperation()),
      /** Retrieves the analysis results and recommendations for bot optimization. The analysis must be in Available status before recommendations can be retrieved. This call returns one page. Use describeBotAnalyzerRecommendationPages to read subsequent pages. */
      describeBotAnalyzerRecommendation: bindOperation(
        describeBotAnalyzerRecommendationOperationDefinition,
      ),
      /** Describes the settings that a bot has for a specific locale. */
      describeBotLocale: bindOperation(describeBotLocaleOperation()),
      /** Provides metadata information about a bot recommendation. This information will enable you to get a description on the request inputs, to download associated transcripts after processing is complete, and to download intents and slot-types generated by the bot recommendation. */
      describeBotRecommendation: bindOperation(
        describeBotRecommendationOperation(),
      ),
      /** Monitors the bot replication status through the UI console. */
      describeBotReplica: bindOperation(describeBotReplicaOperation()),
      /** Returns information about a request to generate a bot through natural language description, made through the StartBotResource API. Use the generatedBotLocaleUrl to retrieve the Amazon S3 object containing the bot locale configuration. You can then modify and import this configuration. */
      describeBotResourceGeneration: bindOperation(
        describeBotResourceGenerationOperation(),
      ),
      /** Provides metadata about a version of a bot. */
      describeBotVersion: bindOperation(describeBotVersionOperation()),
      /** Provides metadata information about a custom vocabulary. */
      describeCustomVocabularyMetadata: bindOperation(
        describeCustomVocabularyMetadataOperation(),
      ),
      /** Gets information about a specific export. */
      describeExport: bindOperation(describeExportOperation()),
      /** Gets information about a specific import. */
      describeImport: bindOperation(describeImportOperation()),
      /** Returns metadata about an intent. */
      describeIntent: bindOperation(describeIntentOperation()),
      /** Gets the resource policy and policy revision for a bot or bot alias. */
      describeResourcePolicy: bindOperation(describeResourcePolicyOperation()),
      /** Gets metadata information about a slot. */
      describeSlot: bindOperation(describeSlotOperation()),
      /** Gets metadata information about a slot type. */
      describeSlotType: bindOperation(describeSlotTypeOperation()),
      /** Gets metadata information about the test execution. */
      describeTestExecution: bindOperation(describeTestExecutionOperation()),
      /** Gets metadata information about the test set. */
      describeTestSet: bindOperation(describeTestSetOperation()),
      /** Gets metadata information about the test set discrepancy report. */
      describeTestSetDiscrepancyReport: bindOperation(
        describeTestSetDiscrepancyReportOperation(),
      ),
      /** Gets metadata information about the test set generation. */
      describeTestSetGeneration: bindOperation(
        describeTestSetGenerationOperation(),
      ),
      /** Generates sample utterances for an intent. */
      generateBotElement: bindOperation(generateBotElementOperation()),
      /** The pre-signed Amazon S3 URL to download the test execution result artifacts. */
      getTestExecutionArtifactsUrl: bindOperation(
        getTestExecutionArtifactsUrlOperation(),
      ),
      /** Provides a list of utterances that users have sent to the bot. This call returns one page. Use listAggregatedUtterancesPages to read subsequent pages. */
      listAggregatedUtterances: bindOperation(
        listAggregatedUtterancesOperationDefinition,
      ),
      /** The action to list the replicated bots created from the source bot alias. This call returns one page. Use listBotAliasReplicasPages to read subsequent pages. */
      listBotAliasReplicas: bindOperation(
        listBotAliasReplicasOperationDefinition,
      ),
      /** Gets a list of aliases for the specified bot. This call returns one page. Use listBotAliasesPages to read subsequent pages. */
      listBotAliases: bindOperation(listBotAliasesOperationDefinition),
      /** Retrieves a list of historical bot analysis executions for a specific bot. You can filter the results by locale and bot version. This call returns one page. Use listBotAnalyzerHistoryPages to read subsequent pages. */
      listBotAnalyzerHistory: bindOperation(
        listBotAnalyzerHistoryOperationDefinition,
      ),
      /** Gets a list of locales for the specified bot. This call returns one page. Use listBotLocalesPages to read subsequent pages. */
      listBotLocales: bindOperation(listBotLocalesOperationDefinition),
      /** Get a list of bot recommendations that meet the specified criteria. This call returns one page. Use listBotRecommendationsPages to read subsequent pages. */
      listBotRecommendations: bindOperation(
        listBotRecommendationsOperationDefinition,
      ),
      /** The action to list the replicated bots. */
      listBotReplicas: bindOperation(listBotReplicasOperation()),
      /** Lists the generation requests made for a bot locale. This call returns one page. Use listBotResourceGenerationsPages to read subsequent pages. */
      listBotResourceGenerations: bindOperation(
        listBotResourceGenerationsOperationDefinition,
      ),
      /** Contains information about all the versions replication statuses applicable for Global Resiliency. This call returns one page. Use listBotVersionReplicasPages to read subsequent pages. */
      listBotVersionReplicas: bindOperation(
        listBotVersionReplicasOperationDefinition,
      ),
      /** Gets information about all of the versions of a bot. This call returns one page. Use listBotVersionsPages to read subsequent pages. */
      listBotVersions: bindOperation(listBotVersionsOperationDefinition),
      /** Gets a list of available bots. This call returns one page. Use listBotsPages to read subsequent pages. */
      listBots: bindOperation(listBotsOperationDefinition),
      /** Gets a list of built-in intents provided by Amazon Lex that you can use in your bot. This call returns one page. Use listBuiltInIntentsPages to read subsequent pages. */
      listBuiltInIntents: bindOperation(listBuiltInIntentsOperationDefinition),
      /** Gets a list of built-in slot types that meet the specified criteria. This call returns one page. Use listBuiltInSlotTypesPages to read subsequent pages. */
      listBuiltInSlotTypes: bindOperation(
        listBuiltInSlotTypesOperationDefinition,
      ),
      /** Paginated list of custom vocabulary items for a given bot locale's custom vocabulary. This call returns one page. Use listCustomVocabularyItemsPages to read subsequent pages. */
      listCustomVocabularyItems: bindOperation(
        listCustomVocabularyItemsOperationDefinition,
      ),
      /** Lists the exports for a bot, bot locale, or custom vocabulary. Exports are kept in the list for 7 days. This call returns one page. Use listExportsPages to read subsequent pages. */
      listExports: bindOperation(listExportsOperationDefinition),
      /** Lists the imports for a bot, bot locale, or custom vocabulary. Imports are kept in the list for 7 days. This call returns one page. Use listImportsPages to read subsequent pages. */
      listImports: bindOperation(listImportsOperationDefinition),
      /** Retrieves summary metrics for the intents in your bot. The following fields are required: This call returns one page. Use listIntentMetricsPages to read subsequent pages. */
      listIntentMetrics: bindOperation(listIntentMetricsOperationDefinition),
      /** Retrieves summary statistics for a path of intents that users take over sessions with your bot. The following fields are required: */
      listIntentPaths: bindOperation(listIntentPathsOperation()),
      /** Retrieves summary metrics for the stages within intents in your bot. The following fields are required: This call returns one page. Use listIntentStageMetricsPages to read subsequent pages. */
      listIntentStageMetrics: bindOperation(
        listIntentStageMetricsOperationDefinition,
      ),
      /** Get a list of intents that meet the specified criteria. This call returns one page. Use listIntentsPages to read subsequent pages. */
      listIntents: bindOperation(listIntentsOperationDefinition),
      /** Gets a list of recommended intents provided by the bot recommendation that you can use in your bot. Intents in the response are ordered by relevance. This call returns one page. Use listRecommendedIntentsPages to read subsequent pages. */
      listRecommendedIntents: bindOperation(
        listRecommendedIntentsOperationDefinition,
      ),
      /** Retrieves a list of metadata for individual user sessions with your bot. The startDateTime and endDateTime fields are required. These fields define a time range for which you want to retrieve results. Of the optional fields, you can organize the results in the following ways: This call returns one page. Use listSessionAnalyticsDataPages to read subsequent pages. */
      listSessionAnalyticsData: bindOperation(
        listSessionAnalyticsDataOperationDefinition,
      ),
      /** Retrieves summary metrics for the user sessions with your bot. The following fields are required: This call returns one page. Use listSessionMetricsPages to read subsequent pages. */
      listSessionMetrics: bindOperation(listSessionMetricsOperationDefinition),
      /** Gets a list of slot types that match the specified criteria. This call returns one page. Use listSlotTypesPages to read subsequent pages. */
      listSlotTypes: bindOperation(listSlotTypesOperationDefinition),
      /** Gets a list of slots that match the specified criteria. This call returns one page. Use listSlotsPages to read subsequent pages. */
      listSlots: bindOperation(listSlotsOperationDefinition),
      /** Gets a list of tags associated with a resource. Only bots, bot aliases, and bot channels can have tags associated with them. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Gets a list of test execution result items. This call returns one page. Use listTestExecutionResultItemsPages to read subsequent pages. */
      listTestExecutionResultItems: bindOperation(
        listTestExecutionResultItemsOperationDefinition,
      ),
      /** The list of test set executions. This call returns one page. Use listTestExecutionsPages to read subsequent pages. */
      listTestExecutions: bindOperation(listTestExecutionsOperationDefinition),
      /** The list of test set records. This call returns one page. Use listTestSetRecordsPages to read subsequent pages. */
      listTestSetRecords: bindOperation(listTestSetRecordsOperationDefinition),
      /** The list of the test sets This call returns one page. Use listTestSetsPages to read subsequent pages. */
      listTestSets: bindOperation(listTestSetsOperationDefinition),
      /** To use this API operation, your IAM role must have permissions to perform the ListAggregatedUtterances operation, which provides access to utterance-related analytics. See Viewing utterance statistics for the IAM policy to apply to the IAM role. This call returns one page. Use listUtteranceAnalyticsDataPages to read subsequent pages. */
      listUtteranceAnalyticsData: bindOperation(
        listUtteranceAnalyticsDataOperationDefinition,
      ),
      /** To use this API operation, your IAM role must have permissions to perform the ListAggregatedUtterances operation, which provides access to utterance-related analytics. See Viewing utterance statistics for the IAM policy to apply to the IAM role. This call returns one page. Use listUtteranceMetricsPages to read subsequent pages. */
      listUtteranceMetrics: bindOperation(
        listUtteranceMetricsOperationDefinition,
      ),
      /** Search for associated transcripts that meet the specified criteria. */
      searchAssociatedTranscripts: bindOperation(
        searchAssociatedTranscriptsOperation(),
      ),
      /** Initiates an asynchronous analysis of your bot configuration using AI-powered analysis to identify potential issues and recommend improvements based on AWS best practices. */
      startBotAnalyzer: bindOperation(startBotAnalyzerOperation()),
      /** Use this to provide your transcript data, and to start the bot recommendation process. */
      startBotRecommendation: bindOperation(startBotRecommendationOperation()),
      /** Starts a request for the descriptive bot builder to generate a bot locale configuration based on the prompt you provide it. After you make this call, use the DescribeBotResourceGeneration operation to check on the status of the generation and for the generatedBotLocaleUrl when the generation is complete. Use that value to retrieve the Amazon S3 object containing the bot locale configuration. You can then modify and import this configuration. */
      startBotResourceGeneration: bindOperation(
        startBotResourceGenerationOperation(),
      ),
      /** Starts importing a bot, bot locale, or custom vocabulary from a zip archive that you uploaded to an S3 bucket. */
      startImport: bindOperation(startImportOperation()),
      /** The action to start test set execution. */
      startTestExecution: bindOperation(startTestExecutionOperation()),
      /** The action to start the generation of test set. */
      startTestSetGeneration: bindOperation(startTestSetGenerationOperation()),
      /** Cancels an ongoing bot analysis execution. Once stopped, the analysis cannot be resumed and no recommendations will be generated. */
      stopBotAnalyzer: bindOperation(stopBotAnalyzerOperation()),
      /** Stop an already running Bot Recommendation request. */
      stopBotRecommendation: bindOperation(stopBotRecommendationOperation()),
      /** Adds the specified tags to the specified resource. If a tag key already exists, the existing value is replaced with the new value. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a bot, bot alias, or bot channel. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the configuration of an existing bot. */
      updateBot: bindOperation(updateBotOperation()),
      /** Updates the configuration of an existing bot alias. */
      updateBotAlias: bindOperation(updateBotAliasOperation()),
      /** Updates the settings that a bot has for a specific locale. */
      updateBotLocale: bindOperation(updateBotLocaleOperation()),
      /** Updates an existing bot recommendation request. */
      updateBotRecommendation: bindOperation(
        updateBotRecommendationOperation(),
      ),
      /** Updates the password used to protect an export zip archive. */
      updateExport: bindOperation(updateExportOperation()),
      /** Updates the settings for an intent. */
      updateIntent: bindOperation(updateIntentOperation()),
      /** Replaces the existing resource policy for a bot or bot alias with a new one. If the policy doesn't exist, Amazon Lex returns an exception. */
      updateResourcePolicy: bindOperation(updateResourcePolicyOperation()),
      /** Updates the settings for a slot. */
      updateSlot: bindOperation(updateSlotOperation()),
      /** Updates the configuration of an existing slot type. */
      updateSlotType: bindOperation(updateSlotTypeOperation()),
      /** The action to update the test set. */
      updateTestSet: bindOperation(updateTestSetOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeBotAnalyzerRecommendationPages: bindOperationPages(
        describeBotAnalyzerRecommendationOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAggregatedUtterancesPages: bindOperationPages(
        listAggregatedUtterancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotAliasReplicasPages: bindOperationPages(
        listBotAliasReplicasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotAliasesPages: bindOperationPages(
        listBotAliasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotAnalyzerHistoryPages: bindOperationPages(
        listBotAnalyzerHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotLocalesPages: bindOperationPages(
        listBotLocalesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotRecommendationsPages: bindOperationPages(
        listBotRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotResourceGenerationsPages: bindOperationPages(
        listBotResourceGenerationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotVersionReplicasPages: bindOperationPages(
        listBotVersionReplicasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotVersionsPages: bindOperationPages(
        listBotVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBotsPages: bindOperationPages(listBotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuiltInIntentsPages: bindOperationPages(
        listBuiltInIntentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBuiltInSlotTypesPages: bindOperationPages(
        listBuiltInSlotTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCustomVocabularyItemsPages: bindOperationPages(
        listCustomVocabularyItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listExportsPages: bindOperationPages(listExportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportsPages: bindOperationPages(listImportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIntentMetricsPages: bindOperationPages(
        listIntentMetricsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIntentStageMetricsPages: bindOperationPages(
        listIntentStageMetricsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIntentsPages: bindOperationPages(listIntentsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendedIntentsPages: bindOperationPages(
        listRecommendedIntentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionAnalyticsDataPages: bindOperationPages(
        listSessionAnalyticsDataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSessionMetricsPages: bindOperationPages(
        listSessionMetricsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSlotTypesPages: bindOperationPages(listSlotTypesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSlotsPages: bindOperationPages(listSlotsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestExecutionResultItemsPages: bindOperationPages(
        listTestExecutionResultItemsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestExecutionsPages: bindOperationPages(
        listTestExecutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestSetRecordsPages: bindOperationPages(
        listTestSetRecordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestSetsPages: bindOperationPages(listTestSetsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUtteranceAnalyticsDataPages: bindOperationPages(
        listUtteranceAnalyticsDataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUtteranceMetricsPages: bindOperationPages(
        listUtteranceMetricsOperationDefinition,
      ),
    };
  },
);
