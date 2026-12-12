import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BatchGetTracesRequest as Schemas_BatchGetTracesRequest,
  BatchGetTracesResponseContent as Schemas_BatchGetTracesResponseContent,
  CancelTraceRetrievalRequest as Schemas_CancelTraceRetrievalRequest,
  CreateGroupRequest as Schemas_CreateGroupRequest,
  CreateGroupResponseContent as Schemas_CreateGroupResponseContent,
  CreateSamplingRuleRequest as Schemas_CreateSamplingRuleRequest,
  CreateSamplingRuleResponseContent as Schemas_CreateSamplingRuleResponseContent,
  DeleteGroupRequest as Schemas_DeleteGroupRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteSamplingRuleRequest as Schemas_DeleteSamplingRuleRequest,
  DeleteSamplingRuleResponseContent as Schemas_DeleteSamplingRuleResponseContent,
  GetEncryptionConfigRequest as Schemas_GetEncryptionConfigRequest,
  GetEncryptionConfigResponseContent as Schemas_GetEncryptionConfigResponseContent,
  GetGroupRequest as Schemas_GetGroupRequest,
  GetGroupResponseContent as Schemas_GetGroupResponseContent,
  GetGroupsRequest as Schemas_GetGroupsRequest,
  GetGroupsResponseContent as Schemas_GetGroupsResponseContent,
  GetIndexingRulesRequest as Schemas_GetIndexingRulesRequest,
  GetIndexingRulesResponseContent as Schemas_GetIndexingRulesResponseContent,
  GetInsightEventsRequest as Schemas_GetInsightEventsRequest,
  GetInsightEventsResponseContent as Schemas_GetInsightEventsResponseContent,
  GetInsightImpactGraphRequest as Schemas_GetInsightImpactGraphRequest,
  GetInsightImpactGraphResponseContent as Schemas_GetInsightImpactGraphResponseContent,
  GetInsightRequest as Schemas_GetInsightRequest,
  GetInsightResponseContent as Schemas_GetInsightResponseContent,
  GetInsightSummariesRequest as Schemas_GetInsightSummariesRequest,
  GetInsightSummariesResponseContent as Schemas_GetInsightSummariesResponseContent,
  GetRetrievedTracesGraphRequest as Schemas_GetRetrievedTracesGraphRequest,
  GetRetrievedTracesGraphResponseContent as Schemas_GetRetrievedTracesGraphResponseContent,
  GetSamplingRulesRequest as Schemas_GetSamplingRulesRequest,
  GetSamplingRulesResponseContent as Schemas_GetSamplingRulesResponseContent,
  GetSamplingStatisticSummariesRequest as Schemas_GetSamplingStatisticSummariesRequest,
  GetSamplingStatisticSummariesResponseContent as Schemas_GetSamplingStatisticSummariesResponseContent,
  GetSamplingTargetsRequest as Schemas_GetSamplingTargetsRequest,
  GetSamplingTargetsResponseContent as Schemas_GetSamplingTargetsResponseContent,
  GetServiceGraphRequest as Schemas_GetServiceGraphRequest,
  GetServiceGraphResponseContent as Schemas_GetServiceGraphResponseContent,
  GetTimeSeriesServiceStatisticsRequest as Schemas_GetTimeSeriesServiceStatisticsRequest,
  GetTimeSeriesServiceStatisticsResponseContent as Schemas_GetTimeSeriesServiceStatisticsResponseContent,
  GetTraceGraphRequest as Schemas_GetTraceGraphRequest,
  GetTraceGraphResponseContent as Schemas_GetTraceGraphResponseContent,
  GetTraceSegmentDestinationRequest as Schemas_GetTraceSegmentDestinationRequest,
  GetTraceSegmentDestinationResponseContent as Schemas_GetTraceSegmentDestinationResponseContent,
  GetTraceSummariesRequest as Schemas_GetTraceSummariesRequest,
  GetTraceSummariesResponseContent as Schemas_GetTraceSummariesResponseContent,
  InvalidPolicyRevisionIdException as Schemas_InvalidPolicyRevisionIdException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListResourcePoliciesRequest as Schemas_ListResourcePoliciesRequest,
  ListResourcePoliciesResponseContent as Schemas_ListResourcePoliciesResponseContent,
  ListRetrievedTracesRequest as Schemas_ListRetrievedTracesRequest,
  ListRetrievedTracesResponseContent as Schemas_ListRetrievedTracesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  LockoutPreventionException as Schemas_LockoutPreventionException,
  MalformedPolicyDocumentException as Schemas_MalformedPolicyDocumentException,
  PolicyCountLimitExceededException as Schemas_PolicyCountLimitExceededException,
  PolicySizeLimitExceededException as Schemas_PolicySizeLimitExceededException,
  PutEncryptionConfigRequest as Schemas_PutEncryptionConfigRequest,
  PutEncryptionConfigResponseContent as Schemas_PutEncryptionConfigResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  PutTelemetryRecordsRequest as Schemas_PutTelemetryRecordsRequest,
  PutTraceSegmentsRequest as Schemas_PutTraceSegmentsRequest,
  PutTraceSegmentsResponseContent as Schemas_PutTraceSegmentsResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RuleLimitExceededException as Schemas_RuleLimitExceededException,
  StartTraceRetrievalRequest as Schemas_StartTraceRetrievalRequest,
  StartTraceRetrievalResponseContent as Schemas_StartTraceRetrievalResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottledException as Schemas_ThrottledException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateGroupRequest as Schemas_UpdateGroupRequest,
  UpdateGroupResponseContent as Schemas_UpdateGroupResponseContent,
  UpdateIndexingRuleRequest as Schemas_UpdateIndexingRuleRequest,
  UpdateIndexingRuleResponseContent as Schemas_UpdateIndexingRuleResponseContent,
  UpdateSamplingRuleRequest as Schemas_UpdateSamplingRuleRequest,
  UpdateSamplingRuleResponseContent as Schemas_UpdateSamplingRuleResponseContent,
  UpdateTraceSegmentDestinationRequest as Schemas_UpdateTraceSegmentDestinationRequest,
  UpdateTraceSegmentDestinationResponseContent as Schemas_UpdateTraceSegmentDestinationResponseContent,
} from "./schemas.js";

