import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  BadRequestException,
  ConfigureLogsForChannelRequest,
  ConfigureLogsForChannelResponseContent,
  ConfigureLogsForPlaybackConfigurationRequest,
  ConfigureLogsForPlaybackConfigurationResponseContent,
  CreateChannelRequest,
  CreateChannelResponseContent,
  CreateLiveSourceRequest,
  CreateLiveSourceResponseContent,
  CreatePrefetchScheduleRequest,
  CreatePrefetchScheduleResponseContent,
  CreateProgramRequest,
  CreateProgramResponseContent,
  CreateSourceLocationRequest,
  CreateSourceLocationResponseContent,
  CreateVodSourceRequest,
  CreateVodSourceResponseContent,
  DeleteChannelPolicyRequest,
  DeleteChannelRequest,
  DeleteFunctionRequest,
  DeleteLiveSourceRequest,
  DeletePlaybackConfigurationRequest,
  DeletePrefetchScheduleRequest,
  DeleteProgramRequest,
  DeleteSourceLocationRequest,
  DeleteVodSourceRequest,
  DescribeChannelRequest,
  DescribeChannelResponseContent,
  DescribeLiveSourceRequest,
  DescribeLiveSourceResponseContent,
  DescribeProgramRequest,
  DescribeProgramResponseContent,
  DescribeSourceLocationRequest,
  DescribeSourceLocationResponseContent,
  DescribeVodSourceRequest,
  DescribeVodSourceResponseContent,
  GetChannelPolicyRequest,
  GetChannelPolicyResponseContent,
  GetChannelScheduleRequest,
  GetChannelScheduleResponseContent,
  GetFunctionRequest,
  GetFunctionResponseContent,
  GetPlaybackConfigurationRequest,
  GetPlaybackConfigurationResponseContent,
  GetPrefetchScheduleRequest,
  GetPrefetchScheduleResponseContent,
  ListAlertsRequest,
  ListAlertsResponseContent,
  ListChannelsRequest,
  ListChannelsResponseContent,
  ListFunctionsRequest,
  ListFunctionsResponseContent,
  ListLiveSourcesRequest,
  ListLiveSourcesResponseContent,
  ListPlaybackConfigurationsRequest,
  ListPlaybackConfigurationsResponseContent,
  ListPrefetchSchedulesRequest,
  ListPrefetchSchedulesResponseContent,
  ListSourceLocationsRequest,
  ListSourceLocationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListVodSourcesRequest,
  ListVodSourcesResponseContent,
  PutChannelPolicyRequest,
  PutFunctionRequest,
  PutFunctionResponseContent,
  PutPlaybackConfigurationRequest,
  PutPlaybackConfigurationResponseContent,
  StartChannelRequest,
  StopChannelRequest,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateChannelRequest,
  UpdateChannelResponseContent,
  UpdateLiveSourceRequest,
  UpdateLiveSourceResponseContent,
  UpdateProgramRequest,
  UpdateProgramResponseContent,
  UpdateSourceLocationRequest,
  UpdateSourceLocationResponseContent,
  UpdateVodSourceRequest,
  UpdateVodSourceResponseContent,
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
  schema: BadRequestException,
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
      payload: ConfigureLogsForChannelRequest.mapFields(
        pick(["ChannelName", "LogTypes"]),
      ),
    },
    input: ConfigureLogsForChannelRequest,
    output: ConfigureLogsForChannelResponseContent,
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
      payload: ConfigureLogsForPlaybackConfigurationRequest.mapFields(
        pick([
          "EnabledLoggingStrategies",
          "PercentEnabled",
          "AdsInteractionLog",
          "ManifestServiceInteractionLog",
          "PlaybackConfigurationName",
        ]),
      ),
    },
    input: ConfigureLogsForPlaybackConfigurationRequest,
    output: ConfigureLogsForPlaybackConfigurationResponseContent,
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
      params: CreateChannelRequest.mapFields(pick(["ChannelName"])),
      payload: CreateChannelRequest.mapFields(
        pick([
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
    input: CreateChannelRequest,
    output: CreateChannelResponseContent,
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
      params: CreateLiveSourceRequest.mapFields(
        pick(["LiveSourceName", "SourceLocationName"]),
      ),
      payload: CreateLiveSourceRequest.mapFields(
        pick(["HttpPackageConfigurations", "tags"]),
      ),
    },
    input: CreateLiveSourceRequest,
    output: CreateLiveSourceResponseContent,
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
      params: CreatePrefetchScheduleRequest.mapFields(
        pick(["PlaybackConfigurationName", "Name"]),
      ),
      payload: CreatePrefetchScheduleRequest.mapFields(
        pick([
          "Consumption",
          "Retrieval",
          "ScheduleType",
          "StreamId",
          "RecurringPrefetchConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreatePrefetchScheduleRequest,
    output: CreatePrefetchScheduleResponseContent,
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
      params: CreateProgramRequest.mapFields(
        pick(["ChannelName", "ProgramName"]),
      ),
      payload: CreateProgramRequest.mapFields(
        pick([
          "VodSourceName",
          "Scte35Markers",
          "LiveSourceName",
          "ScheduleConfiguration",
          "SourceLocationName",
          "AdBreaks",
          "AudienceMedia",
          "tags",
        ]),
      ),
    },
    input: CreateProgramRequest,
    output: CreateProgramResponseContent,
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
      params: CreateSourceLocationRequest.mapFields(
        pick(["SourceLocationName"]),
      ),
      payload: CreateSourceLocationRequest.mapFields(
        pick([
          "DefaultSegmentDeliveryConfiguration",
          "SegmentDeliveryConfigurations",
          "HttpConfiguration",
          "AccessConfiguration",
          "tags",
        ]),
      ),
    },
    input: CreateSourceLocationRequest,
    output: CreateSourceLocationResponseContent,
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
      params: CreateVodSourceRequest.mapFields(
        pick(["VodSourceName", "SourceLocationName"]),
      ),
      payload: CreateVodSourceRequest.mapFields(
        pick(["HttpPackageConfigurations", "tags"]),
      ),
    },
    input: CreateVodSourceRequest,
    output: CreateVodSourceResponseContent,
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
      params: DeleteChannelRequest.mapFields(pick(["ChannelName"])),
    },
    input: DeleteChannelRequest,
    output: Empty(200),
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
      params: DeleteChannelPolicyRequest.mapFields(pick(["ChannelName"])),
    },
    input: DeleteChannelPolicyRequest,
    output: Empty(200),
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
      params: DeleteFunctionRequest.mapFields(pick(["FunctionId"])),
    },
    input: DeleteFunctionRequest,
    output: Empty(204),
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
      params: DeleteLiveSourceRequest.mapFields(
        pick(["LiveSourceName", "SourceLocationName"]),
      ),
    },
    input: DeleteLiveSourceRequest,
    output: Empty(200),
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
      params: DeletePlaybackConfigurationRequest.mapFields(pick(["Name"])),
    },
    input: DeletePlaybackConfigurationRequest,
    output: Empty(204),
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
      params: DeletePrefetchScheduleRequest.mapFields(
        pick(["PlaybackConfigurationName", "Name"]),
      ),
    },
    input: DeletePrefetchScheduleRequest,
    output: Empty(204),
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
      params: DeleteProgramRequest.mapFields(
        pick(["ChannelName", "ProgramName"]),
      ),
    },
    input: DeleteProgramRequest,
    output: Empty(200),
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
      params: DeleteSourceLocationRequest.mapFields(
        pick(["SourceLocationName"]),
      ),
    },
    input: DeleteSourceLocationRequest,
    output: Empty(200),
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
      params: DeleteVodSourceRequest.mapFields(
        pick(["VodSourceName", "SourceLocationName"]),
      ),
    },
    input: DeleteVodSourceRequest,
    output: Empty(200),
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
      params: DescribeChannelRequest.mapFields(pick(["ChannelName"])),
    },
    input: DescribeChannelRequest,
    output: DescribeChannelResponseContent,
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
      params: DescribeLiveSourceRequest.mapFields(
        pick(["LiveSourceName", "SourceLocationName"]),
      ),
    },
    input: DescribeLiveSourceRequest,
    output: DescribeLiveSourceResponseContent,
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
      params: DescribeProgramRequest.mapFields(
        pick(["ChannelName", "ProgramName"]),
      ),
    },
    input: DescribeProgramRequest,
    output: DescribeProgramResponseContent,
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
      params: DescribeSourceLocationRequest.mapFields(
        pick(["SourceLocationName"]),
      ),
    },
    input: DescribeSourceLocationRequest,
    output: DescribeSourceLocationResponseContent,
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
      params: DescribeVodSourceRequest.mapFields(
        pick(["VodSourceName", "SourceLocationName"]),
      ),
    },
    input: DescribeVodSourceRequest,
    output: DescribeVodSourceResponseContent,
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
      params: GetChannelPolicyRequest.mapFields(pick(["ChannelName"])),
    },
    input: GetChannelPolicyRequest,
    output: GetChannelPolicyResponseContent,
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
      params: GetChannelScheduleRequest.mapFields(pick(["ChannelName"])),
      query: GetChannelScheduleRequest.mapFields(
        pick(["NextToken", "Audience", "DurationMinutes", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          Audience: "audience",
          DurationMinutes: "durationMinutes",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: GetChannelScheduleRequest,
    output: GetChannelScheduleResponseContent,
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
      params: GetFunctionRequest.mapFields(pick(["FunctionId"])),
    },
    input: GetFunctionRequest,
    output: GetFunctionResponseContent,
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
      params: GetPlaybackConfigurationRequest.mapFields(pick(["Name"])),
    },
    input: GetPlaybackConfigurationRequest,
    output: GetPlaybackConfigurationResponseContent,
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
      params: GetPrefetchScheduleRequest.mapFields(
        pick(["PlaybackConfigurationName", "Name"]),
      ),
    },
    input: GetPrefetchScheduleRequest,
    output: GetPrefetchScheduleResponseContent,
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
      query: ListAlertsRequest.mapFields(
        pick(["ResourceArn", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          ResourceArn: "resourceArn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAlertsRequest,
    output: ListAlertsResponseContent,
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
      query: ListChannelsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListChannelsRequest,
    output: ListChannelsResponseContent,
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
      query: ListFunctionsRequest.mapFields(pick(["NextToken", "MaxResults"])),
    },
    input: ListFunctionsRequest,
    output: ListFunctionsResponseContent,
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
      params: ListLiveSourcesRequest.mapFields(pick(["SourceLocationName"])),
      query: ListLiveSourcesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListLiveSourcesRequest,
    output: ListLiveSourcesResponseContent,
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
      query: ListPlaybackConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ),
    },
    input: ListPlaybackConfigurationsRequest,
    output: ListPlaybackConfigurationsResponseContent,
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
      params: ListPrefetchSchedulesRequest.mapFields(
        pick(["PlaybackConfigurationName"]),
      ),
      payload: ListPrefetchSchedulesRequest.mapFields(
        pick(["ScheduleType", "StreamId", "NextToken", "MaxResults"]),
      ),
    },
    input: ListPrefetchSchedulesRequest,
    output: ListPrefetchSchedulesResponseContent,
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
      query: ListSourceLocationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSourceLocationsRequest,
    output: ListSourceLocationsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListVodSourcesRequest.mapFields(pick(["SourceLocationName"])),
      query: ListVodSourcesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListVodSourcesRequest,
    output: ListVodSourcesResponseContent,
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
      params: PutChannelPolicyRequest.mapFields(pick(["ChannelName"])),
      payload: PutChannelPolicyRequest.mapFields(pick(["Policy"])),
    },
    input: PutChannelPolicyRequest,
    output: Empty(200),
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
      params: PutFunctionRequest.mapFields(pick(["FunctionId"])),
      payload: PutFunctionRequest.mapFields(
        pick([
          "AwsServiceRequestConfiguration",
          "ConcurrentExecutorConfiguration",
          "Description",
          "FunctionType",
          "SequentialExecutorConfiguration",
          "HlsTagProcessorConfiguration",
          "DashNodeProcessorConfiguration",
          "VastRequestConfiguration",
          "HttpRequestConfiguration",
          "CustomOutputConfiguration",
          "tags",
        ]),
      ),
    },
    input: PutFunctionRequest,
    output: PutFunctionResponseContent,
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
      payload: PutPlaybackConfigurationRequest.mapFields(
        pick([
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
    input: PutPlaybackConfigurationRequest,
    output: PutPlaybackConfigurationResponseContent,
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
      params: StartChannelRequest.mapFields(pick(["ChannelName"])),
    },
    input: StartChannelRequest,
    output: Empty(200),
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
      params: StopChannelRequest.mapFields(pick(["ChannelName"])),
    },
    input: StopChannelRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "tagKeys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      params: UpdateChannelRequest.mapFields(pick(["ChannelName"])),
      payload: UpdateChannelRequest.mapFields(
        pick(["FillerSlate", "Audiences", "Outputs", "TimeShiftConfiguration"]),
      ),
    },
    input: UpdateChannelRequest,
    output: UpdateChannelResponseContent,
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
      params: UpdateLiveSourceRequest.mapFields(
        pick(["LiveSourceName", "SourceLocationName"]),
      ),
      payload: UpdateLiveSourceRequest.mapFields(
        pick(["HttpPackageConfigurations"]),
      ),
    },
    input: UpdateLiveSourceRequest,
    output: UpdateLiveSourceResponseContent,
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
      params: UpdateProgramRequest.mapFields(
        pick(["ChannelName", "ProgramName"]),
      ),
      payload: UpdateProgramRequest.mapFields(
        pick([
          "Scte35Markers",
          "ScheduleConfiguration",
          "AdBreaks",
          "AudienceMedia",
        ]),
      ),
    },
    input: UpdateProgramRequest,
    output: UpdateProgramResponseContent,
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
      params: UpdateSourceLocationRequest.mapFields(
        pick(["SourceLocationName"]),
      ),
      payload: UpdateSourceLocationRequest.mapFields(
        pick([
          "DefaultSegmentDeliveryConfiguration",
          "SegmentDeliveryConfigurations",
          "HttpConfiguration",
          "AccessConfiguration",
        ]),
      ),
    },
    input: UpdateSourceLocationRequest,
    output: UpdateSourceLocationResponseContent,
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
      params: UpdateVodSourceRequest.mapFields(
        pick(["VodSourceName", "SourceLocationName"]),
      ),
      payload: UpdateVodSourceRequest.mapFields(
        pick(["HttpPackageConfigurations"]),
      ),
    },
    input: UpdateVodSourceRequest,
    output: UpdateVodSourceResponseContent,
    errors: [],
  }) as const;

