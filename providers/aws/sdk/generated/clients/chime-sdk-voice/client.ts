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
  AccessDeniedException,
  AssociatePhoneNumbersWithVoiceConnectorGroupRequest,
  AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent,
  AssociatePhoneNumbersWithVoiceConnectorRequest,
  AssociatePhoneNumbersWithVoiceConnectorResponseContent,
  BadRequestException,
  BatchDeletePhoneNumberRequest,
  BatchDeletePhoneNumberResponseContent,
  BatchUpdatePhoneNumberRequest,
  BatchUpdatePhoneNumberResponseContent,
  ConflictException,
  CreatePhoneNumberOrderRequest,
  CreatePhoneNumberOrderResponseContent,
  CreateProxySessionRequest,
  CreateProxySessionResponseContent,
  CreateSipMediaApplicationCallRequest,
  CreateSipMediaApplicationCallResponseContent,
  CreateSipMediaApplicationRequest,
  CreateSipMediaApplicationResponseContent,
  CreateSipRuleRequest,
  CreateSipRuleResponseContent,
  CreateVoiceConnectorGroupRequest,
  CreateVoiceConnectorGroupResponseContent,
  CreateVoiceConnectorRequest,
  CreateVoiceConnectorResponseContent,
  CreateVoiceProfileDomainRequest,
  CreateVoiceProfileDomainResponseContent,
  CreateVoiceProfileRequest,
  CreateVoiceProfileResponseContent,
  DeletePhoneNumberRequest,
  DeleteProxySessionRequest,
  DeleteSipMediaApplicationRequest,
  DeleteSipRuleRequest,
  DeleteVoiceConnectorEmergencyCallingConfigurationRequest,
  DeleteVoiceConnectorExternalSystemsConfigurationRequest,
  DeleteVoiceConnectorGroupRequest,
  DeleteVoiceConnectorOriginationRequest,
  DeleteVoiceConnectorProxyRequest,
  DeleteVoiceConnectorRequest,
  DeleteVoiceConnectorStreamingConfigurationRequest,
  DeleteVoiceConnectorTerminationCredentialsRequest,
  DeleteVoiceConnectorTerminationRequest,
  DeleteVoiceProfileDomainRequest,
  DeleteVoiceProfileRequest,
  DisassociatePhoneNumbersFromVoiceConnectorGroupRequest,
  DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent,
  DisassociatePhoneNumbersFromVoiceConnectorRequest,
  DisassociatePhoneNumbersFromVoiceConnectorResponseContent,
  ForbiddenException,
  GetGlobalSettingsResponseContent,
  GetPhoneNumberOrderRequest,
  GetPhoneNumberOrderResponseContent,
  GetPhoneNumberRequest,
  GetPhoneNumberResponseContent,
  GetPhoneNumberSettingsResponseContent,
  GetProxySessionRequest,
  GetProxySessionResponseContent,
  GetSipMediaApplicationAlexaSkillConfigurationRequest,
  GetSipMediaApplicationAlexaSkillConfigurationResponseContent,
  GetSipMediaApplicationLoggingConfigurationRequest,
  GetSipMediaApplicationLoggingConfigurationResponseContent,
  GetSipMediaApplicationRequest,
  GetSipMediaApplicationResponseContent,
  GetSipRuleRequest,
  GetSipRuleResponseContent,
  GetSpeakerSearchTaskRequest,
  GetSpeakerSearchTaskResponseContent,
  GetVoiceConnectorEmergencyCallingConfigurationRequest,
  GetVoiceConnectorEmergencyCallingConfigurationResponseContent,
  GetVoiceConnectorExternalSystemsConfigurationRequest,
  GetVoiceConnectorExternalSystemsConfigurationResponseContent,
  GetVoiceConnectorGroupRequest,
  GetVoiceConnectorGroupResponseContent,
  GetVoiceConnectorLoggingConfigurationRequest,
  GetVoiceConnectorLoggingConfigurationResponseContent,
  GetVoiceConnectorOriginationRequest,
  GetVoiceConnectorOriginationResponseContent,
  GetVoiceConnectorProxyRequest,
  GetVoiceConnectorProxyResponseContent,
  GetVoiceConnectorRequest,
  GetVoiceConnectorResponseContent,
  GetVoiceConnectorStreamingConfigurationRequest,
  GetVoiceConnectorStreamingConfigurationResponseContent,
  GetVoiceConnectorTerminationHealthRequest,
  GetVoiceConnectorTerminationHealthResponseContent,
  GetVoiceConnectorTerminationRequest,
  GetVoiceConnectorTerminationResponseContent,
  GetVoiceProfileDomainRequest,
  GetVoiceProfileDomainResponseContent,
  GetVoiceProfileRequest,
  GetVoiceProfileResponseContent,
  GetVoiceToneAnalysisTaskRequest,
  GetVoiceToneAnalysisTaskResponseContent,
  GoneException,
  ListAvailableVoiceConnectorRegionsResponseContent,
  ListPhoneNumberOrdersRequest,
  ListPhoneNumberOrdersResponseContent,
  ListPhoneNumbersRequest,
  ListPhoneNumbersResponseContent,
  ListProxySessionsRequest,
  ListProxySessionsResponseContent,
  ListSipMediaApplicationsRequest,
  ListSipMediaApplicationsResponseContent,
  ListSipRulesRequest,
  ListSipRulesResponseContent,
  ListSupportedPhoneNumberCountriesRequest,
  ListSupportedPhoneNumberCountriesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListVoiceConnectorGroupsRequest,
  ListVoiceConnectorGroupsResponseContent,
  ListVoiceConnectorsRequest,
  ListVoiceConnectorsResponseContent,
  ListVoiceConnectorTerminationCredentialsRequest,
  ListVoiceConnectorTerminationCredentialsResponseContent,
  ListVoiceProfileDomainsRequest,
  ListVoiceProfileDomainsResponseContent,
  ListVoiceProfilesRequest,
  ListVoiceProfilesResponseContent,
  NotFoundException,
  PutSipMediaApplicationAlexaSkillConfigurationRequest,
  PutSipMediaApplicationAlexaSkillConfigurationResponseContent,
  PutSipMediaApplicationLoggingConfigurationRequest,
  PutSipMediaApplicationLoggingConfigurationResponseContent,
  PutVoiceConnectorEmergencyCallingConfigurationRequest,
  PutVoiceConnectorEmergencyCallingConfigurationResponseContent,
  PutVoiceConnectorExternalSystemsConfigurationRequest,
  PutVoiceConnectorExternalSystemsConfigurationResponseContent,
  PutVoiceConnectorLoggingConfigurationRequest,
  PutVoiceConnectorLoggingConfigurationResponseContent,
  PutVoiceConnectorOriginationRequest,
  PutVoiceConnectorOriginationResponseContent,
  PutVoiceConnectorProxyRequest,
  PutVoiceConnectorProxyResponseContent,
  PutVoiceConnectorStreamingConfigurationRequest,
  PutVoiceConnectorStreamingConfigurationResponseContent,
  PutVoiceConnectorTerminationCredentialsRequest,
  PutVoiceConnectorTerminationRequest,
  PutVoiceConnectorTerminationResponseContent,
  ResourceLimitExceededException,
  RestorePhoneNumberRequest,
  RestorePhoneNumberResponseContent,
  SearchAvailablePhoneNumbersRequest,
  SearchAvailablePhoneNumbersResponseContent,
  ServiceFailureException,
  ServiceUnavailableException,
  StartSpeakerSearchTaskRequest,
  StartSpeakerSearchTaskResponseContent,
  StartVoiceToneAnalysisTaskRequest,
  StartVoiceToneAnalysisTaskResponseContent,
  StopSpeakerSearchTaskRequest,
  StopVoiceToneAnalysisTaskRequest,
  TagResourceRequest,
  ThrottledClientException,
  UnauthorizedClientException,
  Unit,
  UnprocessableEntityException,
  UntagResourceRequest,
  UpdateGlobalSettingsRequest,
  UpdatePhoneNumberRequest,
  UpdatePhoneNumberResponseContent,
  UpdatePhoneNumberSettingsRequest,
  UpdateProxySessionRequest,
  UpdateProxySessionResponseContent,
  UpdateSipMediaApplicationCallRequest,
  UpdateSipMediaApplicationCallResponseContent,
  UpdateSipMediaApplicationRequest,
  UpdateSipMediaApplicationResponseContent,
  UpdateSipRuleRequest,
  UpdateSipRuleResponseContent,
  UpdateVoiceConnectorGroupRequest,
  UpdateVoiceConnectorGroupResponseContent,
  UpdateVoiceConnectorRequest,
  UpdateVoiceConnectorResponseContent,
  UpdateVoiceProfileDomainRequest,
  UpdateVoiceProfileDomainResponseContent,
  UpdateVoiceProfileRequest,
  UpdateVoiceProfileResponseContent,
  ValidateE911AddressRequest,
  ValidateE911AddressResponseContent,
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
  schema: AccessDeniedException,
};

const chimeSdkVoiceErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const chimeSdkVoiceErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const chimeSdkVoiceErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const chimeSdkVoiceErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const chimeSdkVoiceErrorServiceFailureException = {
  name: "ServiceFailureException",
  retryable: null,
  schema: ServiceFailureException,
};

const chimeSdkVoiceErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const chimeSdkVoiceErrorThrottledClientException = {
  name: "ThrottledClientException",
  retryable: null,
  schema: ThrottledClientException,
};

const chimeSdkVoiceErrorUnauthorizedClientException = {
  name: "UnauthorizedClientException",
  retryable: null,
  schema: UnauthorizedClientException,
};

const chimeSdkVoiceErrorResourceLimitExceededException = {
  name: "ResourceLimitExceededException",
  retryable: null,
  schema: ResourceLimitExceededException,
};

const chimeSdkVoiceErrorGoneException = {
  name: "GoneException",
  retryable: null,
  schema: GoneException,
};

const chimeSdkVoiceErrorUnprocessableEntityException = {
  name: "UnprocessableEntityException",
  retryable: null,
  schema: UnprocessableEntityException,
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
      params: AssociatePhoneNumbersWithVoiceConnectorRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: AssociatePhoneNumbersWithVoiceConnectorRequest.mapFields(
        pick(["E164PhoneNumbers", "ForceAssociate"]),
      ),
    },
    input: AssociatePhoneNumbersWithVoiceConnectorRequest,
    output: AssociatePhoneNumbersWithVoiceConnectorResponseContent,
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

const associatePhoneNumbersWithVoiceConnectorGroupOperation = () =>
  ({
    name: "AssociatePhoneNumbersWithVoiceConnectorGroup",
    method: "POST",
    path: "/voice-connector-groups/:VoiceConnectorGroupId?operation=associate-phone-numbers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociatePhoneNumbersWithVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorGroupId"]),
      ),
      payload: AssociatePhoneNumbersWithVoiceConnectorGroupRequest.mapFields(
        pick(["E164PhoneNumbers", "ForceAssociate"]),
      ),
    },
    input: AssociatePhoneNumbersWithVoiceConnectorGroupRequest,
    output: AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent,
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
      payload: BatchDeletePhoneNumberRequest.mapFields(
        pick(["PhoneNumberIds"]),
      ),
    },
    input: BatchDeletePhoneNumberRequest,
    output: BatchDeletePhoneNumberResponseContent,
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
      payload: BatchUpdatePhoneNumberRequest.mapFields(
        pick(["UpdatePhoneNumberRequestItems"]),
      ),
    },
    input: BatchUpdatePhoneNumberRequest,
    output: BatchUpdatePhoneNumberResponseContent,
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
      payload: CreatePhoneNumberOrderRequest.mapFields(
        pick(["E164PhoneNumbers", "ProductType", "Name"]),
      ),
    },
    input: CreatePhoneNumberOrderRequest,
    output: CreatePhoneNumberOrderResponseContent,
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
      params: CreateProxySessionRequest.mapFields(pick(["VoiceConnectorId"])),
      payload: CreateProxySessionRequest.mapFields(
        pick([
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
    input: CreateProxySessionRequest,
    output: CreateProxySessionResponseContent,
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
      payload: CreateSipMediaApplicationRequest.mapFields(
        pick(["Endpoints", "AwsRegion", "Tags", "Name"]),
      ),
    },
    input: CreateSipMediaApplicationRequest,
    output: CreateSipMediaApplicationResponseContent,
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
      params: CreateSipMediaApplicationCallRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
      payload: CreateSipMediaApplicationCallRequest.mapFields(
        pick([
          "SipHeaders",
          "FromPhoneNumber",
          "ArgumentsMap",
          "ToPhoneNumber",
        ]),
      ),
    },
    input: CreateSipMediaApplicationCallRequest,
    output: CreateSipMediaApplicationCallResponseContent,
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
      payload: CreateSipRuleRequest.mapFields(
        pick([
          "TriggerType",
          "TriggerValue",
          "TargetApplications",
          "Disabled",
          "Name",
        ]),
      ),
    },
    input: CreateSipRuleRequest,
    output: CreateSipRuleResponseContent,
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
      payload: CreateVoiceConnectorRequest.mapFields(
        pick([
          "RequireEncryption",
          "AwsRegion",
          "NetworkType",
          "Tags",
          "IntegrationType",
          "Name",
        ]),
      ),
    },
    input: CreateVoiceConnectorRequest,
    output: CreateVoiceConnectorResponseContent,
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
      payload: CreateVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorItems", "CallDistributionType", "Name"]),
      ),
    },
    input: CreateVoiceConnectorGroupRequest,
    output: CreateVoiceConnectorGroupResponseContent,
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
      payload: CreateVoiceProfileRequest.mapFields(
        pick(["SpeakerSearchTaskId"]),
      ),
    },
    input: CreateVoiceProfileRequest,
    output: CreateVoiceProfileResponseContent,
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
      payload: CreateVoiceProfileDomainRequest.mapFields(
        pick([
          "ClientRequestToken",
          "Description",
          "ServerSideEncryptionConfiguration",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateVoiceProfileDomainRequest,
    output: CreateVoiceProfileDomainResponseContent,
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
      params: DeletePhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
    },
    input: DeletePhoneNumberRequest,
    output: Empty(204),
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
      params: DeleteProxySessionRequest.mapFields(
        pick(["VoiceConnectorId", "ProxySessionId"]),
      ),
    },
    input: DeleteProxySessionRequest,
    output: Empty(204),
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
      params: DeleteSipMediaApplicationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
    },
    input: DeleteSipMediaApplicationRequest,
    output: Empty(204),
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
      params: DeleteSipRuleRequest.mapFields(pick(["SipRuleId"])),
    },
    input: DeleteSipRuleRequest,
    output: Empty(204),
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
      params: DeleteVoiceConnectorRequest.mapFields(pick(["VoiceConnectorId"])),
    },
    input: DeleteVoiceConnectorRequest,
    output: Empty(204),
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
        DeleteVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
          pick(["VoiceConnectorId"]),
        ),
    },
    input: DeleteVoiceConnectorEmergencyCallingConfigurationRequest,
    output: Empty(204),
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

