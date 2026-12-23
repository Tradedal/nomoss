import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AssociateOriginationIdentityRequest,
  AssociateOriginationIdentityResult,
  AssociateProtectConfigurationRequest,
  AssociateProtectConfigurationResult,
  CarrierLookupRequest,
  CarrierLookupResult,
  ConflictException,
  CreateConfigurationSetRequest,
  CreateConfigurationSetResult,
  CreateEventDestinationRequest,
  CreateEventDestinationResult,
  CreateNotifyConfigurationRequest,
  CreateNotifyConfigurationResult,
  CreateOptOutListRequest,
  CreateOptOutListResult,
  CreatePoolRequest,
  CreatePoolResult,
  CreateProtectConfigurationRequest,
  CreateProtectConfigurationResult,
  CreateRcsAgentRequest,
  CreateRcsAgentResult,
  CreateRegistrationAssociationRequest,
  CreateRegistrationAssociationResult,
  CreateRegistrationAttachmentRequest,
  CreateRegistrationAttachmentResult,
  CreateRegistrationRequest,
  CreateRegistrationResult,
  CreateRegistrationVersionRequest,
  CreateRegistrationVersionResult,
  CreateVerifiedDestinationNumberRequest,
  CreateVerifiedDestinationNumberResult,
  DeleteAccountDefaultProtectConfigurationRequest,
  DeleteAccountDefaultProtectConfigurationResult,
  DeleteConfigurationSetRequest,
  DeleteConfigurationSetResult,
  DeleteDefaultMessageTypeRequest,
  DeleteDefaultMessageTypeResult,
  DeleteDefaultSenderIdRequest,
  DeleteDefaultSenderIdResult,
  DeleteEventDestinationRequest,
  DeleteEventDestinationResult,
  DeleteKeywordRequest,
  DeleteKeywordResult,
  DeleteMediaMessageSpendLimitOverrideRequest,
  DeleteMediaMessageSpendLimitOverrideResult,
  DeleteNotifyConfigurationRequest,
  DeleteNotifyConfigurationResult,
  DeleteNotifyMessageSpendLimitOverrideRequest,
  DeleteNotifyMessageSpendLimitOverrideResult,
  DeleteOptedOutNumberRequest,
  DeleteOptedOutNumberResult,
  DeleteOptOutListRequest,
  DeleteOptOutListResult,
  DeletePoolRequest,
  DeletePoolResult,
  DeleteProtectConfigurationRequest,
  DeleteProtectConfigurationResult,
  DeleteProtectConfigurationRuleSetNumberOverrideRequest,
  DeleteProtectConfigurationRuleSetNumberOverrideResult,
  DeleteRcsAgentRequest,
  DeleteRcsAgentResult,
  DeleteRcsMessageSpendLimitOverrideRequest,
  DeleteRcsMessageSpendLimitOverrideResult,
  DeleteRegistrationAttachmentRequest,
  DeleteRegistrationAttachmentResult,
  DeleteRegistrationFieldValueRequest,
  DeleteRegistrationFieldValueResult,
  DeleteRegistrationRequest,
  DeleteRegistrationResult,
  DeleteResourcePolicyRequest,
  DeleteResourcePolicyResult,
  DeleteTextMessageSpendLimitOverrideRequest,
  DeleteTextMessageSpendLimitOverrideResult,
  DeleteVerifiedDestinationNumberRequest,
  DeleteVerifiedDestinationNumberResult,
  DeleteVoiceMessageSpendLimitOverrideRequest,
  DeleteVoiceMessageSpendLimitOverrideResult,
  DescribeAccountAttributesRequest,
  DescribeAccountAttributesResult,
  DescribeAccountLimitsRequest,
  DescribeAccountLimitsResult,
  DescribeConfigurationSetsRequest,
  DescribeConfigurationSetsResult,
  DescribeKeywordsRequest,
  DescribeKeywordsResult,
  DescribeNotifyConfigurationsRequest,
  DescribeNotifyConfigurationsResult,
  DescribeNotifyTemplatesRequest,
  DescribeNotifyTemplatesResult,
  DescribeOptedOutNumbersRequest,
  DescribeOptedOutNumbersResult,
  DescribeOptOutListsRequest,
  DescribeOptOutListsResult,
  DescribePhoneNumbersRequest,
  DescribePhoneNumbersResult,
  DescribePoolsRequest,
  DescribePoolsResult,
  DescribeProtectConfigurationsRequest,
  DescribeProtectConfigurationsResult,
  DescribeRcsAgentCountryLaunchStatusRequest,
  DescribeRcsAgentCountryLaunchStatusResult,
  DescribeRcsAgentsRequest,
  DescribeRcsAgentsResult,
  DescribeRegistrationAttachmentsRequest,
  DescribeRegistrationAttachmentsResult,
  DescribeRegistrationFieldDefinitionsRequest,
  DescribeRegistrationFieldDefinitionsResult,
  DescribeRegistrationFieldValuesRequest,
  DescribeRegistrationFieldValuesResult,
  DescribeRegistrationSectionDefinitionsRequest,
  DescribeRegistrationSectionDefinitionsResult,
  DescribeRegistrationsRequest,
  DescribeRegistrationsResult,
  DescribeRegistrationTypeDefinitionsRequest,
  DescribeRegistrationTypeDefinitionsResult,
  DescribeRegistrationVersionsRequest,
  DescribeRegistrationVersionsResult,
  DescribeSenderIdsRequest,
  DescribeSenderIdsResult,
  DescribeSpendLimitsRequest,
  DescribeSpendLimitsResult,
  DescribeVerifiedDestinationNumbersRequest,
  DescribeVerifiedDestinationNumbersResult,
  DisassociateOriginationIdentityRequest,
  DisassociateOriginationIdentityResult,
  DisassociateProtectConfigurationRequest,
  DisassociateProtectConfigurationResult,
  DiscardRegistrationVersionRequest,
  DiscardRegistrationVersionResult,
  GetProtectConfigurationCountryRuleSetRequest,
  GetProtectConfigurationCountryRuleSetResult,
  GetResourcePolicyRequest,
  GetResourcePolicyResult,
  InternalServerException,
  ListAvailablePhoneNumbersRequest,
  ListAvailablePhoneNumbersResult,
  ListNotifyCountriesRequest,
  ListNotifyCountriesResult,
  ListPoolOriginationIdentitiesRequest,
  ListPoolOriginationIdentitiesResult,
  ListProtectConfigurationRuleSetNumberOverridesRequest,
  ListProtectConfigurationRuleSetNumberOverridesResult,
  ListRegistrationAssociationsRequest,
  ListRegistrationAssociationsResult,
  ListTagsForResourceRequest,
  ListTagsForResourceResult,
  PutKeywordRequest,
  PutKeywordResult,
  PutMessageFeedbackRequest,
  PutMessageFeedbackResult,
  PutOptedOutNumberRequest,
  PutOptedOutNumberResult,
  PutProtectConfigurationRuleSetNumberOverrideRequest,
  PutProtectConfigurationRuleSetNumberOverrideResult,
  PutRegistrationFieldValueRequest,
  PutRegistrationFieldValueResult,
  PutResourcePolicyRequest,
  PutResourcePolicyResult,
  ReleasePhoneNumberRequest,
  ReleasePhoneNumberResult,
  ReleaseSenderIdRequest,
  ReleaseSenderIdResult,
  RequestPhoneNumberRequest,
  RequestPhoneNumberResult,
  RequestSenderIdRequest,
  RequestSenderIdResult,
  ResourceNotFoundException,
  SendDestinationNumberVerificationCodeRequest,
  SendDestinationNumberVerificationCodeResult,
  SendMediaMessageRequest,
  SendMediaMessageResult,
  SendNotifyTextMessageRequest,
  SendNotifyTextMessageResult,
  SendNotifyVoiceMessageRequest,
  SendNotifyVoiceMessageResult,
  SendRcsMessageRequest,
  SendRcsMessageResult,
  SendTextMessageRequest,
  SendTextMessageResult,
  SendVoiceMessageRequest,
  SendVoiceMessageResult,
  ServiceQuotaExceededException,
  SetAccountDefaultProtectConfigurationRequest,
  SetAccountDefaultProtectConfigurationResult,
  SetDefaultMessageFeedbackEnabledRequest,
  SetDefaultMessageFeedbackEnabledResult,
  SetDefaultMessageTypeRequest,
  SetDefaultMessageTypeResult,
  SetDefaultSenderIdRequest,
  SetDefaultSenderIdResult,
  SetMediaMessageSpendLimitOverrideRequest,
  SetMediaMessageSpendLimitOverrideResult,
  SetNotifyMessageSpendLimitOverrideRequest,
  SetNotifyMessageSpendLimitOverrideResult,
  SetRcsMessageSpendLimitOverrideRequest,
  SetRcsMessageSpendLimitOverrideResult,
  SetTextMessageSpendLimitOverrideRequest,
  SetTextMessageSpendLimitOverrideResult,
  SetVoiceMessageSpendLimitOverrideRequest,
  SetVoiceMessageSpendLimitOverrideResult,
  SubmitRegistrationVersionRequest,
  SubmitRegistrationVersionResult,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateEventDestinationRequest,
  UpdateEventDestinationResult,
  UpdateNotifyConfigurationRequest,
  UpdateNotifyConfigurationResult,
  UpdatePhoneNumberRequest,
  UpdatePhoneNumberResult,
  UpdatePoolRequest,
  UpdatePoolResult,
  UpdateProtectConfigurationCountryRuleSetRequest,
  UpdateProtectConfigurationCountryRuleSetResult,
  UpdateProtectConfigurationRequest,
  UpdateProtectConfigurationResult,
  UpdateRcsAgentRequest,
  UpdateRcsAgentResult,
  UpdateSenderIdRequest,
  UpdateSenderIdResult,
  ValidationException,
  VerifyDestinationNumberRequest,
  VerifyDestinationNumberResult,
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
  schema: AccessDeniedException,
};

