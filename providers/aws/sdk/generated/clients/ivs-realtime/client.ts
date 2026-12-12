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
  ConflictException as Schemas_ConflictException,
  CreateEncoderConfigurationRequest as Schemas_CreateEncoderConfigurationRequest,
  CreateEncoderConfigurationResponseContent as Schemas_CreateEncoderConfigurationResponseContent,
  CreateIngestConfigurationRequest as Schemas_CreateIngestConfigurationRequest,
  CreateIngestConfigurationResponseContent as Schemas_CreateIngestConfigurationResponseContent,
  CreateParticipantTokenRequest as Schemas_CreateParticipantTokenRequest,
  CreateParticipantTokenResponseContent as Schemas_CreateParticipantTokenResponseContent,
  CreateStageRequest as Schemas_CreateStageRequest,
  CreateStageResponseContent as Schemas_CreateStageResponseContent,
  CreateStorageConfigurationRequest as Schemas_CreateStorageConfigurationRequest,
  CreateStorageConfigurationResponseContent as Schemas_CreateStorageConfigurationResponseContent,
  DeleteEncoderConfigurationRequest as Schemas_DeleteEncoderConfigurationRequest,
  DeleteIngestConfigurationRequest as Schemas_DeleteIngestConfigurationRequest,
  DeletePublicKeyRequest as Schemas_DeletePublicKeyRequest,
  DeleteStageRequest as Schemas_DeleteStageRequest,
  DeleteStorageConfigurationRequest as Schemas_DeleteStorageConfigurationRequest,
  DisconnectParticipantRequest as Schemas_DisconnectParticipantRequest,
  GetCompositionRequest as Schemas_GetCompositionRequest,
  GetCompositionResponseContent as Schemas_GetCompositionResponseContent,
  GetEncoderConfigurationRequest as Schemas_GetEncoderConfigurationRequest,
  GetEncoderConfigurationResponseContent as Schemas_GetEncoderConfigurationResponseContent,
  GetIngestConfigurationRequest as Schemas_GetIngestConfigurationRequest,
  GetIngestConfigurationResponseContent as Schemas_GetIngestConfigurationResponseContent,
  GetParticipantRequest as Schemas_GetParticipantRequest,
  GetParticipantResponseContent as Schemas_GetParticipantResponseContent,
  GetPublicKeyRequest as Schemas_GetPublicKeyRequest,
  GetPublicKeyResponseContent as Schemas_GetPublicKeyResponseContent,
  GetStageRequest as Schemas_GetStageRequest,
  GetStageResponseContent as Schemas_GetStageResponseContent,
  GetStageSessionRequest as Schemas_GetStageSessionRequest,
  GetStageSessionResponseContent as Schemas_GetStageSessionResponseContent,
  GetStorageConfigurationRequest as Schemas_GetStorageConfigurationRequest,
  GetStorageConfigurationResponseContent as Schemas_GetStorageConfigurationResponseContent,
  ImportPublicKeyRequest as Schemas_ImportPublicKeyRequest,
  ImportPublicKeyResponseContent as Schemas_ImportPublicKeyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListCompositionsRequest as Schemas_ListCompositionsRequest,
  ListCompositionsResponseContent as Schemas_ListCompositionsResponseContent,
  ListEncoderConfigurationsRequest as Schemas_ListEncoderConfigurationsRequest,
  ListEncoderConfigurationsResponseContent as Schemas_ListEncoderConfigurationsResponseContent,
  ListIngestConfigurationsRequest as Schemas_ListIngestConfigurationsRequest,
  ListIngestConfigurationsResponseContent as Schemas_ListIngestConfigurationsResponseContent,
  ListParticipantEventsRequest as Schemas_ListParticipantEventsRequest,
  ListParticipantEventsResponseContent as Schemas_ListParticipantEventsResponseContent,
  ListParticipantReplicasRequest as Schemas_ListParticipantReplicasRequest,
  ListParticipantReplicasResponseContent as Schemas_ListParticipantReplicasResponseContent,
  ListParticipantsRequest as Schemas_ListParticipantsRequest,
  ListParticipantsResponseContent as Schemas_ListParticipantsResponseContent,
  ListPublicKeysRequest as Schemas_ListPublicKeysRequest,
  ListPublicKeysResponseContent as Schemas_ListPublicKeysResponseContent,
  ListStageSessionsRequest as Schemas_ListStageSessionsRequest,
  ListStageSessionsResponseContent as Schemas_ListStageSessionsResponseContent,
  ListStagesRequest as Schemas_ListStagesRequest,
  ListStagesResponseContent as Schemas_ListStagesResponseContent,
  ListStorageConfigurationsRequest as Schemas_ListStorageConfigurationsRequest,
  ListStorageConfigurationsResponseContent as Schemas_ListStorageConfigurationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PendingVerification as Schemas_PendingVerification,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeConnectionTokenRequest as Schemas_RevokeConnectionTokenRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartCompositionRequest as Schemas_StartCompositionRequest,
  StartCompositionResponseContent as Schemas_StartCompositionResponseContent,
  StartParticipantReplicationRequest as Schemas_StartParticipantReplicationRequest,
  StopCompositionRequest as Schemas_StopCompositionRequest,
  StopParticipantReplicationRequest as Schemas_StopParticipantReplicationRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateIngestConfigurationRequest as Schemas_UpdateIngestConfigurationRequest,
  UpdateIngestConfigurationResponseContent as Schemas_UpdateIngestConfigurationResponseContent,
  UpdateStageRequest as Schemas_UpdateStageRequest,
  UpdateStageResponseContent as Schemas_UpdateStageResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ivsRealTimeService: AwsServiceDefinition = {
  service: "com.amazonaws.ivsrealtime#AmazonInteractiveVideoServiceRealTime",
  version: "2020-07-14",
  protocol: "restJson1",
  signingName: "ivs",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivsrealtime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivsrealtime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivsrealtime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivsrealtime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivsrealtime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivsrealtime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivsrealtime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivsrealtime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivsrealtime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivsrealtime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivsrealtime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivsrealtime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivsrealtime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivsrealtime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivsrealtime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivsrealtime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivsrealtime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivsrealtime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ivsrealtime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ivsrealtime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ivsrealtime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ivsrealtime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ivsrealtime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ivsrealtime-fips.{region}.api.amazonwebservices.eu",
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

const ivsRealTimeErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ivsRealTimeErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ivsRealTimeErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ivsRealTimeErrorPendingVerification = {
  name: "PendingVerification",
  retryable: null,
  schema: Schemas_PendingVerification,
};

const ivsRealTimeErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ivsRealTimeErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ivsRealTimeErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createEncoderConfigurationOperation = () =>
  ({
    name: "CreateEncoderConfiguration",
    method: "POST",
    path: "/CreateEncoderConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEncoderConfigurationRequest.mapFields(
        FxStruct_pick(["name", "video", "tags"]),
      ),
    },
    input: Schemas_CreateEncoderConfigurationRequest,
    output: Schemas_CreateEncoderConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const createIngestConfigurationOperation = () =>
  ({
    name: "CreateIngestConfiguration",
    method: "POST",
    path: "/CreateIngestConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIngestConfigurationRequest.mapFields(
        FxStruct_pick([
          "ingestProtocol",
          "stageArn",
          "insecureIngest",
          "name",
          "attributes",
          "userId",
          "redundantIngest",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIngestConfigurationRequest,
    output: Schemas_CreateIngestConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const createParticipantTokenOperation = () =>
  ({
    name: "CreateParticipantToken",
    method: "POST",
    path: "/CreateParticipantToken",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateParticipantTokenRequest.mapFields(
        FxStruct_pick([
          "duration",
          "capabilities",
          "stageArn",
          "attributes",
          "userId",
        ]),
      ),
    },
    input: Schemas_CreateParticipantTokenRequest,
    output: Schemas_CreateParticipantTokenResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const createStageOperation = () =>
  ({
    name: "CreateStage",
    method: "POST",
    path: "/CreateStage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateStageRequest.mapFields(
        FxStruct_pick([
          "participantTokenConfigurations",
          "name",
          "autoParticipantRecordingConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateStageRequest,
    output: Schemas_CreateStageResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const createStorageConfigurationOperation = () =>
  ({
    name: "CreateStorageConfiguration",
    method: "POST",
    path: "/CreateStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateStorageConfigurationRequest.mapFields(
        FxStruct_pick(["s3", "name", "tags"]),
      ),
    },
    input: Schemas_CreateStorageConfigurationRequest,
    output: Schemas_CreateStorageConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const deleteEncoderConfigurationOperation = () =>
  ({
    name: "DeleteEncoderConfiguration",
    method: "POST",
    path: "/DeleteEncoderConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteEncoderConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteEncoderConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const deleteIngestConfigurationOperation = () =>
  ({
    name: "DeleteIngestConfiguration",
    method: "POST",
    path: "/DeleteIngestConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteIngestConfigurationRequest.mapFields(
        FxStruct_pick(["force", "arn"]),
      ),
    },
    input: Schemas_DeleteIngestConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const deletePublicKeyOperation = () =>
  ({
    name: "DeletePublicKey",
    method: "POST",
    path: "/DeletePublicKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeletePublicKeyRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeletePublicKeyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const deleteStageOperation = () =>
  ({
    name: "DeleteStage",
    method: "POST",
    path: "/DeleteStage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteStageRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_DeleteStageRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const deleteStorageConfigurationOperation = () =>
  ({
    name: "DeleteStorageConfiguration",
    method: "POST",
    path: "/DeleteStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteStorageConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_DeleteStorageConfigurationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const disconnectParticipantOperation = () =>
  ({
    name: "DisconnectParticipant",
    method: "POST",
    path: "/DisconnectParticipant",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DisconnectParticipantRequest.mapFields(
        FxStruct_pick(["participantId", "reason", "stageArn"]),
      ),
    },
    input: Schemas_DisconnectParticipantRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getCompositionOperation = () =>
  ({
    name: "GetComposition",
    method: "POST",
    path: "/GetComposition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetCompositionRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetCompositionRequest,
    output: Schemas_GetCompositionResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getEncoderConfigurationOperation = () =>
  ({
    name: "GetEncoderConfiguration",
    method: "POST",
    path: "/GetEncoderConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetEncoderConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetEncoderConfigurationRequest,
    output: Schemas_GetEncoderConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getIngestConfigurationOperation = () =>
  ({
    name: "GetIngestConfiguration",
    method: "POST",
    path: "/GetIngestConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetIngestConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetIngestConfigurationRequest,
    output: Schemas_GetIngestConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getParticipantOperation = () =>
  ({
    name: "GetParticipant",
    method: "POST",
    path: "/GetParticipant",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetParticipantRequest.mapFields(
        FxStruct_pick(["participantId", "stageArn", "sessionId"]),
      ),
    },
    input: Schemas_GetParticipantRequest,
    output: Schemas_GetParticipantResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getPublicKeyOperation = () =>
  ({
    name: "GetPublicKey",
    method: "POST",
    path: "/GetPublicKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetPublicKeyRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetPublicKeyRequest,
    output: Schemas_GetPublicKeyResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getStageOperation = () =>
  ({
    name: "GetStage",
    method: "POST",
    path: "/GetStage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStageRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetStageRequest,
    output: Schemas_GetStageResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getStageSessionOperation = () =>
  ({
    name: "GetStageSession",
    method: "POST",
    path: "/GetStageSession",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStageSessionRequest.mapFields(
        FxStruct_pick(["stageArn", "sessionId"]),
      ),
    },
    input: Schemas_GetStageSessionRequest,
    output: Schemas_GetStageSessionResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const getStorageConfigurationOperation = () =>
  ({
    name: "GetStorageConfiguration",
    method: "POST",
    path: "/GetStorageConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GetStorageConfigurationRequest.mapFields(
        FxStruct_pick(["arn"]),
      ),
    },
    input: Schemas_GetStorageConfigurationRequest,
    output: Schemas_GetStorageConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const importPublicKeyOperation = () =>
  ({
    name: "ImportPublicKey",
    method: "POST",
    path: "/ImportPublicKey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ImportPublicKeyRequest.mapFields(
        FxStruct_pick(["publicKeyMaterial", "name", "tags"]),
      ),
    },
    input: Schemas_ImportPublicKeyRequest,
    output: Schemas_ImportPublicKeyResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listCompositionsOperation = () =>
  ({
    name: "ListCompositions",
    method: "POST",
    path: "/ListCompositions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListCompositionsRequest.mapFields(
        FxStruct_pick([
          "filterByEncoderConfigurationArn",
          "nextToken",
          "maxResults",
          "filterByStageArn",
        ]),
      ),
    },
    input: Schemas_ListCompositionsRequest,
    output: Schemas_ListCompositionsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listEncoderConfigurationsOperation = () =>
  ({
    name: "ListEncoderConfigurations",
    method: "POST",
    path: "/ListEncoderConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListEncoderConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListEncoderConfigurationsRequest,
    output: Schemas_ListEncoderConfigurationsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listIngestConfigurationsOperation = () =>
  ({
    name: "ListIngestConfigurations",
    method: "POST",
    path: "/ListIngestConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListIngestConfigurationsRequest.mapFields(
        FxStruct_pick([
          "filterByState",
          "nextToken",
          "maxResults",
          "filterByStageArn",
        ]),
      ),
    },
    input: Schemas_ListIngestConfigurationsRequest,
    output: Schemas_ListIngestConfigurationsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listParticipantEventsOperation = () =>
  ({
    name: "ListParticipantEvents",
    method: "POST",
    path: "/ListParticipantEvents",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListParticipantEventsRequest.mapFields(
        FxStruct_pick([
          "participantId",
          "stageArn",
          "nextToken",
          "maxResults",
          "sessionId",
        ]),
      ),
    },
    input: Schemas_ListParticipantEventsRequest,
    output: Schemas_ListParticipantEventsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listParticipantReplicasOperation = () =>
  ({
    name: "ListParticipantReplicas",
    method: "POST",
    path: "/ListParticipantReplicas",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListParticipantReplicasRequest.mapFields(
        FxStruct_pick([
          "participantId",
          "nextToken",
          "maxResults",
          "sourceStageArn",
        ]),
      ),
    },
    input: Schemas_ListParticipantReplicasRequest,
    output: Schemas_ListParticipantReplicasResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listParticipantsOperation = () =>
  ({
    name: "ListParticipants",
    method: "POST",
    path: "/ListParticipants",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListParticipantsRequest.mapFields(
        FxStruct_pick([
          "filterByRecordingState",
          "filterByUserId",
          "stageArn",
          "filterByState",
          "nextToken",
          "maxResults",
          "sessionId",
          "filterByPublished",
        ]),
      ),
    },
    input: Schemas_ListParticipantsRequest,
    output: Schemas_ListParticipantsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listPublicKeysOperation = () =>
  ({
    name: "ListPublicKeys",
    method: "POST",
    path: "/ListPublicKeys",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListPublicKeysRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPublicKeysRequest,
    output: Schemas_ListPublicKeysResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listStageSessionsOperation = () =>
  ({
    name: "ListStageSessions",
    method: "POST",
    path: "/ListStageSessions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStageSessionsRequest.mapFields(
        FxStruct_pick(["stageArn", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStageSessionsRequest,
    output: Schemas_ListStageSessionsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listStagesOperation = () =>
  ({
    name: "ListStages",
    method: "POST",
    path: "/ListStages",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStagesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStagesRequest,
    output: Schemas_ListStagesResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const listStorageConfigurationsOperation = () =>
  ({
    name: "ListStorageConfigurations",
    method: "POST",
    path: "/ListStorageConfigurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListStorageConfigurationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListStorageConfigurationsRequest,
    output: Schemas_ListStorageConfigurationsResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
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
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const revokeConnectionTokenOperation = () =>
  ({
    name: "RevokeConnectionToken",
    method: "POST",
    path: "/RevokeConnectionToken",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RevokeConnectionTokenRequest.mapFields(
        FxStruct_pick(["tokenId"]),
      ),
    },
    input: Schemas_RevokeConnectionTokenRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const startCompositionOperation = () =>
  ({
    name: "StartComposition",
    method: "POST",
    path: "/StartComposition",
    idempotencyTokens: ["idempotencyToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartCompositionRequest.mapFields(
        FxStruct_pick([
          "layout",
          "stageArn",
          "destinations",
          "idempotencyToken",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartCompositionRequest,
    output: Schemas_StartCompositionResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const startParticipantReplicationOperation = () =>
  ({
    name: "StartParticipantReplication",
    method: "POST",
    path: "/StartParticipantReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartParticipantReplicationRequest.mapFields(
        FxStruct_pick([
          "participantId",
          "destinationStageArn",
          "attributes",
          "reconnectWindowSeconds",
          "sourceStageArn",
        ]),
      ),
    },
    input: Schemas_StartParticipantReplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const stopCompositionOperation = () =>
  ({
    name: "StopComposition",
    method: "POST",
    path: "/StopComposition",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopCompositionRequest.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_StopCompositionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const stopParticipantReplicationOperation = () =>
  ({
    name: "StopParticipantReplication",
    method: "POST",
    path: "/StopParticipantReplication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopParticipantReplicationRequest.mapFields(
        FxStruct_pick([
          "participantId",
          "destinationStageArn",
          "sourceStageArn",
        ]),
      ),
    },
    input: Schemas_StopParticipantReplicationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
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
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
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
      ivsRealTimeErrorInternalServerException,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const updateIngestConfigurationOperation = () =>
  ({
    name: "UpdateIngestConfiguration",
    method: "POST",
    path: "/UpdateIngestConfiguration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateIngestConfigurationRequest.mapFields(
        FxStruct_pick(["stageArn", "arn", "redundantIngest"]),
      ),
    },
    input: Schemas_UpdateIngestConfigurationRequest,
    output: Schemas_UpdateIngestConfigurationResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

const updateStageOperation = () =>
  ({
    name: "UpdateStage",
    method: "POST",
    path: "/UpdateStage",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateStageRequest.mapFields(
        FxStruct_pick(["name", "arn", "autoParticipantRecordingConfiguration"]),
      ),
    },
    input: Schemas_UpdateStageRequest,
    output: Schemas_UpdateStageResponseContent,
    errors: [
      ivsRealTimeErrorAccessDeniedException,
      ivsRealTimeErrorConflictException,
      ivsRealTimeErrorPendingVerification,
      ivsRealTimeErrorResourceNotFoundException,
      ivsRealTimeErrorServiceQuotaExceededException,
      ivsRealTimeErrorValidationException,
    ],
  }) as const;

/** Creates an EncoderConfiguration object. */
export const makeCreateEncoderConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(
      createEncoderConfigurationOperation(),
    ),
  );

/** Creates a new IngestConfiguration resource, used to specify the ingest protocol for a stage. */
export const makeCreateIngestConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(createIngestConfigurationOperation()),
  );

/** Creates an additional token for a specified stage. This can be done after stage creation or when tokens expire. Tokens always are scoped to the stage for which they are created. */
export const makeCreateParticipantToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(createParticipantTokenOperation()),
  );

/** Creates a new stage (and optionally participant tokens). */
export const makeCreateStage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(createStageOperation()),
  );

/** Creates a new storage configuration, used to enable recording to Amazon S3. When a StorageConfiguration is created, IVS will modify the S3 bucketPolicy of the provided bucket. This will ensure that IVS has sufficient permissions to write content to the provided bucket. */
export const makeCreateStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(
      createStorageConfigurationOperation(),
    ),
  );

/** Deletes an EncoderConfiguration resource. Ensures that no Compositions are using this template; otherwise, returns an error. Success means AWS accepted the request. */
export const makeDeleteEncoderConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(
      deleteEncoderConfigurationOperation(),
    ),
  );

/** Deletes a specified IngestConfiguration, so it can no longer be used to broadcast. An IngestConfiguration cannot be deleted if the publisher is actively streaming to a stage, unless force is set to true. Success means AWS accepted the request. */
export const makeDeleteIngestConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(deleteIngestConfigurationOperation()),
  );

/** Deletes the specified public key used to sign stage participant tokens. This invalidates future participant tokens generated using the key pair’s private key. Success means AWS accepted the request. */
export const makeDeletePublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(deletePublicKeyOperation()),
  );

/** Shuts down and deletes the specified stage (disconnecting all participants). This operation also removes the stageArn from the associated IngestConfiguration, if there are participants using the IngestConfiguration to publish to the stage. Success means AWS accepted the request. */
export const makeDeleteStage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(deleteStageOperation()),
  );

/** Deletes the storage configuration for the specified ARN. Success means AWS accepted the request. */
export const makeDeleteStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(
      deleteStorageConfigurationOperation(),
    ),
  );

/** Disconnects a specified participant from a specified stage. If the participant is publishing using an IngestConfiguration, DisconnectParticipant also updates the stageArn in the IngestConfiguration to be an empty string. Success means AWS accepted the request. */
export const makeDisconnectParticipant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(disconnectParticipantOperation()),
  );

/** Get information about the specified Composition resource. */
export const makeGetComposition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getCompositionOperation()),
  );

/** Gets information about the specified EncoderConfiguration resource. */
export const makeGetEncoderConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getEncoderConfigurationOperation()),
  );

/** Gets information about the specified IngestConfiguration. */
export const makeGetIngestConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getIngestConfigurationOperation()),
  );

/** Gets information about the specified participant token. */
export const makeGetParticipant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getParticipantOperation()),
  );

/** Gets information for the specified public key. */
export const makeGetPublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getPublicKeyOperation()),
  );

/** Gets information for the specified stage. */
export const makeGetStage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getStageOperation()),
  );

/** Gets information for the specified stage session. */
export const makeGetStageSession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getStageSessionOperation()),
  );

/** Gets the storage configuration for the specified ARN. */
export const makeGetStorageConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(getStorageConfigurationOperation()),
  );

/** Import a public key to be used for signing stage participant tokens. */
export const makeImportPublicKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(importPublicKeyOperation()),
  );

/** Gets summary information about all Compositions in your account, in the AWS region where the API request is processed. This call returns one page. Use listCompositionsPages to read subsequent pages. */
export const makeListCompositions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listCompositionsOperation()),
  );

/** Gets summary information about all EncoderConfigurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listEncoderConfigurationsPages to read subsequent pages. */
export const makeListEncoderConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listEncoderConfigurationsOperation()),
  );

/** Lists all IngestConfigurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listIngestConfigurationsPages to read subsequent pages. */
export const makeListIngestConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listIngestConfigurationsOperation()),
  );

/** Lists events for a specified participant that occurred during a specified stage session. This call returns one page. Use listParticipantEventsPages to read subsequent pages. */
export const makeListParticipantEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listParticipantEventsOperation()),
  );

/** Lists all the replicas for a participant from a source stage. This call returns one page. Use listParticipantReplicasPages to read subsequent pages. */
export const makeListParticipantReplicas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listParticipantReplicasOperation()),
  );

/** Lists all participants in a specified stage session. This call returns one page. Use listParticipantsPages to read subsequent pages. */
export const makeListParticipants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listParticipantsOperation()),
  );

/** Gets summary information about all public keys in your account, in the AWS region where the API request is processed. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
export const makeListPublicKeys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listPublicKeysOperation()),
  );

/** Gets all sessions for a specified stage. This call returns one page. Use listStageSessionsPages to read subsequent pages. */
export const makeListStageSessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listStageSessionsOperation()),
  );

/** Gets summary information about all stages in your account, in the AWS region where the API request is processed. This call returns one page. Use listStagesPages to read subsequent pages. */
export const makeListStages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listStagesOperation()),
  );

/** Gets summary information about all storage configurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listStorageConfigurationsPages to read subsequent pages. */
export const makeListStorageConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listStorageConfigurationsOperation()),
  );

/** Gets information about AWS tags for the specified ARN. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(listTagsForResourceOperation()),
  );

/** Revokes the specified connection token so that it can no longer connect to a stage. This operation disconnects any participant currently connected with the revoked token. Success means AWS accepted the request. */
export const makeRevokeConnectionToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(revokeConnectionTokenOperation()),
  );

/** Starts a Composition from a stage based on the configuration provided in the request. */
export const makeStartComposition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(startCompositionOperation()),
  );

/** Starts replicating a publishing participant from a source stage to a destination stage. Success means AWS accepted the request. */
export const makeStartParticipantReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(
      startParticipantReplicationOperation(),
    ),
  );

/** Stops and deletes a Composition resource. Any broadcast from the Composition resource is stopped. Success means AWS accepted the request. */
export const makeStopComposition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(stopCompositionOperation()),
  );

/** Stops a replicated participant session. Success means AWS accepted the request. */
export const makeStopParticipantReplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(
      stopParticipantReplicationOperation(),
    ),
  );

/** Adds or updates tags for the AWS resource with the specified ARN. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(tagResourceOperation()),
  );

/** Removes tags from the resource with the specified ARN. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(untagResourceOperation()),
  );

/** Updates a specified IngestConfiguration. Only the stage ARN attached to the IngestConfiguration can be updated. An IngestConfiguration that is active cannot be updated. */
export const makeUpdateIngestConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(updateIngestConfigurationOperation()),
  );

/** Updates a stage’s configuration. */
export const makeUpdateStage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ivsRealTimeService)(updateStageOperation()),
  );

