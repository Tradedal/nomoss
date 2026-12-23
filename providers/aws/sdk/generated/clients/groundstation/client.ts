import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  CancelContactRequest,
  CancelContactResponseContent,
  CreateConfigRequest,
  CreateConfigResponseContent,
  CreateDataflowEndpointGroupRequest,
  CreateDataflowEndpointGroupResponseContent,
  CreateDataflowEndpointGroupV2Request,
  CreateDataflowEndpointGroupV2ResponseContent,
  CreateEphemerisRequest,
  CreateEphemerisResponseContent,
  CreateMissionProfileRequest,
  CreateMissionProfileResponseContent,
  DeleteConfigRequest,
  DeleteConfigResponseContent,
  DeleteDataflowEndpointGroupRequest,
  DeleteDataflowEndpointGroupResponseContent,
  DeleteEphemerisRequest,
  DeleteEphemerisResponseContent,
  DeleteMissionProfileRequest,
  DeleteMissionProfileResponseContent,
  DependencyException,
  DescribeContactRequest,
  DescribeContactResponseContent,
  DescribeContactVersionRequest,
  DescribeContactVersionResponseContent,
  DescribeEphemerisRequest,
  DescribeEphemerisResponseContent,
  GetAgentConfigurationRequest,
  GetAgentConfigurationResponseContent,
  GetAgentTaskResponseUrlRequest,
  GetAgentTaskResponseUrlResponseContent,
  GetConfigRequest,
  GetConfigResponseContent,
  GetDataflowEndpointGroupRequest,
  GetDataflowEndpointGroupResponseContent,
  GetMinuteUsageRequest,
  GetMinuteUsageResponseContent,
  GetMissionProfileRequest,
  GetMissionProfileResponseContent,
  GetSatelliteRequest,
  GetSatelliteResponseContent,
  InvalidParameterException,
  ListAntennasRequest,
  ListAntennasResponseContent,
  ListConfigsRequest,
  ListConfigsResponseContent,
  ListContactsRequest,
  ListContactsResponseContent,
  ListContactVersionsRequest,
  ListContactVersionsResponseContent,
  ListDataflowEndpointGroupsRequest,
  ListDataflowEndpointGroupsResponseContent,
  ListEphemeridesRequest,
  ListEphemeridesResponseContent,
  ListGroundStationReservationsRequest,
  ListGroundStationReservationsResponseContent,
  ListGroundStationsRequest,
  ListGroundStationsResponseContent,
  ListMissionProfilesRequest,
  ListMissionProfilesResponseContent,
  ListSatellitesRequest,
  ListSatellitesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  RegisterAgentRequest,
  RegisterAgentResponseContent,
  ReserveContactRequest,
  ReserveContactResponseContent,
  ResourceInUseException,
  ResourceLimitExceededException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  TagResourceRequest,
  UntagResourceRequest,
  UpdateAgentStatusRequest,
  UpdateAgentStatusResponseContent,
  UpdateConfigRequest,
  UpdateConfigResponseContent,
  UpdateContactRequest,
  UpdateContactResponseContent,
  UpdateEphemerisRequest,
  UpdateEphemerisResponseContent,
  UpdateMissionProfileRequest,
  UpdateMissionProfileResponseContent,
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
  schema: DependencyException,
};

const groundStationErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const groundStationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const groundStationErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const groundStationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const groundStationErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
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
      params: CancelContactRequest.mapFields(pick(["contactId"])),
    },
    input: CancelContactRequest,
    output: CancelContactResponseContent,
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
      payload: CreateConfigRequest.mapFields(
        pick(["configData", "name", "tags"]),
      ),
    },
    input: CreateConfigRequest,
    output: CreateConfigResponseContent,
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
      payload: CreateDataflowEndpointGroupRequest.mapFields(
        pick([
          "endpointDetails",
          "contactPrePassDurationSeconds",
          "tags",
          "contactPostPassDurationSeconds",
        ]),
      ),
    },
    input: CreateDataflowEndpointGroupRequest,
    output: CreateDataflowEndpointGroupResponseContent,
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
      payload: CreateDataflowEndpointGroupV2Request.mapFields(
        pick([
          "endpoints",
          "contactPrePassDurationSeconds",
          "contactPostPassDurationSeconds",
          "tags",
        ]),
      ),
    },
    input: CreateDataflowEndpointGroupV2Request,
    output: CreateDataflowEndpointGroupV2ResponseContent,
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
      payload: CreateEphemerisRequest.mapFields(
        pick([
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
    input: CreateEphemerisRequest,
    output: CreateEphemerisResponseContent,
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
      payload: CreateMissionProfileRequest.mapFields(
        pick([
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
    input: CreateMissionProfileRequest,
    output: CreateMissionProfileResponseContent,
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
      params: DeleteConfigRequest.mapFields(pick(["configId", "configType"])),
    },
    input: DeleteConfigRequest,
    output: DeleteConfigResponseContent,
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
      params: DeleteDataflowEndpointGroupRequest.mapFields(
        pick(["dataflowEndpointGroupId"]),
      ),
    },
    input: DeleteDataflowEndpointGroupRequest,
    output: DeleteDataflowEndpointGroupResponseContent,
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
      params: DeleteEphemerisRequest.mapFields(pick(["ephemerisId"])),
    },
    input: DeleteEphemerisRequest,
    output: DeleteEphemerisResponseContent,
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
      params: DeleteMissionProfileRequest.mapFields(pick(["missionProfileId"])),
    },
    input: DeleteMissionProfileRequest,
    output: DeleteMissionProfileResponseContent,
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
      params: DescribeContactRequest.mapFields(pick(["contactId"])),
    },
    input: DescribeContactRequest,
    output: DescribeContactResponseContent,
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
      params: DescribeContactVersionRequest.mapFields(
        pick(["versionId", "contactId"]),
      ),
    },
    input: DescribeContactVersionRequest,
    output: DescribeContactVersionResponseContent,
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
      params: DescribeEphemerisRequest.mapFields(pick(["ephemerisId"])),
    },
    input: DescribeEphemerisRequest,
    output: DescribeEphemerisResponseContent,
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
      params: GetAgentConfigurationRequest.mapFields(pick(["agentId"])),
    },
    input: GetAgentConfigurationRequest,
    output: GetAgentConfigurationResponseContent,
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
      params: GetAgentTaskResponseUrlRequest.mapFields(
        pick(["agentId", "taskId"]),
      ),
    },
    input: GetAgentTaskResponseUrlRequest,
    output: GetAgentTaskResponseUrlResponseContent,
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
      params: GetConfigRequest.mapFields(pick(["configId", "configType"])),
    },
    input: GetConfigRequest,
    output: GetConfigResponseContent,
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
      params: GetDataflowEndpointGroupRequest.mapFields(
        pick(["dataflowEndpointGroupId"]),
      ),
    },
    input: GetDataflowEndpointGroupRequest,
    output: GetDataflowEndpointGroupResponseContent,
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
      payload: GetMinuteUsageRequest.mapFields(pick(["month", "year"])),
    },
    input: GetMinuteUsageRequest,
    output: GetMinuteUsageResponseContent,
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
      params: GetMissionProfileRequest.mapFields(pick(["missionProfileId"])),
    },
    input: GetMissionProfileRequest,
    output: GetMissionProfileResponseContent,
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
      params: GetSatelliteRequest.mapFields(pick(["satelliteId"])),
    },
    input: GetSatelliteRequest,
    output: GetSatelliteResponseContent,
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
      params: ListAntennasRequest.mapFields(pick(["groundStationId"])),
      query: ListAntennasRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListAntennasRequest,
    output: ListAntennasResponseContent,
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
      query: ListConfigsRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListConfigsRequest,
    output: ListConfigsResponseContent,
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
      params: ListContactVersionsRequest.mapFields(pick(["contactId"])),
      query: ListContactVersionsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListContactVersionsRequest,
    output: ListContactVersionsResponseContent,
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
      payload: ListContactsRequest.mapFields(
        pick([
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
    input: ListContactsRequest,
    output: ListContactsResponseContent,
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
      query: ListDataflowEndpointGroupsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDataflowEndpointGroupsRequest,
    output: ListDataflowEndpointGroupsResponseContent,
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
      query: ListEphemeridesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
      payload: ListEphemeridesRequest.mapFields(
        pick([
          "ephemerisType",
          "statusList",
          "satelliteId",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: ListEphemeridesRequest,
    output: ListEphemeridesResponseContent,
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
      params: ListGroundStationReservationsRequest.mapFields(
        pick(["groundStationId"]),
      ),
      query: ListGroundStationReservationsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "reservationTypes",
        ]),
      ),
    },
    input: ListGroundStationReservationsRequest,
    output: ListGroundStationReservationsResponseContent,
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
      query: ListGroundStationsRequest.mapFields(
        pick(["satelliteId", "maxResults", "nextToken"]),
      ),
    },
    input: ListGroundStationsRequest,
    output: ListGroundStationsResponseContent,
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
      query: ListMissionProfilesRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListMissionProfilesRequest,
    output: ListMissionProfilesResponseContent,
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
      query: ListSatellitesRequest.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListSatellitesRequest,
    output: ListSatellitesResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      payload: RegisterAgentRequest.mapFields(
        pick(["agentDetails", "discoveryData", "tags"]),
      ),
    },
    input: RegisterAgentRequest,
    output: RegisterAgentResponseContent,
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
      payload: ReserveContactRequest.mapFields(
        pick([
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
    input: ReserveContactRequest,
    output: ReserveContactResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAgentStatusRequest.mapFields(pick(["agentId"])),
      payload: UpdateAgentStatusRequest.mapFields(
        pick(["componentStatuses", "aggregateStatus", "taskId"]),
      ),
    },
    input: UpdateAgentStatusRequest,
    output: UpdateAgentStatusResponseContent,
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
      params: UpdateConfigRequest.mapFields(pick(["configId", "configType"])),
      payload: UpdateConfigRequest.mapFields(pick(["configData", "name"])),
    },
    input: UpdateConfigRequest,
    output: UpdateConfigResponseContent,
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
      params: UpdateContactRequest.mapFields(pick(["contactId"])),
      payload: UpdateContactRequest.mapFields(
        pick(["trackingOverrides", "clientToken", "satelliteArn"]),
      ),
    },
    input: UpdateContactRequest,
    output: UpdateContactResponseContent,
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
      params: UpdateEphemerisRequest.mapFields(pick(["ephemerisId"])),
      payload: UpdateEphemerisRequest.mapFields(
        pick(["name", "priority", "enabled"]),
      ),
    },
    input: UpdateEphemerisRequest,
    output: UpdateEphemerisResponseContent,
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
      params: UpdateMissionProfileRequest.mapFields(pick(["missionProfileId"])),
      payload: UpdateMissionProfileRequest.mapFields(
        pick([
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
    input: UpdateMissionProfileRequest,
    output: UpdateMissionProfileResponseContent,
    errors: [
      groundStationErrorDependencyException,
      groundStationErrorInvalidParameterException,
      groundStationErrorResourceNotFoundException,
    ],
  }) as const;

/** Cancels or stops a contact with a specified contact ID based on its position in the contact lifecycle. */
export const makeCancelContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(cancelContactOperation()),
  );

