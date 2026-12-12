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
  AssociatePhoneNumbersWithVoiceConnectorGroupRequest as Schemas_AssociatePhoneNumbersWithVoiceConnectorGroupRequest,
  AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent as Schemas_AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent,
  AssociatePhoneNumbersWithVoiceConnectorRequest as Schemas_AssociatePhoneNumbersWithVoiceConnectorRequest,
  AssociatePhoneNumbersWithVoiceConnectorResponseContent as Schemas_AssociatePhoneNumbersWithVoiceConnectorResponseContent,
  BadRequestException as Schemas_BadRequestException,
  BatchDeletePhoneNumberRequest as Schemas_BatchDeletePhoneNumberRequest,
  BatchDeletePhoneNumberResponseContent as Schemas_BatchDeletePhoneNumberResponseContent,
  BatchUpdatePhoneNumberRequest as Schemas_BatchUpdatePhoneNumberRequest,
  BatchUpdatePhoneNumberResponseContent as Schemas_BatchUpdatePhoneNumberResponseContent,
  ConflictException as Schemas_ConflictException,
  CreatePhoneNumberOrderRequest as Schemas_CreatePhoneNumberOrderRequest,
  CreatePhoneNumberOrderResponseContent as Schemas_CreatePhoneNumberOrderResponseContent,
  CreateProxySessionRequest as Schemas_CreateProxySessionRequest,
  CreateProxySessionResponseContent as Schemas_CreateProxySessionResponseContent,
  CreateSipMediaApplicationCallRequest as Schemas_CreateSipMediaApplicationCallRequest,
  CreateSipMediaApplicationCallResponseContent as Schemas_CreateSipMediaApplicationCallResponseContent,
  CreateSipMediaApplicationRequest as Schemas_CreateSipMediaApplicationRequest,
  CreateSipMediaApplicationResponseContent as Schemas_CreateSipMediaApplicationResponseContent,
  CreateSipRuleRequest as Schemas_CreateSipRuleRequest,
  CreateSipRuleResponseContent as Schemas_CreateSipRuleResponseContent,
  CreateVoiceConnectorGroupRequest as Schemas_CreateVoiceConnectorGroupRequest,
  CreateVoiceConnectorGroupResponseContent as Schemas_CreateVoiceConnectorGroupResponseContent,
  CreateVoiceConnectorRequest as Schemas_CreateVoiceConnectorRequest,
  CreateVoiceConnectorResponseContent as Schemas_CreateVoiceConnectorResponseContent,
  CreateVoiceProfileDomainRequest as Schemas_CreateVoiceProfileDomainRequest,
  CreateVoiceProfileDomainResponseContent as Schemas_CreateVoiceProfileDomainResponseContent,
  CreateVoiceProfileRequest as Schemas_CreateVoiceProfileRequest,
  CreateVoiceProfileResponseContent as Schemas_CreateVoiceProfileResponseContent,
  DeletePhoneNumberRequest as Schemas_DeletePhoneNumberRequest,
  DeleteProxySessionRequest as Schemas_DeleteProxySessionRequest,
  DeleteSipMediaApplicationRequest as Schemas_DeleteSipMediaApplicationRequest,
  DeleteSipRuleRequest as Schemas_DeleteSipRuleRequest,
  DeleteVoiceConnectorEmergencyCallingConfigurationRequest as Schemas_DeleteVoiceConnectorEmergencyCallingConfigurationRequest,
  DeleteVoiceConnectorExternalSystemsConfigurationRequest as Schemas_DeleteVoiceConnectorExternalSystemsConfigurationRequest,
  DeleteVoiceConnectorGroupRequest as Schemas_DeleteVoiceConnectorGroupRequest,
  DeleteVoiceConnectorOriginationRequest as Schemas_DeleteVoiceConnectorOriginationRequest,
  DeleteVoiceConnectorProxyRequest as Schemas_DeleteVoiceConnectorProxyRequest,
  DeleteVoiceConnectorRequest as Schemas_DeleteVoiceConnectorRequest,
  DeleteVoiceConnectorStreamingConfigurationRequest as Schemas_DeleteVoiceConnectorStreamingConfigurationRequest,
  DeleteVoiceConnectorTerminationCredentialsRequest as Schemas_DeleteVoiceConnectorTerminationCredentialsRequest,
  DeleteVoiceConnectorTerminationRequest as Schemas_DeleteVoiceConnectorTerminationRequest,
  DeleteVoiceProfileDomainRequest as Schemas_DeleteVoiceProfileDomainRequest,
  DeleteVoiceProfileRequest as Schemas_DeleteVoiceProfileRequest,
  DisassociatePhoneNumbersFromVoiceConnectorGroupRequest as Schemas_DisassociatePhoneNumbersFromVoiceConnectorGroupRequest,
  DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent as Schemas_DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent,
  DisassociatePhoneNumbersFromVoiceConnectorRequest as Schemas_DisassociatePhoneNumbersFromVoiceConnectorRequest,
  DisassociatePhoneNumbersFromVoiceConnectorResponseContent as Schemas_DisassociatePhoneNumbersFromVoiceConnectorResponseContent,
  ForbiddenException as Schemas_ForbiddenException,
  GetGlobalSettingsResponseContent as Schemas_GetGlobalSettingsResponseContent,
  GetPhoneNumberOrderRequest as Schemas_GetPhoneNumberOrderRequest,
  GetPhoneNumberOrderResponseContent as Schemas_GetPhoneNumberOrderResponseContent,
  GetPhoneNumberRequest as Schemas_GetPhoneNumberRequest,
  GetPhoneNumberResponseContent as Schemas_GetPhoneNumberResponseContent,
  GetPhoneNumberSettingsResponseContent as Schemas_GetPhoneNumberSettingsResponseContent,
  GetProxySessionRequest as Schemas_GetProxySessionRequest,
  GetProxySessionResponseContent as Schemas_GetProxySessionResponseContent,
  GetSipMediaApplicationAlexaSkillConfigurationRequest as Schemas_GetSipMediaApplicationAlexaSkillConfigurationRequest,
  GetSipMediaApplicationAlexaSkillConfigurationResponseContent as Schemas_GetSipMediaApplicationAlexaSkillConfigurationResponseContent,
  GetSipMediaApplicationLoggingConfigurationRequest as Schemas_GetSipMediaApplicationLoggingConfigurationRequest,
  GetSipMediaApplicationLoggingConfigurationResponseContent as Schemas_GetSipMediaApplicationLoggingConfigurationResponseContent,
  GetSipMediaApplicationRequest as Schemas_GetSipMediaApplicationRequest,
  GetSipMediaApplicationResponseContent as Schemas_GetSipMediaApplicationResponseContent,
  GetSipRuleRequest as Schemas_GetSipRuleRequest,
  GetSipRuleResponseContent as Schemas_GetSipRuleResponseContent,
  GetSpeakerSearchTaskRequest as Schemas_GetSpeakerSearchTaskRequest,
  GetSpeakerSearchTaskResponseContent as Schemas_GetSpeakerSearchTaskResponseContent,
  GetVoiceConnectorEmergencyCallingConfigurationRequest as Schemas_GetVoiceConnectorEmergencyCallingConfigurationRequest,
  GetVoiceConnectorEmergencyCallingConfigurationResponseContent as Schemas_GetVoiceConnectorEmergencyCallingConfigurationResponseContent,
  GetVoiceConnectorExternalSystemsConfigurationRequest as Schemas_GetVoiceConnectorExternalSystemsConfigurationRequest,
  GetVoiceConnectorExternalSystemsConfigurationResponseContent as Schemas_GetVoiceConnectorExternalSystemsConfigurationResponseContent,
  GetVoiceConnectorGroupRequest as Schemas_GetVoiceConnectorGroupRequest,
  GetVoiceConnectorGroupResponseContent as Schemas_GetVoiceConnectorGroupResponseContent,
  GetVoiceConnectorLoggingConfigurationRequest as Schemas_GetVoiceConnectorLoggingConfigurationRequest,
  GetVoiceConnectorLoggingConfigurationResponseContent as Schemas_GetVoiceConnectorLoggingConfigurationResponseContent,
  GetVoiceConnectorOriginationRequest as Schemas_GetVoiceConnectorOriginationRequest,
  GetVoiceConnectorOriginationResponseContent as Schemas_GetVoiceConnectorOriginationResponseContent,
  GetVoiceConnectorProxyRequest as Schemas_GetVoiceConnectorProxyRequest,
  GetVoiceConnectorProxyResponseContent as Schemas_GetVoiceConnectorProxyResponseContent,
  GetVoiceConnectorRequest as Schemas_GetVoiceConnectorRequest,
  GetVoiceConnectorResponseContent as Schemas_GetVoiceConnectorResponseContent,
  GetVoiceConnectorStreamingConfigurationRequest as Schemas_GetVoiceConnectorStreamingConfigurationRequest,
  GetVoiceConnectorStreamingConfigurationResponseContent as Schemas_GetVoiceConnectorStreamingConfigurationResponseContent,
  GetVoiceConnectorTerminationHealthRequest as Schemas_GetVoiceConnectorTerminationHealthRequest,
  GetVoiceConnectorTerminationHealthResponseContent as Schemas_GetVoiceConnectorTerminationHealthResponseContent,
  GetVoiceConnectorTerminationRequest as Schemas_GetVoiceConnectorTerminationRequest,
  GetVoiceConnectorTerminationResponseContent as Schemas_GetVoiceConnectorTerminationResponseContent,
  GetVoiceProfileDomainRequest as Schemas_GetVoiceProfileDomainRequest,
  GetVoiceProfileDomainResponseContent as Schemas_GetVoiceProfileDomainResponseContent,
  GetVoiceProfileRequest as Schemas_GetVoiceProfileRequest,
  GetVoiceProfileResponseContent as Schemas_GetVoiceProfileResponseContent,
  GetVoiceToneAnalysisTaskRequest as Schemas_GetVoiceToneAnalysisTaskRequest,
  GetVoiceToneAnalysisTaskResponseContent as Schemas_GetVoiceToneAnalysisTaskResponseContent,
  GoneException as Schemas_GoneException,
  ListAvailableVoiceConnectorRegionsResponseContent as Schemas_ListAvailableVoiceConnectorRegionsResponseContent,
  ListPhoneNumberOrdersRequest as Schemas_ListPhoneNumberOrdersRequest,
  ListPhoneNumberOrdersResponseContent as Schemas_ListPhoneNumberOrdersResponseContent,
  ListPhoneNumbersRequest as Schemas_ListPhoneNumbersRequest,
  ListPhoneNumbersResponseContent as Schemas_ListPhoneNumbersResponseContent,
  ListProxySessionsRequest as Schemas_ListProxySessionsRequest,
  ListProxySessionsResponseContent as Schemas_ListProxySessionsResponseContent,
  ListSipMediaApplicationsRequest as Schemas_ListSipMediaApplicationsRequest,
  ListSipMediaApplicationsResponseContent as Schemas_ListSipMediaApplicationsResponseContent,
  ListSipRulesRequest as Schemas_ListSipRulesRequest,
  ListSipRulesResponseContent as Schemas_ListSipRulesResponseContent,
  ListSupportedPhoneNumberCountriesRequest as Schemas_ListSupportedPhoneNumberCountriesRequest,
  ListSupportedPhoneNumberCountriesResponseContent as Schemas_ListSupportedPhoneNumberCountriesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListVoiceConnectorGroupsRequest as Schemas_ListVoiceConnectorGroupsRequest,
  ListVoiceConnectorGroupsResponseContent as Schemas_ListVoiceConnectorGroupsResponseContent,
  ListVoiceConnectorsRequest as Schemas_ListVoiceConnectorsRequest,
  ListVoiceConnectorsResponseContent as Schemas_ListVoiceConnectorsResponseContent,
  ListVoiceConnectorTerminationCredentialsRequest as Schemas_ListVoiceConnectorTerminationCredentialsRequest,
  ListVoiceConnectorTerminationCredentialsResponseContent as Schemas_ListVoiceConnectorTerminationCredentialsResponseContent,
  ListVoiceProfileDomainsRequest as Schemas_ListVoiceProfileDomainsRequest,
  ListVoiceProfileDomainsResponseContent as Schemas_ListVoiceProfileDomainsResponseContent,
  ListVoiceProfilesRequest as Schemas_ListVoiceProfilesRequest,
  ListVoiceProfilesResponseContent as Schemas_ListVoiceProfilesResponseContent,
  NotFoundException as Schemas_NotFoundException,
  PutSipMediaApplicationAlexaSkillConfigurationRequest as Schemas_PutSipMediaApplicationAlexaSkillConfigurationRequest,
  PutSipMediaApplicationAlexaSkillConfigurationResponseContent as Schemas_PutSipMediaApplicationAlexaSkillConfigurationResponseContent,
  PutSipMediaApplicationLoggingConfigurationRequest as Schemas_PutSipMediaApplicationLoggingConfigurationRequest,
  PutSipMediaApplicationLoggingConfigurationResponseContent as Schemas_PutSipMediaApplicationLoggingConfigurationResponseContent,
  PutVoiceConnectorEmergencyCallingConfigurationRequest as Schemas_PutVoiceConnectorEmergencyCallingConfigurationRequest,
  PutVoiceConnectorEmergencyCallingConfigurationResponseContent as Schemas_PutVoiceConnectorEmergencyCallingConfigurationResponseContent,
  PutVoiceConnectorExternalSystemsConfigurationRequest as Schemas_PutVoiceConnectorExternalSystemsConfigurationRequest,
  PutVoiceConnectorExternalSystemsConfigurationResponseContent as Schemas_PutVoiceConnectorExternalSystemsConfigurationResponseContent,
  PutVoiceConnectorLoggingConfigurationRequest as Schemas_PutVoiceConnectorLoggingConfigurationRequest,
  PutVoiceConnectorLoggingConfigurationResponseContent as Schemas_PutVoiceConnectorLoggingConfigurationResponseContent,
  PutVoiceConnectorOriginationRequest as Schemas_PutVoiceConnectorOriginationRequest,
  PutVoiceConnectorOriginationResponseContent as Schemas_PutVoiceConnectorOriginationResponseContent,
  PutVoiceConnectorProxyRequest as Schemas_PutVoiceConnectorProxyRequest,
  PutVoiceConnectorProxyResponseContent as Schemas_PutVoiceConnectorProxyResponseContent,
  PutVoiceConnectorStreamingConfigurationRequest as Schemas_PutVoiceConnectorStreamingConfigurationRequest,
  PutVoiceConnectorStreamingConfigurationResponseContent as Schemas_PutVoiceConnectorStreamingConfigurationResponseContent,
  PutVoiceConnectorTerminationCredentialsRequest as Schemas_PutVoiceConnectorTerminationCredentialsRequest,
  PutVoiceConnectorTerminationRequest as Schemas_PutVoiceConnectorTerminationRequest,
  PutVoiceConnectorTerminationResponseContent as Schemas_PutVoiceConnectorTerminationResponseContent,
  ResourceLimitExceededException as Schemas_ResourceLimitExceededException,
  RestorePhoneNumberRequest as Schemas_RestorePhoneNumberRequest,
  RestorePhoneNumberResponseContent as Schemas_RestorePhoneNumberResponseContent,
  SearchAvailablePhoneNumbersRequest as Schemas_SearchAvailablePhoneNumbersRequest,
  SearchAvailablePhoneNumbersResponseContent as Schemas_SearchAvailablePhoneNumbersResponseContent,
  ServiceFailureException as Schemas_ServiceFailureException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartSpeakerSearchTaskRequest as Schemas_StartSpeakerSearchTaskRequest,
  StartSpeakerSearchTaskResponseContent as Schemas_StartSpeakerSearchTaskResponseContent,
  StartVoiceToneAnalysisTaskRequest as Schemas_StartVoiceToneAnalysisTaskRequest,
  StartVoiceToneAnalysisTaskResponseContent as Schemas_StartVoiceToneAnalysisTaskResponseContent,
  StopSpeakerSearchTaskRequest as Schemas_StopSpeakerSearchTaskRequest,
  StopVoiceToneAnalysisTaskRequest as Schemas_StopVoiceToneAnalysisTaskRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottledClientException as Schemas_ThrottledClientException,
  UnauthorizedClientException as Schemas_UnauthorizedClientException,
  Unit as Schemas_Unit,
  UnprocessableEntityException as Schemas_UnprocessableEntityException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateGlobalSettingsRequest as Schemas_UpdateGlobalSettingsRequest,
  UpdatePhoneNumberRequest as Schemas_UpdatePhoneNumberRequest,
  UpdatePhoneNumberResponseContent as Schemas_UpdatePhoneNumberResponseContent,
  UpdatePhoneNumberSettingsRequest as Schemas_UpdatePhoneNumberSettingsRequest,
  UpdateProxySessionRequest as Schemas_UpdateProxySessionRequest,
  UpdateProxySessionResponseContent as Schemas_UpdateProxySessionResponseContent,
  UpdateSipMediaApplicationCallRequest as Schemas_UpdateSipMediaApplicationCallRequest,
  UpdateSipMediaApplicationCallResponseContent as Schemas_UpdateSipMediaApplicationCallResponseContent,
  UpdateSipMediaApplicationRequest as Schemas_UpdateSipMediaApplicationRequest,
  UpdateSipMediaApplicationResponseContent as Schemas_UpdateSipMediaApplicationResponseContent,
  UpdateSipRuleRequest as Schemas_UpdateSipRuleRequest,
  UpdateSipRuleResponseContent as Schemas_UpdateSipRuleResponseContent,
  UpdateVoiceConnectorGroupRequest as Schemas_UpdateVoiceConnectorGroupRequest,
  UpdateVoiceConnectorGroupResponseContent as Schemas_UpdateVoiceConnectorGroupResponseContent,
  UpdateVoiceConnectorRequest as Schemas_UpdateVoiceConnectorRequest,
  UpdateVoiceConnectorResponseContent as Schemas_UpdateVoiceConnectorResponseContent,
  UpdateVoiceProfileDomainRequest as Schemas_UpdateVoiceProfileDomainRequest,
  UpdateVoiceProfileDomainResponseContent as Schemas_UpdateVoiceProfileDomainResponseContent,
  UpdateVoiceProfileRequest as Schemas_UpdateVoiceProfileRequest,
  UpdateVoiceProfileResponseContent as Schemas_UpdateVoiceProfileResponseContent,
  ValidateE911AddressRequest as Schemas_ValidateE911AddressRequest,
  ValidateE911AddressResponseContent as Schemas_ValidateE911AddressResponseContent,
} from "./schemas.js";

