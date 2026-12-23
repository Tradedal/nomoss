import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AnalysisNotFoundException,
  BackfillLimitExceededException,
  BillExpirationException,
  BillingViewHealthStatusException,
  CreateAnomalyMonitorRequest,
  CreateAnomalyMonitorResponse,
  CreateAnomalySubscriptionRequest,
  CreateAnomalySubscriptionResponse,
  CreateCostCategoryDefinitionRequest,
  CreateCostCategoryDefinitionResponse,
  DataUnavailableException,
  DeleteAnomalyMonitorRequest,
  DeleteAnomalySubscriptionRequest,
  DeleteCostCategoryDefinitionRequest,
  DeleteCostCategoryDefinitionResponse,
  DescribeCostCategoryDefinitionRequest,
  DescribeCostCategoryDefinitionResponse,
  GenerationExistsException,
  GetAnomaliesRequest,
  GetAnomaliesResponse,
  GetAnomalyMonitorsRequest,
  GetAnomalyMonitorsResponse,
  GetAnomalySubscriptionsRequest,
  GetAnomalySubscriptionsResponse,
  GetApproximateUsageRecordsRequest,
  GetApproximateUsageRecordsResponse,
  GetCommitmentPurchaseAnalysisRequest,
  GetCommitmentPurchaseAnalysisResponse,
  GetCostAndUsageComparisonsRequest,
  GetCostAndUsageComparisonsResponse,
  GetCostAndUsageRequest,
  GetCostAndUsageResponse,
  GetCostAndUsageWithResourcesRequest,
  GetCostAndUsageWithResourcesResponse,
  GetCostCategoriesRequest,
  GetCostCategoriesResponse,
  GetCostComparisonDriversRequest,
  GetCostComparisonDriversResponse,
  GetCostForecastRequest,
  GetCostForecastResponse,
  GetDimensionValuesRequest,
  GetDimensionValuesResponse,
  GetReservationCoverageRequest,
  GetReservationCoverageResponse,
  GetReservationPurchaseRecommendationRequest,
  GetReservationPurchaseRecommendationResponse,
  GetReservationUtilizationRequest,
  GetReservationUtilizationResponse,
  GetRightsizingRecommendationRequest,
  GetRightsizingRecommendationResponse,
  GetSavingsPlanPurchaseRecommendationDetailsRequest,
  GetSavingsPlanPurchaseRecommendationDetailsResponse,
  GetSavingsPlansCoverageRequest,
  GetSavingsPlansCoverageResponse,
  GetSavingsPlansPurchaseRecommendationRequest,
  GetSavingsPlansPurchaseRecommendationResponse,
  GetSavingsPlansUtilizationDetailsRequest,
  GetSavingsPlansUtilizationDetailsResponse,
  GetSavingsPlansUtilizationRequest,
  GetSavingsPlansUtilizationResponse,
  GetTagsRequest,
  GetTagsResponse,
  GetUsageForecastRequest,
  GetUsageForecastResponse,
  InvalidNextTokenException,
  LimitExceededException,
  ListCommitmentPurchaseAnalysesRequest,
  ListCommitmentPurchaseAnalysesResponse,
  ListCostAllocationTagBackfillHistoryRequest,
  ListCostAllocationTagBackfillHistoryResponse,
  ListCostAllocationTagsRequest,
  ListCostAllocationTagsResponse,
  ListCostCategoryDefinitionsRequest,
  ListCostCategoryDefinitionsResponse,
  ListCostCategoryResourceAssociationsRequest,
  ListCostCategoryResourceAssociationsResponse,
  ListSavingsPlansPurchaseRecommendationGenerationRequest,
  ListSavingsPlansPurchaseRecommendationGenerationResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ProvideAnomalyFeedbackRequest,
  ProvideAnomalyFeedbackResponse,
  RequestChangedException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartCommitmentPurchaseAnalysisRequest,
  StartCommitmentPurchaseAnalysisResponse,
  StartCostAllocationTagBackfillRequest,
  StartCostAllocationTagBackfillResponse,
  StartSavingsPlansPurchaseRecommendationGenerationRequest,
  StartSavingsPlansPurchaseRecommendationGenerationResponse,
  TagResourceRequest,
  TooManyTagsException,
  UnknownMonitorException,
  UnknownSubscriptionException,
  UnresolvableUsageUnitException,
  UntagResourceRequest,
  UpdateAnomalyMonitorRequest,
  UpdateAnomalyMonitorResponse,
  UpdateAnomalySubscriptionRequest,
  UpdateAnomalySubscriptionResponse,
  UpdateCostAllocationTagsStatusRequest,
  UpdateCostAllocationTagsStatusResponse,
  UpdateCostCategoryDefinitionRequest,
  UpdateCostCategoryDefinitionResponse,
} from "./schemas.js";

