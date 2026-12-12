import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobRequest,
  awsHttpRequiredBlobBody,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AddNotificationChannelsRequest as Schemas_AddNotificationChannelsRequest,
  AddNotificationChannelsResponseContent as Schemas_AddNotificationChannelsResponseContent,
  AgentConfiguration as Schemas_AgentConfiguration,
  BatchGetFrameMetricDataRequest as Schemas_BatchGetFrameMetricDataRequest,
  BatchGetFrameMetricDataResponseContent as Schemas_BatchGetFrameMetricDataResponseContent,
  ConfigureAgentRequest as Schemas_ConfigureAgentRequest,
  ConflictException as Schemas_ConflictException,
  CreateProfilingGroupRequest as Schemas_CreateProfilingGroupRequest,
  DeleteProfilingGroupRequest as Schemas_DeleteProfilingGroupRequest,
  DescribeProfilingGroupRequest as Schemas_DescribeProfilingGroupRequest,
  GetFindingsReportAccountSummaryRequest as Schemas_GetFindingsReportAccountSummaryRequest,
  GetFindingsReportAccountSummaryResponseContent as Schemas_GetFindingsReportAccountSummaryResponseContent,
  GetNotificationConfigurationRequest as Schemas_GetNotificationConfigurationRequest,
  GetNotificationConfigurationResponseContent as Schemas_GetNotificationConfigurationResponseContent,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetProfileRequest as Schemas_GetProfileRequest,
  GetProfileResponse as Schemas_GetProfileResponse,
  GetRecommendationsRequest as Schemas_GetRecommendationsRequest,
  GetRecommendationsResponseContent as Schemas_GetRecommendationsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListFindingsReportsRequest as Schemas_ListFindingsReportsRequest,
  ListFindingsReportsResponseContent as Schemas_ListFindingsReportsResponseContent,
  ListProfileTimesRequest as Schemas_ListProfileTimesRequest,
  ListProfileTimesResponseContent as Schemas_ListProfileTimesResponseContent,
  ListProfilingGroupsRequest as Schemas_ListProfilingGroupsRequest,
  ListProfilingGroupsResponseContent as Schemas_ListProfilingGroupsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PostAgentProfileRequest as Schemas_PostAgentProfileRequest,
  ProfilingGroupDescription1 as Schemas_ProfilingGroupDescription1,
  PutPermissionRequest as Schemas_PutPermissionRequest,
  PutPermissionResponseContent as Schemas_PutPermissionResponseContent,
  RemoveNotificationChannelRequest as Schemas_RemoveNotificationChannelRequest,
  RemoveNotificationChannelResponseContent as Schemas_RemoveNotificationChannelResponseContent,
  RemovePermissionRequest as Schemas_RemovePermissionRequest,
  RemovePermissionResponseContent as Schemas_RemovePermissionResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SubmitFeedbackRequest as Schemas_SubmitFeedbackRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateProfilingGroupRequest as Schemas_UpdateProfilingGroupRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const codeGuruProfilerService: AwsServiceDefinition = {
  service: "com.amazonaws.codeguruprofiler#CodeGuruProfiler",
  version: "2019-07-18",
  protocol: "restJson1",
  signingName: "codeguru-profiler",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-profiler.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-profiler.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-profiler.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-profiler.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-profiler.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-profiler.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-profiler-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-profiler-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-profiler-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-profiler-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-profiler-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-profiler-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-profiler.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-profiler.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-profiler.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-profiler.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-profiler.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-profiler.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codeguru-profiler-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codeguru-profiler-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codeguru-profiler-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codeguru-profiler-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codeguru-profiler-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codeguru-profiler-fips.{region}.api.amazonwebservices.eu",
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

const codeGuruProfilerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const codeGuruProfilerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const codeGuruProfilerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const codeGuruProfilerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: {},
  schema: Schemas_ServiceQuotaExceededException,
};

const codeGuruProfilerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const codeGuruProfilerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const addNotificationChannelsOperation = () =>
  ({
    name: "AddNotificationChannels",
    method: "POST",
    path: "/profilingGroups/:profilingGroupName/notificationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddNotificationChannelsRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      payload: Schemas_AddNotificationChannelsRequest.mapFields(
        FxStruct_pick(["channels"]),
      ),
    },
    input: Schemas_AddNotificationChannelsRequest,
    output: Schemas_AddNotificationChannelsResponseContent,
    errors: [
      codeGuruProfilerErrorConflictException,
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorServiceQuotaExceededException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const batchGetFrameMetricDataOperation = () =>
  ({
    name: "BatchGetFrameMetricData",
    method: "POST",
    path: "/profilingGroups/:profilingGroupName/frames/-/metrics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetFrameMetricDataRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      query: Schemas_BatchGetFrameMetricDataRequest.mapFields(
        FxStruct_pick(["period", "startTime", "endTime", "targetResolution"]),
      ),
      payload: Schemas_BatchGetFrameMetricDataRequest.mapFields(
        FxStruct_pick(["frameMetrics"]),
      ),
    },
    input: Schemas_BatchGetFrameMetricDataRequest,
    output: Schemas_BatchGetFrameMetricDataResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const configureAgentOperation = () =>
  ({
    name: "ConfigureAgent",
    method: "POST",
    path: "/profilingGroups/:profilingGroupName/configureAgent",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ConfigureAgentRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      payload: Schemas_ConfigureAgentRequest.mapFields(
        FxStruct_pick(["metadata", "fleetInstanceId"]),
      ),
    },
    input: Schemas_ConfigureAgentRequest,
    output: Schemas_AgentConfiguration,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const createProfilingGroupOperation = () =>
  ({
    name: "CreateProfilingGroup",
    method: "POST",
    path: "/profilingGroups",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      query: Schemas_CreateProfilingGroupRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_CreateProfilingGroupRequest.mapFields(
        FxStruct_pick([
          "computePlatform",
          "agentOrchestrationConfig",
          "profilingGroupName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateProfilingGroupRequest,
    output: Schemas_ProfilingGroupDescription1,
    errors: [
      codeGuruProfilerErrorConflictException,
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorServiceQuotaExceededException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const deleteProfilingGroupOperation = () =>
  ({
    name: "DeleteProfilingGroup",
    method: "DELETE",
    path: "/profilingGroups/:profilingGroupName",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteProfilingGroupRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
    },
    input: Schemas_DeleteProfilingGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      codeGuruProfilerErrorConflictException,
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const describeProfilingGroupOperation = () =>
  ({
    name: "DescribeProfilingGroup",
    method: "GET",
    path: "/profilingGroups/:profilingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeProfilingGroupRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
    },
    input: Schemas_DescribeProfilingGroupRequest,
    output: Schemas_ProfilingGroupDescription1,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const getFindingsReportAccountSummaryOperation = () =>
  ({
    name: "GetFindingsReportAccountSummary",
    method: "GET",
    path: "/internal/findingsReports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetFindingsReportAccountSummaryRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "dailyReportsOnly"]),
      ),
    },
    input: Schemas_GetFindingsReportAccountSummaryRequest,
    output: Schemas_GetFindingsReportAccountSummaryResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const getNotificationConfigurationOperation = () =>
  ({
    name: "GetNotificationConfiguration",
    method: "GET",
    path: "/profilingGroups/:profilingGroupName/notificationConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotificationConfigurationRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
    },
    input: Schemas_GetNotificationConfigurationRequest,
    output: Schemas_GetNotificationConfigurationResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/profilingGroups/:profilingGroupName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
    ],
  }) as const;

const getProfileOperation = () =>
  ({
    name: "GetProfile",
    method: "GET",
    path: "/profilingGroups/:profilingGroupName/profile",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      query: Schemas_GetProfileRequest.mapFields(
        FxStruct_pick(["maxDepth", "period", "startTime", "endTime"]),
      ),
      headers: Schemas_GetProfileRequest.mapFields(
        FxStruct_pick(["accept"]),
      ).pipe(
        FxSchema_encodeKeys({
          accept: "Accept",
        }),
      ),
    },
    input: Schemas_GetProfileRequest,
    output: Schemas_GetProfileResponse.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpRequiredBlobBody("profile", "application/octet-stream"),
          headers: {
            "content-type": FxSchema_toCodecStringTree(
              Schemas_GetProfileResponse.fields.contentType,
            ),
            "content-encoding": FxSchema_toCodecStringTree(
              Schemas_GetProfileResponse.fields.contentEncoding,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "content-type": "contentType",
                "content-encoding": "contentEncoding",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["profile"]),
            headers: FxStruct_renameKeys(value, {
              contentType: "content-type",
              contentEncoding: "content-encoding",
            }),
          }),
        },
      ),
    ),
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const getRecommendationsOperation = () =>
  ({
    name: "GetRecommendations",
    method: "GET",
    path: "/internal/profilingGroups/:profilingGroupName/recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommendationsRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      query: Schemas_GetRecommendationsRequest.mapFields(
        FxStruct_pick(["startTime", "endTime", "locale"]),
      ),
    },
    input: Schemas_GetRecommendationsRequest,
    output: Schemas_GetRecommendationsResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const listFindingsReportsOperation = () =>
  ({
    name: "ListFindingsReports",
    method: "GET",
    path: "/internal/profilingGroups/:profilingGroupName/findingsReports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListFindingsReportsRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      query: Schemas_ListFindingsReportsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "dailyReportsOnly",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_ListFindingsReportsRequest,
    output: Schemas_ListFindingsReportsResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const listProfileTimesOperation = () =>
  ({
    name: "ListProfileTimes",
    method: "GET",
    path: "/profilingGroups/:profilingGroupName/profileTimes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProfileTimesRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      query: Schemas_ListProfileTimesRequest.mapFields(
        FxStruct_pick([
          "period",
          "maxResults",
          "nextToken",
          "orderBy",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_ListProfileTimesRequest,
    output: Schemas_ListProfileTimesResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const listProfilingGroupsOperation = () =>
  ({
    name: "ListProfilingGroups",
    method: "GET",
    path: "/profilingGroups",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProfilingGroupsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "includeDescription"]),
      ),
    },
    input: Schemas_ListProfilingGroupsRequest,
    output: Schemas_ListProfilingGroupsResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorThrottlingException,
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
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const postAgentProfileOperation = () =>
  ({
    name: "PostAgentProfile",
    method: "POST",
    path: "/profilingGroups/:profilingGroupName/agentProfile",
    idempotencyTokens: ["profileToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_PostAgentProfileRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      query: Schemas_PostAgentProfileRequest.mapFields(
        FxStruct_pick(["profileToken"]),
      ),
      headers: Schemas_PostAgentProfileRequest.mapFields(
        FxStruct_pick(["contentType"]),
      ).pipe(
        FxSchema_encodeKeys({
          contentType: "Content-Type",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PostAgentProfileRequest,
        (value) => value.agentProfile,
        "application/octet-stream",
      ),
    },
    input: Schemas_PostAgentProfileRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const putPermissionOperation = () =>
  ({
    name: "PutPermission",
    method: "PUT",
    path: "/profilingGroups/:profilingGroupName/policy/:actionGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutPermissionRequest.mapFields(
        FxStruct_pick(["actionGroup", "profilingGroupName"]),
      ),
      payload: Schemas_PutPermissionRequest.mapFields(
        FxStruct_pick(["revisionId", "principals"]),
      ),
    },
    input: Schemas_PutPermissionRequest,
    output: Schemas_PutPermissionResponseContent,
    errors: [
      codeGuruProfilerErrorConflictException,
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const removeNotificationChannelOperation = () =>
  ({
    name: "RemoveNotificationChannel",
    method: "DELETE",
    path: "/profilingGroups/:profilingGroupName/notificationConfiguration/:channelId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemoveNotificationChannelRequest.mapFields(
        FxStruct_pick(["profilingGroupName", "channelId"]),
      ),
    },
    input: Schemas_RemoveNotificationChannelRequest,
    output: Schemas_RemoveNotificationChannelResponseContent,
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const removePermissionOperation = () =>
  ({
    name: "RemovePermission",
    method: "DELETE",
    path: "/profilingGroups/:profilingGroupName/policy/:actionGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RemovePermissionRequest.mapFields(
        FxStruct_pick(["actionGroup", "profilingGroupName"]),
      ),
      query: Schemas_RemovePermissionRequest.mapFields(
        FxStruct_pick(["revisionId"]),
      ),
    },
    input: Schemas_RemovePermissionRequest,
    output: Schemas_RemovePermissionResponseContent,
    errors: [
      codeGuruProfilerErrorConflictException,
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const submitFeedbackOperation = () =>
  ({
    name: "SubmitFeedback",
    method: "POST",
    path: "/internal/profilingGroups/:profilingGroupName/anomalies/:anomalyInstanceId/feedback",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_SubmitFeedbackRequest.mapFields(
        FxStruct_pick(["anomalyInstanceId", "profilingGroupName"]),
      ),
      payload: Schemas_SubmitFeedbackRequest.mapFields(
        FxStruct_pick(["comment", "type"]),
      ),
    },
    input: Schemas_SubmitFeedbackRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

const updateProfilingGroupOperation = () =>
  ({
    name: "UpdateProfilingGroup",
    method: "PUT",
    path: "/profilingGroups/:profilingGroupName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProfilingGroupRequest.mapFields(
        FxStruct_pick(["profilingGroupName"]),
      ),
      payload: Schemas_UpdateProfilingGroupRequest.mapFields(
        FxStruct_pick(["agentOrchestrationConfig"]),
      ),
    },
    input: Schemas_UpdateProfilingGroupRequest,
    output: Schemas_ProfilingGroupDescription1,
    errors: [
      codeGuruProfilerErrorConflictException,
      codeGuruProfilerErrorInternalServerException,
      codeGuruProfilerErrorResourceNotFoundException,
      codeGuruProfilerErrorThrottlingException,
      codeGuruProfilerErrorValidationException,
    ],
  }) as const;

/** Add up to 2 anomaly notifications channels for a profiling group. */
export const makeAddNotificationChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(
      addNotificationChannelsOperation(),
    ),
  );

/** Returns the time series of values for a requested list of frame metrics from a time period. */
export const makeBatchGetFrameMetricData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(
      batchGetFrameMetricDataOperation(),
    ),
  );

/** Used by profiler agents to report their current state and to receive remote configuration updates. For example, ConfigureAgent can be used to tell an agent whether to profile or not and for how long to return profiling data. */
export const makeConfigureAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(configureAgentOperation()),
  );

/** Creates a profiling group. */
export const makeCreateProfilingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(createProfilingGroupOperation()),
  );

/** Deletes a profiling group. Success means AWS accepted the request. */
export const makeDeleteProfilingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(deleteProfilingGroupOperation()),
  );

/** Returns a ProfilingGroupDescription object that contains information about the requested profiling group. */
export const makeDescribeProfilingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(
      describeProfilingGroupOperation(),
    ),
  );

/** Returns a list of FindingsReportSummary objects that contain analysis results for all profiling groups in your AWS account. This call returns one page. Use getFindingsReportAccountSummaryPages to read subsequent pages. */
export const makeGetFindingsReportAccountSummary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(
      getFindingsReportAccountSummaryOperation(),
    ),
  );

/** Get the current configuration for anomaly notifications for a profiling group. */
export const makeGetNotificationConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(
      getNotificationConfigurationOperation(),
    ),
  );

/** Returns the JSON-formatted resource-based policy on a profiling group. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(getPolicyOperation()),
  );

/** Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru Profiler collects posted agent profiles for a profiling group into aggregated profiles. */
export const makeGetProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(getProfileOperation()),
  );

/** Returns a list of Recommendation objects that contain recommendations for a profiling group for a given time period. A list of Anomaly objects that contains details about anomalies detected in the profiling group for the same time period is also returned. */
export const makeGetRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(getRecommendationsOperation()),
  );

/** List the available reports for a given profiling group and time range. This call returns one page. Use listFindingsReportsPages to read subsequent pages. */
export const makeListFindingsReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(listFindingsReportsOperation()),
  );

/** Lists the start times of the available aggregated profiles of a profiling group for an aggregation period within the specified time range. This call returns one page. Use listProfileTimesPages to read subsequent pages. */
export const makeListProfileTimes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(listProfileTimesOperation()),
  );

/** Returns a list of profiling groups. The profiling groups are returned as ProfilingGroupDescription objects. This call returns one page. Use listProfilingGroupsPages to read subsequent pages. */
export const makeListProfilingGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(listProfilingGroupsOperation()),
  );