export const chimeSdkVoiceService: AwsServiceDefinition = {
  service: "com.amazonaws.chimesdkvoice#ChimeSDKTelephonyService",
  version: "2022-08-03",
  protocol: "restJson1",
  signingName: "chime",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voice-chime.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://voice-chime.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voice-chime.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voice-chime.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voice-chime.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voice-chime.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voice-chime-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://voice-chime-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voice-chime-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voice-chime-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voice-chime-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voice-chime-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voice-chime.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://voice-chime.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voice-chime.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voice-chime.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voice-chime.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voice-chime.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://voice-chime-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://voice-chime-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://voice-chime-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://voice-chime-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://voice-chime-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://voice-chime-fips.{region}.api.amazonwebservices.eu",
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

const chimeSdkVoiceErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const chimeSdkVoiceErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const chimeSdkVoiceErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const chimeSdkVoiceErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const chimeSdkVoiceErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: Schemas_ServiceFailureException,
};

const chimeSdkVoiceErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const chimeSdkVoiceErrorThrottledClientException = {
  name: "ThrottledClientException",
  retryable: null,
  schema: Schemas_ThrottledClientException,
};

const chimeSdkVoiceErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: Schemas_UnauthorizedClientException,
};

const chimeSdkVoiceErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: Schemas_ResourceLimitExceededException,
};

const chimeSdkVoiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const chimeSdkVoiceErrorGoneException = {
  name: "GoneException",
  retryable: null,
  schema: Schemas_GoneException,
};

const chimeSdkVoiceErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: Schemas_UnprocessableEntityException,
};