export const costExplorerService: AwsServiceDefinition = {
  service: "com.amazonaws.costexplorer#AWSInsightsIndexService",
  version: "2017-10-25",
  protocol: "awsJson1_1",
  signingName: "ce",
  routes: {
    standard: [
      {
        locations: ["aws"],
        url: "https://ce.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://ce.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ce.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://ce.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://ce.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://ce.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://ce.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ce.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://ce.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ce.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://ce.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ce.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://ce-fips.us-east-1.amazonaws.com",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://ce-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ce-fips.us-gov-west-1.amazonaws.com",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://ce-fips.cn-northwest-1.amazonaws.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://ce-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://ce-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://ce-fips.us-iso-east-1.c2s.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ce-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://ce-fips.us-isob-east-1.sc2s.sgov.gov",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ce-fips.us-isof-south-1.csp.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://ce-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ce-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://ce.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://ce.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ce.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://ce.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://ce.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://ce.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://ce.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ce.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://ce.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ce.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://ce.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ce.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws"],
        url: "https://ce-fips.us-east-1.api.aws",
        signingRegion: "us-east-1",
      },
      {
        locations: ["us-east-1", "us-gov-west-1"],
        url: "https://ce-fips.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://ce-fips.us-gov-west-1.api.aws",
        signingRegion: "us-gov-west-1",
      },
      {
        locations: ["aws-cn"],
        url: "https://ce-fips.cn-northwest-1.api.amazonwebservices.com.cn",
        signingRegion: "cn-northwest-1",
      },
      {
        locations: ["cn-northwest-1"],
        url: "https://ce-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["us-iso-east-1"],
        url: "https://ce-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso"],
        url: "https://ce-fips.us-iso-east-1.api.aws.ic.gov",
        signingRegion: "us-iso-east-1",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ce-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-b-global"],
        url: "https://ce-fips.us-isob-east-1.api.aws.scloud",
        signingRegion: "us-isob-east-1",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ce-fips.us-isof-south-1.api.aws.hci.ic.gov",
        signingRegion: "us-isof-south-1",
      },
      {
        locations: ["us-isof-south-1"],
        url: "https://ce-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ce-fips.{region}.api.amazonwebservices.eu",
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

const costExplorerErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const costExplorerErrorUnknownMonitorException = {
  name: "UnknownMonitorException",
  retryable: null,
  schema: UnknownMonitorException,
};

const costExplorerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const costExplorerErrorUnknownSubscriptionException = {
  name: "UnknownSubscriptionException",
  retryable: null,
  schema: UnknownSubscriptionException,
};

const costExplorerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const costExplorerErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const costExplorerErrorDataUnavailableException = {
  name: "DataUnavailableException",
  retryable: null,
  schema: DataUnavailableException,
};

const costExplorerErrorAnalysisNotFoundException = {
  name: "AnalysisNotFoundException",
  retryable: null,
  schema: AnalysisNotFoundException,
};

const costExplorerErrorBillExpirationException = {
  name: "BillExpirationException",
  retryable: null,
  schema: BillExpirationException,
};

const costExplorerErrorBillingViewHealthStatusException = {
  name: "BillingViewHealthStatusException",
  retryable: null,
  schema: BillingViewHealthStatusException,
};

const costExplorerErrorRequestChangedException = {
  name: "RequestChangedException",
  retryable: null,
  schema: RequestChangedException,
};

const costExplorerErrorUnresolvableUsageUnitException = {
  name: "UnresolvableUsageUnitException",
  retryable: null,
  schema: UnresolvableUsageUnitException,
};

const costExplorerErrorGenerationExistsException = {
  name: "GenerationExistsException",
  retryable: null,
  schema: GenerationExistsException,
};

const costExplorerErrorBackfillLimitExceededException = {
  name: "BackfillLimitExceededException",
  retryable: null,
  schema: BackfillLimitExceededException,
};

const costExplorerErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const createAnomalyMonitorOperation = () =>
  ({
    name: "CreateAnomalyMonitor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.CreateAnomalyMonitor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAnomalyMonitorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAnomalyMonitorRequest,
    output: CreateAnomalyMonitorResponse,
    errors: [costExplorerErrorLimitExceededException],
  }) as const;

const createAnomalySubscriptionOperation = () =>
  ({
    name: "CreateAnomalySubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.CreateAnomalySubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateAnomalySubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateAnomalySubscriptionRequest,
    output: CreateAnomalySubscriptionResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownMonitorException,
    ],
  }) as const;

const createCostCategoryDefinitionOperation = () =>
  ({
    name: "CreateCostCategoryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.CreateCostCategoryDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateCostCategoryDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateCostCategoryDefinitionRequest,
    output: CreateCostCategoryDefinitionResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorServiceQuotaExceededException,
    ],
  }) as const;

const deleteAnomalyMonitorOperation = () =>
  ({
    name: "DeleteAnomalyMonitor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.DeleteAnomalyMonitor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAnomalyMonitorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAnomalyMonitorRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownMonitorException,
    ],
  }) as const;

const deleteAnomalySubscriptionOperation = () =>
  ({
    name: "DeleteAnomalySubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.DeleteAnomalySubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteAnomalySubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteAnomalySubscriptionRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownSubscriptionException,
    ],
  }) as const;

