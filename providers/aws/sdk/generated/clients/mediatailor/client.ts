import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  BadRequestException as Schemas_BadRequestException,
  ConfigureLogsForChannelRequest as Schemas_ConfigureLogsForChannelRequest,
  ConfigureLogsForChannelResponseContent as Schemas_ConfigureLogsForChannelResponseContent,
  ConfigureLogsForPlaybackConfigurationRequest as Schemas_ConfigureLogsForPlaybackConfigurationRequest,
  ConfigureLogsForPlaybackConfigurationResponseContent as Schemas_ConfigureLogsForPlaybackConfigurationResponseContent,
  CreateChannelRequest as Schemas_CreateChannelRequest,
  CreateChannelResponseContent as Schemas_CreateChannelResponseContent,
  CreateLiveSourceRequest as Schemas_CreateLiveSourceRequest,
  CreateLiveSourceResponseContent as Schemas_CreateLiveSourceResponseContent,
  CreatePrefetchScheduleRequest as Schemas_CreatePrefetchScheduleRequest,
  CreatePrefetchScheduleResponseContent as Schemas_CreatePrefetchScheduleResponseContent,
  CreateProgramRequest as Schemas_CreateProgramRequest,
  CreateProgramResponseContent as Schemas_CreateProgramResponseContent,
  CreateSourceLocationRequest as Schemas_CreateSourceLocationRequest,
  CreateSourceLocationResponseContent as Schemas_CreateSourceLocationResponseContent,
  CreateVodSourceRequest as Schemas_CreateVodSourceRequest,
  CreateVodSourceResponseContent as Schemas_CreateVodSourceResponseContent,
  DeleteChannelPolicyRequest as Schemas_DeleteChannelPolicyRequest,
  DeleteChannelRequest as Schemas_DeleteChannelRequest,
  DeleteFunctionRequest as Schemas_DeleteFunctionRequest,
  DeleteLiveSourceRequest as Schemas_DeleteLiveSourceRequest,
  DeletePlaybackConfigurationRequest as Schemas_DeletePlaybackConfigurationRequest,
  DeletePrefetchScheduleRequest as Schemas_DeletePrefetchScheduleRequest,
  DeleteProgramRequest as Schemas_DeleteProgramRequest,
  DeleteSourceLocationRequest as Schemas_DeleteSourceLocationRequest,
  DeleteVodSourceRequest as Schemas_DeleteVodSourceRequest,
  DescribeChannelRequest as Schemas_DescribeChannelRequest,
  DescribeChannelResponseContent as Schemas_DescribeChannelResponseContent,
  DescribeLiveSourceRequest as Schemas_DescribeLiveSourceRequest,
  DescribeLiveSourceResponseContent as Schemas_DescribeLiveSourceResponseContent,
  DescribeProgramRequest as Schemas_DescribeProgramRequest,
  DescribeProgramResponseContent as Schemas_DescribeProgramResponseContent,
  DescribeSourceLocationRequest as Schemas_DescribeSourceLocationRequest,
  DescribeSourceLocationResponseContent as Schemas_DescribeSourceLocationResponseContent,
  DescribeVodSourceRequest as Schemas_DescribeVodSourceRequest,
  DescribeVodSourceResponseContent as Schemas_DescribeVodSourceResponseContent,
  GetChannelPolicyRequest as Schemas_GetChannelPolicyRequest,
  GetChannelPolicyResponseContent as Schemas_GetChannelPolicyResponseContent,
  GetChannelScheduleRequest as Schemas_GetChannelScheduleRequest,
  GetChannelScheduleResponseContent as Schemas_GetChannelScheduleResponseContent,
  GetFunctionRequest as Schemas_GetFunctionRequest,
  GetFunctionResponseContent as Schemas_GetFunctionResponseContent,
  GetPlaybackConfigurationRequest as Schemas_GetPlaybackConfigurationRequest,
  GetPlaybackConfigurationResponseContent as Schemas_GetPlaybackConfigurationResponseContent,
  GetPrefetchScheduleRequest as Schemas_GetPrefetchScheduleRequest,
  GetPrefetchScheduleResponseContent as Schemas_GetPrefetchScheduleResponseContent,
  ListAlertsRequest as Schemas_ListAlertsRequest,
  ListAlertsResponseContent as Schemas_ListAlertsResponseContent,
  ListChannelsRequest as Schemas_ListChannelsRequest,
  ListChannelsResponseContent as Schemas_ListChannelsResponseContent,
  ListFunctionsRequest as Schemas_ListFunctionsRequest,
  ListFunctionsResponseContent as Schemas_ListFunctionsResponseContent,
  ListLiveSourcesRequest as Schemas_ListLiveSourcesRequest,
  ListLiveSourcesResponseContent as Schemas_ListLiveSourcesResponseContent,
  ListPlaybackConfigurationsRequest as Schemas_ListPlaybackConfigurationsRequest,
  ListPlaybackConfigurationsResponseContent as Schemas_ListPlaybackConfigurationsResponseContent,
  ListPrefetchSchedulesRequest as Schemas_ListPrefetchSchedulesRequest,
  ListPrefetchSchedulesResponseContent as Schemas_ListPrefetchSchedulesResponseContent,
  ListSourceLocationsRequest as Schemas_ListSourceLocationsRequest,
  ListSourceLocationsResponseContent as Schemas_ListSourceLocationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVodSourcesRequest as Schemas_ListVodSourcesRequest,
  ListVodSourcesResponseContent as Schemas_ListVodSourcesResponseContent,
  PutChannelPolicyRequest as Schemas_PutChannelPolicyRequest,
  PutFunctionRequest as Schemas_PutFunctionRequest,
  PutFunctionResponseContent as Schemas_PutFunctionResponseContent,
  PutPlaybackConfigurationRequest as Schemas_PutPlaybackConfigurationRequest,
  PutPlaybackConfigurationResponseContent as Schemas_PutPlaybackConfigurationResponseContent,
  StartChannelRequest as Schemas_StartChannelRequest,
  StopChannelRequest as Schemas_StopChannelRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateChannelRequest as Schemas_UpdateChannelRequest,
  UpdateChannelResponseContent as Schemas_UpdateChannelResponseContent,
  UpdateLiveSourceRequest as Schemas_UpdateLiveSourceRequest,
  UpdateLiveSourceResponseContent as Schemas_UpdateLiveSourceResponseContent,
  UpdateProgramRequest as Schemas_UpdateProgramRequest,
  UpdateProgramResponseContent as Schemas_UpdateProgramResponseContent,
  UpdateSourceLocationRequest as Schemas_UpdateSourceLocationRequest,
  UpdateSourceLocationResponseContent as Schemas_UpdateSourceLocationResponseContent,
  UpdateVodSourceRequest as Schemas_UpdateVodSourceRequest,
  UpdateVodSourceResponseContent as Schemas_UpdateVodSourceResponseContent,
} from "./schemas.js";