/** Returns a list of the tags that are assigned to a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(listTagsForResourceOperation()),
  );

/** Submits profiling data to an aggregated profile of a profiling group. To get an aggregated profile that is created with this profiling data, use GetProfile . Success means AWS accepted the request. */
export const makePostAgentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(postAgentProfileOperation()),
  );

/** Adds permissions to a profiling group's resource-based policy that are provided using an action group. If a profiling group doesn't have a resource-based policy, one is created for it using the permissions in the action group and the roles and users in the principals parameter. */
export const makePutPermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(putPermissionOperation()),
  );

/** Remove one anomaly notifications channel for a profiling group. */
export const makeRemoveNotificationChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(
      removeNotificationChannelOperation(),
    ),
  );

/** Removes permissions from a profiling group's resource-based policy that are provided using an action group. The one supported action group that can be removed is agentPermission which grants ConfigureAgent and PostAgent permissions. For more information, see Resource-based policies in CodeGuru Profiler in the Amazon CodeGuru Profiler User Guide, ConfigureAgent , and PostAgentProfile . */
export const makeRemovePermission = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(removePermissionOperation()),
  );

/** Sends feedback to CodeGuru Profiler about whether the anomaly detected by the analysis is useful or not. Success means AWS accepted the request. */
export const makeSubmitFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(submitFeedbackOperation()),
  );