export const xRayService: AwsServiceDefinition = {
  service: "com.amazonaws.xray#AWSXRay",
  version: "2016-04-12",
  protocol: "restJson1",
  signingName: "xray",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://xray.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://xray.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://xray.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://xray.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://xray.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://xray.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://xray-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://xray-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://xray-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://xray-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://xray-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://xray-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://xray.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://xray.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://xray.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://xray.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://xray.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://xray.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://xray-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://xray-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://xray-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://xray-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://xray-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://xray-fips.{region}.api.amazonwebservices.eu",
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

const xRayErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const xRayErrorThrottledException = {
  name: "ThrottledException",
  retryable: null,
  schema: Schemas_ThrottledException,
};

const xRayErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const xRayErrorRuleLimitExceededException = {
  name: "RuleLimitExceededException",
  retryable: null,
  schema: Schemas_RuleLimitExceededException,
};

const xRayErrorInvalidPolicyRevisionIdException = {
  name: "InvalidPolicyRevisionIdException",
  retryable: null,
  schema: Schemas_InvalidPolicyRevisionIdException,
};

const xRayErrorLockoutPreventionException = {
  name: "LockoutPreventionException",
  retryable: null,
  schema: Schemas_LockoutPreventionException,
};

const xRayErrorMalformedPolicyDocumentException = {
  name: "MalformedPolicyDocumentException",
  retryable: null,
  schema: Schemas_MalformedPolicyDocumentException,
};

const xRayErrorPolicyCountLimitExceededException = {
  name: "PolicyCountLimitExceededException",
  retryable: null,
  schema: Schemas_PolicyCountLimitExceededException,
};

const xRayErrorPolicySizeLimitExceededException = {
  name: "PolicySizeLimitExceededException",
  retryable: null,
  schema: Schemas_PolicySizeLimitExceededException,
};

const xRayErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const batchGetTracesOperation = () =>
  ({
    name: "BatchGetTraces",
    method: "POST",
    path: "/Traces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchGetTracesRequest.mapFields(
        FxStruct_pick(["TraceIds", "NextToken"]),
      ),
    },
    input: Schemas_BatchGetTracesRequest,
    output: Schemas_BatchGetTracesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const cancelTraceRetrievalOperation = () =>
  ({
    name: "CancelTraceRetrieval",
    method: "POST",
    path: "/CancelTraceRetrieval",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CancelTraceRetrievalRequest.mapFields(
        FxStruct_pick(["RetrievalToken"]),
      ),
    },
    input: Schemas_CancelTraceRetrievalRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/CreateGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateGroupRequest.mapFields(
        FxStruct_pick([
          "GroupName",
          "InsightsConfiguration",
          "FilterExpression",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateGroupRequest,
    output: Schemas_CreateGroupResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const createSamplingRuleOperation = () =>
  ({
    name: "CreateSamplingRule",
    method: "POST",
    path: "/CreateSamplingRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSamplingRuleRequest.mapFields(
        FxStruct_pick(["SamplingRule", "Tags"]),
      ),
    },
    input: Schemas_CreateSamplingRuleRequest,
    output: Schemas_CreateSamplingRuleResponseContent,
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorRuleLimitExceededException,
      xRayErrorThrottledException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "POST",
    path: "/DeleteGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteGroupRequest.mapFields(
        FxStruct_pick(["GroupName", "GroupARN"]),
      ),
    },
    input: Schemas_DeleteGroupRequest,
    output: HttpApiSchema_Empty(200),
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/DeleteResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["PolicyRevisionId", "PolicyName"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      xRayErrorInvalidPolicyRevisionIdException,
      xRayErrorInvalidRequestException,
      xRayErrorThrottledException,
    ],
  }) as const;

const deleteSamplingRuleOperation = () =>
  ({
    name: "DeleteSamplingRule",
    method: "POST",
    path: "/DeleteSamplingRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteSamplingRuleRequest.mapFields(
        FxStruct_pick(["RuleARN", "RuleName"]),
      ),
    },
    input: Schemas_DeleteSamplingRuleRequest,
    output: Schemas_DeleteSamplingRuleResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getEncryptionConfigOperation = () =>
  ({
    name: "GetEncryptionConfig",
    method: "POST",
    path: "/EncryptionConfig",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetEncryptionConfigRequest,
    output: Schemas_GetEncryptionConfigResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getGroupOperation = () =>
  ({
    name: "GetGroup",
    method: "POST",
    path: "/GetGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetGroupRequest.mapFields(
        FxStruct_pick(["GroupName", "GroupARN"]),
      ),
    },
    input: Schemas_GetGroupRequest,
    output: Schemas_GetGroupResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getGroupsOperation = () =>
  ({
    name: "GetGroups",
    method: "POST",
    path: "/Groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetGroupsRequest.mapFields(FxStruct_pick(["NextToken"])),
    },
    input: Schemas_GetGroupsRequest,
    output: Schemas_GetGroupsResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getIndexingRulesOperation = () =>
  ({
    name: "GetIndexingRules",
    method: "POST",
    path: "/GetIndexingRules",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetIndexingRulesRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetIndexingRulesRequest,
    output: Schemas_GetIndexingRulesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getInsightOperation = () =>
  ({
    name: "GetInsight",
    method: "POST",
    path: "/Insight",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInsightRequest.mapFields(
        FxStruct_pick(["InsightId"]),
      ),
    },
    input: Schemas_GetInsightRequest,
    output: Schemas_GetInsightResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getInsightEventsOperation = () =>
  ({
    name: "GetInsightEvents",
    method: "POST",
    path: "/InsightEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInsightEventsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults", "InsightId"]),
      ),
    },
    input: Schemas_GetInsightEventsRequest,
    output: Schemas_GetInsightEventsResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getInsightImpactGraphOperation = () =>
  ({
    name: "GetInsightImpactGraph",
    method: "POST",
    path: "/InsightImpactGraph",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInsightImpactGraphRequest.mapFields(
        FxStruct_pick(["EndTime", "NextToken", "StartTime", "InsightId"]),
      ),
    },
    input: Schemas_GetInsightImpactGraphRequest,
    output: Schemas_GetInsightImpactGraphResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getInsightSummariesOperation = () =>
  ({
    name: "GetInsightSummaries",
    method: "POST",
    path: "/InsightSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetInsightSummariesRequest.mapFields(
        FxStruct_pick([
          "States",
          "GroupName",
          "EndTime",
          "NextToken",
          "GroupARN",
          "MaxResults",
          "StartTime",
        ]),
      ),
    },
    input: Schemas_GetInsightSummariesRequest,
    output: Schemas_GetInsightSummariesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getRetrievedTracesGraphOperation = () =>
  ({
    name: "GetRetrievedTracesGraph",
    method: "POST",
    path: "/GetRetrievedTracesGraph",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetRetrievedTracesGraphRequest.mapFields(
        FxStruct_pick(["NextToken", "RetrievalToken"]),
      ),
    },
    input: Schemas_GetRetrievedTracesGraphRequest,
    output: Schemas_GetRetrievedTracesGraphResponseContent,
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const getSamplingRulesOperation = () =>
  ({
    name: "GetSamplingRules",
    method: "POST",
    path: "/GetSamplingRules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSamplingRulesRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetSamplingRulesRequest,
    output: Schemas_GetSamplingRulesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getSamplingStatisticSummariesOperation = () =>
  ({
    name: "GetSamplingStatisticSummaries",
    method: "POST",
    path: "/SamplingStatisticSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSamplingStatisticSummariesRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_GetSamplingStatisticSummariesRequest,
    output: Schemas_GetSamplingStatisticSummariesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getSamplingTargetsOperation = () =>
  ({
    name: "GetSamplingTargets",
    method: "POST",
    path: "/SamplingTargets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetSamplingTargetsRequest.mapFields(
        FxStruct_pick([
          "SamplingBoostStatisticsDocuments",
          "SamplingStatisticsDocuments",
        ]),
      ),
    },
    input: Schemas_GetSamplingTargetsRequest,
    output: Schemas_GetSamplingTargetsResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getServiceGraphOperation = () =>
  ({
    name: "GetServiceGraph",
    method: "POST",
    path: "/ServiceGraph",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetServiceGraphRequest.mapFields(
        FxStruct_pick([
          "GroupName",
          "EndTime",
          "NextToken",
          "GroupARN",
          "StartTime",
        ]),
      ),
    },
    input: Schemas_GetServiceGraphRequest,
    output: Schemas_GetServiceGraphResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getTimeSeriesServiceStatisticsOperation = () =>
  ({
    name: "GetTimeSeriesServiceStatistics",
    method: "POST",
    path: "/TimeSeriesServiceStatistics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTimeSeriesServiceStatisticsRequest.mapFields(
        FxStruct_pick([
          "GroupName",
          "EntitySelectorExpression",
          "EndTime",
          "NextToken",
          "GroupARN",
          "ForecastStatistics",
          "StartTime",
          "Period",
        ]),
      ),
    },
    input: Schemas_GetTimeSeriesServiceStatisticsRequest,
    output: Schemas_GetTimeSeriesServiceStatisticsResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getTraceGraphOperation = () =>
  ({
    name: "GetTraceGraph",
    method: "POST",
    path: "/TraceGraph",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTraceGraphRequest.mapFields(
        FxStruct_pick(["TraceIds", "NextToken"]),
      ),
    },
    input: Schemas_GetTraceGraphRequest,
    output: Schemas_GetTraceGraphResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getTraceSegmentDestinationOperation = () =>
  ({
    name: "GetTraceSegmentDestination",
    method: "POST",
    path: "/GetTraceSegmentDestination",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetTraceSegmentDestinationRequest,
    output: Schemas_GetTraceSegmentDestinationResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const getTraceSummariesOperation = () =>
  ({
    name: "GetTraceSummaries",
    method: "POST",
    path: "/TraceSummaries",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetTraceSummariesRequest.mapFields(
        FxStruct_pick([
          "TimeRangeType",
          "EndTime",
          "NextToken",
          "StartTime",
          "SamplingStrategy",
          "Sampling",
          "FilterExpression",
        ]),
      ),
    },
    input: Schemas_GetTraceSummariesRequest,
    output: Schemas_GetTraceSummariesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const listResourcePoliciesOperation = () =>
  ({
    name: "ListResourcePolicies",
    method: "POST",
    path: "/ListResourcePolicies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListResourcePoliciesRequest.mapFields(
        FxStruct_pick(["NextToken"]),
      ),
    },
    input: Schemas_ListResourcePoliciesRequest,
    output: Schemas_ListResourcePoliciesResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const listRetrievedTracesOperation = () =>
  ({
    name: "ListRetrievedTraces",
    method: "POST",
    path: "/ListRetrievedTraces",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRetrievedTracesRequest.mapFields(
        FxStruct_pick(["NextToken", "TraceFormat", "RetrievalToken"]),
      ),
    },
    input: Schemas_ListRetrievedTracesRequest,
    output: Schemas_ListRetrievedTracesResponseContent,
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/ListTagsForResource",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "NextToken"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const putEncryptionConfigOperation = () =>
  ({
    name: "PutEncryptionConfig",
    method: "POST",
    path: "/PutEncryptionConfig",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutEncryptionConfigRequest.mapFields(
        FxStruct_pick(["Type", "KeyId"]),
      ),
    },
    input: Schemas_PutEncryptionConfigRequest,
    output: Schemas_PutEncryptionConfigResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/PutResourcePolicy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick([
          "PolicyRevisionId",
          "BypassPolicyLockoutCheck",
          "PolicyName",
          "PolicyDocument",
        ]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      xRayErrorInvalidPolicyRevisionIdException,
      xRayErrorLockoutPreventionException,
      xRayErrorMalformedPolicyDocumentException,
      xRayErrorPolicyCountLimitExceededException,
      xRayErrorPolicySizeLimitExceededException,
      xRayErrorThrottledException,
    ],
  }) as const;

const putTelemetryRecordsOperation = () =>
  ({
    name: "PutTelemetryRecords",
    method: "POST",
    path: "/TelemetryRecords",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutTelemetryRecordsRequest.mapFields(
        FxStruct_pick([
          "ResourceARN",
          "TelemetryRecords",
          "Hostname",
          "EC2InstanceId",
        ]),
      ),
    },
    input: Schemas_PutTelemetryRecordsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const putTraceSegmentsOperation = () =>
  ({
    name: "PutTraceSegments",
    method: "POST",
    path: "/TraceSegments",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutTraceSegmentsRequest.mapFields(
        FxStruct_pick(["TraceSegmentDocuments"]),
      ),
    },
    input: Schemas_PutTraceSegmentsRequest,
    output: Schemas_PutTraceSegmentsResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const startTraceRetrievalOperation = () =>
  ({
    name: "StartTraceRetrieval",
    method: "POST",
    path: "/StartTraceRetrieval",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartTraceRetrievalRequest.mapFields(
        FxStruct_pick(["TraceIds", "EndTime", "StartTime"]),
      ),
    },
    input: Schemas_StartTraceRetrievalRequest,
    output: Schemas_StartTraceRetrievalResponseContent,
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/TagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
      xRayErrorTooManyTagsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/UntagResource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "POST",
    path: "/UpdateGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateGroupRequest.mapFields(
        FxStruct_pick([
          "GroupName",
          "GroupARN",
          "InsightsConfiguration",
          "FilterExpression",
        ]),
      ),
    },
    input: Schemas_UpdateGroupRequest,
    output: Schemas_UpdateGroupResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const updateIndexingRuleOperation = () =>
  ({
    name: "UpdateIndexingRule",
    method: "POST",
    path: "/UpdateIndexingRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateIndexingRuleRequest.mapFields(
        FxStruct_pick(["Rule", "Name"]),
      ),
    },
    input: Schemas_UpdateIndexingRuleRequest,
    output: Schemas_UpdateIndexingRuleResponseContent,
    errors: [
      xRayErrorInvalidRequestException,
      xRayErrorResourceNotFoundException,
      xRayErrorThrottledException,
    ],
  }) as const;

const updateSamplingRuleOperation = () =>
  ({
    name: "UpdateSamplingRule",
    method: "POST",
    path: "/UpdateSamplingRule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSamplingRuleRequest.mapFields(
        FxStruct_pick(["SamplingRuleUpdate"]),
      ),
    },
    input: Schemas_UpdateSamplingRuleRequest,
    output: Schemas_UpdateSamplingRuleResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

const updateTraceSegmentDestinationOperation = () =>
  ({
    name: "UpdateTraceSegmentDestination",
    method: "POST",
    path: "/UpdateTraceSegmentDestination",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTraceSegmentDestinationRequest.mapFields(
        FxStruct_pick(["Destination", "CloudWatchLogsConfiguration"]),
      ),
    },
    input: Schemas_UpdateTraceSegmentDestinationRequest,
    output: Schemas_UpdateTraceSegmentDestinationResponseContent,
    errors: [xRayErrorInvalidRequestException, xRayErrorThrottledException],
  }) as const;

/** You cannot find traces through this API if Transaction Search is enabled since trace is not indexed in X-Ray. This call returns one page. Use batchGetTracesPages to read subsequent pages. */
export const makeBatchGetTraces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(batchGetTracesOperation()),
  );

/** Cancels an ongoing trace retrieval job initiated by StartTraceRetrieval using the provided RetrievalToken. A successful cancellation will return an HTTP 200 response. Success means AWS accepted the request. */
export const makeCancelTraceRetrieval = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(cancelTraceRetrievalOperation()),
  );

/** Creates a group resource with a name and a filter expression. */
export const makeCreateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(createGroupOperation()),
  );

/** Creates a rule to control sampling behavior for instrumented applications. Services retrieve rules with GetSamplingRules, and evaluate each rule in ascending order of priority for each request. If a rule matches, the service records a trace, borrowing it from the reservoir size. After 10 seconds, the service reports back to X-Ray with GetSamplingTargets to get updated versions of each in-use rule. The updated rule contains a trace quota that the service can use instead of borrowing from the reservoir. */
export const makeCreateSamplingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(createSamplingRuleOperation()),
  );

/** Deletes a group resource. Success means AWS accepted the request. */
export const makeDeleteGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(deleteGroupOperation()),
  );

/** Deletes a resource policy from the target Amazon Web Services account. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(deleteResourcePolicyOperation()),
  );

/** Deletes a sampling rule. */
export const makeDeleteSamplingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(deleteSamplingRuleOperation()),
  );

/** Retrieves the current encryption configuration for X-Ray data. */
export const makeGetEncryptionConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getEncryptionConfigOperation()),
  );

/** Retrieves group resource details. */
export const makeGetGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getGroupOperation()),
  );

/** Retrieves all active group details. This call returns one page. Use getGroupsPages to read subsequent pages. */
export const makeGetGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getGroupsOperation()),
  );

/** Retrieves all indexing rules. */
export const makeGetIndexingRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getIndexingRulesOperation()),
  );