/** Configures Amazon CloudWatch log settings for a channel. */
export const makeConfigureLogsForChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(configureLogsForChannelOperation()),
  );

/** Defines where AWS Elemental MediaTailor sends logs for the playback configuration. */
export const makeConfigureLogsForPlaybackConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(
      configureLogsForPlaybackConfigurationOperation(),
    ),
  );

/** Creates a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
export const makeCreateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createChannelOperation()),
  );

/** The live source configuration. */
export const makeCreateLiveSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createLiveSourceOperation()),
  );

/** Creates a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. */
export const makeCreatePrefetchSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createPrefetchScheduleOperation()),
  );

/** Creates a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. */
export const makeCreateProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createProgramOperation()),
  );

/** Creates a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
export const makeCreateSourceLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createSourceLocationOperation()),
  );

/** The VOD source configuration parameters. */
export const makeCreateVodSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(createVodSourceOperation()),
  );

/** Deletes a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteChannelOperation()),
  );

/** The channel policy to delete. Success means AWS accepted the request. */
export const makeDeleteChannelPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteChannelPolicyOperation()),
  );

/** Deletes a function. MediaTailor prevents deletion of a function that is still referenced by a playback configuration or by another function. Remove all references before deleting. For more information about functions, see Working with functions in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteFunctionOperation()),
  );

/** The live source to delete. Success means AWS accepted the request. */
export const makeDeleteLiveSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteLiveSourceOperation()),
  );