/** Creates a Config with the specified configData parameters. */
export const makeCreateConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(createConfigOperation()),
  );

/** Creates a DataflowEndpoint group containing the specified list of DataflowEndpoint objects. */
export const makeCreateDataflowEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      createDataflowEndpointGroupOperation(),
    ),
  );

/** Creates a DataflowEndpoint group containing the specified list of Ground Station Agent based endpoints. */
export const makeCreateDataflowEndpointGroupV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      createDataflowEndpointGroupV2Operation(),
    ),
  );

/** Create an ephemeris with your specified EphemerisData. */
export const makeCreateEphemeris = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(createEphemerisOperation()),
  );

/** Creates a mission profile. */
export const makeCreateMissionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(createMissionProfileOperation()),
  );

/** Deletes a Config. */
export const makeDeleteConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(deleteConfigOperation()),
  );

/** Deletes a dataflow endpoint group. */
export const makeDeleteDataflowEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      deleteDataflowEndpointGroupOperation(),
    ),
  );

/** Delete an ephemeris. */
export const makeDeleteEphemeris = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(deleteEphemerisOperation()),
  );

/** Deletes a mission profile. */
export const makeDeleteMissionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(deleteMissionProfileOperation()),
  );

/** Describes an existing contact. */
export const makeDescribeContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(describeContactOperation()),
  );

/** Describes a specific version of a contact. */
export const makeDescribeContactVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(describeContactVersionOperation()),
  );

/** Retrieve information about an existing ephemeris. */
export const makeDescribeEphemeris = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(describeEphemerisOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeGetAgentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getAgentConfigurationOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeGetAgentTaskResponseUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getAgentTaskResponseUrlOperation()),
  );

/** Returns Config information. */
export const makeGetConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getConfigOperation()),
  );

