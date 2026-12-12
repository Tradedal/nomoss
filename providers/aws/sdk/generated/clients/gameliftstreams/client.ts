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
  AccessDeniedException as Schemas_AccessDeniedException,
  AddStreamGroupLocationsInput as Schemas_AddStreamGroupLocationsInput,
  AddStreamGroupLocationsResponseContent as Schemas_AddStreamGroupLocationsResponseContent,
  AssociateApplicationsInput as Schemas_AssociateApplicationsInput,
  AssociateApplicationsResponseContent as Schemas_AssociateApplicationsResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateApplicationInput as Schemas_CreateApplicationInput,
  CreateApplicationResponseContent as Schemas_CreateApplicationResponseContent,
  CreateStreamGroupInput as Schemas_CreateStreamGroupInput,
  CreateStreamGroupResponseContent as Schemas_CreateStreamGroupResponseContent,
  CreateStreamSessionAdminShellInput as Schemas_CreateStreamSessionAdminShellInput,
  CreateStreamSessionAdminShellResponseContent as Schemas_CreateStreamSessionAdminShellResponseContent,
  CreateStreamSessionConnectionInput as Schemas_CreateStreamSessionConnectionInput,
  CreateStreamSessionConnectionResponseContent as Schemas_CreateStreamSessionConnectionResponseContent,
  CreateStreamUrlInput as Schemas_CreateStreamUrlInput,
  CreateStreamUrlResponseContent as Schemas_CreateStreamUrlResponseContent,
  DeleteApplicationInput as Schemas_DeleteApplicationInput,
  DeleteStreamGroupInput as Schemas_DeleteStreamGroupInput,
  DisassociateApplicationsInput as Schemas_DisassociateApplicationsInput,
  DisassociateApplicationsResponseContent as Schemas_DisassociateApplicationsResponseContent,
  ExportStreamSessionFilesInput as Schemas_ExportStreamSessionFilesInput,
  GetApplicationInput as Schemas_GetApplicationInput,
  GetApplicationResponseContent as Schemas_GetApplicationResponseContent,
  GetStreamGroupInput as Schemas_GetStreamGroupInput,
  GetStreamGroupResponseContent as Schemas_GetStreamGroupResponseContent,
  GetStreamSessionInput as Schemas_GetStreamSessionInput,
  GetStreamSessionResponseContent as Schemas_GetStreamSessionResponseContent,
  GetStreamUrlInput as Schemas_GetStreamUrlInput,
  GetStreamUrlResponseContent as Schemas_GetStreamUrlResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListApplicationShaderCachesInput as Schemas_ListApplicationShaderCachesInput,
  ListApplicationShaderCachesResponseContent as Schemas_ListApplicationShaderCachesResponseContent,
  ListApplicationsInput as Schemas_ListApplicationsInput,
  ListApplicationsResponseContent as Schemas_ListApplicationsResponseContent,
  ListStreamGroupsInput as Schemas_ListStreamGroupsInput,
  ListStreamGroupsResponseContent as Schemas_ListStreamGroupsResponseContent,
  ListStreamSessionsByAccountInput as Schemas_ListStreamSessionsByAccountInput,
  ListStreamSessionsByAccountResponseContent as Schemas_ListStreamSessionsByAccountResponseContent,
  ListStreamSessionsInput as Schemas_ListStreamSessionsInput,
  ListStreamSessionsResponseContent as Schemas_ListStreamSessionsResponseContent,
  ListStreamUrlsInput as Schemas_ListStreamUrlsInput,
  ListStreamUrlsResponseContent as Schemas_ListStreamUrlsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  RemoveStreamGroupLocationsInput as Schemas_RemoveStreamGroupLocationsInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeStreamUrlInput as Schemas_RevokeStreamUrlInput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartStreamSessionInput as Schemas_StartStreamSessionInput,
  StartStreamSessionResponseContent as Schemas_StartStreamSessionResponseContent,
  StreamSessionAccessNotReadyException as Schemas_StreamSessionAccessNotReadyException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TerminateStreamSessionInput as Schemas_TerminateStreamSessionInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateApplicationInput as Schemas_UpdateApplicationInput,
  UpdateApplicationResponseContent as Schemas_UpdateApplicationResponseContent,
  UpdateStreamGroupInput as Schemas_UpdateStreamGroupInput,
  UpdateStreamGroupResponseContent as Schemas_UpdateStreamGroupResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const gameLiftStreamsService: AwsServiceDefinition = {
  service: "com.amazonaws.gameliftstreams#GameLiftStreams",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "gameliftstreams",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gameliftstreams.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://gameliftstreams.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gameliftstreams.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gameliftstreams.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gameliftstreams.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gameliftstreams.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://gameliftstreams-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://gameliftstreams-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://gameliftstreams-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://gameliftstreams-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://gameliftstreams-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://gameliftstreams-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
    fipsDualStack: [],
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

const gameLiftStreamsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const gameLiftStreamsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const gameLiftStreamsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const gameLiftStreamsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const gameLiftStreamsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const gameLiftStreamsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const gameLiftStreamsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const gameLiftStreamsErrorStreamSessionAccessNotReadyException = {
  name: "StreamSessionAccessNotReadyException",
  retryable: {},
  schema: Schemas_StreamSessionAccessNotReadyException,
};

const addStreamGroupLocationsOperation = () =>
  ({
    name: "AddStreamGroupLocations",
    method: "POST",
    path: "/streamgroups/:Identifier/locations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddStreamGroupLocationsInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_AddStreamGroupLocationsInput.mapFields(
        FxStruct_pick(["LocationConfigurations"]),
      ),
    },
    input: Schemas_AddStreamGroupLocationsInput,
    output: Schemas_AddStreamGroupLocationsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorServiceQuotaExceededException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const associateApplicationsOperation = () =>
  ({
    name: "AssociateApplications",
    method: "POST",
    path: "/streamgroups/:Identifier/associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateApplicationsInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_AssociateApplicationsInput.mapFields(
        FxStruct_pick(["ApplicationIdentifiers"]),
      ),
    },
    input: Schemas_AssociateApplicationsInput,
    output: Schemas_AssociateApplicationsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorServiceQuotaExceededException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/applications",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateApplicationInput.mapFields(
        FxStruct_pick([
          "ApplicationLogPaths",
          "ApplicationSourceUri",
          "ApplicationLogOutputUri",
          "Description",
          "RuntimeEnvironment",
          "ClientToken",
          "ExecutablePath",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateApplicationInput,
    output: Schemas_CreateApplicationResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorServiceQuotaExceededException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const createStreamGroupOperation = () =>
  ({
    name: "CreateStreamGroup",
    method: "POST",
    path: "/streamgroups",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateStreamGroupInput.mapFields(
        FxStruct_pick([
          "Description",
          "StreamClass",
          "LocationConfigurations",
          "ClientToken",
          "DefaultApplicationIdentifier",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateStreamGroupInput,
    output: Schemas_CreateStreamGroupResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorServiceQuotaExceededException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const createStreamSessionAdminShellOperation = () =>
  ({
    name: "CreateStreamSessionAdminShell",
    method: "POST",
    path: "/streamgroups/:Identifier/streamsessions/:StreamSessionIdentifier/access",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateStreamSessionAdminShellInput.mapFields(
        FxStruct_pick(["Identifier", "StreamSessionIdentifier"]),
      ),
    },
    input: Schemas_CreateStreamSessionAdminShellInput,
    output: Schemas_CreateStreamSessionAdminShellResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorStreamSessionAccessNotReadyException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const createStreamSessionConnectionOperation = () =>
  ({
    name: "CreateStreamSessionConnection",
    method: "POST",
    path: "/streamgroups/:Identifier/streamsessions/:StreamSessionIdentifier/connections",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateStreamSessionConnectionInput.mapFields(
        FxStruct_pick(["Identifier", "StreamSessionIdentifier"]),
      ),
      payload: Schemas_CreateStreamSessionConnectionInput.mapFields(
        FxStruct_pick(["SignalRequest", "ClientToken"]),
      ),
    },
    input: Schemas_CreateStreamSessionConnectionInput,
    output: Schemas_CreateStreamSessionConnectionResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const createStreamUrlOperation = () =>
  ({
    name: "CreateStreamUrl",
    method: "POST",
    path: "/streamgroups/:Identifier/streamurls",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateStreamUrlInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_CreateStreamUrlInput.mapFields(
        FxStruct_pick([
          "UrlExpiresAfterMinutes",
          "Description",
          "Locations",
          "ApplicationIdentifier",
          "RoleArn",
          "AdditionalEnvironmentVariables",
          "UsageLimit",
          "AdditionalLaunchArgs",
          "SessionLengthSeconds",
          "DisplayConfiguration",
          "Protocol",
          "ClientToken",
        ]),
      ),
    },
    input: Schemas_CreateStreamUrlInput,
    output: Schemas_CreateStreamUrlResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorServiceQuotaExceededException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "DELETE",
    path: "/applications/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteApplicationInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteApplicationInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const deleteStreamGroupOperation = () =>
  ({
    name: "DeleteStreamGroup",
    method: "DELETE",
    path: "/streamgroups/:Identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteStreamGroupInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_DeleteStreamGroupInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const disassociateApplicationsOperation = () =>
  ({
    name: "DisassociateApplications",
    method: "POST",
    path: "/streamgroups/:Identifier/disassociations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateApplicationsInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_DisassociateApplicationsInput.mapFields(
        FxStruct_pick(["ApplicationIdentifiers"]),
      ),
    },
    input: Schemas_DisassociateApplicationsInput,
    output: Schemas_DisassociateApplicationsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const exportStreamSessionFilesOperation = () =>
  ({
    name: "ExportStreamSessionFiles",
    method: "PUT",
    path: "/streamgroups/:Identifier/streamsessions/:StreamSessionIdentifier/exportfiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ExportStreamSessionFilesInput.mapFields(
        FxStruct_pick(["Identifier", "StreamSessionIdentifier"]),
      ),
      payload: Schemas_ExportStreamSessionFilesInput.mapFields(
        FxStruct_pick(["OutputUri"]),
      ),
    },
    input: Schemas_ExportStreamSessionFilesInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "GET",
    path: "/applications/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetApplicationInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetApplicationInput,
    output: Schemas_GetApplicationResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const getStreamGroupOperation = () =>
  ({
    name: "GetStreamGroup",
    method: "GET",
    path: "/streamgroups/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStreamGroupInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_GetStreamGroupInput,
    output: Schemas_GetStreamGroupResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const getStreamSessionOperation = () =>
  ({
    name: "GetStreamSession",
    method: "GET",
    path: "/streamgroups/:Identifier/streamsessions/:StreamSessionIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStreamSessionInput.mapFields(
        FxStruct_pick(["Identifier", "StreamSessionIdentifier"]),
      ),
    },
    input: Schemas_GetStreamSessionInput,
    output: Schemas_GetStreamSessionResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const getStreamUrlOperation = () =>
  ({
    name: "GetStreamUrl",
    method: "GET",
    path: "/streamgroups/:Identifier/streamurls/:StreamUrlIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStreamUrlInput.mapFields(
        FxStruct_pick(["Identifier", "StreamUrlIdentifier"]),
      ),
    },
    input: Schemas_GetStreamUrlInput,
    output: Schemas_GetStreamUrlResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const listApplicationShaderCachesOperation = () =>
  ({
    name: "ListApplicationShaderCaches",
    method: "GET",
    path: "/applications/:Identifier/shadercaches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListApplicationShaderCachesInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
    },
    input: Schemas_ListApplicationShaderCachesInput,
    output: Schemas_ListApplicationShaderCachesResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "GET",
    path: "/applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListApplicationsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListApplicationsInput,
    output: Schemas_ListApplicationsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const listStreamGroupsOperation = () =>
  ({
    name: "ListStreamGroups",
    method: "GET",
    path: "/streamgroups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListStreamGroupsInput.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ),
    },
    input: Schemas_ListStreamGroupsInput,
    output: Schemas_ListStreamGroupsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const listStreamSessionsOperation = () =>
  ({
    name: "ListStreamSessions",
    method: "GET",
    path: "/streamgroups/:Identifier/streamsessions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListStreamSessionsInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_ListStreamSessionsInput.mapFields(
        FxStruct_pick([
          "Status",
          "ExportFilesStatus",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListStreamSessionsInput,
    output: Schemas_ListStreamSessionsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const listStreamSessionsByAccountOperation = () =>
  ({
    name: "ListStreamSessionsByAccount",
    method: "GET",
    path: "/streamsessions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListStreamSessionsByAccountInput.mapFields(
        FxStruct_pick([
          "Status",
          "ExportFilesStatus",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListStreamSessionsByAccountInput,
    output: Schemas_ListStreamSessionsByAccountResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const listStreamUrlsOperation = () =>
  ({
    name: "ListStreamUrls",
    method: "GET",
    path: "/streamurls",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListStreamUrlsInput.mapFields(
        FxStruct_pick([
          "Status",
          "StreamGroupIdentifier",
          "NextToken",
          "MaxResults",
        ]),
      ),
    },
    input: Schemas_ListStreamUrlsInput,
    output: Schemas_ListStreamUrlsResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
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
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const removeStreamGroupLocationsOperation = () =>
  ({
    name: "RemoveStreamGroupLocations",
    method: "DELETE",
    path: "/streamgroups/:Identifier/locations",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveStreamGroupLocationsInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      query: Schemas_RemoveStreamGroupLocationsInput.mapFields(
        FxStruct_pick(["Locations"]),
      ).pipe(
        FxSchema_encodeKeys({
          Locations: "locations",
        }),
      ),
    },
    input: Schemas_RemoveStreamGroupLocationsInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const revokeStreamUrlOperation = () =>
  ({
    name: "RevokeStreamUrl",
    method: "POST",
    path: "/streamgroups/:Identifier/streamurls/:StreamUrlIdentifier/revoke",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RevokeStreamUrlInput.mapFields(
        FxStruct_pick(["Identifier", "StreamUrlIdentifier"]),
      ),
      payload: Schemas_RevokeStreamUrlInput.mapFields(
        FxStruct_pick(["RevocationMode"]),
      ),
    },
    input: Schemas_RevokeStreamUrlInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const startStreamSessionOperation = () =>
  ({
    name: "StartStreamSession",
    method: "POST",
    path: "/streamgroups/:Identifier/streamsessions",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartStreamSessionInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_StartStreamSessionInput.mapFields(
        FxStruct_pick([
          "Description",
          "Locations",
          "ApplicationIdentifier",
          "RoleArn",
          "ConnectionTimeoutSeconds",
          "AdditionalEnvironmentVariables",
          "AdditionalLaunchArgs",
          "UserId",
          "SessionLengthSeconds",
          "PerformanceStatsConfiguration",
          "DisplayConfiguration",
          "SignalRequest",
          "ClientToken",
          "Protocol",
        ]),
      ),
    },
    input: Schemas_StartStreamSessionInput,
    output: Schemas_StartStreamSessionResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["Tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const terminateStreamSessionOperation = () =>
  ({
    name: "TerminateStreamSession",
    method: "DELETE",
    path: "/streamgroups/:Identifier/streamsessions/:StreamSessionIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TerminateStreamSessionInput.mapFields(
        FxStruct_pick(["Identifier", "StreamSessionIdentifier"]),
      ),
    },
    input: Schemas_TerminateStreamSessionInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:ResourceArn",
    rest: {
      status: 200,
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
    output: HttpApiSchema_Empty(200),
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "PATCH",
    path: "/applications/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateApplicationInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateApplicationInput.mapFields(
        FxStruct_pick([
          "ApplicationLogPaths",
          "ApplicationLogOutputUri",
          "Description",
        ]),
      ),
    },
    input: Schemas_UpdateApplicationInput,
    output: Schemas_UpdateApplicationResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

const updateStreamGroupOperation = () =>
  ({
    name: "UpdateStreamGroup",
    method: "PATCH",
    path: "/streamgroups/:Identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateStreamGroupInput.mapFields(
        FxStruct_pick(["Identifier"]),
      ),
      payload: Schemas_UpdateStreamGroupInput.mapFields(
        FxStruct_pick([
          "Description",
          "LocationConfigurations",
          "DefaultApplicationIdentifier",
        ]),
      ),
    },
    input: Schemas_UpdateStreamGroupInput,
    output: Schemas_UpdateStreamGroupResponseContent,
    errors: [
      gameLiftStreamsErrorAccessDeniedException,
      gameLiftStreamsErrorConflictException,
      gameLiftStreamsErrorInternalServerException,
      gameLiftStreamsErrorResourceNotFoundException,
      gameLiftStreamsErrorServiceQuotaExceededException,
      gameLiftStreamsErrorThrottlingException,
      gameLiftStreamsErrorValidationException,
    ],
  }) as const;

/** Add locations that can host stream sessions. To add a location, the stream group must be in ACTIVE status. You configure locations and their corresponding capacity for each stream group. Creating a stream group in a location that's nearest to your end users can help minimize latency and improve quality. */
export const makeAddStreamGroupLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      addStreamGroupLocationsOperation(),
    ),
  );

/** When you associate, or link, an application with a stream group, then Amazon GameLift Streams can launch the application using the stream group's allocated compute resources. The stream group must be in ACTIVE status. You can reverse this action by using DisassociateApplications. */
export const makeAssociateApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(associateApplicationsOperation()),
  );

/** Creates an application resource in Amazon GameLift Streams, which specifies the application content you want to stream, such as a game build or other software, and configures the settings to run it. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(createApplicationOperation()),
  );

/** Stream groups manage how Amazon GameLift Streams allocates resources and handles concurrent streams, allowing you to effectively manage capacity and costs. Within a stream group, you specify an application to stream, streaming locations and their capacity, and the stream class you want to use when streaming applications to your end-users. A stream class defines the hardware configuration of the compute resources that Amazon GameLift Streams will use when streaming, such as the CPU, GPU, and memory. */
export const makeCreateStreamGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(createStreamGroupOperation()),
  );

/** Creates an administrative terminal session with full access to the live runtime environment of the Amazon GameLift Streams stream session. Use the returned credentials (SessionId, StreamUrl and TokenValue) with the Amazon Web Services Systems Manager Session Manager plugin for the CLI to access the terminal session. */
export const makeCreateStreamSessionAdminShell = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      createStreamSessionAdminShellOperation(),
    ),
  );

/** Enables clients to reconnect to a stream session while preserving all session state and data in the disconnected session. This reconnection process can be initiated when a stream session is in either PENDING_CLIENT_RECONNECTION or ACTIVE status. The process works as follows: */
export const makeCreateStreamSessionConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      createStreamSessionConnectionOperation(),
    ),
  );

/** Creates a stream URL that grants temporary access to a stream session in a web browser without requiring an Amazon Web Services account or client integration. */
export const makeCreateStreamUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(createStreamUrlOperation()),
  );

/** Permanently deletes an Amazon GameLift Streams application resource. This also deletes the application content files stored with Amazon GameLift Streams. However, this does not delete the original files that you uploaded to your Amazon S3 bucket; you can delete these any time after Amazon GameLift Streams creates an application, which is the only time Amazon GameLift Streams accesses your Amazon S3 bucket. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(deleteApplicationOperation()),
  );

/** Permanently deletes all compute resources and information related to a stream group. To delete a stream group, specify the unique stream group identifier. During the deletion process, the stream group's status is DELETING. This operation stops streams in progress and prevents new streams from starting. As a best practice, before deleting the stream group, call ListStreamSessions to check for streams in progress and take action to stop them. When you delete a stream group, any application associations referring to that stream group are automatically removed. Success means AWS accepted the request. */
export const makeDeleteStreamGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(deleteStreamGroupOperation()),
  );

/** When you disassociate, or unlink, an application from a stream group, you can no longer stream this application by using that stream group's allocated compute resources. Any streams in process will continue until they terminate, which helps avoid interrupting an end-user's stream. Amazon GameLift Streams will not initiate new streams in the stream group using the disassociated application. The disassociate action does not affect the stream capacity of a stream group. To disassociate an application, the stream group must be in ACTIVE status. */
export const makeDisassociateApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      disassociateApplicationsOperation(),
    ),
  );

/** Export the files that your application modifies or generates in a stream session, which can help you debug or verify your application. When your application runs, it generates output files such as logs, diagnostic information, crash dumps, save files, user data, screenshots, and so on. The files can be defined by the engine or frameworks that your application uses, or information that you've programmed your application to output. Success means AWS accepted the request. */
export const makeExportStreamSessionFiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      exportStreamSessionFilesOperation(),
    ),
  );

/** Retrieves properties for an Amazon GameLift Streams application resource. Specify the ID of the application that you want to retrieve. If the operation is successful, it returns properties for the requested application. */
export const makeGetApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(getApplicationOperation()),
  );

/** Retrieves properties for a Amazon GameLift Streams stream group resource. Specify the ID of the stream group that you want to retrieve. If the operation is successful, it returns properties for the requested stream group. */
export const makeGetStreamGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(getStreamGroupOperation()),
  );

/** Retrieves properties for a Amazon GameLift Streams stream session resource. Specify the Amazon Resource Name (ARN) of the stream session that you want to retrieve and its stream group ARN. If the operation is successful, it returns properties for the requested resource. */
export const makeGetStreamSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(getStreamSessionOperation()),
  );

/** Retrieves properties for a stream URL, including its current status, usage, and the stream sessions started through it. */
export const makeGetStreamUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(getStreamUrlOperation()),
  );

/** Lists the shader caches associated with an Amazon GameLift Streams application. Each shader cache entry includes its status, associated stream groups, and size in bytes. */
export const makeListApplicationShaderCaches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      listApplicationShaderCachesOperation(),
    ),
  );

/** Retrieves a list of all Amazon GameLift Streams applications that are associated with the Amazon Web Services account in use. This operation returns applications in all statuses, in no particular order. You can paginate the results as needed. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(listApplicationsOperation()),
  );

/** Retrieves a list of all Amazon GameLift Streams stream groups that are associated with the Amazon Web Services account in use. This operation returns stream groups in all statuses, in no particular order. You can paginate the results as needed. This call returns one page. Use listStreamGroupsPages to read subsequent pages. */
export const makeListStreamGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(listStreamGroupsOperation()),
  );

/** Retrieves a list of Amazon GameLift Streams stream sessions that a stream group is hosting. This call returns one page. Use listStreamSessionsPages to read subsequent pages. */
export const makeListStreamSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(listStreamSessionsOperation()),
  );

/** Retrieves a list of Amazon GameLift Streams stream sessions that this user account has access to. This call returns one page. Use listStreamSessionsByAccountPages to read subsequent pages. */
export const makeListStreamSessionsByAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      listStreamSessionsByAccountOperation(),
    ),
  );

/** Retrieves a list of the stream URLs in the current Amazon Web Services Region for your Amazon Web Services account. You can filter the results by status or by stream group. Use the pagination parameters to retrieve results as a set of sequential pages. If you delete the stream group or application that backs a stream URL, this operation updates that stream URL's status to REVOKED. This call returns one page. Use listStreamUrlsPages to read subsequent pages. */
export const makeListStreamUrls = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(listStreamUrlsOperation()),
  );

/** Retrieves all tags assigned to a Amazon GameLift Streams resource. To list tags for a resource, specify the ARN value for the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(listTagsForResourceOperation()),
  );

/** Removes a set of remote locations from this stream group. To remove a location, the stream group must be in ACTIVE status. When you remove a location, Amazon GameLift Streams releases allocated compute resources in that location. Stream sessions can no longer start from removed locations in a stream group. Amazon GameLift Streams also deletes the content files of all associated applications that were in Amazon GameLift Streams's internal Amazon S3 bucket at this location. Success means AWS accepted the request. */
export const makeRemoveStreamGroupLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      removeStreamGroupLocationsOperation(),
    ),
  );