/** Deletes a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. Success means AWS accepted the request. */
export const makeDeletePlaybackConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(
      deletePlaybackConfigurationOperation(),
    ),
  );

/** Deletes a prefetch schedule for a specific playback configuration. If you call DeletePrefetchSchedule on an expired prefetch schedule, MediaTailor returns an HTTP 404 status code. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeletePrefetchSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deletePrefetchScheduleOperation()),
  );

/** Deletes a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteProgramOperation()),
  );

/** Deletes a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeDeleteSourceLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteSourceLocationOperation()),
  );

/** The video on demand (VOD) source to delete. Success means AWS accepted the request. */
export const makeDeleteVodSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(deleteVodSourceOperation()),
  );

/** Describes a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
export const makeDescribeChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeChannelOperation()),
  );

/** The live source to describe. */
export const makeDescribeLiveSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeLiveSourceOperation()),
  );

/** Describes a program within a channel. For information about programs, see Working with programs in the MediaTailor User Guide. */
export const makeDescribeProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeProgramOperation()),
  );

/** Describes a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
export const makeDescribeSourceLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeSourceLocationOperation()),
  );

/** Provides details about a specific video on demand (VOD) source in a specific source location. */
export const makeDescribeVodSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(describeVodSourceOperation()),
  );

/** Returns the channel's IAM policy. IAM policies are used to control access to your channel. */
export const makeGetChannelPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getChannelPolicyOperation()),
  );