export const mediaTailorService: AwsServiceDefinition = {
  service: "com.amazonaws.mediatailor#MediaTailor",
  version: "2018-04-23",
  protocol: "restJson1",
  signingName: "mediatailor",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.mediatailor.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.mediatailor.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.mediatailor.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.mediatailor.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.mediatailor.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.mediatailor.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.mediatailor-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.mediatailor-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.mediatailor-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.mediatailor-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.mediatailor-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.mediatailor-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://mediatailor.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://api.mediatailor.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.mediatailor.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.mediatailor.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.mediatailor.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.mediatailor.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.mediatailor.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.mediatailor-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.mediatailor-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.mediatailor-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.mediatailor-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.mediatailor-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.mediatailor-fips.{region}.api.amazonwebservices.eu",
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

const mediaTailorErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const configureLogsForChannelOperation = () =>
  ({
    name: "ConfigureLogsForChannel",
    method: "PUT",
    path: "/configureLogs/channel",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ConfigureLogsForChannelRequest.mapFields(
        FxStruct_pick(["ChannelName", "LogTypes"]),
      ),
    },
    input: Schemas_ConfigureLogsForChannelRequest,
    output: Schemas_ConfigureLogsForChannelResponseContent,
    errors: [],
  }) as const;

const configureLogsForPlaybackConfigurationOperation = () =>
  ({
    name: "ConfigureLogsForPlaybackConfiguration",
    method: "PUT",
    path: "/configureLogs/playbackConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ConfigureLogsForPlaybackConfigurationRequest.mapFields(
        FxStruct_pick([
          "EnabledLoggingStrategies",
          "PercentEnabled",
          "AdsInteractionLog",
          "ManifestServiceInteractionLog",
          "PlaybackConfigurationName",
        ]),
      ),
    },
    input: Schemas_ConfigureLogsForPlaybackConfigurationRequest,
    output: Schemas_ConfigureLogsForPlaybackConfigurationResponseContent,
    errors: [],
  }) as const;

