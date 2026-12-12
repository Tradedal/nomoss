import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  CancelContactRequest as Schemas_CancelContactRequest,
  CancelContactResponseContent as Schemas_CancelContactResponseContent,
  CreateConfigRequest as Schemas_CreateConfigRequest,
  CreateConfigResponseContent as Schemas_CreateConfigResponseContent,
  CreateDataflowEndpointGroupRequest as Schemas_CreateDataflowEndpointGroupRequest,
  CreateDataflowEndpointGroupResponseContent as Schemas_CreateDataflowEndpointGroupResponseContent,
  CreateDataflowEndpointGroupV2Request as Schemas_CreateDataflowEndpointGroupV2Request,
  CreateDataflowEndpointGroupV2ResponseContent as Schemas_CreateDataflowEndpointGroupV2ResponseContent,
  CreateEphemerisRequest as Schemas_CreateEphemerisRequest,
  CreateEphemerisResponseContent as Schemas_CreateEphemerisResponseContent,
  CreateMissionProfileRequest as Schemas_CreateMissionProfileRequest,
  CreateMissionProfileResponseContent as Schemas_CreateMissionProfileResponseContent,
  DeleteConfigRequest as Schemas_DeleteConfigRequest,
  DeleteConfigResponseContent as Schemas_DeleteConfigResponseContent,
  DeleteDataflowEndpointGroupRequest as Schemas_DeleteDataflowEndpointGroupRequest,
  DeleteDataflowEndpointGroupResponseContent as Schemas_DeleteDataflowEndpointGroupResponseContent,
  DeleteEphemerisRequest as Schemas_DeleteEphemerisRequest,
  DeleteEphemerisResponseContent as Schemas_DeleteEphemerisResponseContent,
  DeleteMissionProfileRequest as Schemas_DeleteMissionProfileRequest,
  DeleteMissionProfileResponseContent as Schemas_DeleteMissionProfileResponseContent,
  DependencyException as Schemas_DependencyException,
  DescribeContactRequest as Schemas_DescribeContactRequest,
  DescribeContactResponseContent as Schemas_DescribeContactResponseContent,
  DescribeContactVersionRequest as Schemas_DescribeContactVersionRequest,
  DescribeContactVersionResponseContent as Schemas_DescribeContactVersionResponseContent,
  DescribeEphemerisRequest as Schemas_DescribeEphemerisRequest,
  DescribeEphemerisResponseContent as Schemas_DescribeEphemerisResponseContent,
  GetAgentConfigurationRequest as Schemas_GetAgentConfigurationRequest,
  GetAgentConfigurationResponseContent as Schemas_GetAgentConfigurationResponseContent,
  GetAgentTaskResponseUrlRequest as Schemas_GetAgentTaskResponseUrlRequest,
  GetAgentTaskResponseUrlResponseContent as Schemas_GetAgentTaskResponseUrlResponseContent,
  GetConfigRequest as Schemas_GetConfigRequest,
  GetConfigResponseContent as Schemas_GetConfigResponseContent,
  GetDataflowEndpointGroupRequest as Schemas_GetDataflowEndpointGroupRequest,
  GetDataflowEndpointGroupResponseContent as Schemas_GetDataflowEndpointGroupResponseContent,
  GetMinuteUsageRequest as Schemas_GetMinuteUsageRequest,
  GetMinuteUsageResponseContent as Schemas_GetMinuteUsageResponseContent,
  GetMissionProfileRequest as Schemas_GetMissionProfileRequest,
  GetMissionProfileResponseContent as Schemas_GetMissionProfileResponseContent,
  GetSatelliteRequest as Schemas_GetSatelliteRequest,
  GetSatelliteResponseContent as Schemas_GetSatelliteResponseContent,
  InvalidParameterException as Schemas_InvalidParameterException,
  ListAntennasRequest as Schemas_ListAntennasRequest,
  ListAntennasResponseContent as Schemas_ListAntennasResponseContent,
  ListConfigsRequest as Schemas_ListConfigsRequest,
  ListConfigsResponseContent as Schemas_ListConfigsResponseContent,
  ListContactsRequest as Schemas_ListContactsRequest,
  ListContactsResponseContent as Schemas_ListContactsResponseContent,
  ListContactVersionsRequest as Schemas_ListContactVersionsRequest,
  ListContactVersionsResponseContent as Schemas_ListContactVersionsResponseContent,
  ListDataflowEndpointGroupsRequest as Schemas_ListDataflowEndpointGroupsRequest,
  ListDataflowEndpointGroupsResponseContent as Schemas_ListDataflowEndpointGroupsResponseContent,
  ListEphemeridesRequest as Schemas_ListEphemeridesRequest,
  ListEphemeridesResponseContent as Schemas_ListEphemeridesResponseContent,
  ListGroundStationReservationsRequest as Schemas_ListGroundStationReservationsRequest,
  ListGroundStationReservationsResponseContent as Schemas_ListGroundStationReservationsResponseContent,
  ListGroundStationsRequest as Schemas_ListGroundStationsRequest,
  ListGroundStationsResponseContent as Schemas_ListGroundStationsResponseContent,
  ListMissionProfilesRequest as Schemas_ListMissionProfilesRequest,
  ListMissionProfilesResponseContent as Schemas_ListMissionProfilesResponseContent,
  ListSatellitesRequest as Schemas_ListSatellitesRequest,
  ListSatellitesResponseContent as Schemas_ListSatellitesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RegisterAgentRequest as Schemas_RegisterAgentRequest,
  RegisterAgentResponseContent as Schemas_RegisterAgentResponseContent,
  ReserveContactRequest as Schemas_ReserveContactRequest,
  ReserveContactResponseContent as Schemas_ReserveContactResponseContent,
  ResourceInUseException as Schemas_ResourceInUseException,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAgentStatusRequest as Schemas_UpdateAgentStatusRequest,
  UpdateAgentStatusResponseContent as Schemas_UpdateAgentStatusResponseContent,
  UpdateConfigRequest as Schemas_UpdateConfigRequest,
  UpdateConfigResponseContent as Schemas_UpdateConfigResponseContent,
  UpdateContactRequest as Schemas_UpdateContactRequest,
  UpdateContactResponseContent as Schemas_UpdateContactResponseContent,
  UpdateEphemerisRequest as Schemas_UpdateEphemerisRequest,
  UpdateEphemerisResponseContent as Schemas_UpdateEphemerisResponseContent,
  UpdateMissionProfileRequest as Schemas_UpdateMissionProfileRequest,
  UpdateMissionProfileResponseContent as Schemas_UpdateMissionProfileResponseContent,
} from "./schemas.js";