/** Retrieves information about your channel's schedule. This call returns one page. Use getChannelSchedulePages to read subsequent pages. */
export const makeGetChannelSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getChannelScheduleOperation()),
  );

/** Retrieves the configuration and metadata for a function. For more information about functions, see Working with functions in the MediaTailor User Guide. */
export const makeGetFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getFunctionOperation()),
  );

/** Retrieves a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. */
export const makeGetPlaybackConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getPlaybackConfigurationOperation()),
  );

/** Retrieves a prefetch schedule for a playback configuration. A prefetch schedule allows you to tell MediaTailor to fetch and prepare certain ads before an ad break happens. For more information about ad prefetching, see Using ad prefetching in the MediaTailor User Guide. */
export const makeGetPrefetchSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(getPrefetchScheduleOperation()),
  );

/** Lists the alerts that are associated with a MediaTailor channel assembly resource. This call returns one page. Use listAlertsPages to read subsequent pages. */
export const makeListAlerts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listAlertsOperation()),
  );

/** Retrieves information about the channels that are associated with the current AWS account. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listChannelsOperation()),
  );

/** Retrieves all functions associated with your AWS account in the current Region. For more information about functions, see Working with functions in the MediaTailor User Guide. This call returns one page. Use listFunctionsPages to read subsequent pages. */
export const makeListFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listFunctionsOperation()),
  );