const deleteCostCategoryDefinitionOperation = () =>
  ({
    name: "DeleteCostCategoryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.DeleteCostCategoryDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteCostCategoryDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteCostCategoryDefinitionRequest,
    output: DeleteCostCategoryDefinitionResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const describeCostCategoryDefinitionOperation = () =>
  ({
    name: "DescribeCostCategoryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.DescribeCostCategoryDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DescribeCostCategoryDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeCostCategoryDefinitionRequest,
    output: DescribeCostCategoryDefinitionResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getAnomaliesOperation = () =>
  ({
    name: "GetAnomalies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetAnomalies",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetAnomaliesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAnomaliesRequest,
    output: GetAnomaliesResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getAnomalyMonitorsOperation = () =>
  ({
    name: "GetAnomalyMonitors",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetAnomalyMonitors",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetAnomalyMonitorsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAnomalyMonitorsRequest,
    output: GetAnomalyMonitorsResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownMonitorException,
    ],
  }) as const;

const getAnomalySubscriptionsOperation = () =>
  ({
    name: "GetAnomalySubscriptions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetAnomalySubscriptions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetAnomalySubscriptionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAnomalySubscriptionsRequest,
    output: GetAnomalySubscriptionsResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownSubscriptionException,
    ],
  }) as const;

const getApproximateUsageRecordsOperation = () =>
  ({
    name: "GetApproximateUsageRecords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetApproximateUsageRecords",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApproximateUsageRecordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApproximateUsageRecordsRequest,
    output: GetApproximateUsageRecordsResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getCommitmentPurchaseAnalysisOperation = () =>
  ({
    name: "GetCommitmentPurchaseAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCommitmentPurchaseAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCommitmentPurchaseAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCommitmentPurchaseAnalysisRequest,
    output: GetCommitmentPurchaseAnalysisResponse,
    errors: [
      costExplorerErrorAnalysisNotFoundException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getCostAndUsageOperation = () =>
  ({
    name: "GetCostAndUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCostAndUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCostAndUsageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostAndUsageRequest,
    output: GetCostAndUsageResponse,
    errors: [
      costExplorerErrorBillExpirationException,
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorRequestChangedException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getCostAndUsageComparisonsOperation = () =>
  ({
    name: "GetCostAndUsageComparisons",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCostAndUsageComparisons",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetCostAndUsageComparisonsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostAndUsageComparisonsRequest,
    output: GetCostAndUsageComparisonsResponse,
    errors: [
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getCostAndUsageWithResourcesOperation = () =>
  ({
    name: "GetCostAndUsageWithResources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCostAndUsageWithResources",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCostAndUsageWithResourcesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostAndUsageWithResourcesRequest,
    output: GetCostAndUsageWithResourcesResponse,
    errors: [
      costExplorerErrorBillExpirationException,
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorRequestChangedException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getCostCategoriesOperation = () =>
  ({
    name: "GetCostCategories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCostCategories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCostCategoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostCategoriesRequest,
    output: GetCostCategoriesResponse,
    errors: [
      costExplorerErrorBillExpirationException,
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorRequestChangedException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getCostComparisonDriversOperation = () =>
  ({
    name: "GetCostComparisonDrivers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCostComparisonDrivers",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetCostComparisonDriversRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostComparisonDriversRequest,
    output: GetCostComparisonDriversResponse,
    errors: [
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getCostForecastOperation = () =>
  ({
    name: "GetCostForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetCostForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetCostForecastRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetCostForecastRequest,
    output: GetCostForecastResponse,
    errors: [
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getDimensionValuesOperation = () =>
  ({
    name: "GetDimensionValues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetDimensionValues",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDimensionValuesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDimensionValuesRequest,
    output: GetDimensionValuesResponse,
    errors: [
      costExplorerErrorBillExpirationException,
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorRequestChangedException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getReservationCoverageOperation = () =>
  ({
    name: "GetReservationCoverage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetReservationCoverage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetReservationCoverageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetReservationCoverageRequest,
    output: GetReservationCoverageResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getReservationPurchaseRecommendationOperation = () =>
  ({
    name: "GetReservationPurchaseRecommendation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.GetReservationPurchaseRecommendation",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetReservationPurchaseRecommendationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetReservationPurchaseRecommendationRequest,
    output: GetReservationPurchaseRecommendationResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getReservationUtilizationOperation = () =>
  ({
    name: "GetReservationUtilization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetReservationUtilization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetReservationUtilizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetReservationUtilizationRequest,
    output: GetReservationUtilizationResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getRightsizingRecommendationOperation = () =>
  ({
    name: "GetRightsizingRecommendation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetRightsizingRecommendation",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: GetRightsizingRecommendationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRightsizingRecommendationRequest,
    output: GetRightsizingRecommendationResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getSavingsPlanPurchaseRecommendationDetailsOperation = () =>
  ({
    name: "GetSavingsPlanPurchaseRecommendationDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.GetSavingsPlanPurchaseRecommendationDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSavingsPlanPurchaseRecommendationDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSavingsPlanPurchaseRecommendationDetailsRequest,
    output: GetSavingsPlanPurchaseRecommendationDetailsResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getSavingsPlansCoverageOperation = () =>
  ({
    name: "GetSavingsPlansCoverage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetSavingsPlansCoverage",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetSavingsPlansCoverageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSavingsPlansCoverageRequest,
    output: GetSavingsPlansCoverageResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getSavingsPlansPurchaseRecommendationOperation = () =>
  ({
    name: "GetSavingsPlansPurchaseRecommendation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSavingsPlansPurchaseRecommendationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSavingsPlansPurchaseRecommendationRequest,
    output: GetSavingsPlansPurchaseRecommendationResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getSavingsPlansUtilizationOperation = () =>
  ({
    name: "GetSavingsPlansUtilization",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetSavingsPlansUtilization",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetSavingsPlansUtilizationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSavingsPlansUtilizationRequest,
    output: GetSavingsPlansUtilizationResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getSavingsPlansUtilizationDetailsOperation = () =>
  ({
    name: "GetSavingsPlansUtilizationDetails",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.GetSavingsPlansUtilizationDetails",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: GetSavingsPlansUtilizationDetailsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetSavingsPlansUtilizationDetailsRequest,
    output: GetSavingsPlansUtilizationDetailsResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const getTagsOperation = () =>
  ({
    name: "GetTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetTags",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetTagsRequest,
    output: GetTagsResponse,
    errors: [
      costExplorerErrorBillExpirationException,
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorRequestChangedException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const getUsageForecastOperation = () =>
  ({
    name: "GetUsageForecast",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.GetUsageForecast",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetUsageForecastRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetUsageForecastRequest,
    output: GetUsageForecastResponse,
    errors: [
      costExplorerErrorBillingViewHealthStatusException,
      costExplorerErrorDataUnavailableException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnresolvableUsageUnitException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const listCommitmentPurchaseAnalysesOperation = () =>
  ({
    name: "ListCommitmentPurchaseAnalyses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.ListCommitmentPurchaseAnalyses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: ListCommitmentPurchaseAnalysesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCommitmentPurchaseAnalysesRequest,
    output: ListCommitmentPurchaseAnalysesResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const listCostAllocationTagBackfillHistoryOperation = () =>
  ({
    name: "ListCostAllocationTagBackfillHistory",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.ListCostAllocationTagBackfillHistory",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCostAllocationTagBackfillHistoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCostAllocationTagBackfillHistoryRequest,
    output: ListCostAllocationTagBackfillHistoryResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const listCostAllocationTagsOperation = () =>
  ({
    name: "ListCostAllocationTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.ListCostAllocationTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCostAllocationTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCostAllocationTagsRequest,
    output: ListCostAllocationTagsResponse,
    errors: [
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const listCostCategoryDefinitionsOperation = () =>
  ({
    name: "ListCostCategoryDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.ListCostCategoryDefinitions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCostCategoryDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCostCategoryDefinitionsRequest,
    output: ListCostCategoryDefinitionsResponse,
    errors: [costExplorerErrorLimitExceededException],
  }) as const;

const listCostCategoryResourceAssociationsOperation = () =>
  ({
    name: "ListCostCategoryResourceAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.ListCostCategoryResourceAssociations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListCostCategoryResourceAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListCostCategoryResourceAssociationsRequest,
    output: ListCostCategoryResourceAssociationsResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const listSavingsPlansPurchaseRecommendationGenerationOperation = () =>
  ({
    name: "ListSavingsPlansPurchaseRecommendationGeneration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextPageToken",
      outputToken: "NextPageToken",
    },
    requestFields: {
      payload: ListSavingsPlansPurchaseRecommendationGenerationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListSavingsPlansPurchaseRecommendationGenerationRequest,
    output: ListSavingsPlansPurchaseRecommendationGenerationResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorInvalidNextTokenException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const provideAnomalyFeedbackOperation = () =>
  ({
    name: "ProvideAnomalyFeedback",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.ProvideAnomalyFeedback",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ProvideAnomalyFeedbackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ProvideAnomalyFeedbackRequest,
    output: ProvideAnomalyFeedbackResponse,
    errors: [costExplorerErrorLimitExceededException],
  }) as const;

const startCommitmentPurchaseAnalysisOperation = () =>
  ({
    name: "StartCommitmentPurchaseAnalysis",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.StartCommitmentPurchaseAnalysis",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartCommitmentPurchaseAnalysisRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartCommitmentPurchaseAnalysisRequest,
    output: StartCommitmentPurchaseAnalysisResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorGenerationExistsException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorServiceQuotaExceededException,
    ],
  }) as const;

const startCostAllocationTagBackfillOperation = () =>
  ({
    name: "StartCostAllocationTagBackfill",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.StartCostAllocationTagBackfill",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartCostAllocationTagBackfillRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartCostAllocationTagBackfillRequest,
    output: StartCostAllocationTagBackfillResponse,
    errors: [
      costExplorerErrorBackfillLimitExceededException,
      costExplorerErrorLimitExceededException,
    ],
  }) as const;

const startSavingsPlansPurchaseRecommendationGenerationOperation = () =>
  ({
    name: "StartSavingsPlansPurchaseRecommendationGeneration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StartSavingsPlansPurchaseRecommendationGenerationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StartSavingsPlansPurchaseRecommendationGenerationRequest,
    output: StartSavingsPlansPurchaseRecommendationGenerationResponse,
    errors: [
      costExplorerErrorDataUnavailableException,
      costExplorerErrorGenerationExistsException,
      costExplorerErrorLimitExceededException,
      costExplorerErrorServiceQuotaExceededException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorTooManyTagsException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

const updateAnomalyMonitorOperation = () =>
  ({
    name: "UpdateAnomalyMonitor",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.UpdateAnomalyMonitor",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAnomalyMonitorRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAnomalyMonitorRequest,
    output: UpdateAnomalyMonitorResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownMonitorException,
    ],
  }) as const;

const updateAnomalySubscriptionOperation = () =>
  ({
    name: "UpdateAnomalySubscription",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.UpdateAnomalySubscription",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateAnomalySubscriptionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateAnomalySubscriptionRequest,
    output: UpdateAnomalySubscriptionResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorUnknownMonitorException,
      costExplorerErrorUnknownSubscriptionException,
    ],
  }) as const;

const updateCostAllocationTagsStatusOperation = () =>
  ({
    name: "UpdateCostAllocationTagsStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.UpdateCostAllocationTagsStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCostAllocationTagsStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCostAllocationTagsStatusRequest,
    output: UpdateCostAllocationTagsStatusResponse,
    errors: [costExplorerErrorLimitExceededException],
  }) as const;

const updateCostCategoryDefinitionOperation = () =>
  ({
    name: "UpdateCostCategoryDefinition",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSInsightsIndexService.UpdateCostCategoryDefinition",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateCostCategoryDefinitionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateCostCategoryDefinitionRequest,
    output: UpdateCostCategoryDefinitionResponse,
    errors: [
      costExplorerErrorLimitExceededException,
      costExplorerErrorServiceQuotaExceededException,
      costExplorerErrorResourceNotFoundException,
    ],
  }) as const;

/** Creates a new cost anomaly detection monitor with the requested type and monitor specification. */
export const makeCreateAnomalyMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(createAnomalyMonitorOperation()),
  );

/** Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications. */
export const makeCreateAnomalySubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      createAnomalySubscriptionOperation(),
    ),
  );

/** Creates a new cost category with the requested name and rules. */
export const makeCreateCostCategoryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      createCostCategoryDefinitionOperation(),
    ),
  );

/** Deletes a cost anomaly monitor. Success means AWS accepted the request. */
export const makeDeleteAnomalyMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(deleteAnomalyMonitorOperation()),
  );

/** Deletes a cost anomaly subscription. Success means AWS accepted the request. */
export const makeDeleteAnomalySubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      deleteAnomalySubscriptionOperation(),
    ),
  );

/** Deletes a cost category. Expenses from this month going forward will no longer be categorized with this cost category. */
export const makeDeleteCostCategoryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      deleteCostCategoryDefinitionOperation(),
    ),
  );

/** Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a cost category that's defined in the account. */
export const makeDescribeCostCategoryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      describeCostCategoryDefinitionOperation(),
    ),
  );

/** Retrieves all of the cost anomalies detected on your account during the time period that's specified by the DateInterval object. Anomalies are available for up to 90 days. This call returns one page. Use getAnomaliesPages to read subsequent pages. */
export const makeGetAnomalies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getAnomaliesOperation()),
  );

/** Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). This call returns one page. Use getAnomalyMonitorsPages to read subsequent pages. */
export const makeGetAnomalyMonitors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getAnomalyMonitorsOperation()),
  );

/** Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). This call returns one page. Use getAnomalySubscriptionsPages to read subsequent pages. */
export const makeGetAnomalySubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getAnomalySubscriptionsOperation()),
  );

/** Retrieves estimated usage records for hourly granularity or resource-level data at daily granularity. */
export const makeGetApproximateUsageRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getApproximateUsageRecordsOperation(),
    ),
  );

/** Retrieves a commitment purchase analysis result based on the AnalysisId. */
export const makeGetCommitmentPurchaseAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getCommitmentPurchaseAnalysisOperation(),
    ),
  );

/** Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify BlendedCosts or UsageQuantity. You can also filter and group your data by various dimensions, such as SERVICE or AZ, in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues operation. Management account in an organization in Organizations have access to all member accounts. */
export const makeGetCostAndUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getCostAndUsageOperation()),
  );

/** Retrieves cost and usage comparisons for your account between two periods within the last 13 months. If you have enabled multi-year data at monthly granularity, you can go back up to 38 months. This call returns one page. Use getCostAndUsageComparisonsPages to read subsequent pages. */
export const makeGetCostAndUsageComparisons = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getCostAndUsageComparisonsOperation(),
    ),
  );

/** Retrieves cost and usage metrics with resources for your account. You can specify which cost and usage-related metric, such as BlendedCosts or UsageQuantity, that you want the request to return. You can also filter and group your data by various dimensions, such as SERVICE or AZ, in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues operation. Management account in an organization in Organizations have access to all member accounts. */
export const makeGetCostAndUsageWithResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getCostAndUsageWithResourcesOperation(),
    ),
  );

/** Retrieves an array of cost category names and values incurred cost. */
export const makeGetCostCategories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getCostCategoriesOperation()),
  );

/** Retrieves key factors driving cost changes between two time periods within the last 13 months, such as usage changes, discount changes, and commitment-based savings. If you have enabled multi-year data at monthly granularity, you can go back up to 38 months. This call returns one page. Use getCostComparisonDriversPages to read subsequent pages. */
export const makeGetCostComparisonDrivers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getCostComparisonDriversOperation()),
  );

/** Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the forecast time period that you select, based on your past costs. */
export const makeGetCostForecast = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getCostForecastOperation()),
  );

/** Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string. */
export const makeGetDimensionValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getDimensionValuesOperation()),
  );

/** Retrieves the reservation coverage for your account, which you can use to see how much of your Amazon Elastic Compute Cloud, Amazon Relational Database Service, Amazon ElastiCache, Amazon MemoryDB, Amazon Redshift, Amazon Elasticsearch Service, or Amazon OpenSearch Service usage a reservation covers. An organization's management account can see the coverage of the associated member accounts. The filter supports dimensions, tags, and cost categories, combined with one level of And or Not. For any time period, you can filter data about reservation usage by the following dimensions: */
export const makeGetReservationCoverage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getReservationCoverageOperation()),
  );

/** Gets recommendations for reservation purchases. These recommendations might help you to reduce your costs. Reservations provide a discounted hourly rate (up to 75%) compared to On-Demand pricing. This call returns one page. Use getReservationPurchaseRecommendationPages to read subsequent pages. */
export const makeGetReservationPurchaseRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getReservationPurchaseRecommendationOperation(),
    ),
  );

/** Retrieves the reservation utilization for your account. Management account in an organization have access to member accounts. You can filter data by dimensions in a time period. You can use GetDimensionValues to determine the possible dimension values. Currently, you can group only by SUBSCRIPTION_ID. */
export const makeGetReservationUtilization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getReservationUtilizationOperation(),
    ),
  );

/** Creates recommendations that help you save cost by identifying idle and underutilized Amazon EC2 instances. This call returns one page. Use getRightsizingRecommendationPages to read subsequent pages. */
export const makeGetRightsizingRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getRightsizingRecommendationOperation(),
    ),
  );

/** Retrieves the details for a Savings Plan recommendation. These details include the hourly data-points that construct the cost, coverage, and utilization charts. */
export const makeGetSavingsPlanPurchaseRecommendationDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getSavingsPlanPurchaseRecommendationDetailsOperation(),
    ),
  );

/** Retrieves the Savings Plans covered for your account. This enables you to see how much of your cost is covered by a Savings Plan. An organization’s management account can see the coverage of the associated member accounts. The filter supports dimensions and cost categories, combined with one level of And or Not. For details, see Filter. For any time period, you can filter data for Savings Plans usage with the following dimensions: This call returns one page. Use getSavingsPlansCoveragePages to read subsequent pages. */
export const makeGetSavingsPlansCoverage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getSavingsPlansCoverageOperation()),
  );

/** Retrieves the Savings Plans recommendations for your account. First use StartSavingsPlansPurchaseRecommendationGeneration to generate a new set of recommendations, and then use GetSavingsPlansPurchaseRecommendation to retrieve them. */
export const makeGetSavingsPlansPurchaseRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getSavingsPlansPurchaseRecommendationOperation(),
    ),
  );

/** Retrieves the Savings Plans utilization for your account across date ranges with daily or monthly granularity. Management account in an organization have access to member accounts. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. */
export const makeGetSavingsPlansUtilization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getSavingsPlansUtilizationOperation(),
    ),
  );

/** Retrieves attribute data along with aggregate utilization and savings data for a given time period. This doesn't support granular or grouped data (daily/monthly) in response. You can't retrieve data by dates in a single response similar to GetSavingsPlanUtilization, but you have the option to make multiple calls to GetSavingsPlanUtilizationDetails by providing individual dates. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. This call returns one page. Use getSavingsPlansUtilizationDetailsPages to read subsequent pages. */
export const makeGetSavingsPlansUtilizationDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      getSavingsPlansUtilizationDetailsOperation(),
    ),
  );

/** Queries for available tag keys and tag values for a specified period. You can search the tag values for an arbitrary string. */
export const makeGetTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getTagsOperation()),
  );

/** Retrieves a forecast for how much Amazon Web Services predicts that you will use over the forecast time period that you select, based on your past usage. */
export const makeGetUsageForecast = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(getUsageForecastOperation()),
  );

/** Lists the commitment purchase analyses for your account. This call returns one page. Use listCommitmentPurchaseAnalysesPages to read subsequent pages. */
export const makeListCommitmentPurchaseAnalyses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      listCommitmentPurchaseAnalysesOperation(),
    ),
  );

/** Retrieves a list of your historical cost allocation tag backfill requests, starting with the most recent request. This call returns one page. Use listCostAllocationTagBackfillHistoryPages to read subsequent pages. */
export const makeListCostAllocationTagBackfillHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      listCostAllocationTagBackfillHistoryOperation(),
    ),
  );

/** Lists cost allocation tags. All inputs in the API are optional and serve as filters. By default, the operation returns all cost allocation tags. This call returns one page. Use listCostAllocationTagsPages to read subsequent pages. */
export const makeListCostAllocationTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(listCostAllocationTagsOperation()),
  );

/** Returns the name, Amazon Resource Name (ARN), NumberOfRules and effective dates of all cost categories defined in the account. You have the option to use EffectiveOn and SupportedResourceTypes to return a list of cost categories that were active on a specific date. If there is no EffectiveOn specified, you’ll see cost categories that are effective on the current date. If cost category is still effective, EffectiveEnd is omitted in the response. ListCostCategoryDefinitions supports pagination. The request can have a MaxResults range up to 100. This call returns one page. Use listCostCategoryDefinitionsPages to read subsequent pages. */
export const makeListCostCategoryDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      listCostCategoryDefinitionsOperation(),
    ),
  );

/** Returns resource associations of all cost categories defined in the account. You have the option to use CostCategoryArn to get the association for a specific cost category. For benefit level sharing, the resource ARN is arn:aws:billing:::benefitlevelsharing/// or arn:aws:billing:::benefitlevelsharing/credit/. For a Reserved Instance, is the management account. For a Savings Plan, it's the account that owns the Savings Plan. For benefit group sharing, the resource ARN is arn:aws:billing:::benefitgroupsharing//. ListCostCategoryResourceAssociations supports pagination. The request can have a MaxResults range up to 100. This call returns one page. Use listCostCategoryResourceAssociationsPages to read subsequent pages. */
export const makeListCostCategoryResourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      listCostCategoryResourceAssociationsOperation(),
    ),
  );