export const groundStationService: AwsServiceDefinition = {
  service: "com.amazonaws.groundstation#GroundStation",
  version: "2019-05-23",
  protocol: "restJson1",
  signingName: "groundstation",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://groundstation.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://groundstation.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://groundstation.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://groundstation.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://groundstation.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://groundstation.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://groundstation-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://groundstation-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://groundstation-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://groundstation-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://groundstation-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://groundstation-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://groundstation.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://groundstation.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://groundstation.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://groundstation.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://groundstation.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://groundstation.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://groundstation-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://groundstation-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://groundstation-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://groundstation-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://groundstation-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://groundstation-fips.{region}.api.amazonwebservices.eu",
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

const groundStationErrorDependencyException = {
  name: "DependencyException",
  retryable: null,
  schema: Schemas_DependencyException,
};

const groundStationErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const groundStationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const groundStationErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const groundStationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const groundStationErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: Schemas_ResourceInUseException,
};

const cancelContactOperation = () =>
  ({
    name: "CancelContact",
    method: "DELETE",
    path: "/contact/:contactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelContactRequest.mapFields(
        FxStruct_pick(["contactId"]),
      ),
    },
    input: Schemas_CancelContactRequest,
    output: Schemas_CancelContactResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const createConfigOperation = () =>
  ({
    name: "CreateConfig",
    method: "POST",
    path: "/config",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfigRequest.mapFields(
        FxStruct_pick(["configData", "name", "tags"]),
      ),
    },
    input: Schemas_CreateConfigRequest,
    output: Schemas_CreateConfigResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceLimitExceededException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const createDataflowEndpointGroupOperation = () =>
  ({
    name: "CreateDataflowEndpointGroup",
    method: "POST",
    path: "/dataflowEndpointGroup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataflowEndpointGroupRequest.mapFields(
        FxStruct_pick([
          "endpointDetails",
          "contactPrePassDurationSeconds",
          "tags",
          "contactPostPassDurationSeconds",
        ]),
      ),
    },
    input: Schemas_CreateDataflowEndpointGroupRequest,
    output: Schemas_CreateDataflowEndpointGroupResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const createDataflowEndpointGroupV2Operation = () =>
  ({
    name: "CreateDataflowEndpointGroupV2",
    method: "POST",
    path: "/dataflowEndpointGroupV2",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDataflowEndpointGroupV2Request.mapFields(
        FxStruct_pick([
          "endpoints",
          "contactPrePassDurationSeconds",
          "contactPostPassDurationSeconds",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDataflowEndpointGroupV2Request,
    output: Schemas_CreateDataflowEndpointGroupV2ResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
      groundStationErrorServiceQuotaExceededException,
    ],
  }) as const;

const createEphemerisOperation = () =>
  ({
    name: "CreateEphemeris",
    method: "POST",
    path: "/ephemeris",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEphemerisRequest.mapFields(
        FxStruct_pick([
          "satelliteId",
          "expirationTime",
          "kmsKeyArn",
          "name",
          "ephemeris",
          "priority",
          "enabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateEphemerisRequest,
    output: Schemas_CreateEphemerisResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const createMissionProfileOperation = () =>
  ({
    name: "CreateMissionProfile",
    method: "POST",
    path: "/missionprofile",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMissionProfileRequest.mapFields(
        FxStruct_pick([
          "streamsKmsRole",
          "minimumViableContactDurationSeconds",
          "trackingConfigArn",
          "contactPrePassDurationSeconds",
          "streamsKmsKey",
          "name",
          "dataflowEdges",
          "telemetrySinkConfigArn",
          "contactPostPassDurationSeconds",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMissionProfileRequest,
    output: Schemas_CreateMissionProfileResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const deleteConfigOperation = () =>
  ({
    name: "DeleteConfig",
    method: "DELETE",
    path: "/config/:configType/:configId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigRequest.mapFields(
        FxStruct_pick(["configId", "configType"]),
      ),
    },
    input: Schemas_DeleteConfigRequest,
    output: Schemas_DeleteConfigResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const deleteDataflowEndpointGroupOperation = () =>
  ({
    name: "DeleteDataflowEndpointGroup",
    method: "DELETE",
    path: "/dataflowEndpointGroup/:dataflowEndpointGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataflowEndpointGroupRequest.mapFields(
        FxStruct_pick(["dataflowEndpointGroupId"]),
      ),
    },
    input: Schemas_DeleteDataflowEndpointGroupRequest,
    output: Schemas_DeleteDataflowEndpointGroupResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const deleteEphemerisOperation = () =>
  ({
    name: "DeleteEphemeris",
    method: "DELETE",
    path: "/ephemeris/:ephemerisId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEphemerisRequest.mapFields(
        FxStruct_pick(["ephemerisId"]),
      ),
    },
    input: Schemas_DeleteEphemerisRequest,
    output: Schemas_DeleteEphemerisResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceInUseException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const deleteMissionProfileOperation = () =>
  ({
    name: "DeleteMissionProfile",
    method: "DELETE",
    path: "/missionprofile/:missionProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMissionProfileRequest.mapFields(
        FxStruct_pick(["missionProfileId"]),
      ),
    },
    input: Schemas_DeleteMissionProfileRequest,
    output: Schemas_DeleteMissionProfileResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const describeContactOperation = () =>
  ({
    name: "DescribeContact",
    method: "GET",
    path: "/contact/:contactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeContactRequest.mapFields(
        FxStruct_pick(["contactId"]),
      ),
    },
    input: Schemas_DescribeContactRequest,
    output: Schemas_DescribeContactResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const describeContactVersionOperation = () =>
  ({
    name: "DescribeContactVersion",
    method: "GET",
    path: "/contact/:contactId/versions/:versionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeContactVersionRequest.mapFields(
        FxStruct_pick(["versionId", "contactId"]),
      ),
    },
    input: Schemas_DescribeContactVersionRequest,
    output: Schemas_DescribeContactVersionResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const describeEphemerisOperation = () =>
  ({
    name: "DescribeEphemeris",
    method: "GET",
    path: "/ephemeris/:ephemerisId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeEphemerisRequest.mapFields(
        FxStruct_pick(["ephemerisId"]),
      ),
    },
    input: Schemas_DescribeEphemerisRequest,
    output: Schemas_DescribeEphemerisResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getAgentConfigurationOperation = () =>
  ({
    name: "GetAgentConfiguration",
    method: "GET",
    path: "/agent/:agentId/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentConfigurationRequest.mapFields(
        FxStruct_pick(["agentId"]),
      ),
    },
    input: Schemas_GetAgentConfigurationRequest,
    output: Schemas_GetAgentConfigurationResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getAgentTaskResponseUrlOperation = () =>
  ({
    name: "GetAgentTaskResponseUrl",
    method: "GET",
    path: "/agentResponseUrl/:agentId/:taskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAgentTaskResponseUrlRequest.mapFields(
        FxStruct_pick(["agentId", "taskId"]),
      ),
    },
    input: Schemas_GetAgentTaskResponseUrlRequest,
    output: Schemas_GetAgentTaskResponseUrlResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getConfigOperation = () =>
  ({
    name: "GetConfig",
    method: "GET",
    path: "/config/:configType/:configId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigRequest.mapFields(
        FxStruct_pick(["configId", "configType"]),
      ),
    },
    input: Schemas_GetConfigRequest,
    output: Schemas_GetConfigResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getDataflowEndpointGroupOperation = () =>
  ({
    name: "GetDataflowEndpointGroup",
    method: "GET",
    path: "/dataflowEndpointGroup/:dataflowEndpointGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataflowEndpointGroupRequest.mapFields(
        FxStruct_pick(["dataflowEndpointGroupId"]),
      ),
    },
    input: Schemas_GetDataflowEndpointGroupRequest,
    output: Schemas_GetDataflowEndpointGroupResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getMinuteUsageOperation = () =>
  ({
    name: "GetMinuteUsage",
    method: "POST",
    path: "/minute-usage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetMinuteUsageRequest.mapFields(
        FxStruct_pick(["month", "year"]),
      ),
    },
    input: Schemas_GetMinuteUsageRequest,
    output: Schemas_GetMinuteUsageResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getMissionProfileOperation = () =>
  ({
    name: "GetMissionProfile",
    method: "GET",
    path: "/missionprofile/:missionProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMissionProfileRequest.mapFields(
        FxStruct_pick(["missionProfileId"]),
      ),
    },
    input: Schemas_GetMissionProfileRequest,
    output: Schemas_GetMissionProfileResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const getSatelliteOperation = () =>
  ({
    name: "GetSatellite",
    method: "GET",
    path: "/satellite/:satelliteId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSatelliteRequest.mapFields(
        FxStruct_pick(["satelliteId"]),
      ),
    },
    input: Schemas_GetSatelliteRequest,
    output: Schemas_GetSatelliteResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listAntennasOperation = () =>
  ({
    name: "ListAntennas",
    method: "GET",
    path: "/groundstation/:groundStationId/antenna",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAntennasRequest.mapFields(
        FxStruct_pick(["groundStationId"]),
      ),
      query: Schemas_ListAntennasRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAntennasRequest,
    output: Schemas_ListAntennasResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
    ],
  }) as const;

const listConfigsOperation = () =>
  ({
    name: "ListConfigs",
    method: "GET",
    path: "/config",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfigsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListConfigsRequest,
    output: Schemas_ListConfigsResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listContactVersionsOperation = () =>
  ({
    name: "ListContactVersions",
    method: "GET",
    path: "/contact/:contactId/versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListContactVersionsRequest.mapFields(
        FxStruct_pick(["contactId"]),
      ),
      query: Schemas_ListContactVersionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListContactVersionsRequest,
    output: Schemas_ListContactVersionsResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listContactsOperation = () =>
  ({
    name: "ListContacts",
    method: "POST",
    path: "/contacts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListContactsRequest.mapFields(
        FxStruct_pick([
          "groundStation",
          "statusList",
          "maxResults",
          "nextToken",
          "satelliteArn",
          "ephemeris",
          "startTime",
          "endTime",
          "missionProfileArn",
        ]),
      ),
    },
    input: Schemas_ListContactsRequest,
    output: Schemas_ListContactsResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listDataflowEndpointGroupsOperation = () =>
  ({
    name: "ListDataflowEndpointGroups",
    method: "GET",
    path: "/dataflowEndpointGroup",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDataflowEndpointGroupsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataflowEndpointGroupsRequest,
    output: Schemas_ListDataflowEndpointGroupsResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listEphemeridesOperation = () =>
  ({
    name: "ListEphemerides",
    method: "POST",
    path: "/ephemerides",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEphemeridesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_ListEphemeridesRequest.mapFields(
        FxStruct_pick([
          "ephemerisType",
          "statusList",
          "satelliteId",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_ListEphemeridesRequest,
    output: Schemas_ListEphemeridesResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listGroundStationReservationsOperation = () =>
  ({
    name: "ListGroundStationReservations",
    method: "GET",
    path: "/groundstation/:groundStationId/reservation",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListGroundStationReservationsRequest.mapFields(
        FxStruct_pick(["groundStationId"]),
      ),
      query: Schemas_ListGroundStationReservationsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "reservationTypes",
        ]),
      ),
    },
    input: Schemas_ListGroundStationReservationsRequest,
    output: Schemas_ListGroundStationReservationsResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
    ],
  }) as const;

const listGroundStationsOperation = () =>
  ({
    name: "ListGroundStations",
    method: "GET",
    path: "/groundstation",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListGroundStationsRequest.mapFields(
        FxStruct_pick(["satelliteId", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListGroundStationsRequest,
    output: Schemas_ListGroundStationsResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listMissionProfilesOperation = () =>
  ({
    name: "ListMissionProfiles",
    method: "GET",
    path: "/missionprofile",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMissionProfilesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListMissionProfilesRequest,
    output: Schemas_ListMissionProfilesResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const listSatellitesOperation = () =>
  ({
    name: "ListSatellites",
    method: "GET",
    path: "/satellite",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSatellitesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSatellitesRequest,
    output: Schemas_ListSatellitesResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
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
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const registerAgentOperation = () =>
  ({
    name: "RegisterAgent",
    method: "POST",
    path: "/agent",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RegisterAgentRequest.mapFields(
        FxStruct_pick(["agentDetails", "discoveryData", "tags"]),
      ),
    },
    input: Schemas_RegisterAgentRequest,
    output: Schemas_RegisterAgentResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const reserveContactOperation = () =>
  ({
    name: "ReserveContact",
    method: "POST",
    path: "/contact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ReserveContactRequest.mapFields(
        FxStruct_pick([
          "groundStation",
          "trackingOverrides",
          "satelliteArn",
          "startTime",
          "missionProfileArn",
          "endTime",
          "tags",
        ]),
      ),
    },
    input: Schemas_ReserveContactRequest,
    output: Schemas_ReserveContactResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceLimitExceededException,
      groundStationErrorResourceNotFoundException,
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
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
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
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const updateAgentStatusOperation = () =>
  ({
    name: "UpdateAgentStatus",
    method: "PUT",
    path: "/agent/:agentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAgentStatusRequest.mapFields(
        FxStruct_pick(["agentId"]),
      ),
      payload: Schemas_UpdateAgentStatusRequest.mapFields(
        FxStruct_pick(["componentStatuses", "aggregateStatus", "taskId"]),
      ),
    },
    input: Schemas_UpdateAgentStatusRequest,
    output: Schemas_UpdateAgentStatusResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const updateConfigOperation = () =>
  ({
    name: "UpdateConfig",
    method: "PUT",
    path: "/config/:configType/:configId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigRequest.mapFields(
        FxStruct_pick(["configId", "configType"]),
      ),
      payload: Schemas_UpdateConfigRequest.mapFields(
        FxStruct_pick(["configData", "name"]),
      ),
    },
    input: Schemas_UpdateConfigRequest,
    output: Schemas_UpdateConfigResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const updateContactOperation = () =>
  ({
    name: "UpdateContact",
    method: "POST",
    path: "/contact/:contactId/versions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateContactRequest.mapFields(
        FxStruct_pick(["contactId"]),
      ),
      payload: Schemas_UpdateContactRequest.mapFields(
        FxStruct_pick(["trackingOverrides", "clientToken", "satelliteArn"]),
      ),
    },
    input: Schemas_UpdateContactRequest,
    output: Schemas_UpdateContactResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceLimitExceededException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const updateEphemerisOperation = () =>
  ({
    name: "UpdateEphemeris",
    method: "PUT",
    path: "/ephemeris/:ephemerisId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEphemerisRequest.mapFields(
        FxStruct_pick(["ephemerisId"]),
      ),
      payload: Schemas_UpdateEphemerisRequest.mapFields(
        FxStruct_pick(["name", "priority", "enabled"]),
      ),
    },
    input: Schemas_UpdateEphemerisRequest,
    output: Schemas_UpdateEphemerisResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

const updateMissionProfileOperation = () =>
  ({
    name: "UpdateMissionProfile",
    method: "PUT",
    path: "/missionprofile/:missionProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMissionProfileRequest.mapFields(
        FxStruct_pick(["missionProfileId"]),
      ),
      payload: Schemas_UpdateMissionProfileRequest.mapFields(
        FxStruct_pick([
          "streamsKmsRole",
          "minimumViableContactDurationSeconds",
          "trackingConfigArn",
          "contactPrePassDurationSeconds",
          "streamsKmsKey",
          "name",
          "dataflowEdges",
          "telemetrySinkConfigArn",
          "contactPostPassDurationSeconds",
        ]),
      ),
    },
    input: Schemas_UpdateMissionProfileRequest,
    output: Schemas_UpdateMissionProfileResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

/** Cancels or stops a contact with a specified contact ID based on its position in the contact lifecycle. */
export const makeCancelContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(cancelContactOperation()),
  );

/** Creates a Config with the specified configData parameters. */
export const makeCreateConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(createConfigOperation()),
  );

/** Creates a DataflowEndpoint group containing the specified list of DataflowEndpoint objects. */
export const makeCreateDataflowEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      createDataflowEndpointGroupOperation(),
    ),
  );

/** Creates a DataflowEndpoint group containing the specified list of Ground Station Agent based endpoints. */
export const makeCreateDataflowEndpointGroupV2 = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      createDataflowEndpointGroupV2Operation(),
    ),
  );

/** Create an ephemeris with your specified EphemerisData. */
export const makeCreateEphemeris = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(createEphemerisOperation()),
  );

/** Creates a mission profile. */
export const makeCreateMissionProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(createMissionProfileOperation()),
  );

/** Deletes a Config. */
export const makeDeleteConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(deleteConfigOperation()),
  );

/** Deletes a dataflow endpoint group. */
export const makeDeleteDataflowEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      deleteDataflowEndpointGroupOperation(),
    ),
  );

/** Delete an ephemeris. */
export const makeDeleteEphemeris = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(deleteEphemerisOperation()),
  );

/** Deletes a mission profile. */
export const makeDeleteMissionProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(deleteMissionProfileOperation()),
  );

/** Describes an existing contact. */
export const makeDescribeContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(describeContactOperation()),
  );

/** Describes a specific version of a contact. */
export const makeDescribeContactVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(describeContactVersionOperation()),
  );

/** Retrieve information about an existing ephemeris. */
export const makeDescribeEphemeris = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(describeEphemerisOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeGetAgentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getAgentConfigurationOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeGetAgentTaskResponseUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getAgentTaskResponseUrlOperation()),
  );

/** Returns Config information. */
export const makeGetConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getConfigOperation()),
  );

/** Returns the dataflow endpoint group. */
export const makeGetDataflowEndpointGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      getDataflowEndpointGroupOperation(),
    ),
  );

/** Returns the number of reserved minutes used by account. */
export const makeGetMinuteUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getMinuteUsageOperation()),
  );

/** Returns a mission profile. */
export const makeGetMissionProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getMissionProfileOperation()),
  );

/** Returns a satellite. */
export const makeGetSatellite = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getSatelliteOperation()),
  );

/** Returns a list of antennas at a specified ground station. This call returns one page. Use listAntennasPages to read subsequent pages. */
export const makeListAntennas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listAntennasOperation()),
  );