/** Revokes a stream URL so that it can no longer start new stream sessions. By default, stream sessions that are already running continue until they end on their own. To also end running sessions, set RevocationMode to REVOKE_AND_TERMINATE_SESSIONS. Success means AWS accepted the request. */
export const makeRevokeStreamUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(revokeStreamUrlOperation()),
  );

/** This action initiates a new stream session and outputs connection information that clients can use to access the stream. A stream session refers to an instance of a stream that Amazon GameLift Streams transmits from the server to the end-user. A stream session runs on a compute resource that a stream group has allocated. The start stream session process works as follows: */
export const makeStartStreamSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(startStreamSessionOperation()),
  );

/** Assigns one or more tags to a Amazon GameLift Streams resource. Use tags to organize Amazon Web Services resources for a range of purposes. You can assign tags to the following Amazon GameLift Streams resource types: Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(tagResourceOperation()),
  );

/** Permanently terminates an active stream session. When called, the stream session status changes to TERMINATING. You can terminate a stream session in any status except ACTIVATING. If the stream session is in ACTIVATING status, an exception is thrown. Success means AWS accepted the request. */
export const makeTerminateStreamSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(
      terminateStreamSessionOperation(),
    ),
  );

/** Removes one or more tags from a Amazon GameLift Streams resource. To remove tags, specify the Amazon GameLift Streams resource and a list of one or more tags to remove. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(untagResourceOperation()),
  );

/** Updates the mutable configuration settings for a Amazon GameLift Streams application resource. You can change the Description, ApplicationLogOutputUri, and ApplicationLogPaths. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(updateApplicationOperation()),
  );

/** Updates the configuration settings for an Amazon GameLift Streams stream group resource. To update a stream group, it must be in ACTIVE status. You can change the description, the set of locations, and the requested capacity of a stream group per location. If you want to change the stream class, create a new stream group. */
export const makeUpdateStreamGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(gameLiftStreamsService)(updateStreamGroupOperation()),
  );