/** Use to assign one or more tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(tagResourceOperation()),
  );

/** Use to remove one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(untagResourceOperation()),
  );

/** Updates a profiling group. */
export const makeUpdateProfilingGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeGuruProfilerService)(updateProfilingGroupOperation()),
  );

/** The makeCodeGuruProfilerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeGuruProfilerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(codeGuruProfilerService);
    const bindOperationPages = aws.bindOperationPages(codeGuruProfilerService);
    const getFindingsReportAccountSummaryOperationDefinition =
      getFindingsReportAccountSummaryOperation();
    const listFindingsReportsOperationDefinition =
      listFindingsReportsOperation();
    const listProfileTimesOperationDefinition = listProfileTimesOperation();
    const listProfilingGroupsOperationDefinition =
      listProfilingGroupsOperation();
    return {
      /** Add up to 2 anomaly notifications channels for a profiling group. */
      addNotificationChannels: bindOperation(
        addNotificationChannelsOperation(),
      ),
      /** Returns the time series of values for a requested list of frame metrics from a time period. */
      batchGetFrameMetricData: bindOperation(
        batchGetFrameMetricDataOperation(),
      ),
      /** Used by profiler agents to report their current state and to receive remote configuration updates. For example, ConfigureAgent can be used to tell an agent whether to profile or not and for how long to return profiling data. */
      configureAgent: bindOperation(configureAgentOperation()),
      /** Creates a profiling group. */
      createProfilingGroup: bindOperation(createProfilingGroupOperation()),
      /** Deletes a profiling group. Success means AWS accepted the request. */
      deleteProfilingGroup: bindOperation(deleteProfilingGroupOperation()),
      /** Returns a ProfilingGroupDescription object that contains information about the requested profiling group. */
      describeProfilingGroup: bindOperation(describeProfilingGroupOperation()),
      /** Returns a list of FindingsReportSummary objects that contain analysis results for all profiling groups in your AWS account. This call returns one page. Use getFindingsReportAccountSummaryPages to read subsequent pages. */
      getFindingsReportAccountSummary: bindOperation(
        getFindingsReportAccountSummaryOperationDefinition,
      ),
      /** Get the current configuration for anomaly notifications for a profiling group. */
      getNotificationConfiguration: bindOperation(
        getNotificationConfigurationOperation(),
      ),
      /** Returns the JSON-formatted resource-based policy on a profiling group. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Gets the aggregated profile of a profiling group for a specified time range. Amazon CodeGuru Profiler collects posted agent profiles for a profiling group into aggregated profiles. */
      getProfile: bindOperation(getProfileOperation()),
      /** Returns a list of Recommendation objects that contain recommendations for a profiling group for a given time period. A list of Anomaly objects that contains details about anomalies detected in the profiling group for the same time period is also returned. */
      getRecommendations: bindOperation(getRecommendationsOperation()),
      /** List the available reports for a given profiling group and time range. This call returns one page. Use listFindingsReportsPages to read subsequent pages. */
      listFindingsReports: bindOperation(
        listFindingsReportsOperationDefinition,
      ),
      /** Lists the start times of the available aggregated profiles of a profiling group for an aggregation period within the specified time range. This call returns one page. Use listProfileTimesPages to read subsequent pages. */
      listProfileTimes: bindOperation(listProfileTimesOperationDefinition),
      /** Returns a list of profiling groups. The profiling groups are returned as ProfilingGroupDescription objects. This call returns one page. Use listProfilingGroupsPages to read subsequent pages. */
      listProfilingGroups: bindOperation(
        listProfilingGroupsOperationDefinition,
      ),
      /** Returns a list of the tags that are assigned to a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Submits profiling data to an aggregated profile of a profiling group. To get an aggregated profile that is created with this profiling data, use GetProfile . Success means AWS accepted the request. */
      postAgentProfile: bindOperation(postAgentProfileOperation()),
      /** Adds permissions to a profiling group's resource-based policy that are provided using an action group. If a profiling group doesn't have a resource-based policy, one is created for it using the permissions in the action group and the roles and users in the principals parameter. */
      putPermission: bindOperation(putPermissionOperation()),
      /** Remove one anomaly notifications channel for a profiling group. */
      removeNotificationChannel: bindOperation(
        removeNotificationChannelOperation(),
      ),
      /** Removes permissions from a profiling group's resource-based policy that are provided using an action group. The one supported action group that can be removed is agentPermission which grants ConfigureAgent and PostAgent permissions. For more information, see Resource-based policies in CodeGuru Profiler in the Amazon CodeGuru Profiler User Guide, ConfigureAgent , and PostAgentProfile . */
      removePermission: bindOperation(removePermissionOperation()),
      /** Sends feedback to CodeGuru Profiler about whether the anomaly detected by the analysis is useful or not. Success means AWS accepted the request. */
      submitFeedback: bindOperation(submitFeedbackOperation()),
      /** Use to assign one or more tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Use to remove one or more tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a profiling group. */
      updateProfilingGroup: bindOperation(updateProfilingGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getFindingsReportAccountSummaryPages: bindOperationPages(
        getFindingsReportAccountSummaryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFindingsReportsPages: bindOperationPages(
        listFindingsReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfileTimesPages: bindOperationPages(
        listProfileTimesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProfilingGroupsPages: bindOperationPages(
        listProfilingGroupsOperationDefinition,
      ),
    };
  },
);