/** Returns a list of Config objects. This call returns one page. Use listConfigsPages to read subsequent pages. */
export const makeListConfigs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listConfigsOperation()),
  );

/** Returns a list of versions for a specified contact. This call returns one page. Use listContactVersionsPages to read subsequent pages. */
export const makeListContactVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listContactVersionsOperation()),
  );

/** Returns a list of contacts. This call returns one page. Use listContactsPages to read subsequent pages. */
export const makeListContacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listContactsOperation()),
  );

/** Returns a list of DataflowEndpoint groups. This call returns one page. Use listDataflowEndpointGroupsPages to read subsequent pages. */
export const makeListDataflowEndpointGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      listDataflowEndpointGroupsOperation(),
    ),
  );

/** List your existing ephemerides. This call returns one page. Use listEphemeridesPages to read subsequent pages. */
export const makeListEphemerides = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listEphemeridesOperation()),
  );

/** Returns a list of reservations for a specified ground station. This call returns one page. Use listGroundStationReservationsPages to read subsequent pages. */
export const makeListGroundStationReservations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      listGroundStationReservationsOperation(),
    ),
  );

/** Returns a list of ground stations. This call returns one page. Use listGroundStationsPages to read subsequent pages. */
export const makeListGroundStations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listGroundStationsOperation()),
  );