const deleteVoiceConnectorExternalSystemsConfigurationOperation = () =>
  ({
    name: "DeleteVoiceConnectorExternalSystemsConfiguration",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/external-systems-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: DeleteVoiceConnectorExternalSystemsConfigurationRequest,
    output: Empty(204),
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

const deleteVoiceConnectorGroupOperation = () =>
  ({
    name: "DeleteVoiceConnectorGroup",
    method: "DELETE",
    path: "/voice-connector-groups/:VoiceConnectorGroupId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorGroupId"]),
      ),
    },
    input: DeleteVoiceConnectorGroupRequest,
    output: Empty(204),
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
      params: DeleteVoiceConnectorOriginationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: DeleteVoiceConnectorOriginationRequest,
    output: Empty(204),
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

const deleteVoiceConnectorProxyOperation = () =>
  ({
    name: "DeleteVoiceConnectorProxy",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/programmable-numbers/proxy",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteVoiceConnectorProxyRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: DeleteVoiceConnectorProxyRequest,
    output: Empty(204),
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
      params: DeleteVoiceConnectorStreamingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: DeleteVoiceConnectorStreamingConfigurationRequest,
    output: Empty(204),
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

const deleteVoiceConnectorTerminationOperation = () =>
  ({
    name: "DeleteVoiceConnectorTermination",
    method: "DELETE",
    path: "/voice-connectors/:VoiceConnectorId/termination",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteVoiceConnectorTerminationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: DeleteVoiceConnectorTerminationRequest,
    output: Empty(204),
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

const deleteVoiceConnectorTerminationCredentialsOperation = () =>
  ({
    name: "DeleteVoiceConnectorTerminationCredentials",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/termination/credentials?operation=delete",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteVoiceConnectorTerminationCredentialsRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: DeleteVoiceConnectorTerminationCredentialsRequest.mapFields(
        pick(["Usernames"]),
      ),
    },
    input: DeleteVoiceConnectorTerminationCredentialsRequest,
    output: Empty(204),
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

const deleteVoiceProfileOperation = () =>
  ({
    name: "DeleteVoiceProfile",
    method: "DELETE",
    path: "/voice-profiles/:VoiceProfileId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteVoiceProfileRequest.mapFields(pick(["VoiceProfileId"])),
    },
    input: DeleteVoiceProfileRequest,
    output: Empty(204),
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
      params: DeleteVoiceProfileDomainRequest.mapFields(
        pick(["VoiceProfileDomainId"]),
      ),
    },
    input: DeleteVoiceProfileDomainRequest,
    output: Empty(204),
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
      params: DisassociatePhoneNumbersFromVoiceConnectorRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: DisassociatePhoneNumbersFromVoiceConnectorRequest.mapFields(
        pick(["E164PhoneNumbers"]),
      ),
    },
    input: DisassociatePhoneNumbersFromVoiceConnectorRequest,
    output: DisassociatePhoneNumbersFromVoiceConnectorResponseContent,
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

const disassociatePhoneNumbersFromVoiceConnectorGroupOperation = () =>
  ({
    name: "DisassociatePhoneNumbersFromVoiceConnectorGroup",
    method: "POST",
    path: "/voice-connector-groups/:VoiceConnectorGroupId?operation=disassociate-phone-numbers",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociatePhoneNumbersFromVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorGroupId"]),
      ),
      payload: DisassociatePhoneNumbersFromVoiceConnectorGroupRequest.mapFields(
        pick(["E164PhoneNumbers"]),
      ),
    },
    input: DisassociatePhoneNumbersFromVoiceConnectorGroupRequest,
    output: DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent,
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
    input: Unit,
    output: GetGlobalSettingsResponseContent,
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
      params: GetPhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
    },
    input: GetPhoneNumberRequest,
    output: GetPhoneNumberResponseContent,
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
      params: GetPhoneNumberOrderRequest.mapFields(
        pick(["PhoneNumberOrderId"]),
      ),
    },
    input: GetPhoneNumberOrderRequest,
    output: GetPhoneNumberOrderResponseContent,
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
    input: Unit,
    output: GetPhoneNumberSettingsResponseContent,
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
      params: GetProxySessionRequest.mapFields(
        pick(["VoiceConnectorId", "ProxySessionId"]),
      ),
    },
    input: GetProxySessionRequest,
    output: GetProxySessionResponseContent,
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
      params: GetSipMediaApplicationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
    },
    input: GetSipMediaApplicationRequest,
    output: GetSipMediaApplicationResponseContent,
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
      params: GetSipMediaApplicationAlexaSkillConfigurationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
    },
    input: GetSipMediaApplicationAlexaSkillConfigurationRequest,
    output: GetSipMediaApplicationAlexaSkillConfigurationResponseContent,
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
      params: GetSipMediaApplicationLoggingConfigurationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
    },
    input: GetSipMediaApplicationLoggingConfigurationRequest,
    output: GetSipMediaApplicationLoggingConfigurationResponseContent,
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
      params: GetSipRuleRequest.mapFields(pick(["SipRuleId"])),
    },
    input: GetSipRuleRequest,
    output: GetSipRuleResponseContent,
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
      params: GetSpeakerSearchTaskRequest.mapFields(
        pick(["VoiceConnectorId", "SpeakerSearchTaskId"]),
      ),
    },
    input: GetSpeakerSearchTaskRequest,
    output: GetSpeakerSearchTaskResponseContent,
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
      params: GetVoiceConnectorRequest.mapFields(pick(["VoiceConnectorId"])),
    },
    input: GetVoiceConnectorRequest,
    output: GetVoiceConnectorResponseContent,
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
      params: GetVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorEmergencyCallingConfigurationRequest,
    output: GetVoiceConnectorEmergencyCallingConfigurationResponseContent,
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
      params: GetVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorExternalSystemsConfigurationRequest,
    output: GetVoiceConnectorExternalSystemsConfigurationResponseContent,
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
      params: GetVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorGroupId"]),
      ),
    },
    input: GetVoiceConnectorGroupRequest,
    output: GetVoiceConnectorGroupResponseContent,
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
      params: GetVoiceConnectorLoggingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorLoggingConfigurationRequest,
    output: GetVoiceConnectorLoggingConfigurationResponseContent,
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
      params: GetVoiceConnectorOriginationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorOriginationRequest,
    output: GetVoiceConnectorOriginationResponseContent,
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
      params: GetVoiceConnectorProxyRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorProxyRequest,
    output: GetVoiceConnectorProxyResponseContent,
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
      params: GetVoiceConnectorStreamingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorStreamingConfigurationRequest,
    output: GetVoiceConnectorStreamingConfigurationResponseContent,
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
      params: GetVoiceConnectorTerminationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorTerminationRequest,
    output: GetVoiceConnectorTerminationResponseContent,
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
      params: GetVoiceConnectorTerminationHealthRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: GetVoiceConnectorTerminationHealthRequest,
    output: GetVoiceConnectorTerminationHealthResponseContent,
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
      params: GetVoiceProfileRequest.mapFields(pick(["VoiceProfileId"])),
    },
    input: GetVoiceProfileRequest,
    output: GetVoiceProfileResponseContent,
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
      params: GetVoiceProfileDomainRequest.mapFields(
        pick(["VoiceProfileDomainId"]),
      ),
    },
    input: GetVoiceProfileDomainRequest,
    output: GetVoiceProfileDomainResponseContent,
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
      params: GetVoiceToneAnalysisTaskRequest.mapFields(
        pick(["VoiceConnectorId", "VoiceToneAnalysisTaskId"]),
      ),
      query: GetVoiceToneAnalysisTaskRequest.mapFields(pick(["IsCaller"])).pipe(
        encodeKeys({
          IsCaller: "isCaller",
        }),
      ),
    },
    input: GetVoiceToneAnalysisTaskRequest,
    output: GetVoiceToneAnalysisTaskResponseContent,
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
    input: Unit,
    output: ListAvailableVoiceConnectorRegionsResponseContent,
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
      query: ListPhoneNumberOrdersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListPhoneNumberOrdersRequest,
    output: ListPhoneNumberOrdersResponseContent,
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
      query: ListPhoneNumbersRequest.mapFields(
        pick([
          "Status",
          "NextToken",
          "MaxResults",
          "ProductType",
          "FilterName",
          "FilterValue",
        ]),
      ).pipe(
        encodeKeys({
          Status: "status",
          NextToken: "next-token",
          MaxResults: "max-results",
          ProductType: "product-type",
          FilterName: "filter-name",
          FilterValue: "filter-value",
        }),
      ),
    },
    input: ListPhoneNumbersRequest,
    output: ListPhoneNumbersResponseContent,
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
      params: ListProxySessionsRequest.mapFields(pick(["VoiceConnectorId"])),
      query: ListProxySessionsRequest.mapFields(
        pick(["Status", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListProxySessionsRequest,
    output: ListProxySessionsResponseContent,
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
      query: ListSipMediaApplicationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListSipMediaApplicationsRequest,
    output: ListSipMediaApplicationsResponseContent,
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
      query: ListSipRulesRequest.mapFields(
        pick(["SipMediaApplicationId", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          SipMediaApplicationId: "sip-media-application",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListSipRulesRequest,
    output: ListSipRulesResponseContent,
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
      query: ListSupportedPhoneNumberCountriesRequest.mapFields(
        pick(["ProductType"]),
      ).pipe(
        encodeKeys({
          ProductType: "product-type",
        }),
      ),
    },
    input: ListSupportedPhoneNumberCountriesRequest,
    output: ListSupportedPhoneNumberCountriesResponseContent,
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
      query: ListTagsForResourceRequest.mapFields(pick(["ResourceARN"])).pipe(
        encodeKeys({
          ResourceARN: "arn",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      query: ListVoiceConnectorGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListVoiceConnectorGroupsRequest,
    output: ListVoiceConnectorGroupsResponseContent,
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
      params: ListVoiceConnectorTerminationCredentialsRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
    },
    input: ListVoiceConnectorTerminationCredentialsRequest,
    output: ListVoiceConnectorTerminationCredentialsResponseContent,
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
      query: ListVoiceConnectorsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListVoiceConnectorsRequest,
    output: ListVoiceConnectorsResponseContent,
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
      query: ListVoiceProfileDomainsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListVoiceProfileDomainsRequest,
    output: ListVoiceProfileDomainsResponseContent,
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
      query: ListVoiceProfilesRequest.mapFields(
        pick(["NextToken", "VoiceProfileDomainId", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          VoiceProfileDomainId: "voice-profile-domain-id",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListVoiceProfilesRequest,
    output: ListVoiceProfilesResponseContent,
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
      params: PutSipMediaApplicationAlexaSkillConfigurationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
      payload: PutSipMediaApplicationAlexaSkillConfigurationRequest.mapFields(
        pick(["SipMediaApplicationAlexaSkillConfiguration"]),
      ),
    },
    input: PutSipMediaApplicationAlexaSkillConfigurationRequest,
    output: PutSipMediaApplicationAlexaSkillConfigurationResponseContent,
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
      params: PutSipMediaApplicationLoggingConfigurationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
      payload: PutSipMediaApplicationLoggingConfigurationRequest.mapFields(
        pick(["SipMediaApplicationLoggingConfiguration"]),
      ),
    },
    input: PutSipMediaApplicationLoggingConfigurationRequest,
    output: PutSipMediaApplicationLoggingConfigurationResponseContent,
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
      params: PutVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorEmergencyCallingConfigurationRequest.mapFields(
        pick(["EmergencyCallingConfiguration"]),
      ),
    },
    input: PutVoiceConnectorEmergencyCallingConfigurationRequest,
    output: PutVoiceConnectorEmergencyCallingConfigurationResponseContent,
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

const putVoiceConnectorExternalSystemsConfigurationOperation = () =>
  ({
    name: "PutVoiceConnectorExternalSystemsConfiguration",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/external-systems-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorExternalSystemsConfigurationRequest.mapFields(
        pick(["ContactCenterSystemTypes", "SessionBorderControllerTypes"]),
      ),
    },
    input: PutVoiceConnectorExternalSystemsConfigurationRequest,
    output: PutVoiceConnectorExternalSystemsConfigurationResponseContent,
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
      params: PutVoiceConnectorLoggingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorLoggingConfigurationRequest.mapFields(
        pick(["LoggingConfiguration"]),
      ),
    },
    input: PutVoiceConnectorLoggingConfigurationRequest,
    output: PutVoiceConnectorLoggingConfigurationResponseContent,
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

const putVoiceConnectorOriginationOperation = () =>
  ({
    name: "PutVoiceConnectorOrigination",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/origination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutVoiceConnectorOriginationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorOriginationRequest.mapFields(
        pick(["Origination"]),
      ),
    },
    input: PutVoiceConnectorOriginationRequest,
    output: PutVoiceConnectorOriginationResponseContent,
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

const putVoiceConnectorProxyOperation = () =>
  ({
    name: "PutVoiceConnectorProxy",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/programmable-numbers/proxy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutVoiceConnectorProxyRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorProxyRequest.mapFields(
        pick([
          "FallBackPhoneNumber",
          "PhoneNumberPoolCountries",
          "Disabled",
          "DefaultSessionExpiryMinutes",
        ]),
      ),
    },
    input: PutVoiceConnectorProxyRequest,
    output: PutVoiceConnectorProxyResponseContent,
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
      params: PutVoiceConnectorStreamingConfigurationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorStreamingConfigurationRequest.mapFields(
        pick(["StreamingConfiguration"]),
      ),
    },
    input: PutVoiceConnectorStreamingConfigurationRequest,
    output: PutVoiceConnectorStreamingConfigurationResponseContent,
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

const putVoiceConnectorTerminationOperation = () =>
  ({
    name: "PutVoiceConnectorTermination",
    method: "PUT",
    path: "/voice-connectors/:VoiceConnectorId/termination",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutVoiceConnectorTerminationRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorTerminationRequest.mapFields(
        pick(["Termination"]),
      ),
    },
    input: PutVoiceConnectorTerminationRequest,
    output: PutVoiceConnectorTerminationResponseContent,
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

const putVoiceConnectorTerminationCredentialsOperation = () =>
  ({
    name: "PutVoiceConnectorTerminationCredentials",
    method: "POST",
    path: "/voice-connectors/:VoiceConnectorId/termination/credentials?operation=put",
    rest: {
      status: 204,
    },
    requestFields: {
      params: PutVoiceConnectorTerminationCredentialsRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: PutVoiceConnectorTerminationCredentialsRequest.mapFields(
        pick(["Credentials"]),
      ),
    },
    input: PutVoiceConnectorTerminationCredentialsRequest,
    output: Empty(204),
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

const restorePhoneNumberOperation = () =>
  ({
    name: "RestorePhoneNumber",
    method: "POST",
    path: "/phone-numbers/:PhoneNumberId?operation=restore",
    rest: {
      status: 200,
    },
    requestFields: {
      params: RestorePhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
    },
    input: RestorePhoneNumberRequest,
    output: RestorePhoneNumberResponseContent,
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
      query: SearchAvailablePhoneNumbersRequest.mapFields(
        pick([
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
        encodeKeys({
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
    input: SearchAvailablePhoneNumbersRequest,
    output: SearchAvailablePhoneNumbersResponseContent,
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
      params: StartSpeakerSearchTaskRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: StartSpeakerSearchTaskRequest.mapFields(
        pick([
          "ClientRequestToken",
          "VoiceProfileDomainId",
          "CallLeg",
          "TransactionId",
        ]),
      ),
    },
    input: StartSpeakerSearchTaskRequest,
    output: StartSpeakerSearchTaskResponseContent,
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
      params: StartVoiceToneAnalysisTaskRequest.mapFields(
        pick(["VoiceConnectorId"]),
      ),
      payload: StartVoiceToneAnalysisTaskRequest.mapFields(
        pick(["LanguageCode", "ClientRequestToken", "TransactionId"]),
      ),
    },
    input: StartVoiceToneAnalysisTaskRequest,
    output: StartVoiceToneAnalysisTaskResponseContent,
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
      params: StopSpeakerSearchTaskRequest.mapFields(
        pick(["VoiceConnectorId", "SpeakerSearchTaskId"]),
      ),
    },
    input: StopSpeakerSearchTaskRequest,
    output: Empty(204),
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
      params: StopVoiceToneAnalysisTaskRequest.mapFields(
        pick(["VoiceConnectorId", "VoiceToneAnalysisTaskId"]),
      ),
    },
    input: StopVoiceToneAnalysisTaskRequest,
    output: Empty(204),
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
      payload: TagResourceRequest.mapFields(pick(["ResourceARN", "Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(204),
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
      payload: UntagResourceRequest.mapFields(pick(["ResourceARN", "TagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(204),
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
      payload: UpdateGlobalSettingsRequest.mapFields(pick(["VoiceConnector"])),
    },
    input: UpdateGlobalSettingsRequest,
    output: Empty(204),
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
      params: UpdatePhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
      payload: UpdatePhoneNumberRequest.mapFields(
        pick(["ProductType", "CallingName", "Name"]),
      ),
    },
    input: UpdatePhoneNumberRequest,
    output: UpdatePhoneNumberResponseContent,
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
      payload: UpdatePhoneNumberSettingsRequest.mapFields(
        pick(["CallingName"]),
      ),
    },
    input: UpdatePhoneNumberSettingsRequest,
    output: Empty(204),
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
      params: UpdateProxySessionRequest.mapFields(
        pick(["VoiceConnectorId", "ProxySessionId"]),
      ),
      payload: UpdateProxySessionRequest.mapFields(
        pick(["ExpiryMinutes", "Capabilities"]),
      ),
    },
    input: UpdateProxySessionRequest,
    output: UpdateProxySessionResponseContent,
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
      params: UpdateSipMediaApplicationRequest.mapFields(
        pick(["SipMediaApplicationId"]),
      ),
      payload: UpdateSipMediaApplicationRequest.mapFields(
        pick(["Endpoints", "Name"]),
      ),
    },
    input: UpdateSipMediaApplicationRequest,
    output: UpdateSipMediaApplicationResponseContent,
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
      params: UpdateSipMediaApplicationCallRequest.mapFields(
        pick(["SipMediaApplicationId", "TransactionId"]),
      ),
      payload: UpdateSipMediaApplicationCallRequest.mapFields(
        pick(["Arguments"]),
      ),
    },
    input: UpdateSipMediaApplicationCallRequest,
    output: UpdateSipMediaApplicationCallResponseContent,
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
      params: UpdateSipRuleRequest.mapFields(pick(["SipRuleId"])),
      payload: UpdateSipRuleRequest.mapFields(
        pick(["TargetApplications", "Disabled", "Name"]),
      ),
    },
    input: UpdateSipRuleRequest,
    output: UpdateSipRuleResponseContent,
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
      params: UpdateVoiceConnectorRequest.mapFields(pick(["VoiceConnectorId"])),
      payload: UpdateVoiceConnectorRequest.mapFields(
        pick(["RequireEncryption", "Name"]),
      ),
    },
    input: UpdateVoiceConnectorRequest,
    output: UpdateVoiceConnectorResponseContent,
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

const updateVoiceConnectorGroupOperation = () =>
  ({
    name: "UpdateVoiceConnectorGroup",
    method: "PUT",
    path: "/voice-connector-groups/:VoiceConnectorGroupId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorGroupId"]),
      ),
      payload: UpdateVoiceConnectorGroupRequest.mapFields(
        pick(["VoiceConnectorItems", "CallDistributionType", "Name"]),
      ),
    },
    input: UpdateVoiceConnectorGroupRequest,
    output: UpdateVoiceConnectorGroupResponseContent,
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
      params: UpdateVoiceProfileRequest.mapFields(pick(["VoiceProfileId"])),
      payload: UpdateVoiceProfileRequest.mapFields(
        pick(["SpeakerSearchTaskId"]),
      ),
    },
    input: UpdateVoiceProfileRequest,
    output: UpdateVoiceProfileResponseContent,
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
      params: UpdateVoiceProfileDomainRequest.mapFields(
        pick(["VoiceProfileDomainId"]),
      ),
      payload: UpdateVoiceProfileDomainRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateVoiceProfileDomainRequest,
    output: UpdateVoiceProfileDomainResponseContent,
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
      payload: ValidateE911AddressRequest.mapFields(
        pick([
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
    input: ValidateE911AddressRequest,
    output: ValidateE911AddressResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      associatePhoneNumbersWithVoiceConnectorOperation(),
    ),
  );

/** Associates phone numbers with the specified Amazon Chime SDK Voice Connector group. */
export const makeAssociatePhoneNumbersWithVoiceConnectorGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      associatePhoneNumbersWithVoiceConnectorGroupOperation(),
    ),
  );

/** Moves phone numbers into the Deletion queue. Phone numbers must be disassociated from any users or Amazon Chime SDK Voice Connectors before they can be deleted. */
export const makeBatchDeletePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(batchDeletePhoneNumberOperation()),
  );

/** Updates phone number product types, calling names, or phone number names. You can update one attribute at a time for each UpdatePhoneNumberRequestItem. For example, you can update the product type, the calling name, or phone name. */
export const makeBatchUpdatePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(batchUpdatePhoneNumberOperation()),
  );

/** Creates an order for phone numbers to be provisioned. For numbers outside the U.S., you must use the Amazon Chime SDK SIP media application dial-in product type. */
export const makeCreatePhoneNumberOrder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createPhoneNumberOrderOperation()),
  );

/** Creates a proxy session for the specified Amazon Chime SDK Voice Connector for the specified participant phone numbers. */
export const makeCreateProxySession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createProxySessionOperation()),
  );

/** Creates a SIP media application. For more information about SIP media applications, see Managing SIP media applications and rules in the Amazon Chime SDK Administrator Guide. */
export const makeCreateSipMediaApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createSipMediaApplicationOperation(),
    ),
  );