const associatePhoneNumbersWithVoiceConnectorOperation = () =>
  ({
    name: "AssociatePhoneNumbersWithVoiceConnector",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId?operation=associate-phone-numbers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociatePhoneNumbersWithVoiceConnectorRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_AssociatePhoneNumbersWithVoiceConnectorRequest.mapFields(
        FxStruct_pick(["E164PhoneNumbers", "ForceAssociate"]),
      ),
    },
    input: Schemas_AssociatePhoneNumbersWithVoiceConnectorRequest,
    output: Schemas_AssociatePhoneNumbersWithVoiceConnectorResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const associatePhoneNumbersWithVoiceConnectorGroupOperation = () =>
  ({
    name: "AssociatePhoneNumbersWithVoiceConnectorGroup",
    method: "POST",
    path: "/voice-connector-groups/:VoiceConnectorGroupId?operation=associate-phone-numbers",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_AssociatePhoneNumbersWithVoiceConnectorGroupRequest.mapFields(
          FxStruct_pick(["VoiceConnectorGroupId"]),
        ),
      payload:
        Schemas_AssociatePhoneNumbersWithVoiceConnectorGroupRequest.mapFields(
          FxStruct_pick(["E164PhoneNumbers", "ForceAssociate"]),
        ),
    },
    input: Schemas_AssociatePhoneNumbersWithVoiceConnectorGroupRequest,
    output: Schemas_AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const batchDeletePhoneNumberOperation = () =>
  ({
    name: "BatchDeletePhoneNumber",
    method: "POST",
    path: "/phone-numbers?operation=batch-delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchDeletePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberIds"]),
      ),
    },
    input: Schemas_BatchDeletePhoneNumberRequest,
    output: Schemas_BatchDeletePhoneNumberResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const batchUpdatePhoneNumberOperation = () =>
  ({
    name: "BatchUpdatePhoneNumber",
    method: "POST",
    path: "/phone-numbers?operation=batch-update",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdatePhoneNumberRequest.mapFields(
        FxStruct_pick(["UpdatePhoneNumberRequestItems"]),
      ),
    },
    input: Schemas_BatchUpdatePhoneNumberRequest,
    output: Schemas_BatchUpdatePhoneNumberResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createPhoneNumberOrderOperation = () =>
  ({
    name: "CreatePhoneNumberOrder",
    method: "POST",
    path: "/phone-number-orders",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreatePhoneNumberOrderRequest.mapFields(
        FxStruct_pick(["E164PhoneNumbers", "ProductType", "Name"]),
      ),
    },
    input: Schemas_CreatePhoneNumberOrderRequest,
    output: Schemas_CreatePhoneNumberOrderResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createProxySessionOperation = () =>
  ({
    name: "CreateProxySession",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/proxy-sessions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateProxySessionRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_CreateProxySessionRequest.mapFields(
        FxStruct_pick([
          "ExpiryMinutes",
          "GeoMatchLevel",
          "NumberSelectionBehavior",
          "Capabilities",
          "ParticipantPhoneNumbers",
          "GeoMatchParams",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateProxySessionRequest,
    output: Schemas_CreateProxySessionResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createSipMediaApplicationOperation = () =>
  ({
    name: "CreateSipMediaApplication",
    method: "POST",
    path: "/sip-media-applications",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateSipMediaApplicationRequest.mapFields(
        FxStruct_pick(["Endpoints", "AwsRegion", "Tags", "Name"]),
      ),
    },
    input: Schemas_CreateSipMediaApplicationRequest,
    output: Schemas_CreateSipMediaApplicationResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createSipMediaApplicationCallOperation = () =>
  ({
    name: "CreateSipMediaApplicationCall",
    method: "POST",
    path: "/sip-media-applications/:SipMediaApplicationId/calls",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateSipMediaApplicationCallRequest.mapFields(
        FxStruct_pick(["SipMediaApplicationId"]),
      ),
      payload: Schemas_CreateSipMediaApplicationCallRequest.mapFields(
        FxStruct_pick([
          "SipHeaders",
          "FromPhoneNumber",
          "ArgumentsMap",
          "ToPhoneNumber",
        ]),
      ),
    },
    input: Schemas_CreateSipMediaApplicationCallRequest,
    output: Schemas_CreateSipMediaApplicationCallResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createSipRuleOperation = () =>
  ({
    name: "CreateSipRule",
    method: "POST",
    path: "/sip-rules",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateSipRuleRequest.mapFields(
        FxStruct_pick([
          "TriggerType",
          "TriggerValue",
          "TargetApplications",
          "Disabled",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateSipRuleRequest,
    output: Schemas_CreateSipRuleResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createVoiceConnectorOperation = () =>
  ({
    name: "CreateVoiceConnector",
    method: "POST",
    path: "/voice-connectors",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateVoiceConnectorRequest.mapFields(
        FxStruct_pick([
          "RequireEncryption",
          "AwsRegion",
          "NetworkType",
          "Tags",
          "IntegrationType",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateVoiceConnectorRequest,
    output: Schemas_CreateVoiceConnectorResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createVoiceConnectorGroupOperation = () =>
  ({
    name: "CreateVoiceConnectorGroup",
    method: "POST",
    path: "/voice-connector-groups",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateVoiceConnectorGroupRequest.mapFields(
        FxStruct_pick(["VoiceConnectorItems", "CallDistributionType", "Name"]),
      ),
    },
    input: Schemas_CreateVoiceConnectorGroupRequest,
    output: Schemas_CreateVoiceConnectorGroupResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createVoiceProfileOperation = () =>
  ({
    name: "CreateVoiceProfile",
    method: "POST",
    path: "/voice-profiles",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateVoiceProfileRequest.mapFields(
        FxStruct_pick(["SpeakerSearchTaskId"]),
      ),
    },
    input: Schemas_CreateVoiceProfileRequest,
    output: Schemas_CreateVoiceProfileResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorGoneException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const createVoiceProfileDomainOperation = () =>
  ({
    name: "CreateVoiceProfileDomain",
    method: "POST",
    path: "/voice-profile-domains",
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateVoiceProfileDomainRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "Description",
          "ServerSideEncryptionConfiguration",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: Schemas_CreateVoiceProfileDomainRequest,
    output: Schemas_CreateVoiceProfileDomainResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deletePhoneNumberOperation = () =>
  ({
    name: "DeletePhoneNumber",
    method: "DELETE",
    path: "/phone-numbers/:PhoneNumberId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeletePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
    },
    input: Schemas_DeletePhoneNumberRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteProxySessionOperation = () =>
  ({
    name: "DeleteProxySession",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/proxy-sessions/:ProxySessionId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteProxySessionRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "ProxySessionId"]),
      ),
    },
    input: Schemas_DeleteProxySessionRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteSipMediaApplicationOperation = () =>
  ({
    name: "DeleteSipMediaApplication",
    method: "DELETE",
    path: "/sip-media-applications/:SipMediaApplicationId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSipMediaApplicationRequest.mapFields(
        FxStruct_pick(["SipMediaApplicationId"]),
      ),
    },
    input: Schemas_DeleteSipMediaApplicationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteSipRuleOperation = () =>
  ({
    name: "DeleteSipRule",
    method: "DELETE",
    path: "/sip-rules/:SipRuleId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSipRuleRequest.mapFields(
        FxStruct_pick(["SipRuleId"]),
      ),
    },
    input: Schemas_DeleteSipRuleRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorOperation = () =>
  ({
    name: "DeleteVoiceConnector",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceConnectorRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_DeleteVoiceConnectorRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorEmergencyCallingConfigurationOperation = () =>
  ({
    name: "DeleteVoiceConnectorEmergencyCallingConfiguration",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/emergency-calling-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DeleteVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
    },
    input: Schemas_DeleteVoiceConnectorEmergencyCallingConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorExternalSystemsConfigurationOperation = () =>
  ({
    name: "DeleteVoiceConnectorExternalSystemsConfiguration",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/external-systems-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DeleteVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
    },
    input: Schemas_DeleteVoiceConnectorExternalSystemsConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorGroupOperation = () =>
  ({
    name: "DeleteVoiceConnectorGroup",
    method: "DELETE",
    path: "/voice-connector-groups/:VoiceConnectorGroupId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceConnectorGroupRequest.mapFields(
        FxStruct_pick(["VoiceConnectorGroupId"]),
      ),
    },
    input: Schemas_DeleteVoiceConnectorGroupRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorOriginationOperation = () =>
  ({
    name: "DeleteVoiceConnectorOrigination",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/origination",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceConnectorOriginationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_DeleteVoiceConnectorOriginationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorProxyOperation = () =>
  ({
    name: "DeleteVoiceConnectorProxy",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/programmable-numbers/proxy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceConnectorProxyRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_DeleteVoiceConnectorProxyRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorStreamingConfigurationOperation = () =>
  ({
    name: "DeleteVoiceConnectorStreamingConfiguration",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/streaming-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DeleteVoiceConnectorStreamingConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
    },
    input: Schemas_DeleteVoiceConnectorStreamingConfigurationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorTerminationOperation = () =>
  ({
    name: "DeleteVoiceConnectorTermination",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/termination",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceConnectorTerminationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_DeleteVoiceConnectorTerminationRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceConnectorTerminationCredentialsOperation = () =>
  ({
    name: "DeleteVoiceConnectorTerminationCredentials",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/termination/credentials?operation=delete",
    rest: {
      status: 204,
    },
    requestFields: {
      params:
        Schemas_DeleteVoiceConnectorTerminationCredentialsRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
      payload:
        Schemas_DeleteVoiceConnectorTerminationCredentialsRequest.mapFields(
          FxStruct_pick(["Usernames"]),
        ),
    },
    input: Schemas_DeleteVoiceConnectorTerminationCredentialsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceProfileOperation = () =>
  ({
    name: "DeleteVoiceProfile",
    method: "DELETE",
    path: "/voice-profiles/:VoiceProfileId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceProfileRequest.mapFields(
        FxStruct_pick(["VoiceProfileId"]),
      ),
    },
    input: Schemas_DeleteVoiceProfileRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const deleteVoiceProfileDomainOperation = () =>
  ({
    name: "DeleteVoiceProfileDomain",
    method: "DELETE",
    path: "/voice-profile-domains/:VoiceProfileDomainId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteVoiceProfileDomainRequest.mapFields(
        FxStruct_pick(["VoiceProfileDomainId"]),
      ),
    },
    input: Schemas_DeleteVoiceProfileDomainRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const disassociatePhoneNumbersFromVoiceConnectorOperation = () =>
  ({
    name: "DisassociatePhoneNumbersFromVoiceConnector",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId?operation=disassociate-phone-numbers",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DisassociatePhoneNumbersFromVoiceConnectorRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
      payload:
        Schemas_DisassociatePhoneNumbersFromVoiceConnectorRequest.mapFields(
          FxStruct_pick(["E164PhoneNumbers"]),
        ),
    },
    input: Schemas_DisassociatePhoneNumbersFromVoiceConnectorRequest,
    output: Schemas_DisassociatePhoneNumbersFromVoiceConnectorResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const disassociatePhoneNumbersFromVoiceConnectorGroupOperation = () =>
  ({
    name: "DisassociatePhoneNumbersFromVoiceConnectorGroup",
    method: "POST",
    path: "/voice-connector-groups/:VoiceConnectorGroupId?operation=disassociate-phone-numbers",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_DisassociatePhoneNumbersFromVoiceConnectorGroupRequest.mapFields(
          FxStruct_pick(["VoiceConnectorGroupId"]),
        ),
      payload:
        Schemas_DisassociatePhoneNumbersFromVoiceConnectorGroupRequest.mapFields(
          FxStruct_pick(["E164PhoneNumbers"]),
        ),
    },
    input: Schemas_DisassociatePhoneNumbersFromVoiceConnectorGroupRequest,
    output:
      Schemas_DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getGlobalSettingsOperation = () =>
  ({
    name: "GetGlobalSettings",
    method: "GET",
    path: "/settings",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetGlobalSettingsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getPhoneNumberOperation = () =>
  ({
    name: "GetPhoneNumber",
    method: "GET",
    path: "/phone-numbers/:PhoneNumberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
    },
    input: Schemas_GetPhoneNumberRequest,
    output: Schemas_GetPhoneNumberResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getPhoneNumberOrderOperation = () =>
  ({
    name: "GetPhoneNumberOrder",
    method: "GET",
    path: "/phone-number-orders/:PhoneNumberOrderId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPhoneNumberOrderRequest.mapFields(
        FxStruct_pick(["PhoneNumberOrderId"]),
      ),
    },
    input: Schemas_GetPhoneNumberOrderRequest,
    output: Schemas_GetPhoneNumberOrderResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getPhoneNumberSettingsOperation = () =>
  ({
    name: "GetPhoneNumberSettings",
    method: "GET",
    path: "/settings/phone-number",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_GetPhoneNumberSettingsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getProxySessionOperation = () =>
  ({
    name: "GetProxySession",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/proxy-sessions/:ProxySessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProxySessionRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "ProxySessionId"]),
      ),
    },
    input: Schemas_GetProxySessionRequest,
    output: Schemas_GetProxySessionResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getSipMediaApplicationOperation = () =>
  ({
    name: "GetSipMediaApplication",
    method: "GET",
    path: "/sip-media-applications/:SipMediaApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSipMediaApplicationRequest.mapFields(
        FxStruct_pick(["SipMediaApplicationId"]),
      ),
    },
    input: Schemas_GetSipMediaApplicationRequest,
    output: Schemas_GetSipMediaApplicationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getSipMediaApplicationAlexaSkillConfigurationOperation = () =>
  ({
    name: "GetSipMediaApplicationAlexaSkillConfiguration",
    method: "GET",
    path: "/sip-media-applications/:SipMediaApplicationId/alexa-skill-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_GetSipMediaApplicationAlexaSkillConfigurationRequest.mapFields(
          FxStruct_pick(["SipMediaApplicationId"]),
        ),
    },
    input: Schemas_GetSipMediaApplicationAlexaSkillConfigurationRequest,
    output:
      Schemas_GetSipMediaApplicationAlexaSkillConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorGoneException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getSipMediaApplicationLoggingConfigurationOperation = () =>
  ({
    name: "GetSipMediaApplicationLoggingConfiguration",
    method: "GET",
    path: "/sip-media-applications/:SipMediaApplicationId/logging-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_GetSipMediaApplicationLoggingConfigurationRequest.mapFields(
          FxStruct_pick(["SipMediaApplicationId"]),
        ),
    },
    input: Schemas_GetSipMediaApplicationLoggingConfigurationRequest,
    output: Schemas_GetSipMediaApplicationLoggingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getSipRuleOperation = () =>
  ({
    name: "GetSipRule",
    method: "GET",
    path: "/sip-rules/:SipRuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSipRuleRequest.mapFields(FxStruct_pick(["SipRuleId"])),
    },
    input: Schemas_GetSipRuleRequest,
    output: Schemas_GetSipRuleResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getSpeakerSearchTaskOperation = () =>
  ({
    name: "GetSpeakerSearchTask",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/speaker-search-tasks/:SpeakerSearchTaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "SpeakerSearchTaskId"]),
      ),
    },
    input: Schemas_GetSpeakerSearchTaskRequest,
    output: Schemas_GetSpeakerSearchTaskResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorOperation = () =>
  ({
    name: "GetVoiceConnector",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorRequest,
    output: Schemas_GetVoiceConnectorResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorEmergencyCallingConfigurationOperation = () =>
  ({
    name: "GetVoiceConnectorEmergencyCallingConfiguration",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/emergency-calling-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_GetVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
    },
    input: Schemas_GetVoiceConnectorEmergencyCallingConfigurationRequest,
    output:
      Schemas_GetVoiceConnectorEmergencyCallingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorExternalSystemsConfigurationOperation = () =>
  ({
    name: "GetVoiceConnectorExternalSystemsConfiguration",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/external-systems-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_GetVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
    },
    input: Schemas_GetVoiceConnectorExternalSystemsConfigurationRequest,
    output:
      Schemas_GetVoiceConnectorExternalSystemsConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorGroupOperation = () =>
  ({
    name: "GetVoiceConnectorGroup",
    method: "GET",
    path: "/voice-connector-groups/:VoiceConnectorGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorGroupRequest.mapFields(
        FxStruct_pick(["VoiceConnectorGroupId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorGroupRequest,
    output: Schemas_GetVoiceConnectorGroupResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorLoggingConfigurationOperation = () =>
  ({
    name: "GetVoiceConnectorLoggingConfiguration",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/logging-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorLoggingConfigurationRequest,
    output: Schemas_GetVoiceConnectorLoggingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorOriginationOperation = () =>
  ({
    name: "GetVoiceConnectorOrigination",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/origination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorOriginationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorOriginationRequest,
    output: Schemas_GetVoiceConnectorOriginationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorProxyOperation = () =>
  ({
    name: "GetVoiceConnectorProxy",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/programmable-numbers/proxy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorProxyRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorProxyRequest,
    output: Schemas_GetVoiceConnectorProxyResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorStreamingConfigurationOperation = () =>
  ({
    name: "GetVoiceConnectorStreamingConfiguration",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/streaming-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorStreamingConfigurationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorStreamingConfigurationRequest,
    output: Schemas_GetVoiceConnectorStreamingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorTerminationOperation = () =>
  ({
    name: "GetVoiceConnectorTermination",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/termination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorTerminationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorTerminationRequest,
    output: Schemas_GetVoiceConnectorTerminationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceConnectorTerminationHealthOperation = () =>
  ({
    name: "GetVoiceConnectorTerminationHealth",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/termination/health",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceConnectorTerminationHealthRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_GetVoiceConnectorTerminationHealthRequest,
    output: Schemas_GetVoiceConnectorTerminationHealthResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceProfileOperation = () =>
  ({
    name: "GetVoiceProfile",
    method: "GET",
    path: "/voice-profiles/:VoiceProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceProfileRequest.mapFields(
        FxStruct_pick(["VoiceProfileId"]),
      ),
    },
    input: Schemas_GetVoiceProfileRequest,
    output: Schemas_GetVoiceProfileResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceProfileDomainOperation = () =>
  ({
    name: "GetVoiceProfileDomain",
    method: "GET",
    path: "/voice-profile-domains/:VoiceProfileDomainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceProfileDomainRequest.mapFields(
        FxStruct_pick(["VoiceProfileDomainId"]),
      ),
    },
    input: Schemas_GetVoiceProfileDomainRequest,
    output: Schemas_GetVoiceProfileDomainResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const getVoiceToneAnalysisTaskOperation = () =>
  ({
    name: "GetVoiceToneAnalysisTask",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/voice-tone-analysis-tasks/:VoiceToneAnalysisTaskId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "VoiceToneAnalysisTaskId"]),
      ),
      query: Schemas_GetVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["IsCaller"]),
      ).pipe(
        FxSchema_encodeKeys({
          IsCaller: "isCaller",
        }),
      ),
    },
    input: Schemas_GetVoiceToneAnalysisTaskRequest,
    output: Schemas_GetVoiceToneAnalysisTaskResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listAvailableVoiceConnectorRegionsOperation = () =>
  ({
    name: "ListAvailableVoiceConnectorRegions",
    method: "GET",
    path: "/voice-connector-regions",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_Unit,
    output: Schemas_ListAvailableVoiceConnectorRegionsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listPhoneNumberOrdersOperation = () =>
  ({
    name: "ListPhoneNumberOrders",
    method: "GET",
    path: "/phone-number-orders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPhoneNumberOrdersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListPhoneNumberOrdersRequest,
    output: Schemas_ListPhoneNumberOrdersResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listPhoneNumbersOperation = () =>
  ({
    name: "ListPhoneNumbers",
    method: "GET",
    path: "/phone-numbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPhoneNumbersRequest.mapFields(
        FxStruct_pick([
          "Status",
          "NextToken",
          "MaxResults",
          "ProductType",
          "FilterName",
          "FilterValue",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "next-token",
          MaxResults: "max-results",
          ProductType: "product-type",
          FilterName: "filter-name",
          FilterValue: "filter-value",
        }),
      ),
    },
    input: Schemas_ListPhoneNumbersRequest,
    output: Schemas_ListPhoneNumbersResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listProxySessionsOperation = () =>
  ({
    name: "ListProxySessions",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/proxy-sessions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProxySessionsRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      query: Schemas_ListProxySessionsRequest.mapFields(
        FxStruct_pick(["Status", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          Status: "status",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListProxySessionsRequest,
    output: Schemas_ListProxySessionsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listSipMediaApplicationsOperation = () =>
  ({
    name: "ListSipMediaApplications",
    method: "GET",
    path: "/sip-media-applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSipMediaApplicationsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListSipMediaApplicationsRequest,
    output: Schemas_ListSipMediaApplicationsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listSipRulesOperation = () =>
  ({
    name: "ListSipRules",
    method: "GET",
    path: "/sip-rules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSipRulesRequest.mapFields(
        FxStruct_pick(["SipMediaApplicationId", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          SipMediaApplicationId: "sip-media-application",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListSipRulesRequest,
    output: Schemas_ListSipRulesResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listSupportedPhoneNumberCountriesOperation = () =>
  ({
    name: "ListSupportedPhoneNumberCountries",
    method: "GET",
    path: "/phone-number-countries",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSupportedPhoneNumberCountriesRequest.mapFields(
        FxStruct_pick(["ProductType"]),
      ).pipe(
        FxSchema_encodeKeys({
          ProductType: "product-type",
        }),
      ),
    },
    input: Schemas_ListSupportedPhoneNumberCountriesRequest,
    output: Schemas_ListSupportedPhoneNumberCountriesResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN"]),
      ).pipe(
        FxSchema_encodeKeys({
          ResourceARN: "arn",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listVoiceConnectorGroupsOperation = () =>
  ({
    name: "ListVoiceConnectorGroups",
    method: "GET",
    path: "/voice-connector-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVoiceConnectorGroupsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListVoiceConnectorGroupsRequest,
    output: Schemas_ListVoiceConnectorGroupsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listVoiceConnectorTerminationCredentialsOperation = () =>
  ({
    name: "ListVoiceConnectorTerminationCredentials",
    method: "GET",
    path: "/voice-connectors/:VoiceConnectorId/termination/credentials",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListVoiceConnectorTerminationCredentialsRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
    },
    input: Schemas_ListVoiceConnectorTerminationCredentialsRequest,
    output: Schemas_ListVoiceConnectorTerminationCredentialsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listVoiceConnectorsOperation = () =>
  ({
    name: "ListVoiceConnectors",
    method: "GET",
    path: "/voice-connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVoiceConnectorsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListVoiceConnectorsRequest,
    output: Schemas_ListVoiceConnectorsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listVoiceProfileDomainsOperation = () =>
  ({
    name: "ListVoiceProfileDomains",
    method: "GET",
    path: "/voice-profile-domains",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVoiceProfileDomainsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListVoiceProfileDomainsRequest,
    output: Schemas_ListVoiceProfileDomainsResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const listVoiceProfilesOperation = () =>
  ({
    name: "ListVoiceProfiles",
    method: "GET",
    path: "/voice-profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListVoiceProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "VoiceProfileDomainId", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          VoiceProfileDomainId: "voice-profile-domain-id",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListVoiceProfilesRequest,
    output: Schemas_ListVoiceProfilesResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putSipMediaApplicationAlexaSkillConfigurationOperation = () =>
  ({
    name: "PutSipMediaApplicationAlexaSkillConfiguration",
    method: "PUT",
    path: "/sip-media-applications/:SipMediaApplicationId/alexa-skill-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_PutSipMediaApplicationAlexaSkillConfigurationRequest.mapFields(
          FxStruct_pick(["SipMediaApplicationId"]),
        ),
      payload:
        Schemas_PutSipMediaApplicationAlexaSkillConfigurationRequest.mapFields(
          FxStruct_pick(["SipMediaApplicationAlexaSkillConfiguration"]),
        ),
    },
    input: Schemas_PutSipMediaApplicationAlexaSkillConfigurationRequest,
    output:
      Schemas_PutSipMediaApplicationAlexaSkillConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorGoneException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putSipMediaApplicationLoggingConfigurationOperation = () =>
  ({
    name: "PutSipMediaApplicationLoggingConfiguration",
    method: "PUT",
    path: "/sip-media-applications/:SipMediaApplicationId/logging-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_PutSipMediaApplicationLoggingConfigurationRequest.mapFields(
          FxStruct_pick(["SipMediaApplicationId"]),
        ),
      payload:
        Schemas_PutSipMediaApplicationLoggingConfigurationRequest.mapFields(
          FxStruct_pick(["SipMediaApplicationLoggingConfiguration"]),
        ),
    },
    input: Schemas_PutSipMediaApplicationLoggingConfigurationRequest,
    output: Schemas_PutSipMediaApplicationLoggingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorEmergencyCallingConfigurationOperation = () =>
  ({
    name: "PutVoiceConnectorEmergencyCallingConfiguration",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/emergency-calling-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_PutVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
      payload:
        Schemas_PutVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
          FxStruct_pick(["EmergencyCallingConfiguration"]),
        ),
    },
    input: Schemas_PutVoiceConnectorEmergencyCallingConfigurationRequest,
    output:
      Schemas_PutVoiceConnectorEmergencyCallingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorExternalSystemsConfigurationOperation = () =>
  ({
    name: "PutVoiceConnectorExternalSystemsConfiguration",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/external-systems-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params:
        Schemas_PutVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
          FxStruct_pick(["VoiceConnectorId"]),
        ),
      payload:
        Schemas_PutVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
          FxStruct_pick([
            "ContactCenterSystemTypes",
            "SessionBorderControllerTypes",
          ]),
        ),
    },
    input: Schemas_PutVoiceConnectorExternalSystemsConfigurationRequest,
    output:
      Schemas_PutVoiceConnectorExternalSystemsConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorLoggingConfigurationOperation = () =>
  ({
    name: "PutVoiceConnectorLoggingConfiguration",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/logging-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutVoiceConnectorLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_PutVoiceConnectorLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["LoggingConfiguration"]),
      ),
    },
    input: Schemas_PutVoiceConnectorLoggingConfigurationRequest,
    output: Schemas_PutVoiceConnectorLoggingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorOriginationOperation = () =>
  ({
    name: "PutVoiceConnectorOrigination",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/origination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutVoiceConnectorOriginationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_PutVoiceConnectorOriginationRequest.mapFields(
        FxStruct_pick(["Origination"]),
      ),
    },
    input: Schemas_PutVoiceConnectorOriginationRequest,
    output: Schemas_PutVoiceConnectorOriginationResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorProxyOperation = () =>
  ({
    name: "PutVoiceConnectorProxy",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/programmable-numbers/proxy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutVoiceConnectorProxyRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_PutVoiceConnectorProxyRequest.mapFields(
        FxStruct_pick([
          "FallBackPhoneNumber",
          "PhoneNumberPoolCountries",
          "Disabled",
          "DefaultSessionExpiryMinutes",
        ]),
      ),
    },
    input: Schemas_PutVoiceConnectorProxyRequest,
    output: Schemas_PutVoiceConnectorProxyResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorStreamingConfigurationOperation = () =>
  ({
    name: "PutVoiceConnectorStreamingConfiguration",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/streaming-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutVoiceConnectorStreamingConfigurationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_PutVoiceConnectorStreamingConfigurationRequest.mapFields(
        FxStruct_pick(["StreamingConfiguration"]),
      ),
    },
    input: Schemas_PutVoiceConnectorStreamingConfigurationRequest,
    output: Schemas_PutVoiceConnectorStreamingConfigurationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorTerminationOperation = () =>
  ({
    name: "PutVoiceConnectorTermination",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/termination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutVoiceConnectorTerminationRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_PutVoiceConnectorTerminationRequest.mapFields(
        FxStruct_pick(["Termination"]),
      ),
    },
    input: Schemas_PutVoiceConnectorTerminationRequest,
    output: Schemas_PutVoiceConnectorTerminationResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const putVoiceConnectorTerminationCredentialsOperation = () =>
  ({
    name: "PutVoiceConnectorTerminationCredentials",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/termination/credentials?operation=put",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_PutVoiceConnectorTerminationCredentialsRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_PutVoiceConnectorTerminationCredentialsRequest.mapFields(
        FxStruct_pick(["Credentials"]),
      ),
    },
    input: Schemas_PutVoiceConnectorTerminationCredentialsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const restorePhoneNumberOperation = () =>
  ({
    name: "RestorePhoneNumber",
    method: "POST",
    path: "/phone-numbers/:PhoneNumberId?operation=restore",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RestorePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
    },
    input: Schemas_RestorePhoneNumberRequest,
    output: Schemas_RestorePhoneNumberResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const searchAvailablePhoneNumbersOperation = () =>
  ({
    name: "SearchAvailablePhoneNumbers",
    method: "GET",
    path: "/search?type=phone-numbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_SearchAvailablePhoneNumbersRequest.mapFields(
        FxStruct_pick([
          "NextToken",
          "State",
          "MaxResults",
          "AreaCode",
          "Country",
          "City",
          "PhoneNumberType",
          "TollFreePrefix",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          State: "state",
          MaxResults: "max-results",
          AreaCode: "area-code",
          Country: "country",
          City: "city",
          PhoneNumberType: "phone-number-type",
          TollFreePrefix: "toll-free-prefix",
        }),
      ),
    },
    input: Schemas_SearchAvailablePhoneNumbersRequest,
    output: Schemas_SearchAvailablePhoneNumbersResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const startSpeakerSearchTaskOperation = () =>
  ({
    name: "StartSpeakerSearchTask",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/speaker-search-tasks",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_StartSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick([
          "ClientRequestToken",
          "VoiceProfileDomainId",
          "CallLeg",
          "TransactionId",
        ]),
      ),
    },
    input: Schemas_StartSpeakerSearchTaskRequest,
    output: Schemas_StartSpeakerSearchTaskResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorGoneException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
      chimeSdkVoiceErrorUnprocessableEntityException,
    ],
  }) as const;

const startVoiceToneAnalysisTaskOperation = () =>
  ({
    name: "StartVoiceToneAnalysisTask",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/voice-tone-analysis-tasks",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_StartVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["LanguageCode", "ClientRequestToken", "TransactionId"]),
      ),
    },
    input: Schemas_StartVoiceToneAnalysisTaskRequest,
    output: Schemas_StartVoiceToneAnalysisTaskResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorGoneException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
      chimeSdkVoiceErrorUnprocessableEntityException,
    ],
  }) as const;

const stopSpeakerSearchTaskOperation = () =>
  ({
    name: "StopSpeakerSearchTask",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/speaker-search-tasks/:SpeakerSearchTaskId?operation=stop",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_StopSpeakerSearchTaskRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "SpeakerSearchTaskId"]),
      ),
    },
    input: Schemas_StopSpeakerSearchTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
      chimeSdkVoiceErrorUnprocessableEntityException,
    ],
  }) as const;

const stopVoiceToneAnalysisTaskOperation = () =>
  ({
    name: "StopVoiceToneAnalysisTask",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/voice-tone-analysis-tasks/:VoiceToneAnalysisTaskId?operation=stop",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_StopVoiceToneAnalysisTaskRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "VoiceToneAnalysisTaskId"]),
      ),
    },
    input: Schemas_StopVoiceToneAnalysisTaskRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
      chimeSdkVoiceErrorUnprocessableEntityException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags?operation=tag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/tags?operation=untag-resource",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceARN", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateGlobalSettingsOperation = () =>
  ({
    name: "UpdateGlobalSettings",
    method: "PUT",
    path: "/settings",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdateGlobalSettingsRequest.mapFields(
        FxStruct_pick(["VoiceConnector"]),
      ),
    },
    input: Schemas_UpdateGlobalSettingsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updatePhoneNumberOperation = () =>
  ({
    name: "UpdatePhoneNumber",
    method: "POST",
    path: "/phone-numbers/:PhoneNumberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePhoneNumberRequest.mapFields(
        FxStruct_pick(["PhoneNumberId"]),
      ),
      payload: Schemas_UpdatePhoneNumberRequest.mapFields(
        FxStruct_pick(["ProductType", "CallingName", "Name"]),
      ),
    },
    input: Schemas_UpdatePhoneNumberRequest,
    output: Schemas_UpdatePhoneNumberResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updatePhoneNumberSettingsOperation = () =>
  ({
    name: "UpdatePhoneNumberSettings",
    method: "PUT",
    path: "/settings/phone-number",
    rest: {
      status: 204,
    },
    requestFields: {
      payload: Schemas_UpdatePhoneNumberSettingsRequest.mapFields(
        FxStruct_pick(["CallingName"]),
      ),
    },
    input: Schemas_UpdatePhoneNumberSettingsRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateProxySessionOperation = () =>
  ({
    name: "UpdateProxySession",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/proxy-sessions/:ProxySessionId",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_UpdateProxySessionRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId", "ProxySessionId"]),
      ),
      payload: Schemas_UpdateProxySessionRequest.mapFields(
        FxStruct_pick(["ExpiryMinutes", "Capabilities"]),
      ),
    },
    input: Schemas_UpdateProxySessionRequest,
    output: Schemas_UpdateProxySessionResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateSipMediaApplicationOperation = () =>
  ({
    name: "UpdateSipMediaApplication",
    method: "PUT",
    path: "/sip-media-applications/:SipMediaApplicationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSipMediaApplicationRequest.mapFields(
        FxStruct_pick(["SipMediaApplicationId"]),
      ),
      payload: Schemas_UpdateSipMediaApplicationRequest.mapFields(
        FxStruct_pick(["Endpoints", "Name"]),
      ),
    },
    input: Schemas_UpdateSipMediaApplicationRequest,
    output: Schemas_UpdateSipMediaApplicationResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateSipMediaApplicationCallOperation = () =>
  ({
    name: "UpdateSipMediaApplicationCall",
    method: "POST",
    path: "/sip-media-applications/:SipMediaApplicationId/calls/:TransactionId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateSipMediaApplicationCallRequest.mapFields(
        FxStruct_pick(["SipMediaApplicationId", "TransactionId"]),
      ),
      payload: Schemas_UpdateSipMediaApplicationCallRequest.mapFields(
        FxStruct_pick(["Arguments"]),
      ),
    },
    input: Schemas_UpdateSipMediaApplicationCallRequest,
    output: Schemas_UpdateSipMediaApplicationCallResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateSipRuleOperation = () =>
  ({
    name: "UpdateSipRule",
    method: "PUT",
    path: "/sip-rules/:SipRuleId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateSipRuleRequest.mapFields(
        FxStruct_pick(["SipRuleId"]),
      ),
      payload: Schemas_UpdateSipRuleRequest.mapFields(
        FxStruct_pick(["TargetApplications", "Disabled", "Name"]),
      ),
    },
    input: Schemas_UpdateSipRuleRequest,
    output: Schemas_UpdateSipRuleResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorResourceLimitExceededException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateVoiceConnectorOperation = () =>
  ({
    name: "UpdateVoiceConnector",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVoiceConnectorRequest.mapFields(
        FxStruct_pick(["VoiceConnectorId"]),
      ),
      payload: Schemas_UpdateVoiceConnectorRequest.mapFields(
        FxStruct_pick(["RequireEncryption", "Name"]),
      ),
    },
    input: Schemas_UpdateVoiceConnectorRequest,
    output: Schemas_UpdateVoiceConnectorResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateVoiceConnectorGroupOperation = () =>
  ({
    name: "UpdateVoiceConnectorGroup",
    method: "PUT",
    path: "/voice-connector-groups/:VoiceConnectorGroupId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateVoiceConnectorGroupRequest.mapFields(
        FxStruct_pick(["VoiceConnectorGroupId"]),
      ),
      payload: Schemas_UpdateVoiceConnectorGroupRequest.mapFields(
        FxStruct_pick(["VoiceConnectorItems", "CallDistributionType", "Name"]),
      ),
    },
    input: Schemas_UpdateVoiceConnectorGroupRequest,
    output: Schemas_UpdateVoiceConnectorGroupResponseContent,
    errors: [
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateVoiceProfileOperation = () =>
  ({
    name: "UpdateVoiceProfile",
    method: "PUT",
    path: "/voice-profiles/:VoiceProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVoiceProfileRequest.mapFields(
        FxStruct_pick(["VoiceProfileId"]),
      ),
      payload: Schemas_UpdateVoiceProfileRequest.mapFields(
        FxStruct_pick(["SpeakerSearchTaskId"]),
      ),
    },
    input: Schemas_UpdateVoiceProfileRequest,
    output: Schemas_UpdateVoiceProfileResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorConflictException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorGoneException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const updateVoiceProfileDomainOperation = () =>
  ({
    name: "UpdateVoiceProfileDomain",
    method: "PUT",
    path: "/voice-profile-domains/:VoiceProfileDomainId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateVoiceProfileDomainRequest.mapFields(
        FxStruct_pick(["VoiceProfileDomainId"]),
      ),
      payload: Schemas_UpdateVoiceProfileDomainRequest.mapFields(
        FxStruct_pick(["Description", "Name"]),
      ),
    },
    input: Schemas_UpdateVoiceProfileDomainRequest,
    output: Schemas_UpdateVoiceProfileDomainResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

const validateE911AddressOperation = () =>
  ({
    name: "ValidateE911Address",
    method: "POST",
    path: "/emergency-calling/address",
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_ValidateE911AddressRequest.mapFields(
        FxStruct_pick([
          "State",
          "AwsAccountId",
          "StreetNumber",
          "Country",
          "PostalCode",
          "City",
          "StreetInfo",
        ]),
      ),
    },
    input: Schemas_ValidateE911AddressRequest,
    output: Schemas_ValidateE911AddressResponseContent,
    errors: [
      chimeSdkVoiceErrorAccessDeniedException,
      chimeSdkVoiceErrorBadRequestException,
      chimeSdkVoiceErrorForbiddenException,
      chimeSdkVoiceErrorNotFoundException,
      chimeSdkVoiceErrorServiceFailureException,
      chimeSdkVoiceErrorServiceUnavailableException,
      chimeSdkVoiceErrorThrottledClientException,
      chimeSdkVoiceErrorUnauthorizedClientException,
    ],
  }) as const;

/** Associates phone numbers with the specified Amazon Chime SDK Voice Connector. */
export const makeAssociatePhoneNumbersWithVoiceConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      associatePhoneNumbersWithVoiceConnectorOperation(),
    ),
  );

/** Associates phone numbers with the specified Amazon Chime SDK Voice Connector group. */
export const makeAssociatePhoneNumbersWithVoiceConnectorGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      associatePhoneNumbersWithVoiceConnectorGroupOperation(),
    ),
  );

/** Moves phone numbers into the Deletion queue. Phone numbers must be disassociated from any users or Amazon Chime SDK Voice Connectors before they can be deleted. */
export const makeBatchDeletePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(batchDeletePhoneNumberOperation()),
  );

/** Updates phone number product types, calling names, or phone number names. You can update one attribute at a time for each UpdatePhoneNumberRequestItem. For example, you can update the product type, the calling name, or phone name. */
export const makeBatchUpdatePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(batchUpdatePhoneNumberOperation()),
  );

/** Creates an order for phone numbers to be provisioned. For numbers outside the U.S., you must use the Amazon Chime SDK SIP media application dial-in product type. */
export const makeCreatePhoneNumberOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createPhoneNumberOrderOperation()),
  );

/** Creates a proxy session for the specified Amazon Chime SDK Voice Connector for the specified participant phone numbers. */
export const makeCreateProxySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createProxySessionOperation()),
  );

/** Creates a SIP media application. For more information about SIP media applications, see Managing SIP media applications and rules in the Amazon Chime SDK Administrator Guide. */
export const makeCreateSipMediaApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createSipMediaApplicationOperation(),
    ),
  );

/** Creates an outbound call to a phone number from the phone number specified in the request, and it invokes the endpoint of the specified sipMediaApplicationId. */
export const makeCreateSipMediaApplicationCall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createSipMediaApplicationCallOperation(),
    ),
  );

/** Creates a SIP rule, which can be used to run a SIP media application as a target for a specific trigger type. For more information about SIP rules, see Managing SIP media applications and rules in the Amazon Chime SDK Administrator Guide. */
export const makeCreateSipRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createSipRuleOperation()),
  );

/** Creates an Amazon Chime SDK Voice Connector. For more information about Voice Connectors, see Managing Amazon Chime SDK Voice Connector groups in the Amazon Chime SDK Administrator Guide. */
export const makeCreateVoiceConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createVoiceConnectorOperation()),
  );

/** Creates an Amazon Chime SDK Voice Connector group under the administrator's AWS account. You can associate Amazon Chime SDK Voice Connectors with the Voice Connector group by including VoiceConnectorItems in the request. */
export const makeCreateVoiceConnectorGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createVoiceConnectorGroupOperation(),
    ),
  );

/** Creates a voice profile, which consists of an enrolled user and their latest voice print. */
export const makeCreateVoiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createVoiceProfileOperation()),
  );

/** Creates a voice profile domain, a collection of voice profiles, their voice prints, and encrypted enrollment audio. */
export const makeCreateVoiceProfileDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createVoiceProfileDomainOperation(),
    ),
  );

/** Moves the specified phone number into the Deletion queue. A phone number must be disassociated from any users or Amazon Chime SDK Voice Connectors before it can be deleted. Success means AWS accepted the request. */
export const makeDeletePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deletePhoneNumberOperation()),
  );

/** Deletes the specified proxy session from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteProxySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteProxySessionOperation()),
  );

/** Deletes a SIP media application. Success means AWS accepted the request. */
export const makeDeleteSipMediaApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteSipMediaApplicationOperation(),
    ),
  );

/** Deletes a SIP rule. Success means AWS accepted the request. */
export const makeDeleteSipRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteSipRuleOperation()),
  );

/** Deletes an Amazon Chime SDK Voice Connector. Any phone numbers associated with the Amazon Chime SDK Voice Connector must be disassociated from it before it can be deleted. Success means AWS accepted the request. */
export const makeDeleteVoiceConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteVoiceConnectorOperation()),
  );

/** Deletes the emergency calling details from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorEmergencyCallingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorEmergencyCallingConfigurationOperation(),
    ),
  );

/** Deletes the external systems configuration for a Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorExternalSystemsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorExternalSystemsConfigurationOperation(),
    ),
  );

/** Deletes an Amazon Chime SDK Voice Connector group. Any VoiceConnectorItems and phone numbers associated with the group must be removed before it can be deleted. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorGroupOperation(),
    ),
  );

/** Deletes the origination settings for the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorOrigination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorOriginationOperation(),
    ),
  );

/** Deletes the proxy configuration from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorProxyOperation(),
    ),
  );

/** Deletes a Voice Connector's streaming configuration. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorStreamingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorStreamingConfigurationOperation(),
    ),
  );

/** Deletes the termination settings for the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorTermination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorTerminationOperation(),
    ),
  );

/** Deletes the specified SIP credentials used by your equipment to authenticate during call termination. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorTerminationCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorTerminationCredentialsOperation(),
    ),
  );

/** Deletes a voice profile, including its voice print and enrollment data. WARNING: This action is not reversible. Success means AWS accepted the request. */
export const makeDeleteVoiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteVoiceProfileOperation()),
  );

/** Deletes all voice profiles in the domain. WARNING: This action is not reversible. Success means AWS accepted the request. */
export const makeDeleteVoiceProfileDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceProfileDomainOperation(),
    ),
  );

/** Disassociates the specified phone numbers from the specified Amazon Chime SDK Voice Connector. */
export const makeDisassociatePhoneNumbersFromVoiceConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      disassociatePhoneNumbersFromVoiceConnectorOperation(),
    ),
  );

/** Disassociates the specified phone numbers from the specified Amazon Chime SDK Voice Connector group. */
export const makeDisassociatePhoneNumbersFromVoiceConnectorGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      disassociatePhoneNumbersFromVoiceConnectorGroupOperation(),
    ),
  );

/** Retrieves the global settings for the Amazon Chime SDK Voice Connectors in an AWS account. */
export const makeGetGlobalSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getGlobalSettingsOperation()),
  );

/** Retrieves details for the specified phone number ID, such as associations, capabilities, and product type. */
export const makeGetPhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getPhoneNumberOperation()),
  );

/** Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status. */
export const makeGetPhoneNumberOrder = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getPhoneNumberOrderOperation()),
  );

/** Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name. */
export const makeGetPhoneNumberSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getPhoneNumberSettingsOperation()),
  );

/** Retrieves the specified proxy session details for the specified Amazon Chime SDK Voice Connector. */
export const makeGetProxySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getProxySessionOperation()),
  );

/** Retrieves the information for a SIP media application, including name, AWS Region, and endpoints. */
export const makeGetSipMediaApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getSipMediaApplicationOperation()),
  );

/** Gets the Alexa Skill configuration for the SIP media application. */
export const makeGetSipMediaApplicationAlexaSkillConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getSipMediaApplicationAlexaSkillConfigurationOperation(),
    ),
  );

/** Retrieves the logging configuration for the specified SIP media application. */
export const makeGetSipMediaApplicationLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getSipMediaApplicationLoggingConfigurationOperation(),
    ),
  );

/** Retrieves the details of a SIP rule, such as the rule ID, name, triggers, and target endpoints. */
export const makeGetSipRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getSipRuleOperation()),
  );

/** Retrieves the details of the specified speaker search task. */
export const makeGetSpeakerSearchTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getSpeakerSearchTaskOperation()),
  );

/** Retrieves details for the specified Amazon Chime SDK Voice Connector, such as timestamps,name, outbound host, and encryption requirements. */
export const makeGetVoiceConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceConnectorOperation()),
  );

/** Retrieves the emergency calling configuration details for the specified Voice Connector. */
export const makeGetVoiceConnectorEmergencyCallingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorEmergencyCallingConfigurationOperation(),
    ),
  );

/** Gets information about an external systems configuration for a Voice Connector. */
export const makeGetVoiceConnectorExternalSystemsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorExternalSystemsConfigurationOperation(),
    ),
  );

/** Retrieves details for the specified Amazon Chime SDK Voice Connector group, such as timestamps,name, and associated VoiceConnectorItems. */
export const makeGetVoiceConnectorGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceConnectorGroupOperation()),
  );

/** Retrieves the logging configuration settings for the specified Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs. */
export const makeGetVoiceConnectorLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorLoggingConfigurationOperation(),
    ),
  );

/** Retrieves the origination settings for the specified Voice Connector. */
export const makeGetVoiceConnectorOrigination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorOriginationOperation(),
    ),
  );

/** Retrieves the proxy configuration details for the specified Amazon Chime SDK Voice Connector. */
export const makeGetVoiceConnectorProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceConnectorProxyOperation()),
  );

/** Retrieves the streaming configuration details for the specified Amazon Chime SDK Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data. */
export const makeGetVoiceConnectorStreamingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorStreamingConfigurationOperation(),
    ),
  );