const createChannelOperation = () =>
  ({
    name: "CreateChannel",
    method: "POST",
    path: "/channel/:ChannelName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
      payload: Schemas_CreateChannelRequest.mapFields(
        FxStruct_pick([
          "FillerSlate",
          "Tier",
          "Audiences",
          "Outputs",
          "PlaybackMode",
          "tags",
          "TimeShiftConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateChannelRequest,
    output: Schemas_CreateChannelResponseContent,
    errors: [],
  }) as const;

const createLiveSourceOperation = () =>
  ({
    name: "CreateLiveSource",
    method: "POST",
    path: "/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateLiveSourceRequest.mapFields(
        FxStruct_pick(["LiveSourceName", "SourceLocationName"]),
      ),
      payload: Schemas_CreateLiveSourceRequest.mapFields(
        FxStruct_pick(["HttpPackageConfigurations", "tags"]),
      ),
    },
    input: Schemas_CreateLiveSourceRequest,
    output: Schemas_CreateLiveSourceResponseContent,
    errors: [],
  }) as const;

const createPrefetchScheduleOperation = () =>
  ({
    name: "CreatePrefetchSchedule",
    method: "POST",
    path: "/prefetchSchedule/:PlaybackConfigurationName/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreatePrefetchScheduleRequest.mapFields(
        FxStruct_pick(["PlaybackConfigurationName", "Name"]),
      ),
      payload: Schemas_CreatePrefetchScheduleRequest.mapFields(
        FxStruct_pick([
          "Consumption",
          "Retrieval",
          "ScheduleType",
          "StreamId",
          "RecurringPrefetchConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePrefetchScheduleRequest,
    output: Schemas_CreatePrefetchScheduleResponseContent,
    errors: [],
  }) as const;

const createProgramOperation = () =>
  ({
    name: "CreateProgram",
    method: "POST",
    path: "/channel/:ChannelName/program/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateProgramRequest.mapFields(
        FxStruct_pick(["ChannelName", "ProgramName"]),
      ),
      payload: Schemas_CreateProgramRequest.mapFields(
        FxStruct_pick([
          "VodSourceName",
          "LiveSourceName",
          "ScheduleConfiguration",
          "SourceLocationName",
          "AdBreaks",
          "AudienceMedia",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateProgramRequest,
    output: Schemas_CreateProgramResponseContent,
    errors: [],
  }) as const;

const createSourceLocationOperation = () =>
  ({
    name: "CreateSourceLocation",
    method: "POST",
    path: "/sourceLocation/:SourceLocationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSourceLocationRequest.mapFields(
        FxStruct_pick(["SourceLocationName"]),
      ),
      payload: Schemas_CreateSourceLocationRequest.mapFields(
        FxStruct_pick([
          "DefaultSegmentDeliveryConfiguration",
          "SegmentDeliveryConfigurations",
          "HttpConfiguration",
          "AccessConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSourceLocationRequest,
    output: Schemas_CreateSourceLocationResponseContent,
    errors: [],
  }) as const;

const createVodSourceOperation = () =>
  ({
    name: "CreateVodSource",
    method: "POST",
    path: "/sourceLocation/:SourceLocationName/vodSource/:VodSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateVodSourceRequest.mapFields(
        FxStruct_pick(["VodSourceName", "SourceLocationName"]),
      ),
      payload: Schemas_CreateVodSourceRequest.mapFields(
        FxStruct_pick(["HttpPackageConfigurations", "tags"]),
      ),
    },
    input: Schemas_CreateVodSourceRequest,
    output: Schemas_CreateVodSourceResponseContent,
    errors: [],
  }) as const;

const deleteChannelOperation = () =>
  ({
    name: "DeleteChannel",
    method: "DELETE",
    path: "/channel/:ChannelName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteChannelRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
    },
    input: Schemas_DeleteChannelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const deleteChannelPolicyOperation = () =>
  ({
    name: "DeleteChannelPolicy",
    method: "DELETE",
    path: "/channel/:ChannelName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteChannelPolicyRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
    },
    input: Schemas_DeleteChannelPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const deleteFunctionOperation = () =>
  ({
    name: "DeleteFunction",
    method: "DELETE",
    path: "/function/:FunctionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFunctionRequest.mapFields(
        FxStruct_pick(["FunctionId"]),
      ),
    },
    input: Schemas_DeleteFunctionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const deleteLiveSourceOperation = () =>
  ({
    name: "DeleteLiveSource",
    method: "DELETE",
    path: "/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLiveSourceRequest.mapFields(
        FxStruct_pick(["LiveSourceName", "SourceLocationName"]),
      ),
    },
    input: Schemas_DeleteLiveSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const deletePlaybackConfigurationOperation = () =>
  ({
    name: "DeletePlaybackConfiguration",
    method: "DELETE",
    path: "/playbackConfiguration/:Name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeletePlaybackConfigurationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_DeletePlaybackConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const deletePrefetchScheduleOperation = () =>
  ({
    name: "DeletePrefetchSchedule",
    method: "DELETE",
    path: "/prefetchSchedule/:PlaybackConfigurationName/:Name",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeletePrefetchScheduleRequest.mapFields(
        FxStruct_pick(["PlaybackConfigurationName", "Name"]),
      ),
    },
    input: Schemas_DeletePrefetchScheduleRequest,
    output: HttpApiSchema_Empty(204),
    errors: [],
  }) as const;

const deleteProgramOperation = () =>
  ({
    name: "DeleteProgram",
    method: "DELETE",
    path: "/channel/:ChannelName/program/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProgramRequest.mapFields(
        FxStruct_pick(["ChannelName", "ProgramName"]),
      ),
    },
    input: Schemas_DeleteProgramRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const deleteSourceLocationOperation = () =>
  ({
    name: "DeleteSourceLocation",
    method: "DELETE",
    path: "/sourceLocation/:SourceLocationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSourceLocationRequest.mapFields(
        FxStruct_pick(["SourceLocationName"]),
      ),
    },
    input: Schemas_DeleteSourceLocationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const deleteVodSourceOperation = () =>
  ({
    name: "DeleteVodSource",
    method: "DELETE",
    path: "/sourceLocation/:SourceLocationName/vodSource/:VodSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteVodSourceRequest.mapFields(
        FxStruct_pick(["VodSourceName", "SourceLocationName"]),
      ),
    },
    input: Schemas_DeleteVodSourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const describeChannelOperation = () =>
  ({
    name: "DescribeChannel",
    method: "GET",
    path: "/channel/:ChannelName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeChannelRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
    },
    input: Schemas_DescribeChannelRequest,
    output: Schemas_DescribeChannelResponseContent,
    errors: [],
  }) as const;

const describeLiveSourceOperation = () =>
  ({
    name: "DescribeLiveSource",
    method: "GET",
    path: "/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeLiveSourceRequest.mapFields(
        FxStruct_pick(["LiveSourceName", "SourceLocationName"]),
      ),
    },
    input: Schemas_DescribeLiveSourceRequest,
    output: Schemas_DescribeLiveSourceResponseContent,
    errors: [],
  }) as const;

const describeProgramOperation = () =>
  ({
    name: "DescribeProgram",
    method: "GET",
    path: "/channel/:ChannelName/program/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeProgramRequest.mapFields(
        FxStruct_pick(["ChannelName", "ProgramName"]),
      ),
    },
    input: Schemas_DescribeProgramRequest,
    output: Schemas_DescribeProgramResponseContent,
    errors: [],
  }) as const;

const describeSourceLocationOperation = () =>
  ({
    name: "DescribeSourceLocation",
    method: "GET",
    path: "/sourceLocation/:SourceLocationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeSourceLocationRequest.mapFields(
        FxStruct_pick(["SourceLocationName"]),
      ),
    },
    input: Schemas_DescribeSourceLocationRequest,
    output: Schemas_DescribeSourceLocationResponseContent,
    errors: [],
  }) as const;

const describeVodSourceOperation = () =>
  ({
    name: "DescribeVodSource",
    method: "GET",
    path: "/sourceLocation/:SourceLocationName/vodSource/:VodSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeVodSourceRequest.mapFields(
        FxStruct_pick(["VodSourceName", "SourceLocationName"]),
      ),
    },
    input: Schemas_DescribeVodSourceRequest,
    output: Schemas_DescribeVodSourceResponseContent,
    errors: [],
  }) as const;