/** The makeIVSRealTimeClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeIVSRealTimeClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ivsRealTimeService);
    const bindOperationPages = aws.bindOperationPages(ivsRealTimeService);
    const listCompositionsOperationDefinition = listCompositionsOperation();
    const listEncoderConfigurationsOperationDefinition =
      listEncoderConfigurationsOperation();
    const listIngestConfigurationsOperationDefinition =
      listIngestConfigurationsOperation();
    const listParticipantEventsOperationDefinition =
      listParticipantEventsOperation();
    const listParticipantReplicasOperationDefinition =
      listParticipantReplicasOperation();
    const listParticipantsOperationDefinition = listParticipantsOperation();
    const listPublicKeysOperationDefinition = listPublicKeysOperation();
    const listStageSessionsOperationDefinition = listStageSessionsOperation();
    const listStagesOperationDefinition = listStagesOperation();
    const listStorageConfigurationsOperationDefinition =
      listStorageConfigurationsOperation();
    return {
      /** Creates an EncoderConfiguration object. */
      createEncoderConfiguration: bindOperation(
        createEncoderConfigurationOperation(),
      ),
      /** Creates a new IngestConfiguration resource, used to specify the ingest protocol for a stage. */
      createIngestConfiguration: bindOperation(
        createIngestConfigurationOperation(),
      ),
      /** Creates an additional token for a specified stage. This can be done after stage creation or when tokens expire. Tokens always are scoped to the stage for which they are created. */
      createParticipantToken: bindOperation(createParticipantTokenOperation()),
      /** Creates a new stage (and optionally participant tokens). */
      createStage: bindOperation(createStageOperation()),
      /** Creates a new storage configuration, used to enable recording to Amazon S3. When a StorageConfiguration is created, IVS will modify the S3 bucketPolicy of the provided bucket. This will ensure that IVS has sufficient permissions to write content to the provided bucket. */
      createStorageConfiguration: bindOperation(
        createStorageConfigurationOperation(),
      ),
      /** Deletes an EncoderConfiguration resource. Ensures that no Compositions are using this template; otherwise, returns an error. Success means AWS accepted the request. */
      deleteEncoderConfiguration: bindOperation(
        deleteEncoderConfigurationOperation(),
      ),
      /** Deletes a specified IngestConfiguration, so it can no longer be used to broadcast. An IngestConfiguration cannot be deleted if the publisher is actively streaming to a stage, unless force is set to true. Success means AWS accepted the request. */
      deleteIngestConfiguration: bindOperation(
        deleteIngestConfigurationOperation(),
      ),
      /** Deletes the specified public key used to sign stage participant tokens. This invalidates future participant tokens generated using the key pair’s private key. Success means AWS accepted the request. */
      deletePublicKey: bindOperation(deletePublicKeyOperation()),
      /** Shuts down and deletes the specified stage (disconnecting all participants). This operation also removes the stageArn from the associated IngestConfiguration, if there are participants using the IngestConfiguration to publish to the stage. Success means AWS accepted the request. */
      deleteStage: bindOperation(deleteStageOperation()),
      /** Deletes the storage configuration for the specified ARN. Success means AWS accepted the request. */
      deleteStorageConfiguration: bindOperation(
        deleteStorageConfigurationOperation(),
      ),
      /** Disconnects a specified participant from a specified stage. If the participant is publishing using an IngestConfiguration, DisconnectParticipant also updates the stageArn in the IngestConfiguration to be an empty string. Success means AWS accepted the request. */
      disconnectParticipant: bindOperation(disconnectParticipantOperation()),
      /** Get information about the specified Composition resource. */
      getComposition: bindOperation(getCompositionOperation()),
      /** Gets information about the specified EncoderConfiguration resource. */
      getEncoderConfiguration: bindOperation(
        getEncoderConfigurationOperation(),
      ),
      /** Gets information about the specified IngestConfiguration. */
      getIngestConfiguration: bindOperation(getIngestConfigurationOperation()),
      /** Gets information about the specified participant token. */
      getParticipant: bindOperation(getParticipantOperation()),
      /** Gets information for the specified public key. */
      getPublicKey: bindOperation(getPublicKeyOperation()),
      /** Gets information for the specified stage. */
      getStage: bindOperation(getStageOperation()),
      /** Gets information for the specified stage session. */
      getStageSession: bindOperation(getStageSessionOperation()),
      /** Gets the storage configuration for the specified ARN. */
      getStorageConfiguration: bindOperation(
        getStorageConfigurationOperation(),
      ),
      /** Import a public key to be used for signing stage participant tokens. */
      importPublicKey: bindOperation(importPublicKeyOperation()),
      /** Gets summary information about all Compositions in your account, in the AWS region where the API request is processed. This call returns one page. Use listCompositionsPages to read subsequent pages. */
      listCompositions: bindOperation(listCompositionsOperationDefinition),
      /** Gets summary information about all EncoderConfigurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listEncoderConfigurationsPages to read subsequent pages. */
      listEncoderConfigurations: bindOperation(
        listEncoderConfigurationsOperationDefinition,
      ),
      /** Lists all IngestConfigurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listIngestConfigurationsPages to read subsequent pages. */
      listIngestConfigurations: bindOperation(
        listIngestConfigurationsOperationDefinition,
      ),
      /** Lists events for a specified participant that occurred during a specified stage session. This call returns one page. Use listParticipantEventsPages to read subsequent pages. */
      listParticipantEvents: bindOperation(
        listParticipantEventsOperationDefinition,
      ),
      /** Lists all the replicas for a participant from a source stage. This call returns one page. Use listParticipantReplicasPages to read subsequent pages. */
      listParticipantReplicas: bindOperation(
        listParticipantReplicasOperationDefinition,
      ),
      /** Lists all participants in a specified stage session. This call returns one page. Use listParticipantsPages to read subsequent pages. */
      listParticipants: bindOperation(listParticipantsOperationDefinition),
      /** Gets summary information about all public keys in your account, in the AWS region where the API request is processed. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
      listPublicKeys: bindOperation(listPublicKeysOperationDefinition),
      /** Gets all sessions for a specified stage. This call returns one page. Use listStageSessionsPages to read subsequent pages. */
      listStageSessions: bindOperation(listStageSessionsOperationDefinition),
      /** Gets summary information about all stages in your account, in the AWS region where the API request is processed. This call returns one page. Use listStagesPages to read subsequent pages. */
      listStages: bindOperation(listStagesOperationDefinition),
      /** Gets summary information about all storage configurations in your account, in the AWS region where the API request is processed. This call returns one page. Use listStorageConfigurationsPages to read subsequent pages. */
      listStorageConfigurations: bindOperation(
        listStorageConfigurationsOperationDefinition,
      ),
      /** Gets information about AWS tags for the specified ARN. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Revokes the specified connection token so that it can no longer connect to a stage. This operation disconnects any participant currently connected with the revoked token. Success means AWS accepted the request. */
      revokeConnectionToken: bindOperation(revokeConnectionTokenOperation()),
      /** Starts a Composition from a stage based on the configuration provided in the request. */
      startComposition: bindOperation(startCompositionOperation()),
      /** Starts replicating a publishing participant from a source stage to a destination stage. Success means AWS accepted the request. */
      startParticipantReplication: bindOperation(
        startParticipantReplicationOperation(),
      ),
      /** Stops and deletes a Composition resource. Any broadcast from the Composition resource is stopped. Success means AWS accepted the request. */
      stopComposition: bindOperation(stopCompositionOperation()),
      /** Stops a replicated participant session. Success means AWS accepted the request. */
      stopParticipantReplication: bindOperation(
        stopParticipantReplicationOperation(),
      ),
      /** Adds or updates tags for the AWS resource with the specified ARN. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the resource with the specified ARN. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a specified IngestConfiguration. Only the stage ARN attached to the IngestConfiguration can be updated. An IngestConfiguration that is active cannot be updated. */
      updateIngestConfiguration: bindOperation(
        updateIngestConfigurationOperation(),
      ),
      /** Updates a stage’s configuration. */
      updateStage: bindOperation(updateStageOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCompositionsPages: bindOperationPages(
        listCompositionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEncoderConfigurationsPages: bindOperationPages(
        listEncoderConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngestConfigurationsPages: bindOperationPages(
        listIngestConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listParticipantEventsPages: bindOperationPages(
        listParticipantEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listParticipantReplicasPages: bindOperationPages(
        listParticipantReplicasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listParticipantsPages: bindOperationPages(
        listParticipantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublicKeysPages: bindOperationPages(
        listPublicKeysOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStageSessionsPages: bindOperationPages(
        listStageSessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStagesPages: bindOperationPages(listStagesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listStorageConfigurationsPages: bindOperationPages(
        listStorageConfigurationsOperationDefinition,
      ),
    };
  },
);