const pinpointSmsVoiceV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const pinpointSmsVoiceV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const pinpointSmsVoiceV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const pinpointSmsVoiceV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const pinpointSmsVoiceV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const pinpointSmsVoiceV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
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
      payload: AssociateOriginationIdentityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateOriginationIdentityRequest,
    output: AssociateOriginationIdentityResult,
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
      payload: AssociateProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateProtectConfigurationRequest,
    output: AssociateProtectConfigurationResult,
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
      payload: CarrierLookupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CarrierLookupRequest,
    output: CarrierLookupResult,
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
      payload: CreateConfigurationSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateConfigurationSetRequest,
    output: CreateConfigurationSetResult,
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
      payload: CreateEventDestinationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateEventDestinationRequest,
    output: CreateEventDestinationResult,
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
      payload: CreateNotifyConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateNotifyConfigurationRequest,
    output: CreateNotifyConfigurationResult,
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
      payload: CreateOptOutListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateOptOutListRequest,
    output: CreateOptOutListResult,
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
      payload: CreatePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreatePoolRequest,
    output: CreatePoolResult,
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
      payload: CreateProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateProtectConfigurationRequest,
    output: CreateProtectConfigurationResult,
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
      payload: CreateRcsAgentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRcsAgentRequest,
    output: CreateRcsAgentResult,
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
      payload: CreateRegistrationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRegistrationRequest,
    output: CreateRegistrationResult,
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
      payload: CreateRegistrationAssociationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRegistrationAssociationRequest,
    output: CreateRegistrationAssociationResult,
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
      payload: CreateRegistrationAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRegistrationAttachmentRequest,
    output: CreateRegistrationAttachmentResult,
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
      payload: CreateRegistrationVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateRegistrationVersionRequest,
    output: CreateRegistrationVersionResult,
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
      payload: CreateVerifiedDestinationNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateVerifiedDestinationNumberRequest,
    output: CreateVerifiedDestinationNumberResult,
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
      payload: DeleteAccountDefaultProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAccountDefaultProtectConfigurationRequest,
    output: DeleteAccountDefaultProtectConfigurationResult,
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
      payload: DeleteConfigurationSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteConfigurationSetRequest,
    output: DeleteConfigurationSetResult,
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
      payload: DeleteDefaultMessageTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteDefaultMessageTypeRequest,
    output: DeleteDefaultMessageTypeResult,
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
      payload: DeleteDefaultSenderIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteDefaultSenderIdRequest,
    output: DeleteDefaultSenderIdResult,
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
      payload: DeleteEventDestinationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteEventDestinationRequest,
    output: DeleteEventDestinationResult,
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
      payload: DeleteKeywordRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteKeywordRequest,
    output: DeleteKeywordResult,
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
      payload: DeleteMediaMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteMediaMessageSpendLimitOverrideRequest,
    output: DeleteMediaMessageSpendLimitOverrideResult,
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
      payload: DeleteNotifyConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteNotifyConfigurationRequest,
    output: DeleteNotifyConfigurationResult,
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
      payload: DeleteNotifyMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteNotifyMessageSpendLimitOverrideRequest,
    output: DeleteNotifyMessageSpendLimitOverrideResult,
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
      payload: DeleteOptOutListRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteOptOutListRequest,
    output: DeleteOptOutListResult,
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
      payload: DeleteOptedOutNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteOptedOutNumberRequest,
    output: DeleteOptedOutNumberResult,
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
      payload: DeletePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeletePoolRequest,
    output: DeletePoolResult,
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
      payload: DeleteProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteProtectConfigurationRequest,
    output: DeleteProtectConfigurationResult,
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
      payload: DeleteProtectConfigurationRuleSetNumberOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteProtectConfigurationRuleSetNumberOverrideRequest,
    output: DeleteProtectConfigurationRuleSetNumberOverrideResult,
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
      payload: DeleteRcsAgentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRcsAgentRequest,
    output: DeleteRcsAgentResult,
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
      payload: DeleteRcsMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRcsMessageSpendLimitOverrideRequest,
    output: DeleteRcsMessageSpendLimitOverrideResult,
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
      payload: DeleteRegistrationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRegistrationRequest,
    output: DeleteRegistrationResult,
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
      payload: DeleteRegistrationAttachmentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRegistrationAttachmentRequest,
    output: DeleteRegistrationAttachmentResult,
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
      payload: DeleteRegistrationFieldValueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteRegistrationFieldValueRequest,
    output: DeleteRegistrationFieldValueResult,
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
      payload: DeleteResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: DeleteResourcePolicyResult,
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
      payload: DeleteTextMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteTextMessageSpendLimitOverrideRequest,
    output: DeleteTextMessageSpendLimitOverrideResult,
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
      payload: DeleteVerifiedDestinationNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteVerifiedDestinationNumberRequest,
    output: DeleteVerifiedDestinationNumberResult,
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
      payload: DeleteVoiceMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteVoiceMessageSpendLimitOverrideRequest,
    output: DeleteVoiceMessageSpendLimitOverrideResult,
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
      payload: DescribeAccountAttributesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAccountAttributesRequest,
    output: DescribeAccountAttributesResult,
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
      payload: DescribeAccountLimitsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeAccountLimitsRequest,
    output: DescribeAccountLimitsResult,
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
      payload: DescribeConfigurationSetsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeConfigurationSetsRequest,
    output: DescribeConfigurationSetsResult,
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
      payload: DescribeKeywordsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeKeywordsRequest,
    output: DescribeKeywordsResult,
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
      payload: DescribeNotifyConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeNotifyConfigurationsRequest,
    output: DescribeNotifyConfigurationsResult,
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
      payload: DescribeNotifyTemplatesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeNotifyTemplatesRequest,
    output: DescribeNotifyTemplatesResult,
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
      payload: DescribeOptOutListsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeOptOutListsRequest,
    output: DescribeOptOutListsResult,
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
      payload: DescribeOptedOutNumbersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeOptedOutNumbersRequest,
    output: DescribeOptedOutNumbersResult,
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
      payload: DescribePhoneNumbersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribePhoneNumbersRequest,
    output: DescribePhoneNumbersResult,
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
      payload: DescribePoolsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribePoolsRequest,
    output: DescribePoolsResult,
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
      payload: DescribeProtectConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeProtectConfigurationsRequest,
    output: DescribeProtectConfigurationsResult,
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
      payload: DescribeRcsAgentCountryLaunchStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRcsAgentCountryLaunchStatusRequest,
    output: DescribeRcsAgentCountryLaunchStatusResult,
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
      payload: DescribeRcsAgentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRcsAgentsRequest,
    output: DescribeRcsAgentsResult,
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
      payload: DescribeRegistrationAttachmentsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationAttachmentsRequest,
    output: DescribeRegistrationAttachmentsResult,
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
      payload: DescribeRegistrationFieldDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationFieldDefinitionsRequest,
    output: DescribeRegistrationFieldDefinitionsResult,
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
      payload: DescribeRegistrationFieldValuesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationFieldValuesRequest,
    output: DescribeRegistrationFieldValuesResult,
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
      payload: DescribeRegistrationSectionDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationSectionDefinitionsRequest,
    output: DescribeRegistrationSectionDefinitionsResult,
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
      payload: DescribeRegistrationTypeDefinitionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationTypeDefinitionsRequest,
    output: DescribeRegistrationTypeDefinitionsResult,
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
      payload: DescribeRegistrationVersionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationVersionsRequest,
    output: DescribeRegistrationVersionsResult,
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
      payload: DescribeRegistrationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeRegistrationsRequest,
    output: DescribeRegistrationsResult,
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
      payload: DescribeSenderIdsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeSenderIdsRequest,
    output: DescribeSenderIdsResult,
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
      payload: DescribeSpendLimitsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeSpendLimitsRequest,
    output: DescribeSpendLimitsResult,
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
      payload: DescribeVerifiedDestinationNumbersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DescribeVerifiedDestinationNumbersRequest,
    output: DescribeVerifiedDestinationNumbersResult,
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
      payload: DisassociateOriginationIdentityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateOriginationIdentityRequest,
    output: DisassociateOriginationIdentityResult,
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
      payload: DisassociateProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateProtectConfigurationRequest,
    output: DisassociateProtectConfigurationResult,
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
      payload: DiscardRegistrationVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DiscardRegistrationVersionRequest,
    output: DiscardRegistrationVersionResult,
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
      payload: GetProtectConfigurationCountryRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetProtectConfigurationCountryRuleSetRequest,
    output: GetProtectConfigurationCountryRuleSetResult,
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
      payload: GetResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResult,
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
      payload: ListAvailablePhoneNumbersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAvailablePhoneNumbersRequest,
    output: ListAvailablePhoneNumbersResult,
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
      payload: ListNotifyCountriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListNotifyCountriesRequest,
    output: ListNotifyCountriesResult,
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
      payload: ListPoolOriginationIdentitiesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListPoolOriginationIdentitiesRequest,
    output: ListPoolOriginationIdentitiesResult,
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
      payload: ListProtectConfigurationRuleSetNumberOverridesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListProtectConfigurationRuleSetNumberOverridesRequest,
    output: ListProtectConfigurationRuleSetNumberOverridesResult,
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
      payload: ListRegistrationAssociationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRegistrationAssociationsRequest,
    output: ListRegistrationAssociationsResult,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResult,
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
      payload: PutKeywordRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutKeywordRequest,
    output: PutKeywordResult,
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
      payload: PutMessageFeedbackRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutMessageFeedbackRequest,
    output: PutMessageFeedbackResult,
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
      payload: PutOptedOutNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutOptedOutNumberRequest,
    output: PutOptedOutNumberResult,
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
      payload: PutProtectConfigurationRuleSetNumberOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutProtectConfigurationRuleSetNumberOverrideRequest,
    output: PutProtectConfigurationRuleSetNumberOverrideResult,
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
      payload: PutRegistrationFieldValueRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutRegistrationFieldValueRequest,
    output: PutRegistrationFieldValueResult,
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
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResult,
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
      payload: ReleasePhoneNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ReleasePhoneNumberRequest,
    output: ReleasePhoneNumberResult,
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
      payload: ReleaseSenderIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ReleaseSenderIdRequest,
    output: ReleaseSenderIdResult,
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
      payload: RequestPhoneNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RequestPhoneNumberRequest,
    output: RequestPhoneNumberResult,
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
      payload: RequestSenderIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RequestSenderIdRequest,
    output: RequestSenderIdResult,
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
      payload: SendDestinationNumberVerificationCodeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendDestinationNumberVerificationCodeRequest,
    output: SendDestinationNumberVerificationCodeResult,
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
      payload: SendMediaMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendMediaMessageRequest,
    output: SendMediaMessageResult,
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
      payload: SendNotifyTextMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendNotifyTextMessageRequest,
    output: SendNotifyTextMessageResult,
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
      payload: SendNotifyVoiceMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendNotifyVoiceMessageRequest,
    output: SendNotifyVoiceMessageResult,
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
      payload: SendRcsMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendRcsMessageRequest,
    output: SendRcsMessageResult,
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
      payload: SendTextMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendTextMessageRequest,
    output: SendTextMessageResult,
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
      payload: SendVoiceMessageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SendVoiceMessageRequest,
    output: SendVoiceMessageResult,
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
      payload: SetAccountDefaultProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetAccountDefaultProtectConfigurationRequest,
    output: SetAccountDefaultProtectConfigurationResult,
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
      payload: SetDefaultMessageFeedbackEnabledRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetDefaultMessageFeedbackEnabledRequest,
    output: SetDefaultMessageFeedbackEnabledResult,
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
      payload: SetDefaultMessageTypeRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetDefaultMessageTypeRequest,
    output: SetDefaultMessageTypeResult,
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
      payload: SetDefaultSenderIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetDefaultSenderIdRequest,
    output: SetDefaultSenderIdResult,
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
      payload: SetMediaMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetMediaMessageSpendLimitOverrideRequest,
    output: SetMediaMessageSpendLimitOverrideResult,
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
      payload: SetNotifyMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetNotifyMessageSpendLimitOverrideRequest,
    output: SetNotifyMessageSpendLimitOverrideResult,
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
      payload: SetRcsMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetRcsMessageSpendLimitOverrideRequest,
    output: SetRcsMessageSpendLimitOverrideResult,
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
      payload: SetTextMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetTextMessageSpendLimitOverrideRequest,
    output: SetTextMessageSpendLimitOverrideResult,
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
      payload: SetVoiceMessageSpendLimitOverrideRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SetVoiceMessageSpendLimitOverrideRequest,
    output: SetVoiceMessageSpendLimitOverrideResult,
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
      payload: SubmitRegistrationVersionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: SubmitRegistrationVersionRequest,
    output: SubmitRegistrationVersionResult,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UpdateEventDestinationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateEventDestinationRequest,
    output: UpdateEventDestinationResult,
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
      payload: UpdateNotifyConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateNotifyConfigurationRequest,
    output: UpdateNotifyConfigurationResult,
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
      payload: UpdatePhoneNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePhoneNumberRequest,
    output: UpdatePhoneNumberResult,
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
      payload: UpdatePoolRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdatePoolRequest,
    output: UpdatePoolResult,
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
      payload: UpdateProtectConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateProtectConfigurationRequest,
    output: UpdateProtectConfigurationResult,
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
      payload: UpdateProtectConfigurationCountryRuleSetRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateProtectConfigurationCountryRuleSetRequest,
    output: UpdateProtectConfigurationCountryRuleSetResult,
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
      payload: UpdateRcsAgentRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateRcsAgentRequest,
    output: UpdateRcsAgentResult,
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
      payload: UpdateSenderIdRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateSenderIdRequest,
    output: UpdateSenderIdResult,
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
      payload: VerifyDestinationNumberRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: VerifyDestinationNumberRequest,
    output: VerifyDestinationNumberResult,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      associateOriginationIdentityOperation(),
    ),
  );