/** Creates an outbound call to a phone number from the phone number specified in the request, and it invokes the endpoint of the specified sipMediaApplicationId. */
export const makeCreateSipMediaApplicationCall = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createSipMediaApplicationCallOperation(),
    ),
  );

/** Creates a SIP rule, which can be used to run a SIP media application as a target for a specific trigger type. For more information about SIP rules, see Managing SIP media applications and rules in the Amazon Chime SDK Administrator Guide. */
export const makeCreateSipRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createSipRuleOperation()),
  );

/** Creates an Amazon Chime SDK Voice Connector. For more information about Voice Connectors, see Managing Amazon Chime SDK Voice Connector groups in the Amazon Chime SDK Administrator Guide. */
export const makeCreateVoiceConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createVoiceConnectorOperation()),
  );

/** Creates an Amazon Chime SDK Voice Connector group under the administrator's AWS account. You can associate Amazon Chime SDK Voice Connectors with the Voice Connector group by including VoiceConnectorItems in the request. */
export const makeCreateVoiceConnectorGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createVoiceConnectorGroupOperation(),
    ),
  );

/** Creates a voice profile, which consists of an enrolled user and their latest voice print. */
export const makeCreateVoiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(createVoiceProfileOperation()),
  );

/** Creates a voice profile domain, a collection of voice profiles, their voice prints, and encrypted enrollment audio. */
export const makeCreateVoiceProfileDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      createVoiceProfileDomainOperation(),
    ),
  );