/** Retrieves the summary information of an insight. This includes impact to clients and root cause services, the top anomalous services, the category, the state of the insight, and the start and end time of the insight. */
export const makeGetInsight = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getInsightOperation()),
  );

/** X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console. This call returns one page. Use getInsightEventsPages to read subsequent pages. */
export const makeGetInsightEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getInsightEventsOperation()),
  );

/** Retrieves a service graph structure filtered by the specified insight. The service graph is limited to only structural information. For a complete service graph, use this API with the GetServiceGraph API. */
export const makeGetInsightImpactGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getInsightImpactGraphOperation()),
  );

/** Retrieves the summaries of all insights in the specified group matching the provided filter values. This call returns one page. Use getInsightSummariesPages to read subsequent pages. */
export const makeGetInsightSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getInsightSummariesOperation()),
  );

/** Retrieves a service graph for traces based on the specified RetrievalToken from the CloudWatch log group generated by Transaction Search. This API does not initiate a retrieval job. You must first execute StartTraceRetrieval to obtain the required RetrievalToken. */
export const makeGetRetrievedTracesGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getRetrievedTracesGraphOperation()),
  );

/** Retrieves all sampling rules. This call returns one page. Use getSamplingRulesPages to read subsequent pages. */
export const makeGetSamplingRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getSamplingRulesOperation()),
  );