/** Associate a protect configuration with a configuration set. This replaces the configuration sets current protect configuration. A configuration set can only be associated with one protect configuration at a time. A protect configuration can be associated with multiple configuration sets. */
export const makeAssociateProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      associateProtectConfigurationOperation(),
    ),
  );

/** Returns information about a destination phone number, including whether the number type and whether it is valid, the carrier, and more. */
export const makeCarrierLookup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(carrierLookupOperation()),
  );

/** Creates a new configuration set. After you create the configuration set, you can add one or more event destinations to it. */
export const makeCreateConfigurationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createConfigurationSetOperation(),
    ),
  );

/** Creates a new event destination in a configuration set. */
export const makeCreateEventDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createEventDestinationOperation(),
    ),
  );

/** Creates a new notify configuration for managed messaging. A notify configuration defines the settings for sending templated messages, including the display name, use case, enabled channels, and enabled countries. */
export const makeCreateNotifyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createNotifyConfigurationOperation(),
    ),
  );

/** Creates a new opt-out list. */
export const makeCreateOptOutList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createOptOutListOperation()),
  );

/** Creates a new pool and associates the specified origination identity to the pool. A pool can include one or more phone numbers and SenderIds that are associated with your Amazon Web Services account. */
export const makeCreatePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createPoolOperation()),
  );