/** Returns a list of mission profiles. This call returns one page. Use listMissionProfilesPages to read subsequent pages. */
export const makeListMissionProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listMissionProfilesOperation()),
  );

/** Returns a list of satellites. This call returns one page. Use listSatellitesPages to read subsequent pages. */
export const makeListSatellites = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listSatellitesOperation()),
  );

/** Returns a list of tags for a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listTagsForResourceOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeRegisterAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(registerAgentOperation()),
  );

/** Reserves a contact using specified parameters. */
export const makeReserveContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(reserveContactOperation()),
  );

/** Assigns a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(tagResourceOperation()),
  );

/** Deassigns a resource tag. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(untagResourceOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeUpdateAgentStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateAgentStatusOperation()),
  );

/** Updates the Config used when scheduling contacts. */
export const makeUpdateConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateConfigOperation()),
  );

/** Updates a specific contact. */
export const makeUpdateContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateContactOperation()),
  );

/** Update an existing ephemeris. */
export const makeUpdateEphemeris = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateEphemerisOperation()),
  );

/** Updates a mission profile. */
export const makeUpdateMissionProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateMissionProfileOperation()),
  );

/** The makeGroundStationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGroundStationClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(groundStationService);
    const bindOperationPages = aws.bindOperationPages(groundStationService);
    const listAntennasOperationDefinition = listAntennasOperation();
    const listConfigsOperationDefinition = listConfigsOperation();
    const listContactVersionsOperationDefinition =
      listContactVersionsOperation();
    const listContactsOperationDefinition = listContactsOperation();
    const listDataflowEndpointGroupsOperationDefinition =
      listDataflowEndpointGroupsOperation();
    const listEphemeridesOperationDefinition = listEphemeridesOperation();
    const listGroundStationReservationsOperationDefinition =
      listGroundStationReservationsOperation();
    const listGroundStationsOperationDefinition = listGroundStationsOperation();
    const listMissionProfilesOperationDefinition =
      listMissionProfilesOperation();
    const listSatellitesOperationDefinition = listSatellitesOperation();
    return {
      /** Cancels or stops a contact with a specified contact ID based on its position in the contact lifecycle. */
      cancelContact: bindOperation(cancelContactOperation()),
      /** Creates a Config with the specified configData parameters. */
      createConfig: bindOperation(createConfigOperation()),
      /** Creates a DataflowEndpoint group containing the specified list of DataflowEndpoint objects. */
      createDataflowEndpointGroup: bindOperation(
        createDataflowEndpointGroupOperation(),
      ),
      /** Creates a DataflowEndpoint group containing the specified list of Ground Station Agent based endpoints. */
      createDataflowEndpointGroupV2: bindOperation(
        createDataflowEndpointGroupV2Operation(),
      ),
      /** Create an ephemeris with your specified EphemerisData. */
      createEphemeris: bindOperation(createEphemerisOperation()),
      /** Creates a mission profile. */
      createMissionProfile: bindOperation(createMissionProfileOperation()),
      /** Deletes a Config. */
      deleteConfig: bindOperation(deleteConfigOperation()),
      /** Deletes a dataflow endpoint group. */
      deleteDataflowEndpointGroup: bindOperation(
        deleteDataflowEndpointGroupOperation(),
      ),
      /** Delete an ephemeris. */
      deleteEphemeris: bindOperation(deleteEphemerisOperation()),
      /** Deletes a mission profile. */
      deleteMissionProfile: bindOperation(deleteMissionProfileOperation()),
      /** Describes an existing contact. */
      describeContact: bindOperation(describeContactOperation()),
      /** Describes a specific version of a contact. */
      describeContactVersion: bindOperation(describeContactVersionOperation()),
      /** Retrieve information about an existing ephemeris. */
      describeEphemeris: bindOperation(describeEphemerisOperation()),
      /** For use by AWS Ground Station Agent and shouldn't be called directly. */
      getAgentConfiguration: bindOperation(getAgentConfigurationOperation()),
      /** For use by AWS Ground Station Agent and shouldn't be called directly. */
      getAgentTaskResponseUrl: bindOperation(
        getAgentTaskResponseUrlOperation(),
      ),
      /** Returns Config information. */
      getConfig: bindOperation(getConfigOperation()),
      /** Returns the dataflow endpoint group. */
      getDataflowEndpointGroup: bindOperation(
        getDataflowEndpointGroupOperation(),
      ),
      /** Returns the number of reserved minutes used by account. */
      getMinuteUsage: bindOperation(getMinuteUsageOperation()),
      /** Returns a mission profile. */
      getMissionProfile: bindOperation(getMissionProfileOperation()),
      /** Returns a satellite. */
      getSatellite: bindOperation(getSatelliteOperation()),
      /** Returns a list of antennas at a specified ground station. This call returns one page. Use listAntennasPages to read subsequent pages. */
      listAntennas: bindOperation(listAntennasOperationDefinition),
      /** Returns a list of Config objects. This call returns one page. Use listConfigsPages to read subsequent pages. */
      listConfigs: bindOperation(listConfigsOperationDefinition),
      /** Returns a list of versions for a specified contact. This call returns one page. Use listContactVersionsPages to read subsequent pages. */
      listContactVersions: bindOperation(
        listContactVersionsOperationDefinition,
      ),
      /** Returns a list of contacts. This call returns one page. Use listContactsPages to read subsequent pages. */
      listContacts: bindOperation(listContactsOperationDefinition),
      /** Returns a list of DataflowEndpoint groups. This call returns one page. Use listDataflowEndpointGroupsPages to read subsequent pages. */
      listDataflowEndpointGroups: bindOperation(
        listDataflowEndpointGroupsOperationDefinition,
      ),
      /** List your existing ephemerides. This call returns one page. Use listEphemeridesPages to read subsequent pages. */
      listEphemerides: bindOperation(listEphemeridesOperationDefinition),
      /** Returns a list of reservations for a specified ground station. This call returns one page. Use listGroundStationReservationsPages to read subsequent pages. */
      listGroundStationReservations: bindOperation(
        listGroundStationReservationsOperationDefinition,
      ),
      /** Returns a list of ground stations. This call returns one page. Use listGroundStationsPages to read subsequent pages. */
      listGroundStations: bindOperation(listGroundStationsOperationDefinition),
      /** Returns a list of mission profiles. This call returns one page. Use listMissionProfilesPages to read subsequent pages. */
      listMissionProfiles: bindOperation(
        listMissionProfilesOperationDefinition,
      ),
      /** Returns a list of satellites. This call returns one page. Use listSatellitesPages to read subsequent pages. */
      listSatellites: bindOperation(listSatellitesOperationDefinition),
      /** Returns a list of tags for a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** For use by AWS Ground Station Agent and shouldn't be called directly. */
      registerAgent: bindOperation(registerAgentOperation()),
      /** Reserves a contact using specified parameters. */
      reserveContact: bindOperation(reserveContactOperation()),
      /** Assigns a tag to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deassigns a resource tag. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** For use by AWS Ground Station Agent and shouldn't be called directly. */
      updateAgentStatus: bindOperation(updateAgentStatusOperation()),
      /** Updates the Config used when scheduling contacts. */
      updateConfig: bindOperation(updateConfigOperation()),
      /** Updates a specific contact. */
      updateContact: bindOperation(updateContactOperation()),
      /** Update an existing ephemeris. */
      updateEphemeris: bindOperation(updateEphemerisOperation()),
      /** Updates a mission profile. */
      updateMissionProfile: bindOperation(updateMissionProfileOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAntennasPages: bindOperationPages(listAntennasOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigsPages: bindOperationPages(listConfigsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContactVersionsPages: bindOperationPages(
        listContactVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContactsPages: bindOperationPages(listContactsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataflowEndpointGroupsPages: bindOperationPages(
        listDataflowEndpointGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEphemeridesPages: bindOperationPages(
        listEphemeridesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroundStationReservationsPages: bindOperationPages(
        listGroundStationReservationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listGroundStationsPages: bindOperationPages(
        listGroundStationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMissionProfilesPages: bindOperationPages(
        listMissionProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSatellitesPages: bindOperationPages(
        listSatellitesOperationDefinition,
      ),
    };
  },
);