/** Moves the specified phone number into the Deletion queue. A phone number must be disassociated from any users or Amazon Chime SDK Voice Connectors before it can be deleted. Success means AWS accepted the request. */
export const makeDeletePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deletePhoneNumberOperation()),
  );

/** Deletes the specified proxy session from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteProxySession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteProxySessionOperation()),
  );

/** Deletes a SIP media application. Success means AWS accepted the request. */
export const makeDeleteSipMediaApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteSipMediaApplicationOperation(),
    ),
  );

/** Deletes a SIP rule. Success means AWS accepted the request. */
export const makeDeleteSipRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteSipRuleOperation()),
  );

/** Deletes an Amazon Chime SDK Voice Connector. Any phone numbers associated with the Amazon Chime SDK Voice Connector must be disassociated from it before it can be deleted. Success means AWS accepted the request. */
export const makeDeleteVoiceConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteVoiceConnectorOperation()),
  );

/** Deletes the emergency calling details from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorEmergencyCallingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorEmergencyCallingConfigurationOperation(),
    ),
  );

/** Deletes the external systems configuration for a Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorExternalSystemsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorExternalSystemsConfigurationOperation(),
    ),
  );

/** Deletes an Amazon Chime SDK Voice Connector group. Any VoiceConnectorItems and phone numbers associated with the group must be removed before it can be deleted. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorGroupOperation(),
    ),
  );

/** Deletes the origination settings for the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorOrigination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorOriginationOperation(),
    ),
  );

/** Deletes the proxy configuration from the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorProxyOperation(),
    ),
  );

/** Deletes a Voice Connector's streaming configuration. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorStreamingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorStreamingConfigurationOperation(),
    ),
  );

/** Deletes the termination settings for the specified Amazon Chime SDK Voice Connector. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorTermination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorTerminationOperation(),
    ),
  );

/** Deletes the specified SIP credentials used by your equipment to authenticate during call termination. Success means AWS accepted the request. */
export const makeDeleteVoiceConnectorTerminationCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceConnectorTerminationCredentialsOperation(),
    ),
  );