/** Create a new protect configuration. By default all country rule sets for each capability are set to ALLOW. Update the country rule sets using UpdateProtectConfigurationCountryRuleSet. A protect configurations name is stored as a Tag with the key set to Name and value as the name of the protect configuration. */
export const makeCreateProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createProtectConfigurationOperation(),
    ),
  );

/** Creates a new RCS agent for sending rich messages through the RCS channel. The RCS agent serves as an origination identity for sending RCS messages to your recipients. */
export const makeCreateRcsAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createRcsAgentOperation()),
  );

/** Creates a new registration based on the RegistrationType field. */
export const makeCreateRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(createRegistrationOperation()),
  );

/** Associate the registration with an origination identity such as a phone number or sender ID. */
export const makeCreateRegistrationAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createRegistrationAssociationOperation(),
    ),
  );

/** Create a new registration attachment to use for uploading a file or a URL to a file. The maximum file size is 5MB and valid file extensions are PDF, JPEG and PNG. For example, many sender ID registrations require a signed “letter of authorization” (LOA) to be submitted. */
export const makeCreateRegistrationAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createRegistrationAttachmentOperation(),
    ),
  );

/** Create a new version of the registration and increase the VersionNumber. The previous version of the registration becomes read-only. */
export const makeCreateRegistrationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createRegistrationVersionOperation(),
    ),
  );