/** Lists the live sources contained in a source location. A source represents a piece of content. This call returns one page. Use listLiveSourcesPages to read subsequent pages. */
export const makeListLiveSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listLiveSourcesOperation()),
  );

/** Retrieves existing playback configurations. For information about MediaTailor configurations, see Working with Configurations in AWS Elemental MediaTailor. This call returns one page. Use listPlaybackConfigurationsPages to read subsequent pages. */
export const makeListPlaybackConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(
      listPlaybackConfigurationsOperation(),
    ),
  );

/** Lists the prefetch schedules for a playback configuration. This call returns one page. Use listPrefetchSchedulesPages to read subsequent pages. */
export const makeListPrefetchSchedules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listPrefetchSchedulesOperation()),
  );

/** Lists the source locations for a channel. A source location defines the host server URL, and contains a list of sources. This call returns one page. Use listSourceLocationsPages to read subsequent pages. */
export const makeListSourceLocations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listSourceLocationsOperation()),
  );

/** A list of tags that are associated with this resource. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see Tagging AWS Elemental MediaTailor Resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listTagsForResourceOperation()),
  );

/** Lists the VOD sources contained in a source location. A source represents a piece of content. This call returns one page. Use listVodSourcesPages to read subsequent pages. */
export const makeListVodSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(listVodSourcesOperation()),
  );

/** Creates an IAM policy for the channel. IAM policies are used to control access to your channel. Success means AWS accepted the request. */
export const makePutChannelPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(putChannelPolicyOperation()),
  );

/** Creates or updates a function. A function defines reusable logic that MediaTailor executes at lifecycle hooks during ad insertion. For more information about functions, see Working with functions in the MediaTailor User Guide. */
export const makePutFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(putFunctionOperation()),
  );

/** Creates a playback configuration. For information about MediaTailor configurations, see Working with configurations in AWS Elemental MediaTailor. */
export const makePutPlaybackConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(putPlaybackConfigurationOperation()),
  );

/** Starts a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeStartChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(startChannelOperation()),
  );

/** Stops a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. Success means AWS accepted the request. */
export const makeStopChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(stopChannelOperation()),
  );

/** The resource to tag. Tags are key-value pairs that you can associate with Amazon resources to help with organization, access control, and cost tracking. For more information, see Tagging AWS Elemental MediaTailor Resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(tagResourceOperation()),
  );

/** The resource to untag. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(untagResourceOperation()),
  );

/** Updates a channel. For information about MediaTailor channels, see Working with channels in the MediaTailor User Guide. */
export const makeUpdateChannel = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateChannelOperation()),
  );

/** Updates a live source's configuration. */
export const makeUpdateLiveSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateLiveSourceOperation()),
  );

/** Updates a program within a channel. */
export const makeUpdateProgram = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateProgramOperation()),
  );

/** Updates a source location. A source location is a container for sources. For more information about source locations, see Working with source locations in the MediaTailor User Guide. */
export const makeUpdateSourceLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateSourceLocationOperation()),
  );

/** Updates a VOD source's configuration. */
export const makeUpdateVodSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(mediaTailorService)(updateVodSourceOperation()),
  );

/** The makeMediaTailorClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeMediaTailorClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listSourceLocationsOperationDefinition = listSourceLocationsOperation();
  const listVodSourcesOperationDefinition = listVodSourcesOperation();
  return {
    /** Configures Amazon CloudWatch log settings for a channel. */
    configureLogsForChannel: bindOperation(configureLogsForChannelOperation()),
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
    listSourceLocations: bindOperation(listSourceLocationsOperationDefinition),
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
    listVodSourcesPages: bindOperationPages(listVodSourcesOperationDefinition),
  };
});