const getChannelPolicyOperation = () =>
  ({
    name: "GetChannelPolicy",
    method: "GET",
    path: "/channel/:ChannelName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelPolicyRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
    },
    input: Schemas_GetChannelPolicyRequest,
    output: Schemas_GetChannelPolicyResponseContent,
    errors: [],
  }) as const;

const getChannelScheduleOperation = () =>
  ({
    name: "GetChannelSchedule",
    method: "GET",
    path: "/channel/:ChannelName/schedule",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetChannelScheduleRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
      query: Schemas_GetChannelScheduleRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "Audience",
          "DurationMinutes",
          "MaxResults",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          Audience: "audience",
          DurationMinutes: "durationMinutes",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_GetChannelScheduleRequest,
    output: Schemas_GetChannelScheduleResponseContent,
    errors: [],
  }) as const;

const getFunctionOperation = () =>
  ({
    name: "GetFunction",
    method: "GET",
    path: "/function/:FunctionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFunctionRequest.mapFields(
        FxStruct_pick(["FunctionId"]),
      ),
    },
    input: Schemas_GetFunctionRequest,
    output: Schemas_GetFunctionResponseContent,
    errors: [],
  }) as const;

const getPlaybackConfigurationOperation = () =>
  ({
    name: "GetPlaybackConfiguration",
    method: "GET",
    path: "/playbackConfiguration/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPlaybackConfigurationRequest.mapFields(
        FxStruct_pick(["Name"]),
      ),
    },
    input: Schemas_GetPlaybackConfigurationRequest,
    output: Schemas_GetPlaybackConfigurationResponseContent,
    errors: [],
  }) as const;

const getPrefetchScheduleOperation = () =>
  ({
    name: "GetPrefetchSchedule",
    method: "GET",
    path: "/prefetchSchedule/:PlaybackConfigurationName/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPrefetchScheduleRequest.mapFields(
        FxStruct_pick(["PlaybackConfigurationName", "Name"]),
      ),
    },
    input: Schemas_GetPrefetchScheduleRequest,
    output: Schemas_GetPrefetchScheduleResponseContent,
    errors: [],
  }) as const;