/** You can only send messages to verified destination numbers when your account is in the sandbox. You can add up to 10 verified destination numbers. */
export const makeCreateVerifiedDestinationNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      createVerifiedDestinationNumberOperation(),
    ),
  );

/** Removes the current account default protect configuration. */
export const makeDeleteAccountDefaultProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteAccountDefaultProtectConfigurationOperation(),
    ),
  );

/** Deletes an existing configuration set. */
export const makeDeleteConfigurationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteConfigurationSetOperation(),
    ),
  );

/** Deletes an existing default message type on a configuration set. */
export const makeDeleteDefaultMessageType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteDefaultMessageTypeOperation(),
    ),
  );

/** Deletes an existing default sender ID on a configuration set. */
export const makeDeleteDefaultSenderId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteDefaultSenderIdOperation(),
    ),
  );

/** Deletes an existing event destination. */
export const makeDeleteEventDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteEventDestinationOperation(),
    ),
  );

/** Deletes an existing keyword from an origination phone number or pool. */
export const makeDeleteKeyword = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteKeywordOperation()),
  );

/** Deletes an account-level monthly spending limit override for sending multimedia messages (MMS). Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas for Server Migration Service in the Server Migration Service User Guide. */
export const makeDeleteMediaMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteMediaMessageSpendLimitOverrideOperation(),
    ),
  );

/** Deletes an existing notify configuration. */
export const makeDeleteNotifyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteNotifyConfigurationOperation(),
    ),
  );

/** Deletes an account-level monthly spending limit override for sending notify messages. Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
export const makeDeleteNotifyMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteNotifyMessageSpendLimitOverrideOperation(),
    ),
  );

/** Deletes an existing opt-out list. All opted out phone numbers in the opt-out list are deleted. */
export const makeDeleteOptOutList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteOptOutListOperation()),
  );

/** Deletes an existing opted out destination phone number from the specified opt-out list. */
export const makeDeleteOptedOutNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteOptedOutNumberOperation(),
    ),
  );

/** Deletes an existing pool. Deleting a pool disassociates all origination identities from that pool. */
export const makeDeletePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deletePoolOperation()),
  );

/** Permanently delete the protect configuration. The protect configuration must have deletion protection disabled and must not be associated as the account default protect configuration or associated with a configuration set. */
export const makeDeleteProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteProtectConfigurationOperation(),
    ),
  );