/** Retrieves the termination setting details for the specified Voice Connector. */
export const makeGetVoiceConnectorTermination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorTerminationOperation(),
    ),
  );

/** Retrieves information about the last time a SIP OPTIONS ping was received from your SIP infrastructure for the specified Amazon Chime SDK Voice Connector. */
export const makeGetVoiceConnectorTerminationHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorTerminationHealthOperation(),
    ),
  );

/** Retrieves the details of the specified voice profile. */
export const makeGetVoiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceProfileOperation()),
  );

/** Retrieves the details of the specified voice profile domain. */
export const makeGetVoiceProfileDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceProfileDomainOperation()),
  );

/** Retrieves the details of a voice tone analysis task. */
export const makeGetVoiceToneAnalysisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Lists the available AWS Regions in which you can create an Amazon Chime SDK Voice Connector. */
export const makeListAvailableVoiceConnectorRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listAvailableVoiceConnectorRegionsOperation(),
    ),
  );

/** Lists the phone numbers for an administrator's Amazon Chime SDK account. This call returns one page. Use listPhoneNumberOrdersPages to read subsequent pages. */
export const makeListPhoneNumberOrders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listPhoneNumberOrdersOperation()),
  );

/** Lists the phone numbers for the specified Amazon Chime SDK account, Amazon Chime SDK user, Amazon Chime SDK Voice Connector, or Amazon Chime SDK Voice Connector group. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
export const makeListPhoneNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listPhoneNumbersOperation()),
  );

/** Lists the proxy sessions for the specified Amazon Chime SDK Voice Connector. This call returns one page. Use listProxySessionsPages to read subsequent pages. */
export const makeListProxySessions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listProxySessionsOperation()),
  );