/** Retrieves information about recent sampling results for all sampling rules. This call returns one page. Use getSamplingStatisticSummariesPages to read subsequent pages. */
export const makeGetSamplingStatisticSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getSamplingStatisticSummariesOperation()),
  );

/** Requests a sampling quota for rules that the service is using to sample requests. */
export const makeGetSamplingTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getSamplingTargetsOperation()),
  );

/** Retrieves a document that describes services that process incoming requests, and downstream services that they call as a result. Root services process incoming requests and make calls to downstream services. Root services are applications that use the Amazon Web Services X-Ray SDK. Downstream services can be other applications, Amazon Web Services resources, HTTP web APIs, or SQL databases. This call returns one page. Use getServiceGraphPages to read subsequent pages. */
export const makeGetServiceGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getServiceGraphOperation()),
  );

/** Get an aggregation of service statistics defined by a specific time range. This call returns one page. Use getTimeSeriesServiceStatisticsPages to read subsequent pages. */
export const makeGetTimeSeriesServiceStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getTimeSeriesServiceStatisticsOperation()),
  );

/** Retrieves a service graph for one or more specific trace IDs. This call returns one page. Use getTraceGraphPages to read subsequent pages. */
export const makeGetTraceGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getTraceGraphOperation()),
  );

/** Retrieves the current destination of data sent to PutTraceSegments and OpenTelemetry protocol (OTLP) endpoint. The Transaction Search feature requires a CloudWatchLogs destination. For more information, see Transaction Search and OpenTelemetry. */
export const makeGetTraceSegmentDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getTraceSegmentDestinationOperation()),
  );

/** Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to BatchGetTraces. This call returns one page. Use getTraceSummariesPages to read subsequent pages. */
export const makeGetTraceSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(getTraceSummariesOperation()),
  );

/** Returns the list of resource policies in the target Amazon Web Services account. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
export const makeListResourcePolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(listResourcePoliciesOperation()),
  );

/** Retrieves a list of traces for a given RetrievalToken from the CloudWatch log group generated by Transaction Search. For information on what each trace returns, see BatchGetTraces. */
export const makeListRetrievedTraces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(listRetrievedTracesOperation()),
  );

/** Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(listTagsForResourceOperation()),
  );

/** Updates the encryption configuration for X-Ray data. */
export const makePutEncryptionConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(putEncryptionConfigOperation()),
  );

/** Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(putResourcePolicyOperation()),
  );

/** Used by the Amazon Web Services X-Ray daemon to upload telemetry. Success means AWS accepted the request. */
export const makePutTelemetryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(putTelemetryRecordsOperation()),
  );

/** Uploads segment documents to Amazon Web Services X-Ray. A segment document can be a completed segment, an in-progress segment, or an array of subsegments. */
export const makePutTraceSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(putTraceSegmentsOperation()),
  );

/** Initiates a trace retrieval process using the specified time range and for the given trace IDs in the Transaction Search generated CloudWatch log group. For more information, see Transaction Search. */
export const makeStartTraceRetrieval = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(startTraceRetrievalOperation()),
  );