const listAlertsOperation = () =>
  ({
    name: "ListAlerts",
    method: "GET",
    path: "/alerts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAlertsRequest.mapFields(
        FxStruct_pick(["ResourceArn", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceArn: "resourceArn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListAlertsRequest,
    output: Schemas_ListAlertsResponseContent,
    errors: [],
  }) as const;

const listChannelsOperation = () =>
  ({
    name: "ListChannels",
    method: "GET",
    path: "/channels",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListChannelsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListChannelsRequest,
    output: Schemas_ListChannelsResponseContent,
    errors: [],
  }) as const;

const listFunctionsOperation = () =>
  ({
    name: "ListFunctions",
    method: "GET",
    path: "/functions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFunctionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListFunctionsRequest,
    output: Schemas_ListFunctionsResponseContent,
    errors: [],
  }) as const;

const listLiveSourcesOperation = () =>
  ({
    name: "ListLiveSources",
    method: "GET",
    path: "/sourceLocation/:SourceLocationName/liveSources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLiveSourcesRequest.mapFields(
        FxStruct_pick(["SourceLocationName"]),
      ),
      query: Schemas_ListLiveSourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListLiveSourcesRequest,
    output: Schemas_ListLiveSourcesResponseContent,
    errors: [],
  }) as const;

const listPlaybackConfigurationsOperation = () =>
  ({
    name: "ListPlaybackConfigurations",
    method: "GET",
    path: "/playbackConfigurations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPlaybackConfigurationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPlaybackConfigurationsRequest,
    output: Schemas_ListPlaybackConfigurationsResponseContent,
    errors: [],
  }) as const;

const listPrefetchSchedulesOperation = () =>
  ({
    name: "ListPrefetchSchedules",
    method: "POST",
    path: "/prefetchSchedule/:PlaybackConfigurationName",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPrefetchSchedulesRequest.mapFields(
        FxStruct_pick(["PlaybackConfigurationName"]),
      ),
      payload: Schemas_ListPrefetchSchedulesRequest.mapFields(
        FxStruct_pick(["ScheduleType", "StreamId", "NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListPrefetchSchedulesRequest,
    output: Schemas_ListPrefetchSchedulesResponseContent,
    errors: [],
  }) as const;

const listSourceLocationsOperation = () =>
  ({
    name: "ListSourceLocations",
    method: "GET",
    path: "/sourceLocations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSourceLocationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListSourceLocationsRequest,
    output: Schemas_ListSourceLocationsResponseContent,
    errors: [],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [mediaTailorErrorBadRequestException],
  }) as const;

const listVodSourcesOperation = () =>
  ({
    name: "ListVodSources",
    method: "GET",
    path: "/sourceLocation/:SourceLocationName/vodSources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVodSourcesRequest.mapFields(
        FxStruct_pick(["SourceLocationName"]),
      ),
      query: Schemas_ListVodSourcesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: Schemas_ListVodSourcesRequest,
    output: Schemas_ListVodSourcesResponseContent,
    errors: [],
  }) as const;

const putChannelPolicyOperation = () =>
  ({
    name: "PutChannelPolicy",
    method: "PUT",
    path: "/channel/:ChannelName/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutChannelPolicyRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
      payload: Schemas_PutChannelPolicyRequest.mapFields(
        FxStruct_pick(["Policy"]),
      ),
    },
    input: Schemas_PutChannelPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const putFunctionOperation = () =>
  ({
    name: "PutFunction",
    method: "PUT",
    path: "/function/:FunctionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutFunctionRequest.mapFields(
        FxStruct_pick(["FunctionId"]),
      ),
      payload: Schemas_PutFunctionRequest.mapFields(
        FxStruct_pick([
          "AwsServiceRequestConfiguration",
          "ConcurrentExecutorConfiguration",
          "Description",
          "FunctionType",
          "SequentialExecutorConfiguration",
          "VastRequestConfiguration",
          "HttpRequestConfiguration",
          "CustomOutputConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_PutFunctionRequest,
    output: Schemas_PutFunctionResponseContent,
    errors: [],
  }) as const;

const putPlaybackConfigurationOperation = () =>
  ({
    name: "PutPlaybackConfiguration",
    method: "PUT",
    path: "/playbackConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutPlaybackConfigurationRequest.mapFields(
        FxStruct_pick([
          "Bumper",
          "DashConfiguration",
          "InsertionMode",
          "CdnConfiguration",
          "ManifestProcessingRules",
          "PersonalizationThresholdSeconds",
          "BeaconingConfiguration",
          "LivePreRollConfiguration",
          "VideoContentSourceUrl",
          "AdDecisionServerConfiguration",
          "AdsPersonalizationConcurrency",
          "Name",
          "YieldOptimizationConfiguration",
          "TranscodeProfileName",
          "ConfigurationAliases",
          "AdDecisionServerUrl",
          "AdConditioningConfiguration",
          "FunctionMapping",
          "AdsPersonalizationTimeouts",
          "SlateAdUrl",
          "AvailSuppression",
          "tags",
        ]),
      ),
    },
    input: Schemas_PutPlaybackConfigurationRequest,
    output: Schemas_PutPlaybackConfigurationResponseContent,
    errors: [],
  }) as const;

const startChannelOperation = () =>
  ({
    name: "StartChannel",
    method: "PUT",
    path: "/channel/:ChannelName/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartChannelRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
    },
    input: Schemas_StartChannelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const stopChannelOperation = () =>
  ({
    name: "StopChannel",
    method: "PUT",
    path: "/channel/:ChannelName/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopChannelRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
    },
    input: Schemas_StopChannelRequest,
    output: HttpApiSchema_Empty(200),
    errors: [],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [mediaTailorErrorBadRequestException],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["TagKeys"]),
      ).pipe(
        FxSchema_encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [mediaTailorErrorBadRequestException],
  }) as const;

const updateChannelOperation = () =>
  ({
    name: "UpdateChannel",
    method: "PUT",
    path: "/channel/:ChannelName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick(["ChannelName"]),
      ),
      payload: Schemas_UpdateChannelRequest.mapFields(
        FxStruct_pick([
          "FillerSlate",
          "Audiences",
          "Outputs",
          "TimeShiftConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateChannelRequest,
    output: Schemas_UpdateChannelResponseContent,
    errors: [],
  }) as const;

const updateLiveSourceOperation = () =>
  ({
    name: "UpdateLiveSource",
    method: "PUT",
    path: "/sourceLocation/:SourceLocationName/liveSource/:LiveSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateLiveSourceRequest.mapFields(
        FxStruct_pick(["LiveSourceName", "SourceLocationName"]),
      ),
      payload: Schemas_UpdateLiveSourceRequest.mapFields(
        FxStruct_pick(["HttpPackageConfigurations"]),
      ),
    },
    input: Schemas_UpdateLiveSourceRequest,
    output: Schemas_UpdateLiveSourceResponseContent,
    errors: [],
  }) as const;

const updateProgramOperation = () =>
  ({
    name: "UpdateProgram",
    method: "PUT",
    path: "/channel/:ChannelName/program/:ProgramName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProgramRequest.mapFields(
        FxStruct_pick(["ChannelName", "ProgramName"]),
      ),
      payload: Schemas_UpdateProgramRequest.mapFields(
        FxStruct_pick(["ScheduleConfiguration", "AdBreaks", "AudienceMedia"]),
      ),
    },
    input: Schemas_UpdateProgramRequest,
    output: Schemas_UpdateProgramResponseContent,
    errors: [],
  }) as const;

const updateSourceLocationOperation = () =>
  ({
    name: "UpdateSourceLocation",
    method: "PUT",
    path: "/sourceLocation/:SourceLocationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSourceLocationRequest.mapFields(
        FxStruct_pick(["SourceLocationName"]),
      ),
      payload: Schemas_UpdateSourceLocationRequest.mapFields(
        FxStruct_pick([
          "DefaultSegmentDeliveryConfiguration",
          "SegmentDeliveryConfigurations",
          "HttpConfiguration",
          "AccessConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateSourceLocationRequest,
    output: Schemas_UpdateSourceLocationResponseContent,
    errors: [],
  }) as const;

const updateVodSourceOperation = () =>
  ({
    name: "UpdateVodSource",
    method: "PUT",
    path: "/sourceLocation/:SourceLocationName/vodSource/:VodSourceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVodSourceRequest.mapFields(
        FxStruct_pick(["VodSourceName", "SourceLocationName"]),
      ),
      payload: Schemas_UpdateVodSourceRequest.mapFields(
        FxStruct_pick(["HttpPackageConfigurations"]),
      ),
    },
    input: Schemas_UpdateVodSourceRequest,
    output: Schemas_UpdateVodSourceResponseContent,
    errors: [],
  }) as const;

/** Configures Amazon CloudWatch log settings for a channel. */
export const makeConfigureLogsForChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(configureLogsForChannelOperation()),
  );