/** Retrieves a list of your historical recommendation generations within the past 30 days. This call returns one page. Use listSavingsPlansPurchaseRecommendationGenerationPages to read subsequent pages. */
export const makeListSavingsPlansPurchaseRecommendationGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      listSavingsPlansPurchaseRecommendationGenerationOperation(),
    ),
  );

/** Returns a list of resource tags associated with the resource specified by the Amazon Resource Name (ARN). */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(listTagsForResourceOperation()),
  );

/** Modifies the feedback property of a given cost anomaly. */
export const makeProvideAnomalyFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(provideAnomalyFeedbackOperation()),
  );

/** Specifies the parameters of a planned commitment purchase and starts the generation of the analysis. This enables you to estimate the cost, coverage, and utilization impact of your planned commitment purchases. */
export const makeStartCommitmentPurchaseAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      startCommitmentPurchaseAnalysisOperation(),
    ),
  );

/** Backfills the activation status (either active or inactive) of all tag keys from BackfillFrom up to the time that you make this request, so that cost data for those months uses each tag key's current status. You can request a backfill once every 24 hours, and only when no other backfill is in progress. Otherwise, the request fails with a BackfillLimitExceededException. */
export const makeStartCostAllocationTagBackfill = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      startCostAllocationTagBackfillOperation(),
    ),
  );

/** Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family. */
export const makeStartSavingsPlansPurchaseRecommendationGeneration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      startSavingsPlansPurchaseRecommendationGenerationOperation(),
    ),
  );

/** An API operation for adding one or more tags (key-value pairs) to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(tagResourceOperation()),
  );

/** Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(untagResourceOperation()),
  );

/** Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past. */
export const makeUpdateAnomalyMonitor = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(updateAnomalyMonitorOperation()),
  );

/** Updates an existing cost anomaly subscription. Specify the fields that you want to update. Omitted fields are unchanged. */
export const makeUpdateAnomalySubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      updateAnomalySubscriptionOperation(),
    ),
  );

/** Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't change the tag status (for example, activating the active tag). If some tag keys in the request don't exist, the operation updates the other tag keys and returns an entry in Errors for each missing key. */
export const makeUpdateCostAllocationTagsStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      updateCostAllocationTagsStatusOperation(),
    ),
  );

/** Updates an existing cost category. Changes apply from EffectiveStart, or from the first day of the current month if you don't specify it. To apply changes to earlier months, set EffectiveStart to the first day of a month in the previous 12 months. */
export const makeUpdateCostCategoryDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(costExplorerService)(
      updateCostCategoryDefinitionOperation(),
    ),
  );

/** The makeCostExplorerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCostExplorerClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(costExplorerService);
  const bindOperationPages = aws.bindOperationPages(costExplorerService);
  const getAnomaliesOperationDefinition = getAnomaliesOperation();
  const getAnomalyMonitorsOperationDefinition = getAnomalyMonitorsOperation();
  const getAnomalySubscriptionsOperationDefinition =
    getAnomalySubscriptionsOperation();
  const getCostAndUsageComparisonsOperationDefinition =
    getCostAndUsageComparisonsOperation();
  const getCostComparisonDriversOperationDefinition =
    getCostComparisonDriversOperation();
  const getReservationPurchaseRecommendationOperationDefinition =
    getReservationPurchaseRecommendationOperation();
  const getRightsizingRecommendationOperationDefinition =
    getRightsizingRecommendationOperation();
  const getSavingsPlansCoverageOperationDefinition =
    getSavingsPlansCoverageOperation();
  const getSavingsPlansUtilizationDetailsOperationDefinition =
    getSavingsPlansUtilizationDetailsOperation();
  const listCommitmentPurchaseAnalysesOperationDefinition =
    listCommitmentPurchaseAnalysesOperation();
  const listCostAllocationTagBackfillHistoryOperationDefinition =
    listCostAllocationTagBackfillHistoryOperation();
  const listCostAllocationTagsOperationDefinition =
    listCostAllocationTagsOperation();
  const listCostCategoryDefinitionsOperationDefinition =
    listCostCategoryDefinitionsOperation();
  const listCostCategoryResourceAssociationsOperationDefinition =
    listCostCategoryResourceAssociationsOperation();
  const listSavingsPlansPurchaseRecommendationGenerationOperationDefinition =
    listSavingsPlansPurchaseRecommendationGenerationOperation();
  return {
    /** Creates a new cost anomaly detection monitor with the requested type and monitor specification. */
    createAnomalyMonitor: bindOperation(createAnomalyMonitorOperation()),
    /** Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications. */
    createAnomalySubscription: bindOperation(
      createAnomalySubscriptionOperation(),
    ),
    /** Creates a new cost category with the requested name and rules. */
    createCostCategoryDefinition: bindOperation(
      createCostCategoryDefinitionOperation(),
    ),
    /** Deletes a cost anomaly monitor. Success means AWS accepted the request. */
    deleteAnomalyMonitor: bindOperation(deleteAnomalyMonitorOperation()),
    /** Deletes a cost anomaly subscription. Success means AWS accepted the request. */
    deleteAnomalySubscription: bindOperation(
      deleteAnomalySubscriptionOperation(),
    ),
    /** Deletes a cost category. Expenses from this month going forward will no longer be categorized with this cost category. */
    deleteCostCategoryDefinition: bindOperation(
      deleteCostCategoryDefinitionOperation(),
    ),
    /** Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a cost category that's defined in the account. */
    describeCostCategoryDefinition: bindOperation(
      describeCostCategoryDefinitionOperation(),
    ),
    /** Retrieves all of the cost anomalies detected on your account during the time period that's specified by the DateInterval object. Anomalies are available for up to 90 days. This call returns one page. Use getAnomaliesPages to read subsequent pages. */
    getAnomalies: bindOperation(getAnomaliesOperationDefinition),
    /** Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). This call returns one page. Use getAnomalyMonitorsPages to read subsequent pages. */
    getAnomalyMonitors: bindOperation(getAnomalyMonitorsOperationDefinition),
    /** Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). This call returns one page. Use getAnomalySubscriptionsPages to read subsequent pages. */
    getAnomalySubscriptions: bindOperation(
      getAnomalySubscriptionsOperationDefinition,
    ),
    /** Retrieves estimated usage records for hourly granularity or resource-level data at daily granularity. */
    getApproximateUsageRecords: bindOperation(
      getApproximateUsageRecordsOperation(),
    ),
    /** Retrieves a commitment purchase analysis result based on the AnalysisId. */
    getCommitmentPurchaseAnalysis: bindOperation(
      getCommitmentPurchaseAnalysisOperation(),
    ),
    /** Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify BlendedCosts or UsageQuantity. You can also filter and group your data by various dimensions, such as SERVICE or AZ, in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues operation. Management account in an organization in Organizations have access to all member accounts. */
    getCostAndUsage: bindOperation(getCostAndUsageOperation()),
    /** Retrieves cost and usage comparisons for your account between two periods within the last 13 months. If you have enabled multi-year data at monthly granularity, you can go back up to 38 months. This call returns one page. Use getCostAndUsageComparisonsPages to read subsequent pages. */
    getCostAndUsageComparisons: bindOperation(
      getCostAndUsageComparisonsOperationDefinition,
    ),
    /** Retrieves cost and usage metrics with resources for your account. You can specify which cost and usage-related metric, such as BlendedCosts or UsageQuantity, that you want the request to return. You can also filter and group your data by various dimensions, such as SERVICE or AZ, in a specific time range. For a complete list of valid dimensions, see the GetDimensionValues operation. Management account in an organization in Organizations have access to all member accounts. */
    getCostAndUsageWithResources: bindOperation(
      getCostAndUsageWithResourcesOperation(),
    ),
    /** Retrieves an array of cost category names and values incurred cost. */
    getCostCategories: bindOperation(getCostCategoriesOperation()),
    /** Retrieves key factors driving cost changes between two time periods within the last 13 months, such as usage changes, discount changes, and commitment-based savings. If you have enabled multi-year data at monthly granularity, you can go back up to 38 months. This call returns one page. Use getCostComparisonDriversPages to read subsequent pages. */
    getCostComparisonDrivers: bindOperation(
      getCostComparisonDriversOperationDefinition,
    ),
    /** Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the forecast time period that you select, based on your past costs. */
    getCostForecast: bindOperation(getCostForecastOperation()),
    /** Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string. */
    getDimensionValues: bindOperation(getDimensionValuesOperation()),
    /** Retrieves the reservation coverage for your account, which you can use to see how much of your Amazon Elastic Compute Cloud, Amazon Relational Database Service, Amazon ElastiCache, Amazon MemoryDB, Amazon Redshift, Amazon Elasticsearch Service, or Amazon OpenSearch Service usage a reservation covers. An organization's management account can see the coverage of the associated member accounts. The filter supports dimensions, tags, and cost categories, combined with one level of And or Not. For any time period, you can filter data about reservation usage by the following dimensions: */
    getReservationCoverage: bindOperation(getReservationCoverageOperation()),
    /** Gets recommendations for reservation purchases. These recommendations might help you to reduce your costs. Reservations provide a discounted hourly rate (up to 75%) compared to On-Demand pricing. This call returns one page. Use getReservationPurchaseRecommendationPages to read subsequent pages. */
    getReservationPurchaseRecommendation: bindOperation(
      getReservationPurchaseRecommendationOperationDefinition,
    ),
    /** Retrieves the reservation utilization for your account. Management account in an organization have access to member accounts. You can filter data by dimensions in a time period. You can use GetDimensionValues to determine the possible dimension values. Currently, you can group only by SUBSCRIPTION_ID. */
    getReservationUtilization: bindOperation(
      getReservationUtilizationOperation(),
    ),
    /** Creates recommendations that help you save cost by identifying idle and underutilized Amazon EC2 instances. This call returns one page. Use getRightsizingRecommendationPages to read subsequent pages. */
    getRightsizingRecommendation: bindOperation(
      getRightsizingRecommendationOperationDefinition,
    ),
    /** Retrieves the details for a Savings Plan recommendation. These details include the hourly data-points that construct the cost, coverage, and utilization charts. */
    getSavingsPlanPurchaseRecommendationDetails: bindOperation(
      getSavingsPlanPurchaseRecommendationDetailsOperation(),
    ),
    /** Retrieves the Savings Plans covered for your account. This enables you to see how much of your cost is covered by a Savings Plan. An organization’s management account can see the coverage of the associated member accounts. The filter supports dimensions and cost categories, combined with one level of And or Not. For details, see Filter. For any time period, you can filter data for Savings Plans usage with the following dimensions: This call returns one page. Use getSavingsPlansCoveragePages to read subsequent pages. */
    getSavingsPlansCoverage: bindOperation(
      getSavingsPlansCoverageOperationDefinition,
    ),
    /** Retrieves the Savings Plans recommendations for your account. First use StartSavingsPlansPurchaseRecommendationGeneration to generate a new set of recommendations, and then use GetSavingsPlansPurchaseRecommendation to retrieve them. */
    getSavingsPlansPurchaseRecommendation: bindOperation(
      getSavingsPlansPurchaseRecommendationOperation(),
    ),
    /** Retrieves the Savings Plans utilization for your account across date ranges with daily or monthly granularity. Management account in an organization have access to member accounts. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. */
    getSavingsPlansUtilization: bindOperation(
      getSavingsPlansUtilizationOperation(),
    ),
    /** Retrieves attribute data along with aggregate utilization and savings data for a given time period. This doesn't support granular or grouped data (daily/monthly) in response. You can't retrieve data by dates in a single response similar to GetSavingsPlanUtilization, but you have the option to make multiple calls to GetSavingsPlanUtilizationDetails by providing individual dates. You can use GetDimensionValues in SAVINGS_PLANS to determine the possible dimension values. This call returns one page. Use getSavingsPlansUtilizationDetailsPages to read subsequent pages. */
    getSavingsPlansUtilizationDetails: bindOperation(
      getSavingsPlansUtilizationDetailsOperationDefinition,
    ),
    /** Queries for available tag keys and tag values for a specified period. You can search the tag values for an arbitrary string. */
    getTags: bindOperation(getTagsOperation()),
    /** Retrieves a forecast for how much Amazon Web Services predicts that you will use over the forecast time period that you select, based on your past usage. */
    getUsageForecast: bindOperation(getUsageForecastOperation()),
    /** Lists the commitment purchase analyses for your account. This call returns one page. Use listCommitmentPurchaseAnalysesPages to read subsequent pages. */
    listCommitmentPurchaseAnalyses: bindOperation(
      listCommitmentPurchaseAnalysesOperationDefinition,
    ),
    /** Retrieves a list of your historical cost allocation tag backfill requests, starting with the most recent request. This call returns one page. Use listCostAllocationTagBackfillHistoryPages to read subsequent pages. */
    listCostAllocationTagBackfillHistory: bindOperation(
      listCostAllocationTagBackfillHistoryOperationDefinition,
    ),
    /** Lists cost allocation tags. All inputs in the API are optional and serve as filters. By default, the operation returns all cost allocation tags. This call returns one page. Use listCostAllocationTagsPages to read subsequent pages. */
    listCostAllocationTags: bindOperation(
      listCostAllocationTagsOperationDefinition,
    ),
    /** Returns the name, Amazon Resource Name (ARN), NumberOfRules and effective dates of all cost categories defined in the account. You have the option to use EffectiveOn and SupportedResourceTypes to return a list of cost categories that were active on a specific date. If there is no EffectiveOn specified, you’ll see cost categories that are effective on the current date. If cost category is still effective, EffectiveEnd is omitted in the response. ListCostCategoryDefinitions supports pagination. The request can have a MaxResults range up to 100. This call returns one page. Use listCostCategoryDefinitionsPages to read subsequent pages. */
    listCostCategoryDefinitions: bindOperation(
      listCostCategoryDefinitionsOperationDefinition,
    ),
    /** Returns resource associations of all cost categories defined in the account. You have the option to use CostCategoryArn to get the association for a specific cost category. For benefit level sharing, the resource ARN is arn:aws:billing:::benefitlevelsharing/// or arn:aws:billing:::benefitlevelsharing/credit/. For a Reserved Instance, is the management account. For a Savings Plan, it's the account that owns the Savings Plan. For benefit group sharing, the resource ARN is arn:aws:billing:::benefitgroupsharing//. ListCostCategoryResourceAssociations supports pagination. The request can have a MaxResults range up to 100. This call returns one page. Use listCostCategoryResourceAssociationsPages to read subsequent pages. */
    listCostCategoryResourceAssociations: bindOperation(
      listCostCategoryResourceAssociationsOperationDefinition,
    ),
    /** Retrieves a list of your historical recommendation generations within the past 30 days. This call returns one page. Use listSavingsPlansPurchaseRecommendationGenerationPages to read subsequent pages. */
    listSavingsPlansPurchaseRecommendationGeneration: bindOperation(
      listSavingsPlansPurchaseRecommendationGenerationOperationDefinition,
    ),
    /** Returns a list of resource tags associated with the resource specified by the Amazon Resource Name (ARN). */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Modifies the feedback property of a given cost anomaly. */
    provideAnomalyFeedback: bindOperation(provideAnomalyFeedbackOperation()),
    /** Specifies the parameters of a planned commitment purchase and starts the generation of the analysis. This enables you to estimate the cost, coverage, and utilization impact of your planned commitment purchases. */
    startCommitmentPurchaseAnalysis: bindOperation(
      startCommitmentPurchaseAnalysisOperation(),
    ),
    /** Backfills the activation status (either active or inactive) of all tag keys from BackfillFrom up to the time that you make this request, so that cost data for those months uses each tag key's current status. You can request a backfill once every 24 hours, and only when no other backfill is in progress. Otherwise, the request fails with a BackfillLimitExceededException. */
    startCostAllocationTagBackfill: bindOperation(
      startCostAllocationTagBackfillOperation(),
    ),
    /** Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family. */
    startSavingsPlansPurchaseRecommendationGeneration: bindOperation(
      startSavingsPlansPurchaseRecommendationGenerationOperation(),
    ),
    /** An API operation for adding one or more tags (key-value pairs) to a resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past. */
    updateAnomalyMonitor: bindOperation(updateAnomalyMonitorOperation()),
    /** Updates an existing cost anomaly subscription. Specify the fields that you want to update. Omitted fields are unchanged. */
    updateAnomalySubscription: bindOperation(
      updateAnomalySubscriptionOperation(),
    ),
    /** Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't change the tag status (for example, activating the active tag). If some tag keys in the request don't exist, the operation updates the other tag keys and returns an entry in Errors for each missing key. */
    updateCostAllocationTagsStatus: bindOperation(
      updateCostAllocationTagsStatusOperation(),
    ),
    /** Updates an existing cost category. Changes apply from EffectiveStart, or from the first day of the current month if you don't specify it. To apply changes to earlier months, set EffectiveStart to the first day of a month in the previous 12 months. */
    updateCostCategoryDefinition: bindOperation(
      updateCostCategoryDefinitionOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAnomaliesPages: bindOperationPages(getAnomaliesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAnomalyMonitorsPages: bindOperationPages(
      getAnomalyMonitorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getAnomalySubscriptionsPages: bindOperationPages(
      getAnomalySubscriptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCostAndUsageComparisonsPages: bindOperationPages(
      getCostAndUsageComparisonsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCostComparisonDriversPages: bindOperationPages(
      getCostComparisonDriversOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getReservationPurchaseRecommendationPages: bindOperationPages(
      getReservationPurchaseRecommendationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getRightsizingRecommendationPages: bindOperationPages(
      getRightsizingRecommendationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSavingsPlansCoveragePages: bindOperationPages(
      getSavingsPlansCoverageOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSavingsPlansUtilizationDetailsPages: bindOperationPages(
      getSavingsPlansUtilizationDetailsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCommitmentPurchaseAnalysesPages: bindOperationPages(
      listCommitmentPurchaseAnalysesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCostAllocationTagBackfillHistoryPages: bindOperationPages(
      listCostAllocationTagBackfillHistoryOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCostAllocationTagsPages: bindOperationPages(
      listCostAllocationTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCostCategoryDefinitionsPages: bindOperationPages(
      listCostCategoryDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCostCategoryResourceAssociationsPages: bindOperationPages(
      listCostCategoryResourceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSavingsPlansPurchaseRecommendationGenerationPages: bindOperationPages(
      listSavingsPlansPurchaseRecommendationGenerationOperationDefinition,
    ),
  };
});
