import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateOriginationIdentityRequest as Schemas_AssociateOriginationIdentityRequest,
  AssociateOriginationIdentityResult as Schemas_AssociateOriginationIdentityResult,
  AssociateProtectConfigurationRequest as Schemas_AssociateProtectConfigurationRequest,
  AssociateProtectConfigurationResult as Schemas_AssociateProtectConfigurationResult,
  CarrierLookupRequest as Schemas_CarrierLookupRequest,
  CarrierLookupResult as Schemas_CarrierLookupResult,
  ConflictException as Schemas_ConflictException,
  CreateConfigurationSetRequest as Schemas_CreateConfigurationSetRequest,
  CreateConfigurationSetResult as Schemas_CreateConfigurationSetResult,
  CreateEventDestinationRequest as Schemas_CreateEventDestinationRequest,
  CreateEventDestinationResult as Schemas_CreateEventDestinationResult,
  CreateNotifyConfigurationRequest as Schemas_CreateNotifyConfigurationRequest,
  CreateNotifyConfigurationResult as Schemas_CreateNotifyConfigurationResult,
  CreateOptOutListRequest as Schemas_CreateOptOutListRequest,
  CreateOptOutListResult as Schemas_CreateOptOutListResult,
  CreatePoolRequest as Schemas_CreatePoolRequest,
  CreatePoolResult as Schemas_CreatePoolResult,
  CreateProtectConfigurationRequest as Schemas_CreateProtectConfigurationRequest,
  CreateProtectConfigurationResult as Schemas_CreateProtectConfigurationResult,
  CreateRcsAgentRequest as Schemas_CreateRcsAgentRequest,
  CreateRcsAgentResult as Schemas_CreateRcsAgentResult,
  CreateRegistrationAssociationRequest as Schemas_CreateRegistrationAssociationRequest,
  CreateRegistrationAssociationResult as Schemas_CreateRegistrationAssociationResult,
  CreateRegistrationAttachmentRequest as Schemas_CreateRegistrationAttachmentRequest,
  CreateRegistrationAttachmentResult as Schemas_CreateRegistrationAttachmentResult,
  CreateRegistrationRequest as Schemas_CreateRegistrationRequest,
  CreateRegistrationResult as Schemas_CreateRegistrationResult,
  CreateRegistrationVersionRequest as Schemas_CreateRegistrationVersionRequest,
  CreateRegistrationVersionResult as Schemas_CreateRegistrationVersionResult,
  CreateVerifiedDestinationNumberRequest as Schemas_CreateVerifiedDestinationNumberRequest,
  CreateVerifiedDestinationNumberResult as Schemas_CreateVerifiedDestinationNumberResult,
  DeleteAccountDefaultProtectConfigurationRequest as Schemas_DeleteAccountDefaultProtectConfigurationRequest,
  DeleteAccountDefaultProtectConfigurationResult as Schemas_DeleteAccountDefaultProtectConfigurationResult,
  DeleteConfigurationSetRequest as Schemas_DeleteConfigurationSetRequest,
  DeleteConfigurationSetResult as Schemas_DeleteConfigurationSetResult,
  DeleteDefaultMessageTypeRequest as Schemas_DeleteDefaultMessageTypeRequest,
  DeleteDefaultMessageTypeResult as Schemas_DeleteDefaultMessageTypeResult,
  DeleteDefaultSenderIdRequest as Schemas_DeleteDefaultSenderIdRequest,
  DeleteDefaultSenderIdResult as Schemas_DeleteDefaultSenderIdResult,
  DeleteEventDestinationRequest as Schemas_DeleteEventDestinationRequest,
  DeleteEventDestinationResult as Schemas_DeleteEventDestinationResult,
  DeleteKeywordRequest as Schemas_DeleteKeywordRequest,
  DeleteKeywordResult as Schemas_DeleteKeywordResult,
  DeleteMediaMessageSpendLimitOverrideRequest as Schemas_DeleteMediaMessageSpendLimitOverrideRequest,
  DeleteMediaMessageSpendLimitOverrideResult as Schemas_DeleteMediaMessageSpendLimitOverrideResult,
  DeleteNotifyConfigurationRequest as Schemas_DeleteNotifyConfigurationRequest,
  DeleteNotifyConfigurationResult as Schemas_DeleteNotifyConfigurationResult,
  DeleteNotifyMessageSpendLimitOverrideRequest as Schemas_DeleteNotifyMessageSpendLimitOverrideRequest,
  DeleteNotifyMessageSpendLimitOverrideResult as Schemas_DeleteNotifyMessageSpendLimitOverrideResult,
  DeleteOptedOutNumberRequest as Schemas_DeleteOptedOutNumberRequest,
  DeleteOptedOutNumberResult as Schemas_DeleteOptedOutNumberResult,
  DeleteOptOutListRequest as Schemas_DeleteOptOutListRequest,
  DeleteOptOutListResult as Schemas_DeleteOptOutListResult,
  DeletePoolRequest as Schemas_DeletePoolRequest,
  DeletePoolResult as Schemas_DeletePoolResult,
  DeleteProtectConfigurationRequest as Schemas_DeleteProtectConfigurationRequest,
  DeleteProtectConfigurationResult as Schemas_DeleteProtectConfigurationResult,
  DeleteProtectConfigurationRuleSetNumberOverrideRequest as Schemas_DeleteProtectConfigurationRuleSetNumberOverrideRequest,
  DeleteProtectConfigurationRuleSetNumberOverrideResult as Schemas_DeleteProtectConfigurationRuleSetNumberOverrideResult,
  DeleteRcsAgentRequest as Schemas_DeleteRcsAgentRequest,
  DeleteRcsAgentResult as Schemas_DeleteRcsAgentResult,
  DeleteRcsMessageSpendLimitOverrideRequest as Schemas_DeleteRcsMessageSpendLimitOverrideRequest,
  DeleteRcsMessageSpendLimitOverrideResult as Schemas_DeleteRcsMessageSpendLimitOverrideResult,
  DeleteRegistrationAttachmentRequest as Schemas_DeleteRegistrationAttachmentRequest,
  DeleteRegistrationAttachmentResult as Schemas_DeleteRegistrationAttachmentResult,
  DeleteRegistrationFieldValueRequest as Schemas_DeleteRegistrationFieldValueRequest,
  DeleteRegistrationFieldValueResult as Schemas_DeleteRegistrationFieldValueResult,
  DeleteRegistrationRequest as Schemas_DeleteRegistrationRequest,
  DeleteRegistrationResult as Schemas_DeleteRegistrationResult,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteResourcePolicyResult as Schemas_DeleteResourcePolicyResult,
  DeleteTextMessageSpendLimitOverrideRequest as Schemas_DeleteTextMessageSpendLimitOverrideRequest,
  DeleteTextMessageSpendLimitOverrideResult as Schemas_DeleteTextMessageSpendLimitOverrideResult,
  DeleteVerifiedDestinationNumberRequest as Schemas_DeleteVerifiedDestinationNumberRequest,
  DeleteVerifiedDestinationNumberResult as Schemas_DeleteVerifiedDestinationNumberResult,
  DeleteVoiceMessageSpendLimitOverrideRequest as Schemas_DeleteVoiceMessageSpendLimitOverrideRequest,
  DeleteVoiceMessageSpendLimitOverrideResult as Schemas_DeleteVoiceMessageSpendLimitOverrideResult,
  DescribeAccountAttributesRequest as Schemas_DescribeAccountAttributesRequest,
  DescribeAccountAttributesResult as Schemas_DescribeAccountAttributesResult,
  DescribeAccountLimitsRequest as Schemas_DescribeAccountLimitsRequest,
  DescribeAccountLimitsResult as Schemas_DescribeAccountLimitsResult,
  DescribeConfigurationSetsRequest as Schemas_DescribeConfigurationSetsRequest,
  DescribeConfigurationSetsResult as Schemas_DescribeConfigurationSetsResult,
  DescribeKeywordsRequest as Schemas_DescribeKeywordsRequest,
  DescribeKeywordsResult as Schemas_DescribeKeywordsResult,
  DescribeNotifyConfigurationsRequest as Schemas_DescribeNotifyConfigurationsRequest,
  DescribeNotifyConfigurationsResult as Schemas_DescribeNotifyConfigurationsResult,
  DescribeNotifyTemplatesRequest as Schemas_DescribeNotifyTemplatesRequest,
  DescribeNotifyTemplatesResult as Schemas_DescribeNotifyTemplatesResult,
  DescribeOptedOutNumbersRequest as Schemas_DescribeOptedOutNumbersRequest,
  DescribeOptedOutNumbersResult as Schemas_DescribeOptedOutNumbersResult,
  DescribeOptOutListsRequest as Schemas_DescribeOptOutListsRequest,
  DescribeOptOutListsResult as Schemas_DescribeOptOutListsResult,
  DescribePhoneNumbersRequest as Schemas_DescribePhoneNumbersRequest,
  DescribePhoneNumbersResult as Schemas_DescribePhoneNumbersResult,
  DescribePoolsRequest as Schemas_DescribePoolsRequest,
  DescribePoolsResult as Schemas_DescribePoolsResult,
  DescribeProtectConfigurationsRequest as Schemas_DescribeProtectConfigurationsRequest,
  DescribeProtectConfigurationsResult as Schemas_DescribeProtectConfigurationsResult,
  DescribeRcsAgentCountryLaunchStatusRequest as Schemas_DescribeRcsAgentCountryLaunchStatusRequest,
  DescribeRcsAgentCountryLaunchStatusResult as Schemas_DescribeRcsAgentCountryLaunchStatusResult,
  DescribeRcsAgentsRequest as Schemas_DescribeRcsAgentsRequest,
  DescribeRcsAgentsResult as Schemas_DescribeRcsAgentsResult,
  DescribeRegistrationAttachmentsRequest as Schemas_DescribeRegistrationAttachmentsRequest,
  DescribeRegistrationAttachmentsResult as Schemas_DescribeRegistrationAttachmentsResult,
  DescribeRegistrationFieldDefinitionsRequest as Schemas_DescribeRegistrationFieldDefinitionsRequest,
  DescribeRegistrationFieldDefinitionsResult as Schemas_DescribeRegistrationFieldDefinitionsResult,
  DescribeRegistrationFieldValuesRequest as Schemas_DescribeRegistrationFieldValuesRequest,
  DescribeRegistrationFieldValuesResult as Schemas_DescribeRegistrationFieldValuesResult,
  DescribeRegistrationSectionDefinitionsRequest as Schemas_DescribeRegistrationSectionDefinitionsRequest,
  DescribeRegistrationSectionDefinitionsResult as Schemas_DescribeRegistrationSectionDefinitionsResult,
  DescribeRegistrationsRequest as Schemas_DescribeRegistrationsRequest,
  DescribeRegistrationsResult as Schemas_DescribeRegistrationsResult,
  DescribeRegistrationTypeDefinitionsRequest as Schemas_DescribeRegistrationTypeDefinitionsRequest,
  DescribeRegistrationTypeDefinitionsResult as Schemas_DescribeRegistrationTypeDefinitionsResult,
  DescribeRegistrationVersionsRequest as Schemas_DescribeRegistrationVersionsRequest,
  DescribeRegistrationVersionsResult as Schemas_DescribeRegistrationVersionsResult,
  DescribeSenderIdsRequest as Schemas_DescribeSenderIdsRequest,
  DescribeSenderIdsResult as Schemas_DescribeSenderIdsResult,
  DescribeSpendLimitsRequest as Schemas_DescribeSpendLimitsRequest,
  DescribeSpendLimitsResult as Schemas_DescribeSpendLimitsResult,
  DescribeVerifiedDestinationNumbersRequest as Schemas_DescribeVerifiedDestinationNumbersRequest,
  DescribeVerifiedDestinationNumbersResult as Schemas_DescribeVerifiedDestinationNumbersResult,
  DisassociateOriginationIdentityRequest as Schemas_DisassociateOriginationIdentityRequest,
  DisassociateOriginationIdentityResult as Schemas_DisassociateOriginationIdentityResult,
  DisassociateProtectConfigurationRequest as Schemas_DisassociateProtectConfigurationRequest,
  DisassociateProtectConfigurationResult as Schemas_DisassociateProtectConfigurationResult,
  DiscardRegistrationVersionRequest as Schemas_DiscardRegistrationVersionRequest,
  DiscardRegistrationVersionResult as Schemas_DiscardRegistrationVersionResult,
  GetProtectConfigurationCountryRuleSetRequest as Schemas_GetProtectConfigurationCountryRuleSetRequest,
  GetProtectConfigurationCountryRuleSetResult as Schemas_GetProtectConfigurationCountryRuleSetResult,
  GetResourcePolicyRequest as Schemas_GetResourcePolicyRequest,
  GetResourcePolicyResult as Schemas_GetResourcePolicyResult,
  InternalServerException as Schemas_InternalServerException,
  ListAvailablePhoneNumbersRequest as Schemas_ListAvailablePhoneNumbersRequest,
  ListAvailablePhoneNumbersResult as Schemas_ListAvailablePhoneNumbersResult,
  ListNotifyCountriesRequest as Schemas_ListNotifyCountriesRequest,
  ListNotifyCountriesResult as Schemas_ListNotifyCountriesResult,
  ListPoolOriginationIdentitiesRequest as Schemas_ListPoolOriginationIdentitiesRequest,
  ListPoolOriginationIdentitiesResult as Schemas_ListPoolOriginationIdentitiesResult,
  ListProtectConfigurationRuleSetNumberOverridesRequest as Schemas_ListProtectConfigurationRuleSetNumberOverridesRequest,
  ListProtectConfigurationRuleSetNumberOverridesResult as Schemas_ListProtectConfigurationRuleSetNumberOverridesResult,
  ListRegistrationAssociationsRequest as Schemas_ListRegistrationAssociationsRequest,
  ListRegistrationAssociationsResult as Schemas_ListRegistrationAssociationsResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResult as Schemas_ListTagsForResourceResult,
  PutKeywordRequest as Schemas_PutKeywordRequest,
  PutKeywordResult as Schemas_PutKeywordResult,
  PutMessageFeedbackRequest as Schemas_PutMessageFeedbackRequest,
  PutMessageFeedbackResult as Schemas_PutMessageFeedbackResult,
  PutOptedOutNumberRequest as Schemas_PutOptedOutNumberRequest,
  PutOptedOutNumberResult as Schemas_PutOptedOutNumberResult,
  PutProtectConfigurationRuleSetNumberOverrideRequest as Schemas_PutProtectConfigurationRuleSetNumberOverrideRequest,
  PutProtectConfigurationRuleSetNumberOverrideResult as Schemas_PutProtectConfigurationRuleSetNumberOverrideResult,
  PutRegistrationFieldValueRequest as Schemas_PutRegistrationFieldValueRequest,
  PutRegistrationFieldValueResult as Schemas_PutRegistrationFieldValueResult,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResult as Schemas_PutResourcePolicyResult,
  ReleasePhoneNumberRequest as Schemas_ReleasePhoneNumberRequest,
  ReleasePhoneNumberResult as Schemas_ReleasePhoneNumberResult,
  ReleaseSenderIdRequest as Schemas_ReleaseSenderIdRequest,
  ReleaseSenderIdResult as Schemas_ReleaseSenderIdResult,
  RequestPhoneNumberRequest as Schemas_RequestPhoneNumberRequest,
  RequestPhoneNumberResult as Schemas_RequestPhoneNumberResult,
  RequestSenderIdRequest as Schemas_RequestSenderIdRequest,
  RequestSenderIdResult as Schemas_RequestSenderIdResult,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendDestinationNumberVerificationCodeRequest as Schemas_SendDestinationNumberVerificationCodeRequest,
  SendDestinationNumberVerificationCodeResult as Schemas_SendDestinationNumberVerificationCodeResult,
  SendMediaMessageRequest as Schemas_SendMediaMessageRequest,
  SendMediaMessageResult as Schemas_SendMediaMessageResult,
  SendNotifyTextMessageRequest as Schemas_SendNotifyTextMessageRequest,
  SendNotifyTextMessageResult as Schemas_SendNotifyTextMessageResult,
  SendNotifyVoiceMessageRequest as Schemas_SendNotifyVoiceMessageRequest,
  SendNotifyVoiceMessageResult as Schemas_SendNotifyVoiceMessageResult,
  SendRcsMessageRequest as Schemas_SendRcsMessageRequest,
  SendRcsMessageResult as Schemas_SendRcsMessageResult,
  SendTextMessageRequest as Schemas_SendTextMessageRequest,
  SendTextMessageResult as Schemas_SendTextMessageResult,
  SendVoiceMessageRequest as Schemas_SendVoiceMessageRequest,
  SendVoiceMessageResult as Schemas_SendVoiceMessageResult,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SetAccountDefaultProtectConfigurationRequest as Schemas_SetAccountDefaultProtectConfigurationRequest,
  SetAccountDefaultProtectConfigurationResult as Schemas_SetAccountDefaultProtectConfigurationResult,
  SetDefaultMessageFeedbackEnabledRequest as Schemas_SetDefaultMessageFeedbackEnabledRequest,
  SetDefaultMessageFeedbackEnabledResult as Schemas_SetDefaultMessageFeedbackEnabledResult,
  SetDefaultMessageTypeRequest as Schemas_SetDefaultMessageTypeRequest,
  SetDefaultMessageTypeResult as Schemas_SetDefaultMessageTypeResult,
  SetDefaultSenderIdRequest as Schemas_SetDefaultSenderIdRequest,
  SetDefaultSenderIdResult as Schemas_SetDefaultSenderIdResult,
  SetMediaMessageSpendLimitOverrideRequest as Schemas_SetMediaMessageSpendLimitOverrideRequest,
  SetMediaMessageSpendLimitOverrideResult as Schemas_SetMediaMessageSpendLimitOverrideResult,
  SetNotifyMessageSpendLimitOverrideRequest as Schemas_SetNotifyMessageSpendLimitOverrideRequest,
  SetNotifyMessageSpendLimitOverrideResult as Schemas_SetNotifyMessageSpendLimitOverrideResult,
  SetRcsMessageSpendLimitOverrideRequest as Schemas_SetRcsMessageSpendLimitOverrideRequest,
  SetRcsMessageSpendLimitOverrideResult as Schemas_SetRcsMessageSpendLimitOverrideResult,
  SetTextMessageSpendLimitOverrideRequest as Schemas_SetTextMessageSpendLimitOverrideRequest,
  SetTextMessageSpendLimitOverrideResult as Schemas_SetTextMessageSpendLimitOverrideResult,
  SetVoiceMessageSpendLimitOverrideRequest as Schemas_SetVoiceMessageSpendLimitOverrideRequest,
  SetVoiceMessageSpendLimitOverrideResult as Schemas_SetVoiceMessageSpendLimitOverrideResult,
  SubmitRegistrationVersionRequest as Schemas_SubmitRegistrationVersionRequest,
  SubmitRegistrationVersionResult as Schemas_SubmitRegistrationVersionResult,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateEventDestinationRequest as Schemas_UpdateEventDestinationRequest,
  UpdateEventDestinationResult as Schemas_UpdateEventDestinationResult,
  UpdateNotifyConfigurationRequest as Schemas_UpdateNotifyConfigurationRequest,
  UpdateNotifyConfigurationResult as Schemas_UpdateNotifyConfigurationResult,
  UpdatePhoneNumberRequest as Schemas_UpdatePhoneNumberRequest,
  UpdatePhoneNumberResult as Schemas_UpdatePhoneNumberResult,
  UpdatePoolRequest as Schemas_UpdatePoolRequest,
  UpdatePoolResult as Schemas_UpdatePoolResult,
  UpdateProtectConfigurationCountryRuleSetRequest as Schemas_UpdateProtectConfigurationCountryRuleSetRequest,
  UpdateProtectConfigurationCountryRuleSetResult as Schemas_UpdateProtectConfigurationCountryRuleSetResult,
  UpdateProtectConfigurationRequest as Schemas_UpdateProtectConfigurationRequest,
  UpdateProtectConfigurationResult as Schemas_UpdateProtectConfigurationResult,
  UpdateRcsAgentRequest as Schemas_UpdateRcsAgentRequest,
  UpdateRcsAgentResult as Schemas_UpdateRcsAgentResult,
  UpdateSenderIdRequest as Schemas_UpdateSenderIdRequest,
  UpdateSenderIdResult as Schemas_UpdateSenderIdResult,
  ValidationException as Schemas_ValidationException,
  VerifyDestinationNumberRequest as Schemas_VerifyDestinationNumberRequest,
  VerifyDestinationNumberResult as Schemas_VerifyDestinationNumberResult,
} from "./schemas.js";