/** Permanently delete the protect configuration rule set number override. */
export const makeDeleteProtectConfigurationRuleSetNumberOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteProtectConfigurationRuleSetNumberOverrideOperation(),
    ),
  );

/** Deletes an existing RCS agent. If deletion protection is enabled, an error is returned. */
export const makeDeleteRcsAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteRcsAgentOperation()),
  );

/** Deletes an account-level monthly spending limit override for sending RCS messages. Deleting a spend limit override sets the EnforcedLimit to equal the MaxLimit, which is set by Amazon Web Services. */
export const makeDeleteRcsMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteRcsMessageSpendLimitOverrideOperation(),
    ),
  );

/** Permanently delete an existing registration from your account. */
export const makeDeleteRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(deleteRegistrationOperation()),
  );

/** Permanently delete the specified registration attachment. */
export const makeDeleteRegistrationAttachment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteRegistrationAttachmentOperation(),
    ),
  );

/** Delete the value in a registration form field. */
export const makeDeleteRegistrationFieldValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteRegistrationFieldValueOperation(),
    ),
  );

/** Deletes the resource-based policy document attached to the End User Messaging SMS resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteResourcePolicyOperation(),
    ),
  );

/** Deletes an account-level monthly spending limit override for sending text messages. Deleting a spend limit override will set the EnforcedLimit to equal the MaxLimit, which is controlled by Amazon Web Services. For more information on spend limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
export const makeDeleteTextMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteTextMessageSpendLimitOverrideOperation(),
    ),
  );

/** Delete a verified destination phone number. */
export const makeDeleteVerifiedDestinationNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteVerifiedDestinationNumberOperation(),
    ),
  );

/** Deletes an account level monthly spend limit override for sending voice messages. Deleting a spend limit override sets the EnforcedLimit equal to the MaxLimit, which is controlled by Amazon Web Services. For more information on spending limits (quotas) see Quotas in the End User Messaging SMS User Guide. */
export const makeDeleteVoiceMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      deleteVoiceMessageSpendLimitOverrideOperation(),
    ),
  );

/** Describes attributes of your Amazon Web Services account. The supported account attributes include account tier, which indicates whether your account is in the sandbox or production environment. When you're ready to move your account out of the sandbox, create an Amazon Web Services Support case for a service limit increase request. This call returns one page. Use describeAccountAttributesPages to read subsequent pages. */
export const makeDescribeAccountAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeAccountAttributesOperation(),
    ),
  );

/** Describes the current End User Messaging SMS SMS Voice V2 resource quotas for your account. The description for a quota includes the quota name, current usage toward that quota, and the quota's maximum value. This call returns one page. Use describeAccountLimitsPages to read subsequent pages. */
export const makeDescribeAccountLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeAccountLimitsOperation(),
    ),
  );

/** Describes the specified configuration sets or all in your account. This call returns one page. Use describeConfigurationSetsPages to read subsequent pages. */
export const makeDescribeConfigurationSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeConfigurationSetsOperation(),
    ),
  );

/** Describes the specified keywords or all keywords on your origination phone number or pool. This call returns one page. Use describeKeywordsPages to read subsequent pages. */
export const makeDescribeKeywords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describeKeywordsOperation()),
  );

/** Describes the specified notify configurations or all notify configurations in your account. This call returns one page. Use describeNotifyConfigurationsPages to read subsequent pages. */
export const makeDescribeNotifyConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeNotifyConfigurationsOperation(),
    ),
  );

/** Describes the specified notify templates or all notify templates in your account. This call returns one page. Use describeNotifyTemplatesPages to read subsequent pages. */
export const makeDescribeNotifyTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeNotifyTemplatesOperation(),
    ),
  );

/** Describes the specified opt-out list or all opt-out lists in your account. This call returns one page. Use describeOptOutListsPages to read subsequent pages. */
export const makeDescribeOptOutLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeOptOutListsOperation(),
    ),
  );

/** Describes the specified opted out destination numbers or all opted out destination numbers in an opt-out list. This call returns one page. Use describeOptedOutNumbersPages to read subsequent pages. */
export const makeDescribeOptedOutNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeOptedOutNumbersOperation(),
    ),
  );

/** Describes the specified origination phone number, or all the phone numbers in your account. This call returns one page. Use describePhoneNumbersPages to read subsequent pages. */
export const makeDescribePhoneNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describePhoneNumbersOperation(),
    ),
  );

/** Retrieves the specified pools or all pools associated with your Amazon Web Services account. This call returns one page. Use describePoolsPages to read subsequent pages. */
export const makeDescribePools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describePoolsOperation()),
  );

/** Retrieves the protect configurations that match any of filters. If a filter isn’t provided then all protect configurations are returned. This call returns one page. Use describeProtectConfigurationsPages to read subsequent pages. */
export const makeDescribeProtectConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeProtectConfigurationsOperation(),
    ),
  );

/** Retrieves the per-country launch status of an RCS agent, including carrier-level details for each country. This call returns one page. Use describeRcsAgentCountryLaunchStatusPages to read subsequent pages. */
export const makeDescribeRcsAgentCountryLaunchStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRcsAgentCountryLaunchStatusOperation(),
    ),
  );

/** Retrieves the specified RCS agents or all RCS agents associated with your Amazon Web Services account. This call returns one page. Use describeRcsAgentsPages to read subsequent pages. */
export const makeDescribeRcsAgents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describeRcsAgentsOperation()),
  );

/** Retrieves the specified registration attachments or all registration attachments associated with your Amazon Web Services account. This call returns one page. Use describeRegistrationAttachmentsPages to read subsequent pages. */
export const makeDescribeRegistrationAttachments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationAttachmentsOperation(),
    ),
  );