/** Lists the SIP media applications under the administrator's AWS account. This call returns one page. Use listSipMediaApplicationsPages to read subsequent pages. */
export const makeListSipMediaApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listSipMediaApplicationsOperation(),
    ),
  );

/** Lists the SIP rules under the administrator's AWS account. This call returns one page. Use listSipRulesPages to read subsequent pages. */
export const makeListSipRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listSipRulesOperation()),
  );

/** Lists the countries that you can order phone numbers from. */
export const makeListSupportedPhoneNumberCountries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listSupportedPhoneNumberCountriesOperation(),
    ),
  );

/** Returns a list of the tags in a given resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listTagsForResourceOperation()),
  );

/** Lists the Amazon Chime SDK Voice Connector groups in the administrator's AWS account. This call returns one page. Use listVoiceConnectorGroupsPages to read subsequent pages. */
export const makeListVoiceConnectorGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listVoiceConnectorGroupsOperation(),
    ),
  );

/** Lists the SIP credentials for the specified Amazon Chime SDK Voice Connector. */
export const makeListVoiceConnectorTerminationCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listVoiceConnectorTerminationCredentialsOperation(),
    ),
  );

/** Lists the Amazon Chime SDK Voice Connectors in the administrators AWS account. This call returns one page. Use listVoiceConnectorsPages to read subsequent pages. */
export const makeListVoiceConnectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listVoiceConnectorsOperation()),
  );