export const pinpointSmsVoiceV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.pinpointsmsvoicev2#PinpointSMSVoiceV2",
  version: "2022-03-31",
  protocol: "awsJson1_0",
  signingName: "sms-voice",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sms-voice-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sms-voice-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sms-voice-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sms-voice-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sms-voice-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sms-voice-fips.{region}.api.amazonwebservices.eu",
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

const pinpointSmsVoiceV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const pinpointSmsVoiceV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const pinpointSmsVoiceV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const pinpointSmsVoiceV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const pinpointSmsVoiceV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const pinpointSmsVoiceV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const pinpointSmsVoiceV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const associateOriginationIdentityOperation = () =>
  ({
    name: "AssociateOriginationIdentity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.AssociateOriginationIdentity",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_AssociateOriginationIdentityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateOriginationIdentityRequest,
    output: Schemas_AssociateOriginationIdentityResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const associateProtectConfigurationOperation = () =>
  ({
    name: "AssociateProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.AssociateProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateProtectConfigurationRequest,
    output: Schemas_AssociateProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const carrierLookupOperation = () =>
  ({
    name: "CarrierLookup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CarrierLookup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CarrierLookupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CarrierLookupRequest,
    output: Schemas_CarrierLookupResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createConfigurationSetOperation = () =>
  ({
    name: "CreateConfigurationSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateConfigurationSet",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateConfigurationSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateConfigurationSetRequest,
    output: Schemas_CreateConfigurationSetResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createEventDestinationOperation = () =>
  ({
    name: "CreateEventDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateEventDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateEventDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateEventDestinationRequest,
    output: Schemas_CreateEventDestinationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createNotifyConfigurationOperation = () =>
  ({
    name: "CreateNotifyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateNotifyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateNotifyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateNotifyConfigurationRequest,
    output: Schemas_CreateNotifyConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createOptOutListOperation = () =>
  ({
    name: "CreateOptOutList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateOptOutList",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateOptOutListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateOptOutListRequest,
    output: Schemas_CreateOptOutListResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createPoolOperation = () =>
  ({
    name: "CreatePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreatePool",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreatePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePoolRequest,
    output: Schemas_CreatePoolResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createProtectConfigurationOperation = () =>
  ({
    name: "CreateProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateProtectConfigurationRequest,
    output: Schemas_CreateProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createRcsAgentOperation = () =>
  ({
    name: "CreateRcsAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateRcsAgent",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRcsAgentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRcsAgentRequest,
    output: Schemas_CreateRcsAgentResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createRegistrationOperation = () =>
  ({
    name: "CreateRegistration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateRegistration",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRegistrationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRegistrationRequest,
    output: Schemas_CreateRegistrationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createRegistrationAssociationOperation = () =>
  ({
    name: "CreateRegistrationAssociation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateRegistrationAssociation",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateRegistrationAssociationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRegistrationAssociationRequest,
    output: Schemas_CreateRegistrationAssociationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createRegistrationAttachmentOperation = () =>
  ({
    name: "CreateRegistrationAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateRegistrationAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateRegistrationAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRegistrationAttachmentRequest,
    output: Schemas_CreateRegistrationAttachmentResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createRegistrationVersionOperation = () =>
  ({
    name: "CreateRegistrationVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateRegistrationVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateRegistrationVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateRegistrationVersionRequest,
    output: Schemas_CreateRegistrationVersionResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const createVerifiedDestinationNumberOperation = () =>
  ({
    name: "CreateVerifiedDestinationNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.CreateVerifiedDestinationNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateVerifiedDestinationNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVerifiedDestinationNumberRequest,
    output: Schemas_CreateVerifiedDestinationNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteAccountDefaultProtectConfigurationOperation = () =>
  ({
    name: "DeleteAccountDefaultProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.DeleteAccountDefaultProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteAccountDefaultProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAccountDefaultProtectConfigurationRequest,
    output: Schemas_DeleteAccountDefaultProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteConfigurationSetOperation = () =>
  ({
    name: "DeleteConfigurationSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteConfigurationSet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteConfigurationSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteConfigurationSetRequest,
    output: Schemas_DeleteConfigurationSetResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteDefaultMessageTypeOperation = () =>
  ({
    name: "DeleteDefaultMessageType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteDefaultMessageType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDefaultMessageTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDefaultMessageTypeRequest,
    output: Schemas_DeleteDefaultMessageTypeResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteDefaultSenderIdOperation = () =>
  ({
    name: "DeleteDefaultSenderId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteDefaultSenderId",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDefaultSenderIdRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDefaultSenderIdRequest,
    output: Schemas_DeleteDefaultSenderIdResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteEventDestinationOperation = () =>
  ({
    name: "DeleteEventDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteEventDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteEventDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteEventDestinationRequest,
    output: Schemas_DeleteEventDestinationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteKeywordOperation = () =>
  ({
    name: "DeleteKeyword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteKeyword",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteKeywordRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteKeywordRequest,
    output: Schemas_DeleteKeywordResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteMediaMessageSpendLimitOverrideOperation = () =>
  ({
    name: "DeleteMediaMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteMediaMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteMediaMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteMediaMessageSpendLimitOverrideRequest,
    output: Schemas_DeleteMediaMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteNotifyConfigurationOperation = () =>
  ({
    name: "DeleteNotifyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteNotifyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteNotifyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteNotifyConfigurationRequest,
    output: Schemas_DeleteNotifyConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteNotifyMessageSpendLimitOverrideOperation = () =>
  ({
    name: "DeleteNotifyMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.DeleteNotifyMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteNotifyMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteNotifyMessageSpendLimitOverrideRequest,
    output: Schemas_DeleteNotifyMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteOptOutListOperation = () =>
  ({
    name: "DeleteOptOutList",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteOptOutList",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteOptOutListRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteOptOutListRequest,
    output: Schemas_DeleteOptOutListResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteOptedOutNumberOperation = () =>
  ({
    name: "DeleteOptedOutNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteOptedOutNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteOptedOutNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteOptedOutNumberRequest,
    output: Schemas_DeleteOptedOutNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deletePoolOperation = () =>
  ({
    name: "DeletePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeletePool",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeletePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeletePoolRequest,
    output: Schemas_DeletePoolResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteProtectConfigurationOperation = () =>
  ({
    name: "DeleteProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteProtectConfigurationRequest,
    output: Schemas_DeleteProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteProtectConfigurationRuleSetNumberOverrideOperation = () =>
  ({
    name: "DeleteProtectConfigurationRuleSetNumberOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.DeleteProtectConfigurationRuleSetNumberOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload:
        Schemas_DeleteProtectConfigurationRuleSetNumberOverrideRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_DeleteProtectConfigurationRuleSetNumberOverrideRequest,
    output: Schemas_DeleteProtectConfigurationRuleSetNumberOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteRcsAgentOperation = () =>
  ({
    name: "DeleteRcsAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteRcsAgent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRcsAgentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRcsAgentRequest,
    output: Schemas_DeleteRcsAgentResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteRcsMessageSpendLimitOverrideOperation = () =>
  ({
    name: "DeleteRcsMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteRcsMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRcsMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRcsMessageSpendLimitOverrideRequest,
    output: Schemas_DeleteRcsMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteRegistrationOperation = () =>
  ({
    name: "DeleteRegistration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteRegistration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRegistrationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRegistrationRequest,
    output: Schemas_DeleteRegistrationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteRegistrationAttachmentOperation = () =>
  ({
    name: "DeleteRegistrationAttachment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteRegistrationAttachment",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRegistrationAttachmentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRegistrationAttachmentRequest,
    output: Schemas_DeleteRegistrationAttachmentResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteRegistrationFieldValueOperation = () =>
  ({
    name: "DeleteRegistrationFieldValue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteRegistrationFieldValue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteRegistrationFieldValueRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteRegistrationFieldValueRequest,
    output: Schemas_DeleteRegistrationFieldValueResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: Schemas_DeleteResourcePolicyResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteTextMessageSpendLimitOverrideOperation = () =>
  ({
    name: "DeleteTextMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteTextMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTextMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTextMessageSpendLimitOverrideRequest,
    output: Schemas_DeleteTextMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteVerifiedDestinationNumberOperation = () =>
  ({
    name: "DeleteVerifiedDestinationNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteVerifiedDestinationNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVerifiedDestinationNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVerifiedDestinationNumberRequest,
    output: Schemas_DeleteVerifiedDestinationNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const deleteVoiceMessageSpendLimitOverrideOperation = () =>
  ({
    name: "DeleteVoiceMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DeleteVoiceMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVoiceMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVoiceMessageSpendLimitOverrideRequest,
    output: Schemas_DeleteVoiceMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeAccountAttributesOperation = () =>
  ({
    name: "DescribeAccountAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeAccountAttributes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAccountAttributesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeAccountAttributesRequest,
    output: Schemas_DescribeAccountAttributesResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeAccountLimitsOperation = () =>
  ({
    name: "DescribeAccountLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeAccountLimits",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAccountLimitsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeAccountLimitsRequest,
    output: Schemas_DescribeAccountLimitsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeConfigurationSetsOperation = () =>
  ({
    name: "DescribeConfigurationSets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeConfigurationSets",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeConfigurationSetsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeConfigurationSetsRequest,
    output: Schemas_DescribeConfigurationSetsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeKeywordsOperation = () =>
  ({
    name: "DescribeKeywords",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeKeywords",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeKeywordsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeKeywordsRequest,
    output: Schemas_DescribeKeywordsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeNotifyConfigurationsOperation = () =>
  ({
    name: "DescribeNotifyConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeNotifyConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeNotifyConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeNotifyConfigurationsRequest,
    output: Schemas_DescribeNotifyConfigurationsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeNotifyTemplatesOperation = () =>
  ({
    name: "DescribeNotifyTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeNotifyTemplates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeNotifyTemplatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeNotifyTemplatesRequest,
    output: Schemas_DescribeNotifyTemplatesResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeOptOutListsOperation = () =>
  ({
    name: "DescribeOptOutLists",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeOptOutLists",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeOptOutListsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeOptOutListsRequest,
    output: Schemas_DescribeOptOutListsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeOptedOutNumbersOperation = () =>
  ({
    name: "DescribeOptedOutNumbers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeOptedOutNumbers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeOptedOutNumbersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeOptedOutNumbersRequest,
    output: Schemas_DescribeOptedOutNumbersResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describePhoneNumbersOperation = () =>
  ({
    name: "DescribePhoneNumbers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribePhoneNumbers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribePhoneNumbersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribePhoneNumbersRequest,
    output: Schemas_DescribePhoneNumbersResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describePoolsOperation = () =>
  ({
    name: "DescribePools",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribePools",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribePoolsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribePoolsRequest,
    output: Schemas_DescribePoolsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeProtectConfigurationsOperation = () =>
  ({
    name: "DescribeProtectConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeProtectConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeProtectConfigurationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeProtectConfigurationsRequest,
    output: Schemas_DescribeProtectConfigurationsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRcsAgentCountryLaunchStatusOperation = () =>
  ({
    name: "DescribeRcsAgentCountryLaunchStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRcsAgentCountryLaunchStatus",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRcsAgentCountryLaunchStatusRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRcsAgentCountryLaunchStatusRequest,
    output: Schemas_DescribeRcsAgentCountryLaunchStatusResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRcsAgentsOperation = () =>
  ({
    name: "DescribeRcsAgents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRcsAgents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRcsAgentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRcsAgentsRequest,
    output: Schemas_DescribeRcsAgentsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationAttachmentsOperation = () =>
  ({
    name: "DescribeRegistrationAttachments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRegistrationAttachments",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationAttachmentsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationAttachmentsRequest,
    output: Schemas_DescribeRegistrationAttachmentsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationFieldDefinitionsOperation = () =>
  ({
    name: "DescribeRegistrationFieldDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRegistrationFieldDefinitions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationFieldDefinitionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationFieldDefinitionsRequest,
    output: Schemas_DescribeRegistrationFieldDefinitionsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationFieldValuesOperation = () =>
  ({
    name: "DescribeRegistrationFieldValues",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRegistrationFieldValues",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationFieldValuesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationFieldValuesRequest,
    output: Schemas_DescribeRegistrationFieldValuesResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationSectionDefinitionsOperation = () =>
  ({
    name: "DescribeRegistrationSectionDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.DescribeRegistrationSectionDefinitions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationSectionDefinitionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationSectionDefinitionsRequest,
    output: Schemas_DescribeRegistrationSectionDefinitionsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationTypeDefinitionsOperation = () =>
  ({
    name: "DescribeRegistrationTypeDefinitions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRegistrationTypeDefinitions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationTypeDefinitionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationTypeDefinitionsRequest,
    output: Schemas_DescribeRegistrationTypeDefinitionsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationVersionsOperation = () =>
  ({
    name: "DescribeRegistrationVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRegistrationVersions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationVersionsRequest,
    output: Schemas_DescribeRegistrationVersionsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeRegistrationsOperation = () =>
  ({
    name: "DescribeRegistrations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeRegistrations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistrationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeRegistrationsRequest,
    output: Schemas_DescribeRegistrationsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeSenderIdsOperation = () =>
  ({
    name: "DescribeSenderIds",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeSenderIds",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeSenderIdsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeSenderIdsRequest,
    output: Schemas_DescribeSenderIdsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeSpendLimitsOperation = () =>
  ({
    name: "DescribeSpendLimits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeSpendLimits",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeSpendLimitsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeSpendLimitsRequest,
    output: Schemas_DescribeSpendLimitsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const describeVerifiedDestinationNumbersOperation = () =>
  ({
    name: "DescribeVerifiedDestinationNumbers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DescribeVerifiedDestinationNumbers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeVerifiedDestinationNumbersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DescribeVerifiedDestinationNumbersRequest,
    output: Schemas_DescribeVerifiedDestinationNumbersResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const disassociateOriginationIdentityOperation = () =>
  ({
    name: "DisassociateOriginationIdentity",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DisassociateOriginationIdentity",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_DisassociateOriginationIdentityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateOriginationIdentityRequest,
    output: Schemas_DisassociateOriginationIdentityResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const disassociateProtectConfigurationOperation = () =>
  ({
    name: "DisassociateProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DisassociateProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateProtectConfigurationRequest,
    output: Schemas_DisassociateProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const discardRegistrationVersionOperation = () =>
  ({
    name: "DiscardRegistrationVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.DiscardRegistrationVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DiscardRegistrationVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DiscardRegistrationVersionRequest,
    output: Schemas_DiscardRegistrationVersionResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const getProtectConfigurationCountryRuleSetOperation = () =>
  ({
    name: "GetProtectConfigurationCountryRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.GetProtectConfigurationCountryRuleSet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetProtectConfigurationCountryRuleSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetProtectConfigurationCountryRuleSetRequest,
    output: Schemas_GetProtectConfigurationCountryRuleSetResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetResourcePolicyRequest,
    output: Schemas_GetResourcePolicyResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const listAvailablePhoneNumbersOperation = () =>
  ({
    name: "ListAvailablePhoneNumbers",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ListAvailablePhoneNumbers",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListAvailablePhoneNumbersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAvailablePhoneNumbersRequest,
    output: Schemas_ListAvailablePhoneNumbersResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const listNotifyCountriesOperation = () =>
  ({
    name: "ListNotifyCountries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ListNotifyCountries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListNotifyCountriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListNotifyCountriesRequest,
    output: Schemas_ListNotifyCountriesResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const listPoolOriginationIdentitiesOperation = () =>
  ({
    name: "ListPoolOriginationIdentities",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ListPoolOriginationIdentities",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPoolOriginationIdentitiesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPoolOriginationIdentitiesRequest,
    output: Schemas_ListPoolOriginationIdentitiesResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const listProtectConfigurationRuleSetNumberOverridesOperation = () =>
  ({
    name: "ListProtectConfigurationRuleSetNumberOverrides",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.ListProtectConfigurationRuleSetNumberOverrides",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload:
        Schemas_ListProtectConfigurationRuleSetNumberOverridesRequest.pipe(
          HttpApiSchema_asJson({
            contentType: "application/x-amz-json-1.0",
          }),
        ),
    },
    input: Schemas_ListProtectConfigurationRuleSetNumberOverridesRequest,
    output: Schemas_ListProtectConfigurationRuleSetNumberOverridesResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const listRegistrationAssociationsOperation = () =>
  ({
    name: "ListRegistrationAssociations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ListRegistrationAssociations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRegistrationAssociationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRegistrationAssociationsRequest,
    output: Schemas_ListRegistrationAssociationsResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const putKeywordOperation = () =>
  ({
    name: "PutKeyword",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.PutKeyword",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutKeywordRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutKeywordRequest,
    output: Schemas_PutKeywordResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const putMessageFeedbackOperation = () =>
  ({
    name: "PutMessageFeedback",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.PutMessageFeedback",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutMessageFeedbackRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutMessageFeedbackRequest,
    output: Schemas_PutMessageFeedbackResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const putOptedOutNumberOperation = () =>
  ({
    name: "PutOptedOutNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.PutOptedOutNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutOptedOutNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutOptedOutNumberRequest,
    output: Schemas_PutOptedOutNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const putProtectConfigurationRuleSetNumberOverrideOperation = () =>
  ({
    name: "PutProtectConfigurationRuleSetNumberOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.PutProtectConfigurationRuleSetNumberOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_PutProtectConfigurationRuleSetNumberOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutProtectConfigurationRuleSetNumberOverrideRequest,
    output: Schemas_PutProtectConfigurationRuleSetNumberOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const putRegistrationFieldValueOperation = () =>
  ({
    name: "PutRegistrationFieldValue",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.PutRegistrationFieldValue",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutRegistrationFieldValueRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutRegistrationFieldValueRequest,
    output: Schemas_PutRegistrationFieldValueResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutResourcePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const releasePhoneNumberOperation = () =>
  ({
    name: "ReleasePhoneNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ReleasePhoneNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ReleasePhoneNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ReleasePhoneNumberRequest,
    output: Schemas_ReleasePhoneNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const releaseSenderIdOperation = () =>
  ({
    name: "ReleaseSenderId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.ReleaseSenderId",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ReleaseSenderIdRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ReleaseSenderIdRequest,
    output: Schemas_ReleaseSenderIdResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const requestPhoneNumberOperation = () =>
  ({
    name: "RequestPhoneNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.RequestPhoneNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_RequestPhoneNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RequestPhoneNumberRequest,
    output: Schemas_RequestPhoneNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const requestSenderIdOperation = () =>
  ({
    name: "RequestSenderId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.RequestSenderId",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_RequestSenderIdRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RequestSenderIdRequest,
    output: Schemas_RequestSenderIdResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendDestinationNumberVerificationCodeOperation = () =>
  ({
    name: "SendDestinationNumberVerificationCode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.SendDestinationNumberVerificationCode",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendDestinationNumberVerificationCodeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendDestinationNumberVerificationCodeRequest,
    output: Schemas_SendDestinationNumberVerificationCodeResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendMediaMessageOperation = () =>
  ({
    name: "SendMediaMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SendMediaMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendMediaMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendMediaMessageRequest,
    output: Schemas_SendMediaMessageResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendNotifyTextMessageOperation = () =>
  ({
    name: "SendNotifyTextMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SendNotifyTextMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendNotifyTextMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendNotifyTextMessageRequest,
    output: Schemas_SendNotifyTextMessageResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendNotifyVoiceMessageOperation = () =>
  ({
    name: "SendNotifyVoiceMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SendNotifyVoiceMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendNotifyVoiceMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendNotifyVoiceMessageRequest,
    output: Schemas_SendNotifyVoiceMessageResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendRcsMessageOperation = () =>
  ({
    name: "SendRcsMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SendRcsMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendRcsMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendRcsMessageRequest,
    output: Schemas_SendRcsMessageResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendTextMessageOperation = () =>
  ({
    name: "SendTextMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SendTextMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendTextMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendTextMessageRequest,
    output: Schemas_SendTextMessageResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const sendVoiceMessageOperation = () =>
  ({
    name: "SendVoiceMessage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SendVoiceMessage",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SendVoiceMessageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SendVoiceMessageRequest,
    output: Schemas_SendVoiceMessageResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setAccountDefaultProtectConfigurationOperation = () =>
  ({
    name: "SetAccountDefaultProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.SetAccountDefaultProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetAccountDefaultProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetAccountDefaultProtectConfigurationRequest,
    output: Schemas_SetAccountDefaultProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setDefaultMessageFeedbackEnabledOperation = () =>
  ({
    name: "SetDefaultMessageFeedbackEnabled",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetDefaultMessageFeedbackEnabled",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetDefaultMessageFeedbackEnabledRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetDefaultMessageFeedbackEnabledRequest,
    output: Schemas_SetDefaultMessageFeedbackEnabledResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setDefaultMessageTypeOperation = () =>
  ({
    name: "SetDefaultMessageType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetDefaultMessageType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetDefaultMessageTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetDefaultMessageTypeRequest,
    output: Schemas_SetDefaultMessageTypeResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setDefaultSenderIdOperation = () =>
  ({
    name: "SetDefaultSenderId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetDefaultSenderId",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetDefaultSenderIdRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetDefaultSenderIdRequest,
    output: Schemas_SetDefaultSenderIdResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setMediaMessageSpendLimitOverrideOperation = () =>
  ({
    name: "SetMediaMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetMediaMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetMediaMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetMediaMessageSpendLimitOverrideRequest,
    output: Schemas_SetMediaMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setNotifyMessageSpendLimitOverrideOperation = () =>
  ({
    name: "SetNotifyMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetNotifyMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetNotifyMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetNotifyMessageSpendLimitOverrideRequest,
    output: Schemas_SetNotifyMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setRcsMessageSpendLimitOverrideOperation = () =>
  ({
    name: "SetRcsMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetRcsMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetRcsMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetRcsMessageSpendLimitOverrideRequest,
    output: Schemas_SetRcsMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setTextMessageSpendLimitOverrideOperation = () =>
  ({
    name: "SetTextMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetTextMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetTextMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetTextMessageSpendLimitOverrideRequest,
    output: Schemas_SetTextMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const setVoiceMessageSpendLimitOverrideOperation = () =>
  ({
    name: "SetVoiceMessageSpendLimitOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SetVoiceMessageSpendLimitOverride",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SetVoiceMessageSpendLimitOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SetVoiceMessageSpendLimitOverrideRequest,
    output: Schemas_SetVoiceMessageSpendLimitOverrideResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const submitRegistrationVersionOperation = () =>
  ({
    name: "SubmitRegistrationVersion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.SubmitRegistrationVersion",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_SubmitRegistrationVersionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_SubmitRegistrationVersionRequest,
    output: Schemas_SubmitRegistrationVersionResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorServiceQuotaExceededException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updateEventDestinationOperation = () =>
  ({
    name: "UpdateEventDestination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdateEventDestination",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateEventDestinationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEventDestinationRequest,
    output: Schemas_UpdateEventDestinationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updateNotifyConfigurationOperation = () =>
  ({
    name: "UpdateNotifyConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdateNotifyConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateNotifyConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateNotifyConfigurationRequest,
    output: Schemas_UpdateNotifyConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updatePhoneNumberOperation = () =>
  ({
    name: "UpdatePhoneNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdatePhoneNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePhoneNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePhoneNumberRequest,
    output: Schemas_UpdatePhoneNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updatePoolOperation = () =>
  ({
    name: "UpdatePool",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdatePool",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePoolRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePoolRequest,
    output: Schemas_UpdatePoolResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updateProtectConfigurationOperation = () =>
  ({
    name: "UpdateProtectConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdateProtectConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProtectConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProtectConfigurationRequest,
    output: Schemas_UpdateProtectConfigurationResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updateProtectConfigurationCountryRuleSetOperation = () =>
  ({
    name: "UpdateProtectConfigurationCountryRuleSet",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "PinpointSMSVoiceV2.UpdateProtectConfigurationCountryRuleSet",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateProtectConfigurationCountryRuleSetRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateProtectConfigurationCountryRuleSetRequest,
    output: Schemas_UpdateProtectConfigurationCountryRuleSetResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updateRcsAgentOperation = () =>
  ({
    name: "UpdateRcsAgent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdateRcsAgent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateRcsAgentRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateRcsAgentRequest,
    output: Schemas_UpdateRcsAgentResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const updateSenderIdOperation = () =>
  ({
    name: "UpdateSenderId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.UpdateSenderId",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateSenderIdRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSenderIdRequest,
    output: Schemas_UpdateSenderIdResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

const verifyDestinationNumberOperation = () =>
  ({
    name: "VerifyDestinationNumber",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "PinpointSMSVoiceV2.VerifyDestinationNumber",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_VerifyDestinationNumberRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_VerifyDestinationNumberRequest,
    output: Schemas_VerifyDestinationNumberResult,
    errors: [
      pinpointSmsVoiceV2ErrorAccessDeniedException,
      pinpointSmsVoiceV2ErrorConflictException,
      pinpointSmsVoiceV2ErrorResourceNotFoundException,
      pinpointSmsVoiceV2ErrorThrottlingException,
      pinpointSmsVoiceV2ErrorValidationException,
      pinpointSmsVoiceV2ErrorInternalServerException,
    ],
  }) as const;

/** Associates the specified origination identity with a pool. */
export const makeAssociateOriginationIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      associateOriginationIdentityOperation(),
    ),
  );

/** Associate a protect configuration with a configuration set. This replaces the configuration sets current protect configuration. A configuration set can only be associated with one protect configuration at a time. A protect configuration can be associated with multiple configuration sets. */
export const makeAssociateProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      associateProtectConfigurationOperation(),
    ),
  );

/** Returns information about a destination phone number, including whether the number type and whether it is valid, the carrier, and more. */
export const makeCarrierLookup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(carrierLookupOperation()),
  );

/** Creates a new configuration set. After you create the configuration set, you can add one or more event destinations to it. */
export const makeCreateConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createConfigurationSetOperation(),
    ),
  );

/** Creates a new event destination in a configuration set. */
export const makeCreateEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createEventDestinationOperation(),
    ),
  );

/** Creates a new notify configuration for managed messaging. A notify configuration defines the settings for sending templated messages, including the display name, use case, enabled channels, and enabled countries. */
export const makeCreateNotifyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createNotifyConfigurationOperation(),
    ),
  );

/** Creates a new opt-out list. */
export const makeCreateOptOutList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createOptOutListOperation()),
  );

/** Creates a new pool and associates the specified origination identity to the pool. A pool can include one or more phone numbers and SenderIds that are associated with your Amazon Web Services account. */
export const makeCreatePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createPoolOperation()),
  );

/** Create a new protect configuration. By default all country rule sets for each capability are set to ALLOW. Update the country rule sets using UpdateProtectConfigurationCountryRuleSet. A protect configurations name is stored as a Tag with the key set to Name and value as the name of the protect configuration. */
export const makeCreateProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createProtectConfigurationOperation(),
    ),
  );

/** Creates a new RCS agent for sending rich messages through the RCS channel. The RCS agent serves as an origination identity for sending RCS messages to your recipients. */
export const makeCreateRcsAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createRcsAgentOperation()),
  );

/** Creates a new registration based on the RegistrationType field. */
export const makeCreateRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createRegistrationOperation()),
  );

/** Associate the registration with an origination identity such as a phone number or sender ID. */
export const makeCreateRegistrationAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createRegistrationAssociationOperation(),
    ),
  );

/** Create a new registration attachment to use for uploading a file or a URL to a file. The maximum file size is 5MB and valid file extensions are PDF, JPEG and PNG. For example, many sender ID registrations require a signed “letter of authorization” (LOA) to be submitted. */
export const makeCreateRegistrationAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createRegistrationAttachmentOperation(),
    ),
  );

/** Create a new version of the registration and increase the VersionNumber. The previous version of the registration becomes read-only. */
export const makeCreateRegistrationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createRegistrationVersionOperation(),
    ),
  );

/** You can only send messages to verified destination numbers when your account is in the sandbox. You can add up to 10 verified destination numbers. */
export const makeCreateVerifiedDestinationNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createVerifiedDestinationNumberOperation(),
    ),
  );

/** Removes the current account default protect configuration. */
export const makeDeleteAccountDefaultProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteAccountDefaultProtectConfigurationOperation(),
    ),
  );

/** Deletes an existing configuration set. */
export const makeDeleteConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteConfigurationSetOperation(),
    ),
  );

/** Deletes an existing default message type on a configuration set. */
export const makeDeleteDefaultMessageType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteDefaultMessageTypeOperation(),
    ),
  );

/** Deletes an existing default sender ID on a configuration set. */
export const makeDeleteDefaultSenderId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteDefaultSenderIdOperation(),
    ),
  );

/** Deletes an existing event destination. */
export const makeDeleteEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteEventDestinationOperation(),
    ),
  );

/** Deletes an existing keyword from an origination phone number or pool. */
export const makeDeleteKeyword = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteKeywordOperation()),
  );

/** Deletes an account-level monthly spending limit override for sending multimedia messages (MMS). Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas for Server Migration Service in the Server Migration Service User Guide. */
export const makeDeleteMediaMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteMediaMessageSpendLimitOverrideOperation(),
    ),
  );

/** Deletes an existing notify configuration. */
export const makeDeleteNotifyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteNotifyConfigurationOperation(),
    ),
  );

/** Deletes an account-level monthly spending limit override for sending notify messages. Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
export const makeDeleteNotifyMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteNotifyMessageSpendLimitOverrideOperation(),
    ),
  );

/** Deletes an existing opt-out list. All opted out phone numbers in the opt-out list are deleted. */
export const makeDeleteOptOutList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteOptOutListOperation()),
  );

/** Deletes an existing opted out destination phone number from the specified opt-out list. */
export const makeDeleteOptedOutNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteOptedOutNumberOperation(),
    ),
  );

/** Deletes an existing pool. Deleting a pool disassociates all origination identities from that pool. */
export const makeDeletePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deletePoolOperation()),
  );

/** Permanently delete the protect configuration. The protect configuration must have deletion protection disabled and must not be associated as the account default protect configuration or associated with a configuration set. */
export const makeDeleteProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteProtectConfigurationOperation(),
    ),
  );

/** Permanently delete the protect configuration rule set number override. */
export const makeDeleteProtectConfigurationRuleSetNumberOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteProtectConfigurationRuleSetNumberOverrideOperation(),
    ),
  );

/** Deletes an existing RCS agent. If deletion protection is enabled, an error is returned. */
export const makeDeleteRcsAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteRcsAgentOperation()),
  );

/** Deletes an account-level monthly spending limit override for sending RCS messages. Deleting a spend limit override sets the EnforcedLimit to equal the MaxLimit, which is set by Amazon Web Services. */
export const makeDeleteRcsMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteRcsMessageSpendLimitOverrideOperation(),
    ),
  );

/** Permanently delete an existing registration from your account. */
export const makeDeleteRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteRegistrationOperation()),
  );

/** Permanently delete the specified registration attachment. */
export const makeDeleteRegistrationAttachment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteRegistrationAttachmentOperation(),
    ),
  );

/** Delete the value in a registration form field. */
export const makeDeleteRegistrationFieldValue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteRegistrationFieldValueOperation(),
    ),
  );

/** Deletes the resource-based policy document attached to the End User Messaging SMS resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Deletes an account-level monthly spending limit override for sending text messages. Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
export const makeDeleteTextMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteTextMessageSpendLimitOverrideOperation(),
    ),
  );

/** Delete a verified destination phone number. */
export const makeDeleteVerifiedDestinationNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteVerifiedDestinationNumberOperation(),
    ),
  );

/** Deletes an account level monthly spend limit override for sending voice messages. Deleting a spend limit override sets the EnforcedLimit equal to the MaxLimit, which is controlled by Amazon Web Services. For more information on spending limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
export const makeDeleteVoiceMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteVoiceMessageSpendLimitOverrideOperation(),
    ),
  );

/** Describes attributes of your Amazon Web Services account. The supported account attributes include account tier, which indicates whether your account is in the sandbox or production environment. When you're ready to move your account out of the sandbox, create an Amazon Web Services Support case for a service limit increase request. This call returns one page. Use describeAccountAttributesPages to read subsequent pages. */
export const makeDescribeAccountAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeAccountAttributesOperation(),
    ),
  );

/** Describes the current End User Messaging SMS SMS Voice V2 resource quotas for your account. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
export const makeDescribeAccountLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeAccountLimitsOperation(),
    ),
  );

/** Describes the specified configuration sets or all in your account. This call returns one page. Use describeConfigurationSetsPages to read subsequent pages. */
export const makeDescribeConfigurationSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeConfigurationSetsOperation(),
    ),
  );

/** Describes the specified keywords or all keywords on your origination phone number or pool. This call returns one page. Use describeKeywordsPages to read subsequent pages. */
export const makeDescribeKeywords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describeKeywordsOperation()),
  );

/** Describes the specified notify configurations or all notify configurations in your account. This call returns one page. Use describeNotifyConfigurationsPages to read subsequent pages. */
export const makeDescribeNotifyConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeNotifyConfigurationsOperation(),
    ),
  );

/** Describes the specified notify templates or all notify templates in your account. This call returns one page. Use describeNotifyTemplatesPages to read subsequent pages. */
export const makeDescribeNotifyTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeNotifyTemplatesOperation(),
    ),
  );

/** Describes the specified opt-out list or all opt-out lists in your account. This call returns one page. Use describeOptOutListsPages to read subsequent pages. */
export const makeDescribeOptOutLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeOptOutListsOperation(),
    ),
  );

/** Describes the specified opted out destination numbers or all opted out destination numbers in an opt-out list. This call returns one page. Use describeOptedOutNumbersPages to read subsequent pages. */
export const makeDescribeOptedOutNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeOptedOutNumbersOperation(),
    ),
  );

/** Describes the specified origination phone number, or all the phone numbers in your account. This call returns one page. Use describePhoneNumbersPages to read subsequent pages. */
export const makeDescribePhoneNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describePhoneNumbersOperation(),
    ),
  );

/** Retrieves the specified pools or all pools associated with your Amazon Web Services account. This call returns one page. Use describePoolsPages to read subsequent pages. */
export const makeDescribePools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describePoolsOperation()),
  );

/** Retrieves the protect configurations that match any of filters. If a filter isn’t provided then all protect configurations are returned. This call returns one page. Use describeProtectConfigurationsPages to read subsequent pages. */
export const makeDescribeProtectConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeProtectConfigurationsOperation(),
    ),
  );

/** Retrieves the per-country launch status of an RCS agent, including carrier-level details for each country. This call returns one page. Use describeRcsAgentCountryLaunchStatusPages to read subsequent pages. */
export const makeDescribeRcsAgentCountryLaunchStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRcsAgentCountryLaunchStatusOperation(),
    ),
  );

/** Retrieves the specified RCS agents or all RCS agents associated with your Amazon Web Services account. This call returns one page. Use describeRcsAgentsPages to read subsequent pages. */
export const makeDescribeRcsAgents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describeRcsAgentsOperation()),
  );

/** Retrieves the specified registration attachments or all registration attachments associated with your Amazon Web Services account. This call returns one page. Use describeRegistrationAttachmentsPages to read subsequent pages. */
export const makeDescribeRegistrationAttachments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationAttachmentsOperation(),
    ),
  );

/** Retrieves the specified registration type field definitions. You can use DescribeRegistrationFieldDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationFieldDefinitionsPages to read subsequent pages. */
export const makeDescribeRegistrationFieldDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationFieldDefinitionsOperation(),
    ),
  );

/** Retrieves the specified registration field values. This call returns one page. Use describeRegistrationFieldValuesPages to read subsequent pages. */
export const makeDescribeRegistrationFieldValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationFieldValuesOperation(),
    ),
  );

/** Retrieves the specified registration section definitions. You can use DescribeRegistrationSectionDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationSectionDefinitionsPages to read subsequent pages. */
export const makeDescribeRegistrationSectionDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationSectionDefinitionsOperation(),
    ),
  );

/** Retrieves the specified registration type definitions. You can use DescribeRegistrationTypeDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationTypeDefinitionsPages to read subsequent pages. */
export const makeDescribeRegistrationTypeDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationTypeDefinitionsOperation(),
    ),
  );

/** Retrieves the specified registration version. This call returns one page. Use describeRegistrationVersionsPages to read subsequent pages. */
export const makeDescribeRegistrationVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationVersionsOperation(),
    ),
  );

/** Retrieves the specified registrations. This call returns one page. Use describeRegistrationsPages to read subsequent pages. */
export const makeDescribeRegistrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationsOperation(),
    ),
  );

/** Describes the specified SenderIds or all SenderIds associated with your Amazon Web Services account. This call returns one page. Use describeSenderIdsPages to read subsequent pages. */
export const makeDescribeSenderIds = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describeSenderIdsOperation()),
  );

/** Describes the current monthly spend limits for sending voice and text messages. This call returns one page. Use describeSpendLimitsPages to read subsequent pages. */
export const makeDescribeSpendLimits = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeSpendLimitsOperation(),
    ),
  );

/** Retrieves the specified verified destination numbers. This call returns one page. Use describeVerifiedDestinationNumbersPages to read subsequent pages. */
export const makeDescribeVerifiedDestinationNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeVerifiedDestinationNumbersOperation(),
    ),
  );

/** Removes the specified origination identity from an existing pool. */
export const makeDisassociateOriginationIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      disassociateOriginationIdentityOperation(),
    ),
  );

/** Disassociate a protect configuration from a configuration set. */
export const makeDisassociateProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      disassociateProtectConfigurationOperation(),
    ),
  );

/** Discard the current version of the registration. */
export const makeDiscardRegistrationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      discardRegistrationVersionOperation(),
    ),
  );

/** Retrieve the CountryRuleSet for the specified NumberCapability from a protect configuration. */
export const makeGetProtectConfigurationCountryRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      getProtectConfigurationCountryRuleSetOperation(),
    ),
  );

/** Retrieves the JSON text of the resource-based policy document attached to the End User Messaging SMS resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. */
export const makeGetResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(getResourcePolicyOperation()),
  );

/** Retrieves a list of phone numbers that are available to request, based on the country, capabilities, and number type that you specify. You can optionally provide a number preference to return only numbers that match a specific digit pattern. This call returns one page. Use listAvailablePhoneNumbersPages to read subsequent pages. */
export const makeListAvailablePhoneNumbers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listAvailablePhoneNumbersOperation(),
    ),
  );

/** Lists countries that support notify messaging. You can optionally filter by channel, use case, or tier. This call returns one page. Use listNotifyCountriesPages to read subsequent pages. */
export const makeListNotifyCountries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listNotifyCountriesOperation(),
    ),
  );

/** Lists all associated origination identities in your pool. This call returns one page. Use listPoolOriginationIdentitiesPages to read subsequent pages. */
export const makeListPoolOriginationIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listPoolOriginationIdentitiesOperation(),
    ),
  );

/** Retrieve all of the protect configuration rule set number overrides that match the filters. This call returns one page. Use listProtectConfigurationRuleSetNumberOverridesPages to read subsequent pages. */
export const makeListProtectConfigurationRuleSetNumberOverrides = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listProtectConfigurationRuleSetNumberOverridesOperation(),
    ),
  );

/** Retrieve all of the origination identities that are associated with a registration. This call returns one page. Use listRegistrationAssociationsPages to read subsequent pages. */
export const makeListRegistrationAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listRegistrationAssociationsOperation(),
    ),
  );

/** List all tags associated with a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates a keyword configuration on an origination phone number or pool. */
export const makePutKeyword = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putKeywordOperation()),
  );

/** Set the MessageFeedbackStatus as RECEIVED or FAILED for the passed in MessageId. */
export const makePutMessageFeedback = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putMessageFeedbackOperation()),
  );

/** Creates an opted out destination phone number in the opt-out list. */
export const makePutOptedOutNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putOptedOutNumberOperation()),
  );

/** Create or update a phone number rule override and associate it with a protect configuration. */
export const makePutProtectConfigurationRuleSetNumberOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      putProtectConfigurationRuleSetNumberOverrideOperation(),
    ),
  );

/** Creates or updates a field value for a registration. */
export const makePutRegistrationFieldValue = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      putRegistrationFieldValueOperation(),
    ),
  );

/** Attaches a resource-based policy to a End User Messaging SMS resource(phone number, sender Id, phone poll, or opt-out list) that is used for sharing the resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. For more information about resource-based policies, see Working with shared resources in the End User Messaging SMS User Guide. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putResourcePolicyOperation()),
  );

/** Releases an existing origination phone number in your account. Once released, a phone number is no longer available for sending messages. */
export const makeReleasePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(releasePhoneNumberOperation()),
  );

/** Releases an existing sender ID in your account. */
export const makeReleaseSenderId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(releaseSenderIdOperation()),
  );

/** Request an origination phone number for use in your account. For more information on phone number request see Request a phone number in the End User Messaging SMS User Guide. */
export const makeRequestPhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(requestPhoneNumberOperation()),
  );

/** Request a new sender ID that doesn't require registration. */
export const makeRequestSenderId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(requestSenderIdOperation()),
  );

/** Before you can send test messages to a verified destination phone number you need to opt-in the verified destination phone number. Creates a new text message with a verification code and send it to a verified destination phone number. Once you have the verification code use VerifyDestinationNumber to opt-in the verified destination phone number to receive messages. */
export const makeSendDestinationNumberVerificationCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      sendDestinationNumberVerificationCodeOperation(),
    ),
  );

/** Creates a new multimedia message (MMS) and sends it to a recipient's phone number. */
export const makeSendMediaMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendMediaMessageOperation()),
  );

/** Sends a templated text message through a notify configuration to a recipient's phone number. */
export const makeSendNotifyTextMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      sendNotifyTextMessageOperation(),
    ),
  );

/** Sends a templated voice message through a notify configuration to a recipient's phone number. */
export const makeSendNotifyVoiceMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      sendNotifyVoiceMessageOperation(),
    ),
  );

/** Creates a new RCS message and sends it to a recipient's phone number. RCS messages support rich content including text, files, rich cards, and carousels with interactive suggested actions. */
export const makeSendRcsMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendRcsMessageOperation()),
  );

/** Creates a new text message and sends it to a recipient's phone number. SendTextMessage only sends an SMS message to one recipient each time it is invoked. */
export const makeSendTextMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendTextMessageOperation()),
  );

/** Allows you to send a request that sends a voice message. This operation uses Amazon Polly to convert a text script into a voice message. */
export const makeSendVoiceMessage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendVoiceMessageOperation()),
  );

/** Set a protect configuration as your account default. You can only have one account default protect configuration at a time. The current account default protect configuration is replaced with the provided protect configuration. */
export const makeSetAccountDefaultProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setAccountDefaultProtectConfigurationOperation(),
    ),
  );

/** Sets a configuration set's default for message feedback. */
export const makeSetDefaultMessageFeedbackEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setDefaultMessageFeedbackEnabledOperation(),
    ),
  );

/** Sets the default message type on a configuration set. */
export const makeSetDefaultMessageType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setDefaultMessageTypeOperation(),
    ),
  );

/** Sets default sender ID on a configuration set. */
export const makeSetDefaultSenderId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(setDefaultSenderIdOperation()),
  );

/** Sets an account level monthly spend limit override for sending MMS messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetMediaMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setMediaMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending notify messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetNotifyMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setNotifyMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending RCS messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetRcsMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setRcsMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending text messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetTextMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setTextMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending voice messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetVoiceMessageSpendLimitOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setVoiceMessageSpendLimitOverrideOperation(),
    ),
  );

/** Submit the specified registration for review and approval. */
export const makeSubmitRegistrationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      submitRegistrationVersionOperation(),
    ),
  );

/** Adds or overwrites only the specified tags for the specified resource. When you specify an existing tag key, the value is overwritten with the new value. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see Tags in the End User Messaging SMS User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(tagResourceOperation()),
  );

/** Removes the association of the specified tags from a resource. For more information on tags see Tags in the End User Messaging SMS User Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(untagResourceOperation()),
  );

/** Updates an existing event destination in a configuration set. You can update the IAM role ARN for CloudWatch Logs and Firehose. You can also enable or disable the event destination. */
export const makeUpdateEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateEventDestinationOperation(),
    ),
  );

/** Updates an existing notify configuration. You can update the default template, pool association, enabled channels, enabled countries, and deletion protection settings. */
export const makeUpdateNotifyConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateNotifyConfigurationOperation(),
    ),
  );

/** Updates the configuration of an existing origination phone number. You can update the opt-out list, enable or disable two-way messaging, change the TwoWayChannelArn, enable or disable self-managed opt-outs, and enable or disable deletion protection. */
export const makeUpdatePhoneNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updatePhoneNumberOperation()),
  );

/** Updates the configuration of an existing pool. You can update the opt-out list, enable or disable two-way messaging, change the TwoWayChannelArn, enable or disable self-managed opt-outs, enable or disable deletion protection, and enable or disable shared routes. */
export const makeUpdatePool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updatePoolOperation()),
  );

/** Update the setting for an existing protect configuration. */
export const makeUpdateProtectConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateProtectConfigurationOperation(),
    ),
  );

/** Update a country rule set to ALLOW, BLOCK, MONITOR, or FILTER messages to be sent to the specified destination counties. You can update one or multiple countries at a time. The updates are only applied to the specified NumberCapability type. */
export const makeUpdateProtectConfigurationCountryRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateProtectConfigurationCountryRuleSetOperation(),
    ),
  );

/** Updates the configuration of an existing RCS agent. You can update the opt-out list, deletion protection, two-way messaging settings, and self-managed opt-outs configuration. */
export const makeUpdateRcsAgent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updateRcsAgentOperation()),
  );

/** Updates the configuration of an existing sender ID. */
export const makeUpdateSenderId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updateSenderIdOperation()),
  );

/** Use the verification code that was received by the verified destination phone number to opt-in the verified destination phone number to receive more messages. */
export const makeVerifyDestinationNumber = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      verifyDestinationNumberOperation(),
    ),
  );

/** The makePinpointSMSVoiceV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePinpointSMSVoiceV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pinpointSmsVoiceV2Service);
    const bindOperationPages = aws.bindOperationPages(
      pinpointSmsVoiceV2Service,
    );
    const describeAccountAttributesOperationDefinition =
      describeAccountAttributesOperation();
    const describeAccountLimitsOperationDefinition =
      describeAccountLimitsOperation();
    const describeConfigurationSetsOperationDefinition =
      describeConfigurationSetsOperation();
    const describeKeywordsOperationDefinition = describeKeywordsOperation();
    const describeNotifyConfigurationsOperationDefinition =
      describeNotifyConfigurationsOperation();
    const describeNotifyTemplatesOperationDefinition =
      describeNotifyTemplatesOperation();
    const describeOptOutListsOperationDefinition =
      describeOptOutListsOperation();
    const describeOptedOutNumbersOperationDefinition =
      describeOptedOutNumbersOperation();
    const describePhoneNumbersOperationDefinition =
      describePhoneNumbersOperation();
    const describePoolsOperationDefinition = describePoolsOperation();
    const describeProtectConfigurationsOperationDefinition =
      describeProtectConfigurationsOperation();
    const describeRcsAgentCountryLaunchStatusOperationDefinition =
      describeRcsAgentCountryLaunchStatusOperation();
    const describeRcsAgentsOperationDefinition = describeRcsAgentsOperation();
    const describeRegistrationAttachmentsOperationDefinition =
      describeRegistrationAttachmentsOperation();
    const describeRegistrationFieldDefinitionsOperationDefinition =
      describeRegistrationFieldDefinitionsOperation();
    const describeRegistrationFieldValuesOperationDefinition =
      describeRegistrationFieldValuesOperation();
    const describeRegistrationSectionDefinitionsOperationDefinition =
      describeRegistrationSectionDefinitionsOperation();
    const describeRegistrationTypeDefinitionsOperationDefinition =
      describeRegistrationTypeDefinitionsOperation();
    const describeRegistrationVersionsOperationDefinition =
      describeRegistrationVersionsOperation();
    const describeRegistrationsOperationDefinition =
      describeRegistrationsOperation();
    const describeSenderIdsOperationDefinition = describeSenderIdsOperation();
    const describeSpendLimitsOperationDefinition =
      describeSpendLimitsOperation();
    const describeVerifiedDestinationNumbersOperationDefinition =
      describeVerifiedDestinationNumbersOperation();
    const listAvailablePhoneNumbersOperationDefinition =
      listAvailablePhoneNumbersOperation();
    const listNotifyCountriesOperationDefinition =
      listNotifyCountriesOperation();
    const listPoolOriginationIdentitiesOperationDefinition =
      listPoolOriginationIdentitiesOperation();
    const listProtectConfigurationRuleSetNumberOverridesOperationDefinition =
      listProtectConfigurationRuleSetNumberOverridesOperation();
    const listRegistrationAssociationsOperationDefinition =
      listRegistrationAssociationsOperation();
    return {
      /** Associates the specified origination identity with a pool. */
      associateOriginationIdentity: bindOperation(
        associateOriginationIdentityOperation(),
      ),
      /** Associate a protect configuration with a configuration set. This replaces the configuration sets current protect configuration. A configuration set can only be associated with one protect configuration at a time. A protect configuration can be associated with multiple configuration sets. */
      associateProtectConfiguration: bindOperation(
        associateProtectConfigurationOperation(),
      ),
      /** Returns information about a destination phone number, including whether the number type and whether it is valid, the carrier, and more. */
      carrierLookup: bindOperation(carrierLookupOperation()),
      /** Creates a new configuration set. After you create the configuration set, you can add one or more event destinations to it. */
      createConfigurationSet: bindOperation(createConfigurationSetOperation()),
      /** Creates a new event destination in a configuration set. */
      createEventDestination: bindOperation(createEventDestinationOperation()),
      /** Creates a new notify configuration for managed messaging. A notify configuration defines the settings for sending templated messages, including the display name, use case, enabled channels, and enabled countries. */
      createNotifyConfiguration: bindOperation(
        createNotifyConfigurationOperation(),
      ),
      /** Creates a new opt-out list. */
      createOptOutList: bindOperation(createOptOutListOperation()),
      /** Creates a new pool and associates the specified origination identity to the pool. A pool can include one or more phone numbers and SenderIds that are associated with your Amazon Web Services account. */
      createPool: bindOperation(createPoolOperation()),
      /** Create a new protect configuration. By default all country rule sets for each capability are set to ALLOW. Update the country rule sets using UpdateProtectConfigurationCountryRuleSet. A protect configurations name is stored as a Tag with the key set to Name and value as the name of the protect configuration. */
      createProtectConfiguration: bindOperation(
        createProtectConfigurationOperation(),
      ),
      /** Creates a new RCS agent for sending rich messages through the RCS channel. The RCS agent serves as an origination identity for sending RCS messages to your recipients. */
      createRcsAgent: bindOperation(createRcsAgentOperation()),
      /** Creates a new registration based on the RegistrationType field. */
      createRegistration: bindOperation(createRegistrationOperation()),
      /** Associate the registration with an origination identity such as a phone number or sender ID. */
      createRegistrationAssociation: bindOperation(
        createRegistrationAssociationOperation(),
      ),
      /** Create a new registration attachment to use for uploading a file or a URL to a file. The maximum file size is 5MB and valid file extensions are PDF, JPEG and PNG. For example, many sender ID registrations require a signed “letter of authorization” (LOA) to be submitted. */
      createRegistrationAttachment: bindOperation(
        createRegistrationAttachmentOperation(),
      ),
      /** Create a new version of the registration and increase the VersionNumber. The previous version of the registration becomes read-only. */
      createRegistrationVersion: bindOperation(
        createRegistrationVersionOperation(),
      ),
      /** You can only send messages to verified destination numbers when your account is in the sandbox. You can add up to 10 verified destination numbers. */
      createVerifiedDestinationNumber: bindOperation(
        createVerifiedDestinationNumberOperation(),
      ),
      /** Removes the current account default protect configuration. */
      deleteAccountDefaultProtectConfiguration: bindOperation(
        deleteAccountDefaultProtectConfigurationOperation(),
      ),
      /** Deletes an existing configuration set. */
      deleteConfigurationSet: bindOperation(deleteConfigurationSetOperation()),
      /** Deletes an existing default message type on a configuration set. */
      deleteDefaultMessageType: bindOperation(
        deleteDefaultMessageTypeOperation(),
      ),
      /** Deletes an existing default sender ID on a configuration set. */
      deleteDefaultSenderId: bindOperation(deleteDefaultSenderIdOperation()),
      /** Deletes an existing event destination. */
      deleteEventDestination: bindOperation(deleteEventDestinationOperation()),
      /** Deletes an existing keyword from an origination phone number or pool. */
      deleteKeyword: bindOperation(deleteKeywordOperation()),
      /** Deletes an account-level monthly spending limit override for sending multimedia messages (MMS). Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas for Server Migration Service in the Server Migration Service User Guide. */
      deleteMediaMessageSpendLimitOverride: bindOperation(
        deleteMediaMessageSpendLimitOverrideOperation(),
      ),
      /** Deletes an existing notify configuration. */
      deleteNotifyConfiguration: bindOperation(
        deleteNotifyConfigurationOperation(),
      ),
      /** Deletes an account-level monthly spending limit override for sending notify messages. Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
      deleteNotifyMessageSpendLimitOverride: bindOperation(
        deleteNotifyMessageSpendLimitOverrideOperation(),
      ),
      /** Deletes an existing opt-out list. All opted out phone numbers in the opt-out list are deleted. */
      deleteOptOutList: bindOperation(deleteOptOutListOperation()),
      /** Deletes an existing opted out destination phone number from the specified opt-out list. */
      deleteOptedOutNumber: bindOperation(deleteOptedOutNumberOperation()),
      /** Deletes an existing pool. Deleting a pool disassociates all origination identities from that pool. */
      deletePool: bindOperation(deletePoolOperation()),
      /** Permanently delete the protect configuration. The protect configuration must have deletion protection disabled and must not be associated as the account default protect configuration or associated with a configuration set. */
      deleteProtectConfiguration: bindOperation(
        deleteProtectConfigurationOperation(),
      ),
      /** Permanently delete the protect configuration rule set number override. */
      deleteProtectConfigurationRuleSetNumberOverride: bindOperation(
        deleteProtectConfigurationRuleSetNumberOverrideOperation(),
      ),
      /** Deletes an existing RCS agent. If deletion protection is enabled, an error is returned. */
      deleteRcsAgent: bindOperation(deleteRcsAgentOperation()),
      /** Deletes an account-level monthly spending limit override for sending RCS messages. Deleting a spend limit override sets the EnforcedLimit to equal the MaxLimit, which is set by Amazon Web Services. */
      deleteRcsMessageSpendLimitOverride: bindOperation(
        deleteRcsMessageSpendLimitOverrideOperation(),
      ),
      /** Permanently delete an existing registration from your account. */
      deleteRegistration: bindOperation(deleteRegistrationOperation()),
      /** Permanently delete the specified registration attachment. */
      deleteRegistrationAttachment: bindOperation(
        deleteRegistrationAttachmentOperation(),
      ),
      /** Delete the value in a registration form field. */
      deleteRegistrationFieldValue: bindOperation(
        deleteRegistrationFieldValueOperation(),
      ),
      /** Deletes the resource-based policy document attached to the End User Messaging SMS resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes an account-level monthly spending limit override for sending text messages. Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
      deleteTextMessageSpendLimitOverride: bindOperation(
        deleteTextMessageSpendLimitOverrideOperation(),
      ),
      /** Delete a verified destination phone number. */
      deleteVerifiedDestinationNumber: bindOperation(
        deleteVerifiedDestinationNumberOperation(),
      ),
      /** Deletes an account level monthly spend limit override for sending voice messages. Deleting a spend limit override sets the EnforcedLimit equal to the MaxLimit, which is controlled by Amazon Web Services. For more information on spending limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
      deleteVoiceMessageSpendLimitOverride: bindOperation(
        deleteVoiceMessageSpendLimitOverrideOperation(),
      ),
      /** Describes attributes of your Amazon Web Services account. The supported account attributes include account tier, which indicates whether your account is in the sandbox or production environment. When you're ready to move your account out of the sandbox, create an Amazon Web Services Support case for a service limit increase request. This call returns one page. Use describeAccountAttributesPages to read subsequent pages. */
      describeAccountAttributes: bindOperation(
        describeAccountAttributesOperationDefinition,
      ),
      /** Describes the current End User Messaging SMS SMS Voice V2 resource quotas for your account. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
      describeAccountLimits: bindOperation(
        describeAccountLimitsOperationDefinition,
      ),
      /** Describes the specified configuration sets or all in your account. This call returns one page. Use describeConfigurationSetsPages to read subsequent pages. */
      describeConfigurationSets: bindOperation(
        describeConfigurationSetsOperationDefinition,
      ),
      /** Describes the specified keywords or all keywords on your origination phone number or pool. This call returns one page. Use describeKeywordsPages to read subsequent pages. */
      describeKeywords: bindOperation(describeKeywordsOperationDefinition),
      /** Describes the specified notify configurations or all notify configurations in your account. This call returns one page. Use describeNotifyConfigurationsPages to read subsequent pages. */
      describeNotifyConfigurations: bindOperation(
        describeNotifyConfigurationsOperationDefinition,
      ),
      /** Describes the specified notify templates or all notify templates in your account. This call returns one page. Use describeNotifyTemplatesPages to read subsequent pages. */
      describeNotifyTemplates: bindOperation(
        describeNotifyTemplatesOperationDefinition,
      ),
      /** Describes the specified opt-out list or all opt-out lists in your account. This call returns one page. Use describeOptOutListsPages to read subsequent pages. */
      describeOptOutLists: bindOperation(
        describeOptOutListsOperationDefinition,
      ),
      /** Describes the specified opted out destination numbers or all opted out destination numbers in an opt-out list. This call returns one page. Use describeOptedOutNumbersPages to read subsequent pages. */
      describeOptedOutNumbers: bindOperation(
        describeOptedOutNumbersOperationDefinition,
      ),
      /** Describes the specified origination phone number, or all the phone numbers in your account. This call returns one page. Use describePhoneNumbersPages to read subsequent pages. */
      describePhoneNumbers: bindOperation(
        describePhoneNumbersOperationDefinition,
      ),
      /** Retrieves the specified pools or all pools associated with your Amazon Web Services account. This call returns one page. Use describePoolsPages to read subsequent pages. */
      describePools: bindOperation(describePoolsOperationDefinition),
      /** Retrieves the protect configurations that match any of filters. If a filter isn’t provided then all protect configurations are returned. This call returns one page. Use describeProtectConfigurationsPages to read subsequent pages. */
      describeProtectConfigurations: bindOperation(
        describeProtectConfigurationsOperationDefinition,
      ),
      /** Retrieves the per-country launch status of an RCS agent, including carrier-level details for each country. This call returns one page. Use describeRcsAgentCountryLaunchStatusPages to read subsequent pages. */
      describeRcsAgentCountryLaunchStatus: bindOperation(
        describeRcsAgentCountryLaunchStatusOperationDefinition,
      ),
      /** Retrieves the specified RCS agents or all RCS agents associated with your Amazon Web Services account. This call returns one page. Use describeRcsAgentsPages to read subsequent pages. */
      describeRcsAgents: bindOperation(describeRcsAgentsOperationDefinition),
      /** Retrieves the specified registration attachments or all registration attachments associated with your Amazon Web Services account. This call returns one page. Use describeRegistrationAttachmentsPages to read subsequent pages. */
      describeRegistrationAttachments: bindOperation(
        describeRegistrationAttachmentsOperationDefinition,
      ),
      /** Retrieves the specified registration type field definitions. You can use DescribeRegistrationFieldDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationFieldDefinitionsPages to read subsequent pages. */
      describeRegistrationFieldDefinitions: bindOperation(
        describeRegistrationFieldDefinitionsOperationDefinition,
      ),
      /** Retrieves the specified registration field values. This call returns one page. Use describeRegistrationFieldValuesPages to read subsequent pages. */
      describeRegistrationFieldValues: bindOperation(
        describeRegistrationFieldValuesOperationDefinition,
      ),
      /** Retrieves the specified registration section definitions. You can use DescribeRegistrationSectionDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationSectionDefinitionsPages to read subsequent pages. */
      describeRegistrationSectionDefinitions: bindOperation(
        describeRegistrationSectionDefinitionsOperationDefinition,
      ),
      /** Retrieves the specified registration type definitions. You can use DescribeRegistrationTypeDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationTypeDefinitionsPages to read subsequent pages. */
      describeRegistrationTypeDefinitions: bindOperation(
        describeRegistrationTypeDefinitionsOperationDefinition,
      ),
      /** Retrieves the specified registration version. This call returns one page. Use describeRegistrationVersionsPages to read subsequent pages. */
      describeRegistrationVersions: bindOperation(
        describeRegistrationVersionsOperationDefinition,
      ),
      /** Retrieves the specified registrations. This call returns one page. Use describeRegistrationsPages to read subsequent pages. */
      describeRegistrations: bindOperation(
        describeRegistrationsOperationDefinition,
      ),
      /** Describes the specified SenderIds or all SenderIds associated with your Amazon Web Services account. This call returns one page. Use describeSenderIdsPages to read subsequent pages. */
      describeSenderIds: bindOperation(describeSenderIdsOperationDefinition),
      /** Describes the current monthly spend limits for sending voice and text messages. This call returns one page. Use describeSpendLimitsPages to read subsequent pages. */
      describeSpendLimits: bindOperation(
        describeSpendLimitsOperationDefinition,
      ),
      /** Retrieves the specified verified destination numbers. This call returns one page. Use describeVerifiedDestinationNumbersPages to read subsequent pages. */
      describeVerifiedDestinationNumbers: bindOperation(
        describeVerifiedDestinationNumbersOperationDefinition,
      ),
      /** Removes the specified origination identity from an existing pool. */
      disassociateOriginationIdentity: bindOperation(
        disassociateOriginationIdentityOperation(),
      ),
      /** Disassociate a protect configuration from a configuration set. */
      disassociateProtectConfiguration: bindOperation(
        disassociateProtectConfigurationOperation(),
      ),
      /** Discard the current version of the registration. */
      discardRegistrationVersion: bindOperation(
        discardRegistrationVersionOperation(),
      ),
      /** Retrieve the CountryRuleSet for the specified NumberCapability from a protect configuration. */
      getProtectConfigurationCountryRuleSet: bindOperation(
        getProtectConfigurationCountryRuleSetOperation(),
      ),
      /** Retrieves the JSON text of the resource-based policy document attached to the End User Messaging SMS resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Retrieves a list of phone numbers that are available to request, based on the country, capabilities, and number type that you specify. You can optionally provide a number preference to return only numbers that match a specific digit pattern. This call returns one page. Use listAvailablePhoneNumbersPages to read subsequent pages. */
      listAvailablePhoneNumbers: bindOperation(
        listAvailablePhoneNumbersOperationDefinition,
      ),
      /** Lists countries that support notify messaging. You can optionally filter by channel, use case, or tier. This call returns one page. Use listNotifyCountriesPages to read subsequent pages. */
      listNotifyCountries: bindOperation(
        listNotifyCountriesOperationDefinition,
      ),
      /** Lists all associated origination identities in your pool. This call returns one page. Use listPoolOriginationIdentitiesPages to read subsequent pages. */
      listPoolOriginationIdentities: bindOperation(
        listPoolOriginationIdentitiesOperationDefinition,
      ),
      /** Retrieve all of the protect configuration rule set number overrides that match the filters. This call returns one page. Use listProtectConfigurationRuleSetNumberOverridesPages to read subsequent pages. */
      listProtectConfigurationRuleSetNumberOverrides: bindOperation(
        listProtectConfigurationRuleSetNumberOverridesOperationDefinition,
      ),
      /** Retrieve all of the origination identities that are associated with a registration. This call returns one page. Use listRegistrationAssociationsPages to read subsequent pages. */
      listRegistrationAssociations: bindOperation(
        listRegistrationAssociationsOperationDefinition,
      ),
      /** List all tags associated with a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates a keyword configuration on an origination phone number or pool. */
      putKeyword: bindOperation(putKeywordOperation()),
      /** Set the MessageFeedbackStatus as RECEIVED or FAILED for the passed in MessageId. */
      putMessageFeedback: bindOperation(putMessageFeedbackOperation()),
      /** Creates an opted out destination phone number in the opt-out list. */
      putOptedOutNumber: bindOperation(putOptedOutNumberOperation()),
      /** Create or update a phone number rule override and associate it with a protect configuration. */
      putProtectConfigurationRuleSetNumberOverride: bindOperation(
        putProtectConfigurationRuleSetNumberOverrideOperation(),
      ),
      /** Creates or updates a field value for a registration. */
      putRegistrationFieldValue: bindOperation(
        putRegistrationFieldValueOperation(),
      ),
      /** Attaches a resource-based policy to a End User Messaging SMS resource(phone number, sender Id, phone poll, or opt-out list) that is used for sharing the resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. For more information about resource-based policies, see Working with shared resources in the End User Messaging SMS User Guide. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Releases an existing origination phone number in your account. Once released, a phone number is no longer available for sending messages. */
      releasePhoneNumber: bindOperation(releasePhoneNumberOperation()),
      /** Releases an existing sender ID in your account. */
      releaseSenderId: bindOperation(releaseSenderIdOperation()),
      /** Request an origination phone number for use in your account. For more information on phone number request see Request a phone number in the End User Messaging SMS User Guide. */
      requestPhoneNumber: bindOperation(requestPhoneNumberOperation()),
      /** Request a new sender ID that doesn't require registration. */
      requestSenderId: bindOperation(requestSenderIdOperation()),
      /** Before you can send test messages to a verified destination phone number you need to opt-in the verified destination phone number. Creates a new text message with a verification code and send it to a verified destination phone number. Once you have the verification code use VerifyDestinationNumber to opt-in the verified destination phone number to receive messages. */
      sendDestinationNumberVerificationCode: bindOperation(
        sendDestinationNumberVerificationCodeOperation(),
      ),
      /** Creates a new multimedia message (MMS) and sends it to a recipient's phone number. */
      sendMediaMessage: bindOperation(sendMediaMessageOperation()),
      /** Sends a templated text message through a notify configuration to a recipient's phone number. */
      sendNotifyTextMessage: bindOperation(sendNotifyTextMessageOperation()),
      /** Sends a templated voice message through a notify configuration to a recipient's phone number. */
      sendNotifyVoiceMessage: bindOperation(sendNotifyVoiceMessageOperation()),
      /** Creates a new RCS message and sends it to a recipient's phone number. RCS messages support rich content including text, files, rich cards, and carousels with interactive suggested actions. */
      sendRcsMessage: bindOperation(sendRcsMessageOperation()),
      /** Creates a new text message and sends it to a recipient's phone number. SendTextMessage only sends an SMS message to one recipient each time it is invoked. */
      sendTextMessage: bindOperation(sendTextMessageOperation()),
      /** Allows you to send a request that sends a voice message. This operation uses Amazon Polly to convert a text script into a voice message. */
      sendVoiceMessage: bindOperation(sendVoiceMessageOperation()),
      /** Set a protect configuration as your account default. You can only have one account default protect configuration at a time. The current account default protect configuration is replaced with the provided protect configuration. */
      setAccountDefaultProtectConfiguration: bindOperation(
        setAccountDefaultProtectConfigurationOperation(),
      ),
      /** Sets a configuration set's default for message feedback. */
      setDefaultMessageFeedbackEnabled: bindOperation(
        setDefaultMessageFeedbackEnabledOperation(),
      ),
      /** Sets the default message type on a configuration set. */
      setDefaultMessageType: bindOperation(setDefaultMessageTypeOperation()),
      /** Sets default sender ID on a configuration set. */
      setDefaultSenderId: bindOperation(setDefaultSenderIdOperation()),
      /** Sets an account level monthly spend limit override for sending MMS messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
      setMediaMessageSpendLimitOverride: bindOperation(
        setMediaMessageSpendLimitOverrideOperation(),
      ),
      /** Sets an account level monthly spend limit override for sending notify messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
      setNotifyMessageSpendLimitOverride: bindOperation(
        setNotifyMessageSpendLimitOverrideOperation(),
      ),
      /** Sets an account level monthly spend limit override for sending RCS messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
      setRcsMessageSpendLimitOverride: bindOperation(
        setRcsMessageSpendLimitOverrideOperation(),
      ),
      /** Sets an account level monthly spend limit override for sending text messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
      setTextMessageSpendLimitOverride: bindOperation(
        setTextMessageSpendLimitOverrideOperation(),
      ),
      /** Sets an account level monthly spend limit override for sending voice messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
      setVoiceMessageSpendLimitOverride: bindOperation(
        setVoiceMessageSpendLimitOverrideOperation(),
      ),
      /** Submit the specified registration for review and approval. */
      submitRegistrationVersion: bindOperation(
        submitRegistrationVersionOperation(),
      ),
      /** Adds or overwrites only the specified tags for the specified resource. When you specify an existing tag key, the value is overwritten with the new value. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see Tags in the End User Messaging SMS User Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the association of the specified tags from a resource. For more information on tags see Tags in the End User Messaging SMS User Guide. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing event destination in a configuration set. You can update the IAM role ARN for CloudWatch Logs and Firehose. You can also enable or disable the event destination. */
      updateEventDestination: bindOperation(updateEventDestinationOperation()),
      /** Updates an existing notify configuration. You can update the default template, pool association, enabled channels, enabled countries, and deletion protection settings. */
      updateNotifyConfiguration: bindOperation(
        updateNotifyConfigurationOperation(),
      ),
      /** Updates the configuration of an existing origination phone number. You can update the opt-out list, enable or disable two-way messaging, change the TwoWayChannelArn, enable or disable self-managed opt-outs, and enable or disable deletion protection. */
      updatePhoneNumber: bindOperation(updatePhoneNumberOperation()),
      /** Updates the configuration of an existing pool. You can update the opt-out list, enable or disable two-way messaging, change the TwoWayChannelArn, enable or disable self-managed opt-outs, enable or disable deletion protection, and enable or disable shared routes. */
      updatePool: bindOperation(updatePoolOperation()),
      /** Update the setting for an existing protect configuration. */
      updateProtectConfiguration: bindOperation(
        updateProtectConfigurationOperation(),
      ),
      /** Update a country rule set to ALLOW, BLOCK, MONITOR, or FILTER messages to be sent to the specified destination counties. You can update one or multiple countries at a time. The updates are only applied to the specified NumberCapability type. */
      updateProtectConfigurationCountryRuleSet: bindOperation(
        updateProtectConfigurationCountryRuleSetOperation(),
      ),
      /** Updates the configuration of an existing RCS agent. You can update the opt-out list, deletion protection, two-way messaging settings, and self-managed opt-outs configuration. */
      updateRcsAgent: bindOperation(updateRcsAgentOperation()),
      /** Updates the configuration of an existing sender ID. */
      updateSenderId: bindOperation(updateSenderIdOperation()),
      /** Use the verification code that was received by the verified destination phone number to opt-in the verified destination phone number to receive more messages. */
      verifyDestinationNumber: bindOperation(
        verifyDestinationNumberOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAccountAttributesPages: bindOperationPages(
        describeAccountAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAccountLimitsPages: bindOperationPages(
        describeAccountLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeConfigurationSetsPages: bindOperationPages(
        describeConfigurationSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeKeywordsPages: bindOperationPages(
        describeKeywordsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeNotifyConfigurationsPages: bindOperationPages(
        describeNotifyConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeNotifyTemplatesPages: bindOperationPages(
        describeNotifyTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOptOutListsPages: bindOperationPages(
        describeOptOutListsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeOptedOutNumbersPages: bindOperationPages(
        describeOptedOutNumbersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePhoneNumbersPages: bindOperationPages(
        describePhoneNumbersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describePoolsPages: bindOperationPages(describePoolsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeProtectConfigurationsPages: bindOperationPages(
        describeProtectConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRcsAgentCountryLaunchStatusPages: bindOperationPages(
        describeRcsAgentCountryLaunchStatusOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRcsAgentsPages: bindOperationPages(
        describeRcsAgentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationAttachmentsPages: bindOperationPages(
        describeRegistrationAttachmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationFieldDefinitionsPages: bindOperationPages(
        describeRegistrationFieldDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationFieldValuesPages: bindOperationPages(
        describeRegistrationFieldValuesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationSectionDefinitionsPages: bindOperationPages(
        describeRegistrationSectionDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationTypeDefinitionsPages: bindOperationPages(
        describeRegistrationTypeDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationVersionsPages: bindOperationPages(
        describeRegistrationVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistrationsPages: bindOperationPages(
        describeRegistrationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSenderIdsPages: bindOperationPages(
        describeSenderIdsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeSpendLimitsPages: bindOperationPages(
        describeSpendLimitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeVerifiedDestinationNumbersPages: bindOperationPages(
        describeVerifiedDestinationNumbersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAvailablePhoneNumbersPages: bindOperationPages(
        listAvailablePhoneNumbersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotifyCountriesPages: bindOperationPages(
        listNotifyCountriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoolOriginationIdentitiesPages: bindOperationPages(
        listPoolOriginationIdentitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProtectConfigurationRuleSetNumberOverridesPages: bindOperationPages(
        listProtectConfigurationRuleSetNumberOverridesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistrationAssociationsPages: bindOperationPages(
        listRegistrationAssociationsOperationDefinition,
      ),
    };
  },
);