/** Deletes a voice profile, including its voice print and enrollment data. WARNING: This action is not reversible. Success means AWS accepted the request. */
export const makeDeleteVoiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(deleteVoiceProfileOperation()),
  );

/** Deletes all voice profiles in the domain. WARNING: This action is not reversible. Success means AWS accepted the request. */
export const makeDeleteVoiceProfileDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      deleteVoiceProfileDomainOperation(),
    ),
  );

/** Disassociates the specified phone numbers from the specified Amazon Chime SDK Voice Connector. */
export const makeDisassociatePhoneNumbersFromVoiceConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      disassociatePhoneNumbersFromVoiceConnectorOperation(),
    ),
  );

/** Disassociates the specified phone numbers from the specified Amazon Chime SDK Voice Connector group. */
export const makeDisassociatePhoneNumbersFromVoiceConnectorGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      disassociatePhoneNumbersFromVoiceConnectorGroupOperation(),
    ),
  );

/** Retrieves the global settings for the Amazon Chime SDK Voice Connectors in an AWS account. */
export const makeGetGlobalSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getGlobalSettingsOperation()),
  );

/** Retrieves details for the specified phone number ID, such as associations, capabilities, and product type. */
export const makeGetPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getPhoneNumberOperation()),
  );

/** Retrieves details for the specified phone number order, such as the order creation timestamp, phone numbers in E.164 format, product type, and order status. */
export const makeGetPhoneNumberOrder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getPhoneNumberOrderOperation()),
  );