/** Returns the dataflow endpoint group. */
export const makeGetDataflowEndpointGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      getDataflowEndpointGroupOperation(),
    ),
  );

/** Returns the number of reserved minutes used by account. */
export const makeGetMinuteUsage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getMinuteUsageOperation()),
  );

/** Returns a mission profile. */
export const makeGetMissionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getMissionProfileOperation()),
  );

/** Returns a satellite. */
export const makeGetSatellite = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(getSatelliteOperation()),
  );

/** Returns a list of antennas at a specified ground station. This call returns one page. Use listAntennasPages to read subsequent pages. */
export const makeListAntennas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listAntennasOperation()),
  );

/** Returns a list of Config objects. This call returns one page. Use listConfigsPages to read subsequent pages. */
export const makeListConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listConfigsOperation()),
  );

/** Returns a list of versions for a specified contact. This call returns one page. Use listContactVersionsPages to read subsequent pages. */
export const makeListContactVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listContactVersionsOperation()),
  );

/** Returns a list of contacts. This call returns one page. Use listContactsPages to read subsequent pages. */
export const makeListContacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listContactsOperation()),
  );

/** Returns a list of DataflowEndpoint groups. This call returns one page. Use listDataflowEndpointGroupsPages to read subsequent pages. */
export const makeListDataflowEndpointGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      listDataflowEndpointGroupsOperation(),
    ),
  );

/** List your existing ephemerides. This call returns one page. Use listEphemeridesPages to read subsequent pages. */
export const makeListEphemerides = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listEphemeridesOperation()),
  );

/** Returns a list of reservations for a specified ground station. This call returns one page. Use listGroundStationReservationsPages to read subsequent pages. */
export const makeListGroundStationReservations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(
      listGroundStationReservationsOperation(),
    ),
  );

/** Returns a list of ground stations. This call returns one page. Use listGroundStationsPages to read subsequent pages. */
export const makeListGroundStations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listGroundStationsOperation()),
  );

/** Returns a list of mission profiles. This call returns one page. Use listMissionProfilesPages to read subsequent pages. */
export const makeListMissionProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listMissionProfilesOperation()),
  );

/** Returns a list of satellites. This call returns one page. Use listSatellitesPages to read subsequent pages. */
export const makeListSatellites = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listSatellitesOperation()),
  );

/** Returns a list of tags for a specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(listTagsForResourceOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeRegisterAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(registerAgentOperation()),
  );

/** Reserves a contact using specified parameters. */
export const makeReserveContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(reserveContactOperation()),
  );

/** Assigns a tag to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(tagResourceOperation()),
  );

/** Deassigns a resource tag. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(untagResourceOperation()),
  );

/** For use by AWS Ground Station Agent and shouldn't be called directly. */
export const makeUpdateAgentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateAgentStatusOperation()),
  );

/** Updates the Config used when scheduling contacts. */
export const makeUpdateConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateConfigOperation()),
  );

/** Updates a specific contact. */
export const makeUpdateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateContactOperation()),
  );

/** Update an existing ephemeris. */
export const makeUpdateEphemeris = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateEphemerisOperation()),
  );

/** Updates a mission profile. */
export const makeUpdateMissionProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(groundStationService)(updateMissionProfileOperation()),
  );

/** The makeGroundStationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGroundStationClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(groundStationService);
  const bindOperationPages = aws.bindOperationPages(groundStationService);
  const listAntennasOperationDefinition = listAntennasOperation();
  const listConfigsOperationDefinition = listConfigsOperation();
  const listContactVersionsOperationDefinition = listContactVersionsOperation();
  const listContactsOperationDefinition = listContactsOperation();
  const listDataflowEndpointGroupsOperationDefinition =
    listDataflowEndpointGroupsOperation();
  const listEphemeridesOperationDefinition = listEphemeridesOperation();
  const listGroundStationReservationsOperationDefinition =
    listGroundStationReservationsOperation();
  const listGroundStationsOperationDefinition = listGroundStationsOperation();
  const listMissionProfilesOperationDefinition = listMissionProfilesOperation();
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
    getAgentTaskResponseUrl: bindOperation(getAgentTaskResponseUrlOperation()),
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
    listContactVersions: bindOperation(listContactVersionsOperationDefinition),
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
    listMissionProfiles: bindOperation(listMissionProfilesOperationDefinition),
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
    listSatellitesPages: bindOperationPages(listSatellitesOperationDefinition),
  };
});