/** The makeGameLiftStreamsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeGameLiftStreamsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(gameLiftStreamsService);
    const bindOperationPages = aws.bindOperationPages(gameLiftStreamsService);
    const listApplicationsOperationDefinition = listApplicationsOperation();
    const listStreamGroupsOperationDefinition = listStreamGroupsOperation();
    const listStreamSessionsOperationDefinition = listStreamSessionsOperation();
    const listStreamSessionsByAccountOperationDefinition =
      listStreamSessionsByAccountOperation();
    const listStreamUrlsOperationDefinition = listStreamUrlsOperation();
    return {
      /** Add locations that can host stream sessions. To add a location, the stream group must be in ACTIVE status. You configure locations and their corresponding capacity for each stream group. Creating a stream group in a location that's nearest to your end users can help minimize latency and improve quality. */
      addStreamGroupLocations: bindOperation(
        addStreamGroupLocationsOperation(),
      ),
      /** When you associate, or link, an application with a stream group, then Amazon GameLift Streams can launch the application using the stream group's allocated compute resources. The stream group must be in ACTIVE status. You can reverse this action by using DisassociateApplications. */
      associateApplications: bindOperation(associateApplicationsOperation()),
      /** Creates an application resource in Amazon GameLift Streams, which specifies the application content you want to stream, such as a game build or other software, and configures the settings to run it. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Stream groups manage how Amazon GameLift Streams allocates resources and handles concurrent streams, allowing you to effectively manage capacity and costs. Within a stream group, you specify an application to stream, streaming locations and their capacity, and the stream class you want to use when streaming applications to your end-users. A stream class defines the hardware configuration of the compute resources that Amazon GameLift Streams will use when streaming, such as the CPU, GPU, and memory. */
      createStreamGroup: bindOperation(createStreamGroupOperation()),
      /** Creates an administrative terminal session with full access to the live runtime environment of the Amazon GameLift Streams stream session. Use the returned credentials (SessionId, StreamUrl and TokenValue) with the Amazon Web Services Systems Manager Session Manager plugin for the CLI to access the terminal session. */
      createStreamSessionAdminShell: bindOperation(
        createStreamSessionAdminShellOperation(),
      ),
      /** Enables clients to reconnect to a stream session while preserving all session state and data in the disconnected session. This reconnection process can be initiated when a stream session is in either PENDING_CLIENT_RECONNECTION or ACTIVE status. The process works as follows: */
      createStreamSessionConnection: bindOperation(
        createStreamSessionConnectionOperation(),
      ),
      /** Creates a stream URL that grants temporary access to a stream session in a web browser without requiring an Amazon Web Services account or client integration. */
      createStreamUrl: bindOperation(createStreamUrlOperation()),
      /** Permanently deletes an Amazon GameLift Streams application resource. This also deletes the application content files stored with Amazon GameLift Streams. However, this does not delete the original files that you uploaded to your Amazon S3 bucket; you can delete these any time after Amazon GameLift Streams creates an application, which is the only time Amazon GameLift Streams accesses your Amazon S3 bucket. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Permanently deletes all compute resources and information related to a stream group. To delete a stream group, specify the unique stream group identifier. During the deletion process, the stream group's status is DELETING. This operation stops streams in progress and prevents new streams from starting. As a best practice, before deleting the stream group, call ListStreamSessions to check for streams in progress and take action to stop them. When you delete a stream group, any application associations referring to that stream group are automatically removed. Success means AWS accepted the request. */
      deleteStreamGroup: bindOperation(deleteStreamGroupOperation()),
      /** When you disassociate, or unlink, an application from a stream group, you can no longer stream this application by using that stream group's allocated compute resources. Any streams in process will continue until they terminate, which helps avoid interrupting an end-user's stream. Amazon GameLift Streams will not initiate new streams in the stream group using the disassociated application. The disassociate action does not affect the stream capacity of a stream group. To disassociate an application, the stream group must be in ACTIVE status. */
      disassociateApplications: bindOperation(
        disassociateApplicationsOperation(),
      ),
      /** Export the files that your application modifies or generates in a stream session, which can help you debug or verify your application. When your application runs, it generates output files such as logs, diagnostic information, crash dumps, save files, user data, screenshots, and so on. The files can be defined by the engine or frameworks that your application uses, or information that you've programmed your application to output. Success means AWS accepted the request. */
      exportStreamSessionFiles: bindOperation(
        exportStreamSessionFilesOperation(),
      ),
      /** Retrieves properties for an Amazon GameLift Streams application resource. Specify the ID of the application that you want to retrieve. If the operation is successful, it returns properties for the requested application. */
      getApplication: bindOperation(getApplicationOperation()),
      /** Retrieves properties for a Amazon GameLift Streams stream group resource. Specify the ID of the stream group that you want to retrieve. If the operation is successful, it returns properties for the requested stream group. */
      getStreamGroup: bindOperation(getStreamGroupOperation()),
      /** Retrieves properties for a Amazon GameLift Streams stream session resource. Specify the Amazon Resource Name (ARN) of the stream session that you want to retrieve and its stream group ARN. If the operation is successful, it returns properties for the requested resource. */
      getStreamSession: bindOperation(getStreamSessionOperation()),
      /** Retrieves properties for a stream URL, including its current status, usage, and the stream sessions started through it. */
      getStreamUrl: bindOperation(getStreamUrlOperation()),
      /** Lists the shader caches associated with an Amazon GameLift Streams application. Each shader cache entry includes its status, associated stream groups, and size in bytes. */
      listApplicationShaderCaches: bindOperation(
        listApplicationShaderCachesOperation(),
      ),
      /** Retrieves a list of all Amazon GameLift Streams applications that are associated with the Amazon Web Services account in use. This operation returns applications in all statuses, in no particular order. You can paginate the results as needed. This call returns one page. Use listApplicationsPages to read subsequent pages. */
      listApplications: bindOperation(listApplicationsOperationDefinition),
      /** Retrieves a list of all Amazon GameLift Streams stream groups that are associated with the Amazon Web Services account in use. This operation returns stream groups in all statuses, in no particular order. You can paginate the results as needed. This call returns one page. Use listStreamGroupsPages to read subsequent pages. */
      listStreamGroups: bindOperation(listStreamGroupsOperationDefinition),
      /** Retrieves a list of Amazon GameLift Streams stream sessions that a stream group is hosting. This call returns one page. Use listStreamSessionsPages to read subsequent pages. */
      listStreamSessions: bindOperation(listStreamSessionsOperationDefinition),
      /** Retrieves a list of Amazon GameLift Streams stream sessions that this user account has access to. This call returns one page. Use listStreamSessionsByAccountPages to read subsequent pages. */
      listStreamSessionsByAccount: bindOperation(
        listStreamSessionsByAccountOperationDefinition,
      ),
      /** Retrieves a list of the stream URLs in the current Amazon Web Services Region for your Amazon Web Services account. You can filter the results by status or by stream group. Use the pagination parameters to retrieve results as a set of sequential pages. If you delete the stream group or application that backs a stream URL, this operation updates that stream URL's status to REVOKED. This call returns one page. Use listStreamUrlsPages to read subsequent pages. */
      listStreamUrls: bindOperation(listStreamUrlsOperationDefinition),
      /** Retrieves all tags assigned to a Amazon GameLift Streams resource. To list tags for a resource, specify the ARN value for the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Removes a set of remote locations from this stream group. To remove a location, the stream group must be in ACTIVE status. When you remove a location, Amazon GameLift Streams releases allocated compute resources in that location. Stream sessions can no longer start from removed locations in a stream group. Amazon GameLift Streams also deletes the content files of all associated applications that were in Amazon GameLift Streams's internal Amazon S3 bucket at this location. Success means AWS accepted the request. */
      removeStreamGroupLocations: bindOperation(
        removeStreamGroupLocationsOperation(),
      ),
      /** Revokes a stream URL so that it can no longer start new stream sessions. By default, stream sessions that are already running continue until they end on their own. To also end running sessions, set RevocationMode to REVOKE_AND_TERMINATE_SESSIONS. Success means AWS accepted the request. */
      revokeStreamUrl: bindOperation(revokeStreamUrlOperation()),
      /** This action initiates a new stream session and outputs connection information that clients can use to access the stream. A stream session refers to an instance of a stream that Amazon GameLift Streams transmits from the server to the end-user. A stream session runs on a compute resource that a stream group has allocated. The start stream session process works as follows: */
      startStreamSession: bindOperation(startStreamSessionOperation()),
      /** Assigns one or more tags to a Amazon GameLift Streams resource. Use tags to organize Amazon Web Services resources for a range of purposes. You can assign tags to the following Amazon GameLift Streams resource types: Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Permanently terminates an active stream session. When called, the stream session status changes to TERMINATING. You can terminate a stream session in any status except ACTIVATING. If the stream session is in ACTIVATING status, an exception is thrown. Success means AWS accepted the request. */
      terminateStreamSession: bindOperation(terminateStreamSessionOperation()),
      /** Removes one or more tags from a Amazon GameLift Streams resource. To remove tags, specify the Amazon GameLift Streams resource and a list of one or more tags to remove. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the mutable configuration settings for a Amazon GameLift Streams application resource. You can change the Description, ApplicationLogOutputUri, and ApplicationLogPaths. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Updates the configuration settings for an Amazon GameLift Streams stream group resource. To update a stream group, it must be in ACTIVE status. You can change the description, the set of locations, and the requested capacity of a stream group per location. If you want to change the stream class, create a new stream group. */
      updateStreamGroup: bindOperation(updateStreamGroupOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listApplicationsPages: bindOperationPages(
        listApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamGroupsPages: bindOperationPages(
        listStreamGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamSessionsPages: bindOperationPages(
        listStreamSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamSessionsByAccountPages: bindOperationPages(
        listStreamSessionsByAccountOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStreamUrlsPages: bindOperationPages(
        listStreamUrlsOperationDefinition,
      ),
    };
  },
);