/** Retrieves the phone number settings for the administrator's AWS account, such as the default outbound calling name. */
export const makeGetPhoneNumberSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getPhoneNumberSettingsOperation()),
  );

/** Retrieves the specified proxy session details for the specified Amazon Chime SDK Voice Connector. */
export const makeGetProxySession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getProxySessionOperation()),
  );

/** Retrieves the information for a SIP media application, including name, AWS Region, and endpoints. */
export const makeGetSipMediaApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getSipMediaApplicationOperation()),
  );

/** Gets the Alexa Skill configuration for the SIP media application. */
export const makeGetSipMediaApplicationAlexaSkillConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getSipMediaApplicationAlexaSkillConfigurationOperation(),
    ),
  );

/** Retrieves the logging configuration for the specified SIP media application. */
export const makeGetSipMediaApplicationLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getSipMediaApplicationLoggingConfigurationOperation(),
    ),
  );

/** Retrieves the details of a SIP rule, such as the rule ID, name, triggers, and target endpoints. */
export const makeGetSipRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getSipRuleOperation()),
  );

/** Retrieves the details of the specified speaker search task. */
export const makeGetSpeakerSearchTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getSpeakerSearchTaskOperation()),
  );

/** Retrieves details for the specified Amazon Chime SDK Voice Connector, such as timestamps,name, outbound host, and encryption requirements. */
export const makeGetVoiceConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceConnectorOperation()),
  );

/** Retrieves the emergency calling configuration details for the specified Voice Connector. */
export const makeGetVoiceConnectorEmergencyCallingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorEmergencyCallingConfigurationOperation(),
    ),
  );

/** Gets information about an external systems configuration for a Voice Connector. */
export const makeGetVoiceConnectorExternalSystemsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorExternalSystemsConfigurationOperation(),
    ),
  );

/** Retrieves details for the specified Amazon Chime SDK Voice Connector group, such as timestamps,name, and associated VoiceConnectorItems. */
export const makeGetVoiceConnectorGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceConnectorGroupOperation()),
  );

/** Retrieves the logging configuration settings for the specified Voice Connector. Shows whether SIP message logs are enabled for sending to Amazon CloudWatch Logs. */
export const makeGetVoiceConnectorLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorLoggingConfigurationOperation(),
    ),
  );

/** Retrieves the origination settings for the specified Voice Connector. */
export const makeGetVoiceConnectorOrigination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorOriginationOperation(),
    ),
  );

/** Retrieves the proxy configuration details for the specified Amazon Chime SDK Voice Connector. */
export const makeGetVoiceConnectorProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceConnectorProxyOperation()),
  );

/** Retrieves the streaming configuration details for the specified Amazon Chime SDK Voice Connector. Shows whether media streaming is enabled for sending to Amazon Kinesis. It also shows the retention period, in hours, for the Amazon Kinesis data. */
export const makeGetVoiceConnectorStreamingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorStreamingConfigurationOperation(),
    ),
  );

/** Retrieves the termination setting details for the specified Voice Connector. */
export const makeGetVoiceConnectorTermination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorTerminationOperation(),
    ),
  );

/** Retrieves information about the last time a SIP OPTIONS ping was received from your SIP infrastructure for the specified Amazon Chime SDK Voice Connector. */
export const makeGetVoiceConnectorTerminationHealth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceConnectorTerminationHealthOperation(),
    ),
  );

/** Retrieves the details of the specified voice profile. */
export const makeGetVoiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceProfileOperation()),
  );

/** Retrieves the details of the specified voice profile domain. */
export const makeGetVoiceProfileDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(getVoiceProfileDomainOperation()),
  );

/** Retrieves the details of a voice tone analysis task. */
export const makeGetVoiceToneAnalysisTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      getVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Lists the available AWS Regions in which you can create an Amazon Chime SDK Voice Connector. */
export const makeListAvailableVoiceConnectorRegions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listAvailableVoiceConnectorRegionsOperation(),
    ),
  );

/** Lists the phone numbers for an administrator's Amazon Chime SDK account. This call returns one page. Use listPhoneNumberOrdersPages to read subsequent pages. */
export const makeListPhoneNumberOrders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listPhoneNumberOrdersOperation()),
  );

/** Lists the phone numbers for the specified Amazon Chime SDK account, Amazon Chime SDK user, Amazon Chime SDK Voice Connector, or Amazon Chime SDK Voice Connector group. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
export const makeListPhoneNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listPhoneNumbersOperation()),
  );

/** Lists the proxy sessions for the specified Amazon Chime SDK Voice Connector. This call returns one page. Use listProxySessionsPages to read subsequent pages. */
export const makeListProxySessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listProxySessionsOperation()),
  );

/** Lists the SIP media applications under the administrator's AWS account. This call returns one page. Use listSipMediaApplicationsPages to read subsequent pages. */
export const makeListSipMediaApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listSipMediaApplicationsOperation(),
    ),
  );

/** Lists the SIP rules under the administrator's AWS account. This call returns one page. Use listSipRulesPages to read subsequent pages. */
export const makeListSipRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listSipRulesOperation()),
  );