/** Applies tags to an existing Amazon Web Services X-Ray group or sampling rule. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(tagResourceOperation()),
  );

/** Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an aws: prefix). Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(untagResourceOperation()),
  );

/** Updates a group resource. */
export const makeUpdateGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(updateGroupOperation()),
  );

/** Modifies an indexing rule’s configuration. */
export const makeUpdateIndexingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(updateIndexingRuleOperation()),
  );

/** Modifies a sampling rule's configuration. */
export const makeUpdateSamplingRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(updateSamplingRuleOperation()),
  );

/** Modifies the destination of data sent to PutTraceSegments. The Transaction Search feature requires the CloudWatchLogs destination. For more information, see Transaction Search. */
export const makeUpdateTraceSegmentDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(xRayService)(updateTraceSegmentDestinationOperation()),
  );

/** The makeXRayClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeXRayClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(xRayService);
  const bindOperationPages = aws.bindOperationPages(xRayService);
  const batchGetTracesOperationDefinition = batchGetTracesOperation();
  const getGroupsOperationDefinition = getGroupsOperation();
  const getInsightEventsOperationDefinition = getInsightEventsOperation();
  const getInsightSummariesOperationDefinition = getInsightSummariesOperation();
  const getSamplingRulesOperationDefinition = getSamplingRulesOperation();
  const getSamplingStatisticSummariesOperationDefinition =
    getSamplingStatisticSummariesOperation();
  const getServiceGraphOperationDefinition = getServiceGraphOperation();
  const getTimeSeriesServiceStatisticsOperationDefinition =
    getTimeSeriesServiceStatisticsOperation();
  const getTraceGraphOperationDefinition = getTraceGraphOperation();
  const getTraceSummariesOperationDefinition = getTraceSummariesOperation();
  const listResourcePoliciesOperationDefinition =
    listResourcePoliciesOperation();
  const listTagsForResourceOperationDefinition = listTagsForResourceOperation();
  return {
    /** You cannot find traces through this API if Transaction Search is enabled since trace is not indexed in X-Ray. This call returns one page. Use batchGetTracesPages to read subsequent pages. */
    batchGetTraces: bindOperation(batchGetTracesOperationDefinition),
    /** Cancels an ongoing trace retrieval job initiated by StartTraceRetrieval using the provided RetrievalToken. A successful cancellation will return an HTTP 200 response. Success means AWS accepted the request. */
    cancelTraceRetrieval: bindOperation(cancelTraceRetrievalOperation()),
    /** Creates a group resource with a name and a filter expression. */
    createGroup: bindOperation(createGroupOperation()),
    /** Creates a rule to control sampling behavior for instrumented applications. Services retrieve rules with GetSamplingRules, and evaluate each rule in ascending order of priority for each request. If a rule matches, the service records a trace, borrowing it from the reservoir size. After 10 seconds, the service reports back to X-Ray with GetSamplingTargets to get updated versions of each in-use rule. The updated rule contains a trace quota that the service can use instead of borrowing from the reservoir. */
    createSamplingRule: bindOperation(createSamplingRuleOperation()),
    /** Deletes a group resource. Success means AWS accepted the request. */
    deleteGroup: bindOperation(deleteGroupOperation()),
    /** Deletes a resource policy from the target Amazon Web Services account. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Deletes a sampling rule. */
    deleteSamplingRule: bindOperation(deleteSamplingRuleOperation()),
    /** Retrieves the current encryption configuration for X-Ray data. */
    getEncryptionConfig: bindOperation(getEncryptionConfigOperation()),
    /** Retrieves group resource details. */
    getGroup: bindOperation(getGroupOperation()),
    /** Retrieves all active group details. This call returns one page. Use getGroupsPages to read subsequent pages. */
    getGroups: bindOperation(getGroupsOperationDefinition),
    /** Retrieves all indexing rules. */
    getIndexingRules: bindOperation(getIndexingRulesOperation()),
    /** Retrieves the summary information of an insight. This includes impact to clients and root cause services, the top anomalous services, the category, the state of the insight, and the start and end time of the insight. */
    getInsight: bindOperation(getInsightOperation()),
    /** X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console. This call returns one page. Use getInsightEventsPages to read subsequent pages. */
    getInsightEvents: bindOperation(getInsightEventsOperationDefinition),
    /** Retrieves a service graph structure filtered by the specified insight. The service graph is limited to only structural information. For a complete service graph, use this API with the GetServiceGraph API. */
    getInsightImpactGraph: bindOperation(getInsightImpactGraphOperation()),
    /** Retrieves the summaries of all insights in the specified group matching the provided filter values. This call returns one page. Use getInsightSummariesPages to read subsequent pages. */
    getInsightSummaries: bindOperation(getInsightSummariesOperationDefinition),
    /** Retrieves a service graph for traces based on the specified RetrievalToken from the CloudWatch log group generated by Transaction Search. This API does not initiate a retrieval job. You must first execute StartTraceRetrieval to obtain the required RetrievalToken. */
    getRetrievedTracesGraph: bindOperation(getRetrievedTracesGraphOperation()),
    /** Retrieves all sampling rules. This call returns one page. Use getSamplingRulesPages to read subsequent pages. */
    getSamplingRules: bindOperation(getSamplingRulesOperationDefinition),
    /** Retrieves information about recent sampling results for all sampling rules. This call returns one page. Use getSamplingStatisticSummariesPages to read subsequent pages. */
    getSamplingStatisticSummaries: bindOperation(
      getSamplingStatisticSummariesOperationDefinition,
    ),
    /** Requests a sampling quota for rules that the service is using to sample requests. */
    getSamplingTargets: bindOperation(getSamplingTargetsOperation()),
    /** Retrieves a document that describes services that process incoming requests, and downstream services that they call as a result. Root services process incoming requests and make calls to downstream services. Root services are applications that use the Amazon Web Services X-Ray SDK. Downstream services can be other applications, Amazon Web Services resources, HTTP web APIs, or SQL databases. This call returns one page. Use getServiceGraphPages to read subsequent pages. */
    getServiceGraph: bindOperation(getServiceGraphOperationDefinition),
    /** Get an aggregation of service statistics defined by a specific time range. This call returns one page. Use getTimeSeriesServiceStatisticsPages to read subsequent pages. */
    getTimeSeriesServiceStatistics: bindOperation(
      getTimeSeriesServiceStatisticsOperationDefinition,
    ),
    /** Retrieves a service graph for one or more specific trace IDs. This call returns one page. Use getTraceGraphPages to read subsequent pages. */
    getTraceGraph: bindOperation(getTraceGraphOperationDefinition),
    /** Retrieves the current destination of data sent to PutTraceSegments and OpenTelemetry protocol (OTLP) endpoint. The Transaction Search feature requires a CloudWatchLogs destination. For more information, see Transaction Search and OpenTelemetry. */
    getTraceSegmentDestination: bindOperation(
      getTraceSegmentDestinationOperation(),
    ),
    /** Retrieves IDs and annotations for traces available for a specified time frame using an optional filter. To get the full traces, pass the trace IDs to BatchGetTraces. This call returns one page. Use getTraceSummariesPages to read subsequent pages. */
    getTraceSummaries: bindOperation(getTraceSummariesOperationDefinition),
    /** Returns the list of resource policies in the target Amazon Web Services account. This call returns one page. Use listResourcePoliciesPages to read subsequent pages. */
    listResourcePolicies: bindOperation(
      listResourcePoliciesOperationDefinition,
    ),
    /** Retrieves a list of traces for a given RetrievalToken from the CloudWatch log group generated by Transaction Search. For information on what each trace returns, see BatchGetTraces. */
    listRetrievedTraces: bindOperation(listRetrievedTracesOperation()),
    /** Returns a list of tags that are applied to the specified Amazon Web Services X-Ray group or sampling rule. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
    listTagsForResource: bindOperation(listTagsForResourceOperationDefinition),
    /** Updates the encryption configuration for X-Ray data. */
    putEncryptionConfig: bindOperation(putEncryptionConfigOperation()),
    /** Sets the resource policy to grant one or more Amazon Web Services services and accounts permissions to access X-Ray. Each resource policy will be associated with a specific Amazon Web Services account. Each Amazon Web Services account can have a maximum of 5 resource policies, and each policy name must be unique within that account. The maximum size of each resource policy is 5KB. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Used by the Amazon Web Services X-Ray daemon to upload telemetry. Success means AWS accepted the request. */
    putTelemetryRecords: bindOperation(putTelemetryRecordsOperation()),
    /** Uploads segment documents to Amazon Web Services X-Ray. A segment document can be a completed segment, an in-progress segment, or an array of subsegments. */
    putTraceSegments: bindOperation(putTraceSegmentsOperation()),
    /** Initiates a trace retrieval process using the specified time range and for the given trace IDs in the Transaction Search generated CloudWatch log group. For more information, see Transaction Search. */
    startTraceRetrieval: bindOperation(startTraceRetrievalOperation()),
    /** Applies tags to an existing Amazon Web Services X-Ray group or sampling rule. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes tags from an Amazon Web Services X-Ray group or sampling rule. You cannot edit or delete system tags (those with an aws: prefix). Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates a group resource. */
    updateGroup: bindOperation(updateGroupOperation()),
    /** Modifies an indexing rule’s configuration. */
    updateIndexingRule: bindOperation(updateIndexingRuleOperation()),
    /** Modifies a sampling rule's configuration. */
    updateSamplingRule: bindOperation(updateSamplingRuleOperation()),
    /** Modifies the destination of data sent to PutTraceSegments. The Transaction Search feature requires the CloudWatchLogs destination. For more information, see Transaction Search. */
    updateTraceSegmentDestination: bindOperation(
      updateTraceSegmentDestinationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    batchGetTracesPages: bindOperationPages(batchGetTracesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getGroupsPages: bindOperationPages(getGroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInsightEventsPages: bindOperationPages(
      getInsightEventsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getInsightSummariesPages: bindOperationPages(
      getInsightSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSamplingRulesPages: bindOperationPages(
      getSamplingRulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getSamplingStatisticSummariesPages: bindOperationPages(
      getSamplingStatisticSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getServiceGraphPages: bindOperationPages(
      getServiceGraphOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTimeSeriesServiceStatisticsPages: bindOperationPages(
      getTimeSeriesServiceStatisticsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTraceGraphPages: bindOperationPages(getTraceGraphOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getTraceSummariesPages: bindOperationPages(
      getTraceSummariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourcePoliciesPages: bindOperationPages(
      listResourcePoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsForResourcePages: bindOperationPages(
      listTagsForResourceOperationDefinition,
    ),
  };
});