/** Defines where AWS Elemental MediaTailor sends logs for the playback configuration. */
export const makeConfigureLogsForPlaybackConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(
      configureLogsForPlaybackConfigurationOperation(),
    ),
  );

/** Creates a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
export const makeCreateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createChannelOperation()),
  );

/** The live source configuration. */
export const makeCreateLiveSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createLiveSourceOperation()),
  );

/** Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. */
export const makeCreatePrefetchSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createPrefetchScheduleOperation()),
  );

/** Creates a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. */
export const makeCreateProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createProgramOperation()),
  );

/** Creates a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
export const makeCreateSourceLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createSourceLocationOperation()),
  );

/** The VOD source configuration parameters. */
export const makeCreateVodSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createVodSourceOperation()),
  );

/** Deletes a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteChannelOperation()),
  );

/** The channel policy to delete. Success means AWS accepted the request. */
export const makeDeleteChannelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteChannelPolicyOperation()),
  );

/** Deletes a function. MediaTailor prevents deletion of a function that is still referenced by a playback configuration or by another function. Remove all references before deleting. For more information about functions, see Working with functions in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteFunctionOperation()),
  );

/** The live source to delete. Success means AWS accepted the request. */
export const makeDeleteLiveSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteLiveSourceOperation()),
  );

/** Deletes a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. Success means AWS accepted the request. */
export const makeDeletePlaybackConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(
      deletePlaybackConfigurationOperation(),
    ),
  );

/** Deletes a prefetch schedule for a specific playback configuration. If you call DeletePrefetchSchedule on an expired prefetch schedule, MediaTailor returns an HTTP 404 status code. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeletePrefetchSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deletePrefetchScheduleOperation()),
  );

/** Deletes a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteProgramOperation()),
  );

/** Deletes a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteSourceLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteSourceLocationOperation()),
  );

/** The video on demand (VOD) source to delete. Success means AWS accepted the request. */
export const makeDeleteVodSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteVodSourceOperation()),
  );

/** Describes a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
export const makeDescribeChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeChannelOperation()),
  );

/** The live source to describe. */
export const makeDescribeLiveSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeLiveSourceOperation()),
  );

/** Describes a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. */
export const makeDescribeProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeProgramOperation()),
  );

/** Describes a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
export const makeDescribeSourceLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeSourceLocationOperation()),
  );

/** Provides details about a specific video on demand (VOD) source in a specific source location. */
export const makeDescribeVodSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeVodSourceOperation()),
  );

/** Returns the channel's IAM policy. IAM policies are used to control access to your channel. */
export const makeGetChannelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getChannelPolicyOperation()),
  );

/** Retrieves information about your channel's schedule. This call returns one page. Use getChannelSchedulePages to read subsequent pages. */
export const makeGetChannelSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getChannelScheduleOperation()),
  );

/** Retrieves the configuration and metadata for a function. For more information about functions, see Working with functions in the MediaTailor User Guide. */
export const makeGetFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getFunctionOperation()),
  );

/** Retrieves a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. */
export const makeGetPlaybackConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getPlaybackConfigurationOperation()),
  );

/** Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. */
export const makeGetPrefetchSchedule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getPrefetchScheduleOperation()),
  );

/** Lists the alerts that are associated with a MediaTailor channel assembly resource. This call returns one page. Use listAlertsPages to read subsequent pages. */
export const makeListAlerts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listAlertsOperation()),
  );

/** Retrieves information about the channels that are associated with the current AWS account. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listChannelsOperation()),
  );

/** Retrieves all functions associated with your AWS account in the current Region. For more information about functions, see Working with functions in the MediaTailor User Guide. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listFunctionsOperation()),
  );

/** Lists the live sources contained in a source location. A source represents a piece of content. This call returns one page. Use listLiveSourcesPages to read subsequent pages. */
export const makeListLiveSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listLiveSourcesOperation()),
  );