/** Retrieves the specified registration type field definitions. You can use DescribeRegistrationFieldDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationFieldDefinitionsPages to read subsequent pages. */
export const makeDescribeRegistrationFieldDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationFieldDefinitionsOperation(),
    ),
  );

/** Retrieves the specified registration field values. This call returns one page. Use describeRegistrationFieldValuesPages to read subsequent pages. */
export const makeDescribeRegistrationFieldValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationFieldValuesOperation(),
    ),
  );

/** Retrieves the specified registration section definitions. You can use DescribeRegistrationSectionDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationSectionDefinitionsPages to read subsequent pages. */
export const makeDescribeRegistrationSectionDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationSectionDefinitionsOperation(),
    ),
  );

/** Retrieves the specified registration type definitions. You can use DescribeRegistrationTypeDefinitions to view the requirements for creating, filling out, and submitting each registration type. This call returns one page. Use describeRegistrationTypeDefinitionsPages to read subsequent pages. */
export const makeDescribeRegistrationTypeDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationTypeDefinitionsOperation(),
    ),
  );

/** Retrieves the specified registration version. This call returns one page. Use describeRegistrationVersionsPages to read subsequent pages. */
export const makeDescribeRegistrationVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationVersionsOperation(),
    ),
  );

/** Retrieves the specified registrations. This call returns one page. Use describeRegistrationsPages to read subsequent pages. */
export const makeDescribeRegistrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeRegistrationsOperation(),
    ),
  );

/** Describes the specified SenderIds or all SenderIds associated with your Amazon Web Services account. This call returns one page. Use describeSenderIdsPages to read subsequent pages. */
export const makeDescribeSenderIds = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(describeSenderIdsOperation()),
  );

/** Describes the current monthly spend limits for sending voice and text messages. This call returns one page. Use describeSpendLimitsPages to read subsequent pages. */
export const makeDescribeSpendLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeSpendLimitsOperation(),
    ),
  );

/** Retrieves the specified verified destination numbers. This call returns one page. Use describeVerifiedDestinationNumbersPages to read subsequent pages. */
export const makeDescribeVerifiedDestinationNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      describeVerifiedDestinationNumbersOperation(),
    ),
  );

/** Removes the specified origination identity from an existing pool. */
export const makeDisassociateOriginationIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      disassociateOriginationIdentityOperation(),
    ),
  );

/** Disassociate a protect configuration from a configuration set. */
export const makeDisassociateProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      disassociateProtectConfigurationOperation(),
    ),
  );

/** Discard the current version of the registration. */
export const makeDiscardRegistrationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      discardRegistrationVersionOperation(),
    ),
  );

/** Retrieve the CountryRuleSet for the specified NumberCapability from a protect configuration. */
export const makeGetProtectConfigurationCountryRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      getProtectConfigurationCountryRuleSetOperation(),
    ),
  );

/** Retrieves the JSON text of the resource-based policy document attached to the End User Messaging SMS resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(getResourcePolicyOperation()),
  );

/** Retrieves a list of phone numbers that are available to request, based on the country, capabilities, and number type that you specify. You can optionally provide a number preference to return only numbers that match a specific digit pattern. This call returns one page. Use listAvailablePhoneNumbersPages to read subsequent pages. */
export const makeListAvailablePhoneNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listAvailablePhoneNumbersOperation(),
    ),
  );

/** Lists countries that support notify messaging. You can optionally filter by channel, use case, or tier. This call returns one page. Use listNotifyCountriesPages to read subsequent pages. */
export const makeListNotifyCountries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listNotifyCountriesOperation(),
    ),
  );

/** Lists all associated origination identities in your pool. This call returns one page. Use listPoolOriginationIdentitiesPages to read subsequent pages. */
export const makeListPoolOriginationIdentities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listPoolOriginationIdentitiesOperation(),
    ),
  );

/** Retrieve all of the protect configuration rule set number overrides that match the filters. This call returns one page. Use listProtectConfigurationRuleSetNumberOverridesPages to read subsequent pages. */
export const makeListProtectConfigurationRuleSetNumberOverrides = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listProtectConfigurationRuleSetNumberOverridesOperation(),
    ),
  );

/** Retrieve all of the origination identities that are associated with a registration. This call returns one page. Use listRegistrationAssociationsPages to read subsequent pages. */
export const makeListRegistrationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listRegistrationAssociationsOperation(),
    ),
  );

/** List all tags associated with a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates a keyword configuration on an origination phone number or pool. */
export const makePutKeyword = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putKeywordOperation()),
  );

/** Set the MessageFeedbackStatus as RECEIVED or FAILED for the passed in MessageId. */
export const makePutMessageFeedback = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putMessageFeedbackOperation()),
  );

/** Creates an opted out destination phone number in the opt-out list. */
export const makePutOptedOutNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putOptedOutNumberOperation()),
  );

/** Create or update a phone number rule override and associate it with a protect configuration. */
export const makePutProtectConfigurationRuleSetNumberOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      putProtectConfigurationRuleSetNumberOverrideOperation(),
    ),
  );

/** Creates or updates a field value for a registration. */
export const makePutRegistrationFieldValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      putRegistrationFieldValueOperation(),
    ),
  );

/** Attaches a resource-based policy to a End User Messaging SMS resource(phone number, sender Id, phone poll, or opt-out list) that is used for sharing the resource. A shared resource can be a Pool, Opt-out list, Sender Id, or Phone number. For more information about resource-based policies, see Working with shared resources in the End User Messaging SMS User Guide. */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(putResourcePolicyOperation()),
  );

/** Releases an existing origination phone number in your account. Once released, a phone number is no longer available for sending messages. */
export const makeReleasePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(releasePhoneNumberOperation()),
  );

/** Releases an existing sender ID in your account. */
export const makeReleaseSenderId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(releaseSenderIdOperation()),
  );