/** Lists the countries that you can order phone numbers from. */
export const makeListSupportedPhoneNumberCountries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listSupportedPhoneNumberCountriesOperation(),
    ),
  );

/** Returns a list of the tags in a given resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listTagsForResourceOperation()),
  );

/** Lists the Amazon Chime SDK Voice Connector groups in the administrator's AWS account. This call returns one page. Use listVoiceConnectorGroupsPages to read subsequent pages. */
export const makeListVoiceConnectorGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listVoiceConnectorGroupsOperation(),
    ),
  );

/** Lists the SIP credentials for the specified Amazon Chime SDK Voice Connector. */
export const makeListVoiceConnectorTerminationCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      listVoiceConnectorTerminationCredentialsOperation(),
    ),
  );

/** Lists the Amazon Chime SDK Voice Connectors in the administrators AWS account. This call returns one page. Use listVoiceConnectorsPages to read subsequent pages. */
export const makeListVoiceConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listVoiceConnectorsOperation()),
  );

/** Lists the specified voice profile domains in the administrator's AWS account. This call returns one page. Use listVoiceProfileDomainsPages to read subsequent pages. */
export const makeListVoiceProfileDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listVoiceProfileDomainsOperation()),
  );

/** Lists the voice profiles in a voice profile domain. This call returns one page. Use listVoiceProfilesPages to read subsequent pages. */
export const makeListVoiceProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(listVoiceProfilesOperation()),
  );

/** Updates the Alexa Skill configuration for the SIP media application. */
export const makePutSipMediaApplicationAlexaSkillConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putSipMediaApplicationAlexaSkillConfigurationOperation(),
    ),
  );

/** Updates the logging configuration for the specified SIP media application. */
export const makePutSipMediaApplicationLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putSipMediaApplicationLoggingConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's emergency calling configuration. */
export const makePutVoiceConnectorEmergencyCallingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorEmergencyCallingConfigurationOperation(),
    ),
  );

/** Adds an external systems configuration to a Voice Connector. */
export const makePutVoiceConnectorExternalSystemsConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorExternalSystemsConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's logging configuration. */
export const makePutVoiceConnectorLoggingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorLoggingConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's origination settings. */
export const makePutVoiceConnectorOrigination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorOriginationOperation(),
    ),
  );

/** Puts the specified proxy configuration to the specified Amazon Chime SDK Voice Connector. */
export const makePutVoiceConnectorProxy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(putVoiceConnectorProxyOperation()),
  );

/** Updates a Voice Connector's streaming configuration settings. */
export const makePutVoiceConnectorStreamingConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorStreamingConfigurationOperation(),
    ),
  );

/** Updates a Voice Connector's termination settings. */
export const makePutVoiceConnectorTermination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorTerminationOperation(),
    ),
  );

/** Updates a Voice Connector's termination credentials. Success means AWS accepted the request. */
export const makePutVoiceConnectorTerminationCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      putVoiceConnectorTerminationCredentialsOperation(),
    ),
  );

/** Restores a deleted phone number. */
export const makeRestorePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(restorePhoneNumberOperation()),
  );

/** Searches the provisioned phone numbers in an organization. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
export const makeSearchAvailablePhoneNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      searchAvailablePhoneNumbersOperation(),
    ),
  );

/** Starts a speaker search task. */
export const makeStartSpeakerSearchTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(startSpeakerSearchTaskOperation()),
  );

/** Starts a voice tone analysis task. For more information about voice tone analysis, see Using Amazon Chime SDK voice analytics in the Amazon Chime SDK Developer Guide. */
export const makeStartVoiceToneAnalysisTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      startVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Stops a speaker search task. Success means AWS accepted the request. */
export const makeStopSpeakerSearchTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(stopSpeakerSearchTaskOperation()),
  );

/** Stops a voice tone analysis task. Success means AWS accepted the request. */
export const makeStopVoiceToneAnalysisTask = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      stopVoiceToneAnalysisTaskOperation(),
    ),
  );

/** Adds a tag to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(untagResourceOperation()),
  );

/** Updates global settings for the Amazon Chime SDK Voice Connectors in an AWS account. Success means AWS accepted the request. */
export const makeUpdateGlobalSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateGlobalSettingsOperation()),
  );

/** Updates phone number details, such as product type, calling name, or phone number name for the specified phone number ID. You can update one phone number detail at a time. For example, you can update either the product type, calling name, or phone number name in one action. */
export const makeUpdatePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updatePhoneNumberOperation()),
  );

/** Updates the phone number settings for the administrator's AWS account, such as the default outbound calling name. You can update the default outbound calling name once every seven days. Outbound calling names can take up to 72 hours to update. Success means AWS accepted the request. */
export const makeUpdatePhoneNumberSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updatePhoneNumberSettingsOperation(),
    ),
  );

/** Updates the specified proxy session details, such as voice or SMS capabilities. */
export const makeUpdateProxySession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateProxySessionOperation()),
  );

/** Updates the details of the specified SIP media application. */
export const makeUpdateSipMediaApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateSipMediaApplicationOperation(),
    ),
  );

/** Invokes the AWS Lambda function associated with the SIP media application and transaction ID in an update request. The Lambda function can then return a new set of actions. */
export const makeUpdateSipMediaApplicationCall = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateSipMediaApplicationCallOperation(),
    ),
  );

/** Updates the details of the specified SIP rule. */
export const makeUpdateSipRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateSipRuleOperation()),
  );

/** Updates the details for the specified Amazon Chime SDK Voice Connector. */
export const makeUpdateVoiceConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateVoiceConnectorOperation()),
  );

/** Updates the settings for the specified Amazon Chime SDK Voice Connector group. */
export const makeUpdateVoiceConnectorGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateVoiceConnectorGroupOperation(),
    ),
  );

/** Updates the specified voice profile’s voice print and refreshes its expiration timestamp. */
export const makeUpdateVoiceProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(updateVoiceProfileOperation()),
  );

/** Updates the settings for the specified voice profile domain. */
export const makeUpdateVoiceProfileDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(
      updateVoiceProfileDomainOperation(),
    ),
  );

/** Validates an address to be used for 911 calls made with Amazon Chime SDK Voice Connectors. You can use validated addresses in a Presence Information Data Format Location Object file that you include in SIP requests. That helps ensure that addresses are routed to the appropriate Public Safety Answering Point. */
export const makeValidateE911Address = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(chimeSdkVoiceService)(validateE911AddressOperation()),
  );

/** The makeChimeSDKVoiceClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeChimeSDKVoiceClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listVoiceConnectorsOperationDefinition = listVoiceConnectorsOperation();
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
    listVoiceConnectors: bindOperation(listVoiceConnectorsOperationDefinition),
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
});