/** Retrieves existing playback configurations. For information about MediaTailor configurations, see Working with Configurations in AWS Elemental MediaTailor. This call returns one page. Use listPlaybackConfigurationsPages to read subsequent pages. */
export const makeListPlaybackConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(
      listPlaybackConfigurationsOperation(),
    ),
  );

/** Lists the prefetch schedules for a playback configuration. This call returns one page. Use listPrefetchSchedulesPages to read subsequent pages. */
export const makeListPrefetchSchedules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listPrefetchSchedulesOperation()),
  );

/** Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources. This call returns one page. Use listSourceLocationsPages to read subsequent pages. */
export const makeListSourceLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listSourceLocationsOperation()),
  );

/** A list of tags that are associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see Tagging AWS Elemental MediaTailor Resources. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listTagsForResourceOperation()),
  );

/** Lists the VOD sources contained in a source location. A source represents a piece of content. This call returns one page. Use listVodSourcesPages to read subsequent pages. */
export const makeListVodSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listVodSourcesOperation()),
  );

/** Creates an IAM policy for the channel. IAM policies are used to control access to your channel. Success means AWS accepted the request. */
export const makePutChannelPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(putChannelPolicyOperation()),
  );

/** Creates or updates a function. A function defines reusable logic that MediaTailor executes at lifecycle hooks during ad insertion. For more information about functions, see Working with functions in the MediaTailor User Guide. */
export const makePutFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(putFunctionOperation()),
  );

/** Creates a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. */
export const makePutPlaybackConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(putPlaybackConfigurationOperation()),
  );

/** Starts a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeStartChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(startChannelOperation()),
  );

/** Stops a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeStopChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(stopChannelOperation()),
  );

/** The resource to tag. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see Tagging AWS Elemental MediaTailor Resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(tagResourceOperation()),
  );

/** The resource to untag. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(untagResourceOperation()),
  );

/** Updates a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
export const makeUpdateChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateChannelOperation()),
  );

/** Updates a live source's configuration. */
export const makeUpdateLiveSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateLiveSourceOperation()),
  );

/** Updates a program within a channel. */
export const makeUpdateProgram = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateProgramOperation()),
  );

/** Updates a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
export const makeUpdateSourceLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateSourceLocationOperation()),
  );

/** Updates a VOD source's configuration. */
export const makeUpdateVodSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateVodSourceOperation()),
  );