/** Request an origination phone number for use in your account. For more information on phone number request see Request a phone number in the End User Messaging SMS User Guide. */
export const makeRequestPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(requestPhoneNumberOperation()),
  );

/** Request a new sender ID that doesn't require registration. */
export const makeRequestSenderId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(requestSenderIdOperation()),
  );

/** Before you can send test messages to a verified destination phone number you need to opt-in the verified destination phone number. Creates a new text message with a verification code and send it to a verified destination phone number. Once you have the verification code use VerifyDestinationNumber to opt-in the verified destination phone number to receive messages. */
export const makeSendDestinationNumberVerificationCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      sendDestinationNumberVerificationCodeOperation(),
    ),
  );

/** Creates a new multimedia message (MMS) and sends it to a recipient's phone number. */
export const makeSendMediaMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendMediaMessageOperation()),
  );

/** Sends a templated text message through a notify configuration to a recipient's phone number. */
export const makeSendNotifyTextMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      sendNotifyTextMessageOperation(),
    ),
  );

/** Sends a templated voice message through a notify configuration to a recipient's phone number. */
export const makeSendNotifyVoiceMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      sendNotifyVoiceMessageOperation(),
    ),
  );

/** Creates a new RCS message and sends it to a recipient's phone number. RCS messages support rich content including text, files, rich cards, and carousels with interactive suggested actions. */
export const makeSendRcsMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendRcsMessageOperation()),
  );

/** Creates a new text message and sends it to a recipient's phone number. SendTextMessage only sends an SMS message to one recipient each time it is invoked. */
export const makeSendTextMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendTextMessageOperation()),
  );

/** Allows you to send a request that sends a voice message. This operation uses Amazon Polly to convert a text script into a voice message. */
export const makeSendVoiceMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(sendVoiceMessageOperation()),
  );

/** Set a protect configuration as your account default. You can only have one account default protect configuration at a time. The current account default protect configuration is replaced with the provided protect configuration. */
export const makeSetAccountDefaultProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setAccountDefaultProtectConfigurationOperation(),
    ),
  );

/** Sets a configuration set's default for message feedback. */
export const makeSetDefaultMessageFeedbackEnabled = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setDefaultMessageFeedbackEnabledOperation(),
    ),
  );

/** Sets the default message type on a configuration set. */
export const makeSetDefaultMessageType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setDefaultMessageTypeOperation(),
    ),
  );

/** Sets default sender ID on a configuration set. */
export const makeSetDefaultSenderId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(setDefaultSenderIdOperation()),
  );

/** Sets an account level monthly spend limit override for sending MMS messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetMediaMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setMediaMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending notify messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetNotifyMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setNotifyMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending RCS messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetRcsMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setRcsMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending text messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetTextMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setTextMessageSpendLimitOverrideOperation(),
    ),
  );

/** Sets an account level monthly spend limit override for sending voice messages. The requested spend limit must be less than or equal to the MaxLimit, which is set by Amazon Web Services. */
export const makeSetVoiceMessageSpendLimitOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      setVoiceMessageSpendLimitOverrideOperation(),
    ),
  );

/** Submit the specified registration for review and approval. */
export const makeSubmitRegistrationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      submitRegistrationVersionOperation(),
    ),
  );

/** Adds or overwrites only the specified tags for the specified resource. When you specify an existing tag key, the value is overwritten with the new value. Each tag consists of a key and an optional value. Tag keys must be unique per resource. For more information about tags, see Tags in the End User Messaging SMS User Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(tagResourceOperation()),
  );

/** Removes the association of the specified tags from a resource. For more information on tags see Tags in the End User Messaging SMS User Guide. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(untagResourceOperation()),
  );

/** Updates an existing event destination in a configuration set. You can update the IAM role ARN for CloudWatch Logs and Firehose. You can also enable or disable the event destination. */
export const makeUpdateEventDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateEventDestinationOperation(),
    ),
  );

/** Updates an existing notify configuration. You can update the default template, pool association, enabled channels, enabled countries, and deletion protection settings. */
export const makeUpdateNotifyConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateNotifyConfigurationOperation(),
    ),
  );

/** Updates the configuration of an existing origination phone number. You can update the opt-out list, enable or disable two-way messaging, change the TwoWayChannelArn, enable or disable self-managed opt-outs, and enable or disable deletion protection. */
export const makeUpdatePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updatePhoneNumberOperation()),
  );

/** Updates the configuration of an existing pool. You can update the opt-out list, enable or disable two-way messaging, change the TwoWayChannelArn, enable or disable self-managed opt-outs, enable or disable deletion protection, and enable or disable shared routes. */
export const makeUpdatePool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updatePoolOperation()),
  );

/** Update the setting for an existing protect configuration. */
export const makeUpdateProtectConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateProtectConfigurationOperation(),
    ),
  );

/** Update a country rule set to ALLOW, BLOCK, MONITOR, or FILTER messages to be sent to the specified destination counties. You can update one or multiple countries at a time. The updates are only applied to the specified NumberCapability type. */
export const makeUpdateProtectConfigurationCountryRuleSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      updateProtectConfigurationCountryRuleSetOperation(),
    ),
  );

/** Updates the configuration of an existing RCS agent. You can update the opt-out list, deletion protection, two-way messaging settings, and self-managed opt-outs configuration. */
export const makeUpdateRcsAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updateRcsAgentOperation()),
  );

/** Updates the configuration of an existing sender ID. */
export const makeUpdateSenderId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(updateSenderIdOperation()),
  );

/** Use the verification code that was received by the verified destination phone number to opt-in the verified destination phone number to receive more messages. */
export const makeVerifyDestinationNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointSmsVoiceV2Service)(
      verifyDestinationNumberOperation(),
    ),
  );

/** The makePinpointSMSVoiceV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePinpointSMSVoiceV2Client = /* @__PURE__ */ map(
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