/** Lists the specified voice profile domains in the administrator's AWS account. This call returns one page. Use listVoiceProfileDomainsPages to read subsequent pages. */
export const makeListVoiceProfileDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listVoiceProfileDomainsOperation()),
  );

/** Lists the voice profiles in a voice profile domain. This call returns one page. Use listVoiceProfilesPages to read subsequent pages. */
export const makeListVoiceProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listVoiceProfilesOperation()),
  );

/** Updates the Alexa Skill configuration for the SIP media application. */
export const makePutSipMediaApplicationAlexaSkillConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putSipMediaApplicationAlexaSkillConfigurationOperation(),
    ),
  );

/** Updates the logging configuration for the specified SIP media application. */
export const makePutSipMediaApplicationLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putSipMediaApplicationLoggingConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's emergency calling configuration. */
export const makePutVoiceConnectorEmergencyCallingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorEmergencyCallingConfigurationOperation(),
    ),
  );

/** Adds an external systems configuration to a Voice Connector. */
export const makePutVoiceConnectorExternalSystemsConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorExternalSystemsConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's logging configuration. */
export const makePutVoiceConnectorLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorLoggingConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's origination settings. */
export const makePutVoiceConnectorOrigination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorOriginationOperation(),
    ),
  );

/** Puts the specified proxy configuration to the specified Amazon Chime SDK Voice Connector. */
export const makePutVoiceConnectorProxy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(putVoiceConnectorProxyOperation()),
  );

/** Updates a Voice Connector's streaming configuration settings. */
export const makePutVoiceConnectorStreamingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorStreamingConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's termination settings. */
export const makePutVoiceConnectorTermination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorTerminationOperation(),
    ),
  );