/** The makeMediaTailorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaTailorClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(mediaTailorService);
    const bindOperationPages = aws.bindOperationPages(mediaTailorService);
    const getChannelScheduleOperationDefinition = getChannelScheduleOperation();
    const listAlertsOperationDefinition = listAlertsOperation();
    const listChannelsOperationDefinition = listChannelsOperation();
    const listFunctionsOperationDefinition = listFunctionsOperation();
    const listLiveSourcesOperationDefinition = listLiveSourcesOperation();
    const listPlaybackConfigurationsOperationDefinition =
      listPlaybackConfigurationsOperation();
    const listPrefetchSchedulesOperationDefinition =
      listPrefetchSchedulesOperation();
    const listSourceLocationsOperationDefinition =
      listSourceLocationsOperation();
    const listVodSourcesOperationDefinition = listVodSourcesOperation();
    return {
      /** Configures Amazon CloudWatch log settings for a channel. */
      configureLogsForChannel: bindOperation(
        configureLogsForChannelOperation(),
      ),
      /** Defines where AWS Elemental MediaTailor sends logs for the playback configuration. */
      configureLogsForPlaybackConfiguration: bindOperation(
        configureLogsForPlaybackConfigurationOperation(),
      ),
      /** Creates a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
      createChannel: bindOperation(createChannelOperation()),
      /** The live source configuration. */
      createLiveSource: bindOperation(createLiveSourceOperation()),
      /** Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. */
      createPrefetchSchedule: bindOperation(createPrefetchScheduleOperation()),
      /** Creates a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. */
      createProgram: bindOperation(createProgramOperation()),
      /** Creates a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
      createSourceLocation: bindOperation(createSourceLocationOperation()),
      /** The VOD source configuration parameters. */
      createVodSource: bindOperation(createVodSourceOperation()),
      /** Deletes a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** The channel policy to delete. Success means AWS accepted the request. */
      deleteChannelPolicy: bindOperation(deleteChannelPolicyOperation()),
      /** Deletes a function. MediaTailor prevents deletion of a function that is still referenced by a playback configuration or by another function. Remove all references before deleting. For more information about functions, see Working with functions in the MediaTailor User Guide. Success means AWS accepted the request. */
      deleteFunction: bindOperation(deleteFunctionOperation()),
      /** The live source to delete. Success means AWS accepted the request. */
      deleteLiveSource: bindOperation(deleteLiveSourceOperation()),
      /** Deletes a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. Success means AWS accepted the request. */
      deletePlaybackConfiguration: bindOperation(
        deletePlaybackConfigurationOperation(),
      ),
      /** Deletes a prefetch schedule for a specific playback configuration. If you call DeletePrefetchSchedule on an expired prefetch schedule, MediaTailor returns an HTTP 404 status code. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. Success means AWS accepted the request. */
      deletePrefetchSchedule: bindOperation(deletePrefetchScheduleOperation()),
      /** Deletes a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. Success means AWS accepted the request. */
      deleteProgram: bindOperation(deleteProgramOperation()),
      /** Deletes a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. Success means AWS accepted the request. */
      deleteSourceLocation: bindOperation(deleteSourceLocationOperation()),
      /** The video on demand (VOD) source to delete. Success means AWS accepted the request. */
      deleteVodSource: bindOperation(deleteVodSourceOperation()),
      /** Describes a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
      describeChannel: bindOperation(describeChannelOperation()),
      /** The live source to describe. */
      describeLiveSource: bindOperation(describeLiveSourceOperation()),
      /** Describes a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. */
      describeProgram: bindOperation(describeProgramOperation()),
      /** Describes a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
      describeSourceLocation: bindOperation(describeSourceLocationOperation()),
      /** Provides details about a specific video on demand (VOD) source in a specific source location. */
      describeVodSource: bindOperation(describeVodSourceOperation()),
      /** Returns the channel's IAM policy. IAM policies are used to control access to your channel. */
      getChannelPolicy: bindOperation(getChannelPolicyOperation()),
      /** Retrieves information about your channel's schedule. This call returns one page. Use getChannelSchedulePages to read subsequent pages. */
      getChannelSchedule: bindOperation(getChannelScheduleOperationDefinition),
      /** Retrieves the configuration and metadata for a function. For more information about functions, see Working with functions in the MediaTailor User Guide. */
      getFunction: bindOperation(getFunctionOperation()),
      /** Retrieves a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. */
      getPlaybackConfiguration: bindOperation(
        getPlaybackConfigurationOperation(),
      ),
      /** Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. */
      getPrefetchSchedule: bindOperation(getPrefetchScheduleOperation()),
      /** Lists the alerts that are associated with a MediaTailor channel assembly resource. This call returns one page. Use listAlertsPages to read subsequent pages. */
      listAlerts: bindOperation(listAlertsOperationDefinition),
      /** Retrieves information about the channels that are associated with the current AWS account. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** Retrieves all functions associated with your AWS account in the current Region. For more information about functions, see Working with functions in the MediaTailor User Guide. This call returns one page. Use listFunctionsPages to read subsequent pages. */
      listFunctions: bindOperation(listFunctionsOperationDefinition),
      /** Lists the live sources contained in a source location. A source represents a piece of content. This call returns one page. Use listLiveSourcesPages to read subsequent pages. */
      listLiveSources: bindOperation(listLiveSourcesOperationDefinition),
      /** Retrieves existing playback configurations. For information about MediaTailor configurations, see Working with Configurations in AWS Elemental MediaTailor. This call returns one page. Use listPlaybackConfigurationsPages to read subsequent pages. */
      listPlaybackConfigurations: bindOperation(
        listPlaybackConfigurationsOperationDefinition,
      ),
      /** Lists the prefetch schedules for a playback configuration. This call returns one page. Use listPrefetchSchedulesPages to read subsequent pages. */
      listPrefetchSchedules: bindOperation(
        listPrefetchSchedulesOperationDefinition,
      ),
      /** Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources. This call returns one page. Use listSourceLocationsPages to read subsequent pages. */
      listSourceLocations: bindOperation(
        listSourceLocationsOperationDefinition,
      ),
      /** A list of tags that are associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see Tagging AWS Elemental MediaTailor Resources. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the VOD sources contained in a source location. A source represents a piece of content. This call returns one page. Use listVodSourcesPages to read subsequent pages. */
      listVodSources: bindOperation(listVodSourcesOperationDefinition),
      /** Creates an IAM policy for the channel. IAM policies are used to control access to your channel. Success means AWS accepted the request. */
      putChannelPolicy: bindOperation(putChannelPolicyOperation()),
      /** Creates or updates a function. A function defines reusable logic that MediaTailor executes at lifecycle hooks during ad insertion. For more information about functions, see Working with functions in the MediaTailor User Guide. */
      putFunction: bindOperation(putFunctionOperation()),
      /** Creates a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. */
      putPlaybackConfiguration: bindOperation(
        putPlaybackConfigurationOperation(),
      ),
      /** Starts a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
      startChannel: bindOperation(startChannelOperation()),
      /** Stops a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
      stopChannel: bindOperation(stopChannelOperation()),
      /** The resource to tag. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see Tagging AWS Elemental MediaTailor Resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** The resource to untag. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** Updates a live source's configuration. */
      updateLiveSource: bindOperation(updateLiveSourceOperation()),
      /** Updates a program within a channel. */
      updateProgram: bindOperation(updateProgramOperation()),
      /** Updates a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
      updateSourceLocation: bindOperation(updateSourceLocationOperation()),
      /** Updates a VOD source's configuration. */
      updateVodSource: bindOperation(updateVodSourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getChannelSchedulePages: bindOperationPages(
        getChannelScheduleOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAlertsPages: bindOperationPages(listAlertsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFunctionsPages: bindOperationPages(listFunctionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLiveSourcesPages: bindOperationPages(
        listLiveSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlaybackConfigurationsPages: bindOperationPages(
        listPlaybackConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPrefetchSchedulesPages: bindOperationPages(
        listPrefetchSchedulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSourceLocationsPages: bindOperationPages(
        listSourceLocationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVodSourcesPages: bindOperationPages(
        listVodSourcesOperationDefinition,
      ),
    };
  },
);