/** Updates a Voice Connector's termination credentials. Success means AWS accepted the request. */
export const makePutVoiceConnectorTerminationCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorTerminationCredentialsOperation(),
    ),
  );

/** Restores a deleted phone number. */
export const makeRestorePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(restorePhoneNumberOperation()),
  );

/** Searches the provisioned phone numbers in an organization. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
export const makeSearchAvailablePhoneNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      searchAvailablePhoneNumbersOperation(),
    ),
  );

/** Starts a speaker search task. */
export const makeStartSpeakerSearchTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(startSpeakerSearchTaskOperation()),
  );

/** Starts a voice tone analysis task. For more information about voice tone analysis, see Using Amazon Chime SDK voice analytics in the Amazon Chime SDK Developer Guide. */
export const makeStartVoiceToneAnalysisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      startVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Stops a speaker search task. Success means AWS accepted the request. */
export const makeStopSpeakerSearchTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(stopSpeakerSearchTaskOperation()),
  );

/** Stops a voice tone analysis task. Success means AWS accepted the request. */
export const makeStopVoiceToneAnalysisTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      stopVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Adds a tag to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(untagResourceOperation()),
  );

/** Updates global settings for the Amazon Chime SDK Voice Connectors in an AWS account. Success means AWS accepted the request. */
export const makeUpdateGlobalSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateGlobalSettingsOperation()),
  );

/** Updates phone number details, such as product type, calling name, or phone number name for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type, calling name, or phone number name in one action. */
export const makeUpdatePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updatePhoneNumberOperation()),
  );

/** Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update. Success means AWS accepted the request. */
export const makeUpdatePhoneNumberSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updatePhoneNumberSettingsOperation(),
    ),
  );

/** Updates the specified proxy session details, such as voice or SMS capabilities. */
export const makeUpdateProxySession = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateProxySessionOperation()),
  );

/** Updates the details of the specified SIP media application. */
export const makeUpdateSipMediaApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateSipMediaApplicationOperation(),
    ),
  );

/** Invokes the AWS Lambda function associated with the SIP media application and transaction ID in an update request. The Lambda function can then return a new set of actions. */
export const makeUpdateSipMediaApplicationCall = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateSipMediaApplicationCallOperation(),
    ),
  );

/** Updates the details of the specified SIP rule. */
export const makeUpdateSipRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateSipRuleOperation()),
  );

/** Updates the details for the specified Amazon Chime SDK Voice Connector. */
export const makeUpdateVoiceConnector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateVoiceConnectorOperation()),
  );

/** Updates the settings for the specified Amazon Chime SDK Voice Connector group. */
export const makeUpdateVoiceConnectorGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateVoiceConnectorGroupOperation(),
    ),
  );

/** Updates the specified voice profile’s voice print and refreshes its expiration timestamp. */
export const makeUpdateVoiceProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateVoiceProfileOperation()),
  );

/** Updates the settings for the specified voice profile domain. */
export const makeUpdateVoiceProfileDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateVoiceProfileDomainOperation(),
    ),
  );

/** Validates an address to be used for 911 calls made with Amazon Chime SDK Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point. */
export const makeValidateE911Address = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(validateE911AddressOperation()),
  );

/** The makeChimeSDKVoiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeSDKVoiceClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(chimeSdkVoiceService);
    const bindOperationPages = aws.bindOperationPages(chimeSdkVoiceService);
    const listPhoneNumberOrdersOperationDefinition =
      listPhoneNumberOrdersOperation();
    const listPhoneNumbersOperationDefinition = listPhoneNumbersOperation();
    const listProxySessionsOperationDefinition = listProxySessionsOperation();
    const listSipMediaApplicationsOperationDefinition =
      listSipMediaApplicationsOperation();
    const listSipRulesOperationDefinition = listSipRulesOperation();
    const listVoiceConnectorGroupsOperationDefinition =
      listVoiceConnectorGroupsOperation();
    const listVoiceConnectorsOperationDefinition =
      listVoiceConnectorsOperation();
    const listVoiceProfileDomainsOperationDefinition =
      listVoiceProfileDomainsOperation();
    const listVoiceProfilesOperationDefinition = listVoiceProfilesOperation();
    const searchAvailablePhoneNumbersOperationDefinition =
      searchAvailablePhoneNumbersOperation();
    return {
      /** Associates phone numbers with the specified Amazon Chime SDK Voice Connector. */
      associatePhoneNumbersWithVoiceConnector: bindOperation(
        associatePhoneNumbersWithVoiceConnectorOperation(),
      ),
      /** Associates phone numbers with the specified Amazon Chime SDK Voice Connector group. */
      associatePhoneNumbersWithVoiceConnectorGroup: bindOperation(
        associatePhoneNumbersWithVoiceConnectorGroupOperation(),
      ),
      /** Moves phone numbers into the Deletion queue. Phone numbers must be disassociated from any users or Amazon Chime SDK Voice Connectors before they can be deleted. */
      batchDeletePhoneNumber: bindOperation(batchDeletePhoneNumberOperation()),
      /** Updates phone number product types, calling names, or phone number names. You can update one attribute at a time for each UpdatePhoneNumberRequestItem. For example, you can update the product type, the calling name, or phone name. */
      batchUpdatePhoneNumber: bindOperation(batchUpdatePhoneNumberOperation()),
      /** Creates an order for phone numbers to be provisioned. For numbers outside the U.S., you must use the Amazon Chime SDK SIP media application dial-in product type. */
      createPhoneNumberOrder: bindOperation(createPhoneNumberOrderOperation()),
      /** Creates a proxy session for the specified Amazon Chime SDK Voice Connector for the specified participant phone numbers. */
      createProxySession: bindOperation(createProxySessionOperation()),
      /** Creates a SIP media application. For more information about SIP media applications, see Managing SIP media applications and rules in the Amazon Chime SDK Administrator Guide. */
      createSipMediaApplication: bindOperation(
        createSipMediaApplicationOperation(),
      ),
      /** Creates an outbound call to a phone number from the phone number specified in the request, and it invokes the endpoint of the specified sipMediaApplicationId. */
      createSipMediaApplicationCall: bindOperation(
        createSipMediaApplicationCallOperation(),
      ),
      /** Creates a SIP rule, which can be used to run a SIP media application as a target for a specific trigger type. For more information about SIP rules, see Managing SIP media applications and rules in the Amazon Chime SDK Administrator Guide. */
      createSipRule: bindOperation(createSipRuleOperation()),
      /** Creates an Amazon Chime SDK Voice Connector. For more information about Voice Connectors, see Managing Amazon Chime SDK Voice Connector groups in the Amazon Chime SDK Administrator Guide. */
      createVoiceConnector: bindOperation(createVoiceConnectorOperation()),
      /** Creates an Amazon Chime SDK Voice Connector group under the administrator's AWS account. You can associate Amazon Chime SDK Voice Connectors with the Voice Connector group by including VoiceConnectorItems in the request. */
      createVoiceConnectorGroup: bindOperation(
        createVoiceConnectorGroupOperation(),
      ),
      /** Creates a voice profile, which consists of an enrolled user and their latest voice print. */
      createVoiceProfile: bindOperation(createVoiceProfileOperation()),
      /** Creates a voice profile domain, a collection of voice profiles, their voice prints, and encrypted enrollment audio. */
      createVoiceProfileDomain: bindOperation(
        createVoiceProfileDomainOperation(),
      ),
      /** Moves the specified phone number into the Deletion queue. A phone number must be disassociated from any users or Amazon Chime SDK Voice Connectors before it can be deleted. Success means AWS accepted the request. */
      deletePhoneNumber: bindOperation(deletePhoneNumberOperation()),
      /** Deletes the specified proxy session from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
      deleteProxySession: bindOperation(deleteProxySessionOperation()),
      /** Deletes a SIP media application. Success means AWS accepted the request. */
      deleteSipMediaApplication: bindOperation(
        deleteSipMediaApplicationOperation(),
      ),
      /** Deletes a SIP rule. Success means AWS accepted the request. */
      deleteSipRule: bindOperation(deleteSipRuleOperation()),
      /** Deletes an Amazon Chime SDK Voice Connector. Any phone numbers associated with the Amazon Chime SDK Voice Connector must be disassociated from it before it can be deleted. Success means AWS accepted the request. */
      deleteVoiceConnector: bindOperation(deleteVoiceConnectorOperation()),
      /** Deletes the emergency calling details from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
      deleteVoiceConnectorEmergencyCallingConfiguration: bindOperation(
        deleteVoiceConnectorEmergencyCallingConfigurationOperation(),
      ),
      /** Deletes the external systems configuration for a Voice Connector. Success means AWS accepted the request. */
      deleteVoiceConnectorExternalSystemsConfiguration: bindOperation(
        deleteVoiceConnectorExternalSystemsConfigurationOperation(),
      ),
      /** Deletes an Amazon Chime SDK Voice Connector group. Any VoiceConnectorItems and phone numbers associated with the group must be removed before it can be deleted. Success means AWS accepted the request. */
      deleteVoiceConnectorGroup: bindOperation(
        deleteVoiceConnectorGroupOperation(),
      ),
      /** Deletes the origination settings for the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
      deleteVoiceConnectorOrigination: bindOperation(
        deleteVoiceConnectorOriginationOperation(),
      ),
      /** Deletes the proxy configuration from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
      deleteVoiceConnectorProxy: bindOperation(
        deleteVoiceConnectorProxyOperation(),
      ),
      /** Deletes a Voice Connector's streaming configuration. Success means AWS accepted the request. */
      deleteVoiceConnectorStreamingConfiguration: bindOperation(
        deleteVoiceConnectorStreamingConfigurationOperation(),
      ),
      /** Deletes the termination settings for the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
      deleteVoiceConnectorTermination: bindOperation(
        deleteVoiceConnectorTerminationOperation(),
      ),
      /** Deletes the specified SIP credentials used by your equipment to authenticate during call termination. Success means AWS accepted the request. */
      deleteVoiceConnectorTerminationCredentials: bindOperation(
        deleteVoiceConnectorTerminationCredentialsOperation(),
      ),
      /** Deletes a voice profile, including its voice print and enrollment data. WARNING: This action is not reversible. Success means AWS accepted the request. */
      deleteVoiceProfile: bindOperation(deleteVoiceProfileOperation()),
      /** Deletes all voice profiles in the domain. WARNING: This action is not reversible. Success means AWS accepted the request. */
      deleteVoiceProfileDomain: bindOperation(
        deleteVoiceProfileDomainOperation(),
      ),
      /** Disassociates the specified phone numbers from the specified Amazon Chime SDK Voice Connector. */
      disassociatePhoneNumbersFromVoiceConnector: bindOperation(
        disassociatePhoneNumbersFromVoiceConnectorOperation(),
      ),
      /** Disassociates the specified phone numbers from the specified Amazon Chime SDK Voice Connector group. */
      disassociatePhoneNumbersFromVoiceConnectorGroup: bindOperation(
        disassociatePhoneNumbersFromVoiceConnectorGroupOperation(),
      ),
      /** Retrieves the global settings for the Amazon Chime SDK Voice Connectors in an AWS account. */
      getGlobalSettings: bindOperation(getGlobalSettingsOperation()),
      /** Retrieves details for the specified phone number ID, such as associations, capabilities, and product type. */
      getPhoneNumber: bindOperation(getPhoneNumberOperation()),
      /** Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status. */
      getPhoneNumberOrder: bindOperation(getPhoneNumberOrderOperation()),
      /** Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name. */
      getPhoneNumberSettings: bindOperation(getPhoneNumberSettingsOperation()),
      /** Retrieves the specified proxy session details for the specified Amazon Chime SDK Voice Connector. */
      getProxySession: bindOperation(getProxySessionOperation()),
      /** Retrieves the information for a SIP media application, including name, AWS Region, and endpoints. */
      getSipMediaApplication: bindOperation(getSipMediaApplicationOperation()),
      /** Gets the Alexa Skill configuration for the SIP media application. */
      getSipMediaApplicationAlexaSkillConfiguration: bindOperation(
        getSipMediaApplicationAlexaSkillConfigurationOperation(),
      ),
      /** Retrieves the logging configuration for the specified SIP media application. */
      getSipMediaApplicationLoggingConfiguration: bindOperation(
        getSipMediaApplicationLoggingConfigurationOperation(),
      ),
      /** Retrieves the details of a SIP rule, such as the rule ID, name, triggers, and target endpoints. */
      getSipRule: bindOperation(getSipRuleOperation()),
      /** Retrieves the details of the specified speaker search task. */
      getSpeakerSearchTask: bindOperation(getSpeakerSearchTaskOperation()),
      /** Retrieves details for the specified Amazon Chime SDK Voice Connector, such as timestamps,name, outbound host, and encryption requirements. */
      getVoiceConnector: bindOperation(getVoiceConnectorOperation()),
      /** Retrieves the emergency calling configuration details for the specified Voice Connector. */
      getVoiceConnectorEmergencyCallingConfiguration: bindOperation(
        getVoiceConnectorEmergencyCallingConfigurationOperation(),
      ),
      /** Gets information about an external systems configuration for a Voice Connector. */
      getVoiceConnectorExternalSystemsConfiguration: bindOperation(
        getVoiceConnectorExternalSystemsConfigurationOperation(),
      ),
      /** Retrieves details for the specified Amazon Chime SDK Voice Connector group, such as timestamps,name, and associated VoiceConnectorItems. */
      getVoiceConnectorGroup: bindOperation(getVoiceConnectorGroupOperation()),
      /** Retrieves the logging configuration settings for the specified Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs. */
      getVoiceConnectorLoggingConfiguration: bindOperation(
        getVoiceConnectorLoggingConfigurationOperation(),
      ),
      /** Retrieves the origination settings for the specified Voice Connector. */
      getVoiceConnectorOrigination: bindOperation(
        getVoiceConnectorOriginationOperation(),
      ),
      /** Retrieves the proxy configuration details for the specified Amazon Chime SDK Voice Connector. */
      getVoiceConnectorProxy: bindOperation(getVoiceConnectorProxyOperation()),
      /** Retrieves the streaming configuration details for the specified Amazon Chime SDK Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data. */
      getVoiceConnectorStreamingConfiguration: bindOperation(
        getVoiceConnectorStreamingConfigurationOperation(),
      ),
      /** Retrieves the termination setting details for the specified Voice Connector. */
      getVoiceConnectorTermination: bindOperation(
        getVoiceConnectorTerminationOperation(),
      ),
      /** Retrieves information about the last time a SIP OPTIONS ping was received from your SIP infrastructure for the specified Amazon Chime SDK Voice Connector. */
      getVoiceConnectorTerminationHealth: bindOperation(
        getVoiceConnectorTerminationHealthOperation(),
      ),
      /** Retrieves the details of the specified voice profile. */
      getVoiceProfile: bindOperation(getVoiceProfileOperation()),
      /** Retrieves the details of the specified voice profile domain. */
      getVoiceProfileDomain: bindOperation(getVoiceProfileDomainOperation()),
      /** Retrieves the details of a voice tone analysis task. */
      getVoiceToneAnalysisTask: bindOperation(
        getVoiceToneAnalysisTaskOperation(),
      ),
      /** Lists the available AWS Regions in which you can create an Amazon Chime SDK Voice Connector. */
      listAvailableVoiceConnectorRegions: bindOperation(
        listAvailableVoiceConnectorRegionsOperation(),
      ),
      /** Lists the phone numbers for an administrator's Amazon Chime SDK account. This call returns one page. Use listPhoneNumberOrdersPages to read subsequent pages. */
      listPhoneNumberOrders: bindOperation(
        listPhoneNumberOrdersOperationDefinition,
      ),
      /** Lists the phone numbers for the specified Amazon Chime SDK account, Amazon Chime SDK user, Amazon Chime SDK Voice Connector, or Amazon Chime SDK Voice Connector group. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
      listPhoneNumbers: bindOperation(listPhoneNumbersOperationDefinition),
      /** Lists the proxy sessions for the specified Amazon Chime SDK Voice Connector. This call returns one page. Use listProxySessionsPages to read subsequent pages. */
      listProxySessions: bindOperation(listProxySessionsOperationDefinition),
      /** Lists the SIP media applications under the administrator's AWS account. This call returns one page. Use listSipMediaApplicationsPages to read subsequent pages. */
      listSipMediaApplications: bindOperation(
        listSipMediaApplicationsOperationDefinition,
      ),
      /** Lists the SIP rules under the administrator's AWS account. This call returns one page. Use listSipRulesPages to read subsequent pages. */
      listSipRules: bindOperation(listSipRulesOperationDefinition),
      /** Lists the countries that you can order phone numbers from. */
      listSupportedPhoneNumberCountries: bindOperation(
        listSupportedPhoneNumberCountriesOperation(),
      ),
      /** Returns a list of the tags in a given resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the Amazon Chime SDK Voice Connector groups in the administrator's AWS account. This call returns one page. Use listVoiceConnectorGroupsPages to read subsequent pages. */
      listVoiceConnectorGroups: bindOperation(
        listVoiceConnectorGroupsOperationDefinition,
      ),
      /** Lists the SIP credentials for the specified Amazon Chime SDK Voice Connector. */
      listVoiceConnectorTerminationCredentials: bindOperation(
        listVoiceConnectorTerminationCredentialsOperation(),
      ),
      /** Lists the Amazon Chime SDK Voice Connectors in the administrators AWS account. This call returns one page. Use listVoiceConnectorsPages to read subsequent pages. */
      listVoiceConnectors: bindOperation(
        listVoiceConnectorsOperationDefinition,
      ),
      /** Lists the specified voice profile domains in the administrator's AWS account. This call returns one page. Use listVoiceProfileDomainsPages to read subsequent pages. */
      listVoiceProfileDomains: bindOperation(
        listVoiceProfileDomainsOperationDefinition,
      ),
      /** Lists the voice profiles in a voice profile domain. This call returns one page. Use listVoiceProfilesPages to read subsequent pages. */
      listVoiceProfiles: bindOperation(listVoiceProfilesOperationDefinition),
      /** Updates the Alexa Skill configuration for the SIP media application. */
      putSipMediaApplicationAlexaSkillConfiguration: bindOperation(
        putSipMediaApplicationAlexaSkillConfigurationOperation(),
      ),
      /** Updates the logging configuration for the specified SIP media application. */
      putSipMediaApplicationLoggingConfiguration: bindOperation(
        putSipMediaApplicationLoggingConfigurationOperation(),
      ),
      /** Updates a Voice Connector's emergency calling configuration. */
      putVoiceConnectorEmergencyCallingConfiguration: bindOperation(
        putVoiceConnectorEmergencyCallingConfigurationOperation(),
      ),
      /** Adds an external systems configuration to a Voice Connector. */
      putVoiceConnectorExternalSystemsConfiguration: bindOperation(
        putVoiceConnectorExternalSystemsConfigurationOperation(),
      ),
      /** Updates a Voice Connector's logging configuration. */
      putVoiceConnectorLoggingConfiguration: bindOperation(
        putVoiceConnectorLoggingConfigurationOperation(),
      ),
      /** Updates a Voice Connector's origination settings. */
      putVoiceConnectorOrigination: bindOperation(
        putVoiceConnectorOriginationOperation(),
      ),
      /** Puts the specified proxy configuration to the specified Amazon Chime SDK Voice Connector. */
      putVoiceConnectorProxy: bindOperation(putVoiceConnectorProxyOperation()),
      /** Updates a Voice Connector's streaming configuration settings. */
      putVoiceConnectorStreamingConfiguration: bindOperation(
        putVoiceConnectorStreamingConfigurationOperation(),
      ),
      /** Updates a Voice Connector's termination settings. */
      putVoiceConnectorTermination: bindOperation(
        putVoiceConnectorTerminationOperation(),
      ),
      /** Updates a Voice Connector's termination credentials. Success means AWS accepted the request. */
      putVoiceConnectorTerminationCredentials: bindOperation(
        putVoiceConnectorTerminationCredentialsOperation(),
      ),
      /** Restores a deleted phone number. */
      restorePhoneNumber: bindOperation(restorePhoneNumberOperation()),
      /** Searches the provisioned phone numbers in an organization. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
      searchAvailablePhoneNumbers: bindOperation(
        searchAvailablePhoneNumbersOperationDefinition,
      ),
      /** Starts a speaker search task. */
      startSpeakerSearchTask: bindOperation(startSpeakerSearchTaskOperation()),
      /** Starts a voice tone analysis task. For more information about voice tone analysis, see Using Amazon Chime SDK voice analytics in the Amazon Chime SDK Developer Guide. */
      startVoiceToneAnalysisTask: bindOperation(
        startVoiceToneAnalysisTaskOperation(),
      ),
      /** Stops a speaker search task. Success means AWS accepted the request. */
      stopSpeakerSearchTask: bindOperation(stopSpeakerSearchTaskOperation()),
      /** Stops a voice tone analysis task. Success means AWS accepted the request. */
      stopVoiceToneAnalysisTask: bindOperation(
        stopVoiceToneAnalysisTaskOperation(),
      ),
      /** Adds a tag to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates global settings for the Amazon Chime SDK Voice Connectors in an AWS account. Success means AWS accepted the request. */
      updateGlobalSettings: bindOperation(updateGlobalSettingsOperation()),
      /** Updates phone number details, such as product type, calling name, or phone number name for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type, calling name, or phone number name in one action. */
      updatePhoneNumber: bindOperation(updatePhoneNumberOperation()),
      /** Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update. Success means AWS accepted the request. */
      updatePhoneNumberSettings: bindOperation(
        updatePhoneNumberSettingsOperation(),
      ),
      /** Updates the specified proxy session details, such as voice or SMS capabilities. */
      updateProxySession: bindOperation(updateProxySessionOperation()),
      /** Updates the details of the specified SIP media application. */
      updateSipMediaApplication: bindOperation(
        updateSipMediaApplicationOperation(),
      ),
      /** Invokes the AWS Lambda function associated with the SIP media application and transaction ID in an update request. The Lambda function can then return a new set of actions. */
      updateSipMediaApplicationCall: bindOperation(
        updateSipMediaApplicationCallOperation(),
      ),
      /** Updates the details of the specified SIP rule. */
      updateSipRule: bindOperation(updateSipRuleOperation()),
      /** Updates the details for the specified Amazon Chime SDK Voice Connector. */
      updateVoiceConnector: bindOperation(updateVoiceConnectorOperation()),
      /** Updates the settings for the specified Amazon Chime SDK Voice Connector group. */
      updateVoiceConnectorGroup: bindOperation(
        updateVoiceConnectorGroupOperation(),
      ),
      /** Updates the specified voice profile’s voice print and refreshes its expiration timestamp. */
      updateVoiceProfile: bindOperation(updateVoiceProfileOperation()),
      /** Updates the settings for the specified voice profile domain. */
      updateVoiceProfileDomain: bindOperation(
        updateVoiceProfileDomainOperation(),
      ),
      /** Validates an address to be used for 911 calls made with Amazon Chime SDK Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point. */
      validateE911Address: bindOperation(validateE911AddressOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPhoneNumberOrdersPages: bindOperationPages(
        listPhoneNumberOrdersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPhoneNumbersPages: bindOperationPages(
        listPhoneNumbersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProxySessionsPages: bindOperationPages(
        listProxySessionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSipMediaApplicationsPages: bindOperationPages(
        listSipMediaApplicationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSipRulesPages: bindOperationPages(listSipRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVoiceConnectorGroupsPages: bindOperationPages(
        listVoiceConnectorGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVoiceConnectorsPages: bindOperationPages(
        listVoiceConnectorsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVoiceProfileDomainsPages: bindOperationPages(
        listVoiceProfileDomainsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVoiceProfilesPages: bindOperationPages(
        listVoiceProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchAvailablePhoneNumbersPages: bindOperationPages(
        searchAvailablePhoneNumbersOperationDefinition,
      ),
    };
  },
);
