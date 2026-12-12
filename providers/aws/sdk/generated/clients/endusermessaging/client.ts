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
  CreateBrandProfileAttributesInput as Schemas_CreateBrandProfileAttributesInput,
  CreateBrandProfileAttributesResponseContent as Schemas_CreateBrandProfileAttributesResponseContent,
  CreateBrandProfileFromRegistrationInput as Schemas_CreateBrandProfileFromRegistrationInput,
  CreateBrandProfileFromRegistrationResponseContent as Schemas_CreateBrandProfileFromRegistrationResponseContent,
  CreateBrandProfileInput as Schemas_CreateBrandProfileInput,
  CreateBrandProfileResponseContent as Schemas_CreateBrandProfileResponseContent,
  CreateNotifyCodeConfigurationInput as Schemas_CreateNotifyCodeConfigurationInput,
  CreateNotifyCodeConfigurationResponseContent as Schemas_CreateNotifyCodeConfigurationResponseContent,
  CreateRegistrationsFromBrandProfileInput as Schemas_CreateRegistrationsFromBrandProfileInput,
  CreateRegistrationsFromBrandProfileResponseContent as Schemas_CreateRegistrationsFromBrandProfileResponseContent,
  DeleteBrandProfileAttributeInput as Schemas_DeleteBrandProfileAttributeInput,
  DeleteBrandProfileAttributeResponseContent as Schemas_DeleteBrandProfileAttributeResponseContent,
  DeleteBrandProfileInput as Schemas_DeleteBrandProfileInput,
  DeleteBrandProfileResponseContent as Schemas_DeleteBrandProfileResponseContent,
  DeleteNotifyCodeConfigurationInput as Schemas_DeleteNotifyCodeConfigurationInput,
  GetBrandProfileAttributeInput as Schemas_GetBrandProfileAttributeInput,
  GetBrandProfileAttributeResponseContent as Schemas_GetBrandProfileAttributeResponseContent,
  GetBrandProfileInput as Schemas_GetBrandProfileInput,
  GetBrandProfileResponseContent as Schemas_GetBrandProfileResponseContent,
  GetJobInput as Schemas_GetJobInput,
  GetJobResponseContent as Schemas_GetJobResponseContent,
  GetNotifyCodeConfigurationInput as Schemas_GetNotifyCodeConfigurationInput,
  GetNotifyCodeConfigurationResponseContent as Schemas_GetNotifyCodeConfigurationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListBrandProfileAttributesInput as Schemas_ListBrandProfileAttributesInput,
  ListBrandProfileAttributesResponseContent as Schemas_ListBrandProfileAttributesResponseContent,
  ListBrandProfilesInput as Schemas_ListBrandProfilesInput,
  ListBrandProfilesResponseContent as Schemas_ListBrandProfilesResponseContent,
  ListJobsInput as Schemas_ListJobsInput,
  ListJobsResponseContent as Schemas_ListJobsResponseContent,
  ListNotifyCodeConfigurationsInput as Schemas_ListNotifyCodeConfigurationsInput,
  ListNotifyCodeConfigurationsResponseContent as Schemas_ListNotifyCodeConfigurationsResponseContent,
  ListRegistrationsFromBrandProfileInput as Schemas_ListRegistrationsFromBrandProfileInput,
  ListRegistrationsFromBrandProfileResponseContent as Schemas_ListRegistrationsFromBrandProfileResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendNotifyCodeVerificationInput as Schemas_SendNotifyCodeVerificationInput,
  SendNotifyCodeVerificationResponseContent as Schemas_SendNotifyCodeVerificationResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateBrandProfileAttributeInput as Schemas_UpdateBrandProfileAttributeInput,
  UpdateBrandProfileAttributeResponseContent as Schemas_UpdateBrandProfileAttributeResponseContent,
  UpdateBrandProfileFromRegistrationInput as Schemas_UpdateBrandProfileFromRegistrationInput,
  UpdateBrandProfileFromRegistrationResponseContent as Schemas_UpdateBrandProfileFromRegistrationResponseContent,
  UpdateBrandProfileInput as Schemas_UpdateBrandProfileInput,
  UpdateBrandProfileResponseContent as Schemas_UpdateBrandProfileResponseContent,
  UpdateNotifyCodeConfigurationInput as Schemas_UpdateNotifyCodeConfigurationInput,
  UpdateNotifyCodeConfigurationResponseContent as Schemas_UpdateNotifyCodeConfigurationResponseContent,
  UpdateRegistrationsFromBrandProfileInput as Schemas_UpdateRegistrationsFromBrandProfileInput,
  UpdateRegistrationsFromBrandProfileResponseContent as Schemas_UpdateRegistrationsFromBrandProfileResponseContent,
  ValidateNotifyCodeVerificationInput as Schemas_ValidateNotifyCodeVerificationInput,
  ValidateNotifyCodeVerificationResponseContent as Schemas_ValidateNotifyCodeVerificationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const endUserMessagingService: AwsServiceDefinition = {
  service: "com.amazonaws.endusermessaging#EndUserMessaging",
  version: "2026-09-21",
  protocol: "restJson1",
  signingName: "end-user-messaging",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://end-user-messaging.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://end-user-messaging.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://end-user-messaging.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://end-user-messaging.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://end-user-messaging.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://end-user-messaging.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://end-user-messaging-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://end-user-messaging-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://end-user-messaging-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://end-user-messaging-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://end-user-messaging-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://end-user-messaging-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://end-user-messaging.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://end-user-messaging.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://end-user-messaging.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://end-user-messaging.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://end-user-messaging.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://end-user-messaging.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://end-user-messaging-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://end-user-messaging-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://end-user-messaging-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://end-user-messaging-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://end-user-messaging-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://end-user-messaging-fips.{region}.api.amazonwebservices.eu",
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

const endUserMessagingErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const endUserMessagingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const endUserMessagingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const endUserMessagingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const endUserMessagingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const endUserMessagingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const endUserMessagingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createBrandProfileOperation = () =>
  ({
    name: "CreateBrandProfile",
    method: "POST",
    path: "/v1/brand-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateBrandProfileInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "brandProfileName",
          "deletionProtectionEnabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateBrandProfileInput,
    output: Schemas_CreateBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const createBrandProfileAttributesOperation = () =>
  ({
    name: "CreateBrandProfileAttributes",
    method: "POST",
    path: "/v1/brand-profiles/:brandProfileId/attributes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateBrandProfileAttributesInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      payload: Schemas_CreateBrandProfileAttributesInput.mapFields(
        FxStruct_pick(["clientToken", "attributes"]),
      ),
    },
    input: Schemas_CreateBrandProfileAttributesInput,
    output: Schemas_CreateBrandProfileAttributesResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const createBrandProfileFromRegistrationOperation = () =>
  ({
    name: "CreateBrandProfileFromRegistration",
    method: "POST",
    path: "/v1/brand-profiles/create-from-registration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateBrandProfileFromRegistrationInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "registrationId",
          "brandProfileName",
          "smartMatch",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateBrandProfileFromRegistrationInput,
    output: Schemas_CreateBrandProfileFromRegistrationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const createNotifyCodeConfigurationOperation = () =>
  ({
    name: "CreateNotifyCodeConfiguration",
    method: "POST",
    path: "/v1/notify-code-configurations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateNotifyCodeConfigurationInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "notifyCodeConfigurationName",
          "channelParameters",
          "deletionProtectionEnabled",
          "codeConfigurationParameters",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateNotifyCodeConfigurationInput,
    output: Schemas_CreateNotifyCodeConfigurationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const createRegistrationsFromBrandProfileOperation = () =>
  ({
    name: "CreateRegistrationsFromBrandProfile",
    method: "POST",
    path: "/v1/brand-profiles/:brandProfileId/create-registrations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRegistrationsFromBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      payload: Schemas_CreateRegistrationsFromBrandProfileInput.mapFields(
        FxStruct_pick(["registrationTypes", "clientToken", "smartMatch"]),
      ),
    },
    input: Schemas_CreateRegistrationsFromBrandProfileInput,
    output: Schemas_CreateRegistrationsFromBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const deleteBrandProfileOperation = () =>
  ({
    name: "DeleteBrandProfile",
    method: "DELETE",
    path: "/v1/brand-profiles/{brandProfileId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
    },
    input: Schemas_DeleteBrandProfileInput,
    output: Schemas_DeleteBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const deleteBrandProfileAttributeOperation = () =>
  ({
    name: "DeleteBrandProfileAttribute",
    method: "DELETE",
    path: "/v1/brand-profiles/:brandProfileId/attributes/:attributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteBrandProfileAttributeInput.mapFields(
        FxStruct_pick(["brandProfileId", "attributeName"]),
      ),
    },
    input: Schemas_DeleteBrandProfileAttributeInput,
    output: Schemas_DeleteBrandProfileAttributeResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const deleteNotifyCodeConfigurationOperation = () =>
  ({
    name: "DeleteNotifyCodeConfiguration",
    method: "DELETE",
    path: "/v1/notify-code-configurations/{notifyCodeConfigurationId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNotifyCodeConfigurationInput.mapFields(
        FxStruct_pick(["notifyCodeConfigurationId"]),
      ),
    },
    input: Schemas_DeleteNotifyCodeConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const getBrandProfileOperation = () =>
  ({
    name: "GetBrandProfile",
    method: "GET",
    path: "/v1/brand-profiles/{brandProfileId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
    },
    input: Schemas_GetBrandProfileInput,
    output: Schemas_GetBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const getBrandProfileAttributeOperation = () =>
  ({
    name: "GetBrandProfileAttribute",
    method: "GET",
    path: "/v1/brand-profiles/:brandProfileId/attributes/:attributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetBrandProfileAttributeInput.mapFields(
        FxStruct_pick(["brandProfileId", "attributeName"]),
      ),
    },
    input: Schemas_GetBrandProfileAttributeInput,
    output: Schemas_GetBrandProfileAttributeResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const getJobOperation = () =>
  ({
    name: "GetJob",
    method: "GET",
    path: "/v1/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobInput.mapFields(FxStruct_pick(["jobId"])),
    },
    input: Schemas_GetJobInput,
    output: Schemas_GetJobResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const getNotifyCodeConfigurationOperation = () =>
  ({
    name: "GetNotifyCodeConfiguration",
    method: "GET",
    path: "/v1/notify-code-configurations/{notifyCodeConfigurationId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotifyCodeConfigurationInput.mapFields(
        FxStruct_pick(["notifyCodeConfigurationId"]),
      ),
    },
    input: Schemas_GetNotifyCodeConfigurationInput,
    output: Schemas_GetNotifyCodeConfigurationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listBrandProfileAttributesOperation = () =>
  ({
    name: "ListBrandProfileAttributes",
    method: "GET",
    path: "/v1/brand-profiles/:brandProfileId/attributes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListBrandProfileAttributesInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      query: Schemas_ListBrandProfileAttributesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListBrandProfileAttributesInput,
    output: Schemas_ListBrandProfileAttributesResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listBrandProfilesOperation = () =>
  ({
    name: "ListBrandProfiles",
    method: "GET",
    path: "/v1/brand-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListBrandProfilesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListBrandProfilesInput,
    output: Schemas_ListBrandProfilesResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "GET",
    path: "/v1/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListJobsInput.mapFields(
        FxStruct_pick([
          "brandProfileId",
          "maxResults",
          "nextToken",
          "operationType",
          "status",
        ]),
      ),
    },
    input: Schemas_ListJobsInput,
    output: Schemas_ListJobsResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listNotifyCodeConfigurationsOperation = () =>
  ({
    name: "ListNotifyCodeConfigurations",
    method: "GET",
    path: "/v1/notify-code-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListNotifyCodeConfigurationsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListNotifyCodeConfigurationsInput,
    output: Schemas_ListNotifyCodeConfigurationsResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listRegistrationsFromBrandProfileOperation = () =>
  ({
    name: "ListRegistrationsFromBrandProfile",
    method: "GET",
    path: "/v1/brand-profiles/:brandProfileId/registrations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRegistrationsFromBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      query: Schemas_ListRegistrationsFromBrandProfileInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRegistrationsFromBrandProfileInput,
    output: Schemas_ListRegistrationsFromBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const sendNotifyCodeVerificationOperation = () =>
  ({
    name: "SendNotifyCodeVerification",
    method: "POST",
    path: "/v1/notify-code-verifications/send",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendNotifyCodeVerificationInput.mapFields(
        FxStruct_pick([
          "overrideChannelParameters",
          "channel",
          "context",
          "overrideCodeConfigurationParameters",
          "configurationSetName",
          "referenceId",
          "destinationIdentity",
          "originationIdentity",
          "notifyCodeConfiguration",
        ]),
      ),
    },
    input: Schemas_SendNotifyCodeVerificationInput,
    output: Schemas_SendNotifyCodeVerificationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const updateBrandProfileOperation = () =>
  ({
    name: "UpdateBrandProfile",
    method: "PUT",
    path: "/v1/brand-profiles/{brandProfileId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      payload: Schemas_UpdateBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileName", "deletionProtectionEnabled"]),
      ),
    },
    input: Schemas_UpdateBrandProfileInput,
    output: Schemas_UpdateBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const updateBrandProfileAttributeOperation = () =>
  ({
    name: "UpdateBrandProfileAttribute",
    method: "PUT",
    path: "/v1/brand-profiles/:brandProfileId/attributes/:attributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBrandProfileAttributeInput.mapFields(
        FxStruct_pick(["brandProfileId", "attributeName"]),
      ),
      payload: Schemas_UpdateBrandProfileAttributeInput.mapFields(
        FxStruct_pick([
          "attributeValue",
          "description",
          "attachmentBody",
          "category",
        ]),
      ),
    },
    input: Schemas_UpdateBrandProfileAttributeInput,
    output: Schemas_UpdateBrandProfileAttributeResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const updateBrandProfileFromRegistrationOperation = () =>
  ({
    name: "UpdateBrandProfileFromRegistration",
    method: "POST",
    path: "/v1/brand-profiles/:brandProfileId/update-from-registration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateBrandProfileFromRegistrationInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      payload: Schemas_UpdateBrandProfileFromRegistrationInput.mapFields(
        FxStruct_pick([
          "onAttributeConflict",
          "clientToken",
          "registrationId",
          "smartMatch",
        ]),
      ),
    },
    input: Schemas_UpdateBrandProfileFromRegistrationInput,
    output: Schemas_UpdateBrandProfileFromRegistrationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const updateNotifyCodeConfigurationOperation = () =>
  ({
    name: "UpdateNotifyCodeConfiguration",
    method: "PUT",
    path: "/v1/notify-code-configurations/{notifyCodeConfigurationId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNotifyCodeConfigurationInput.mapFields(
        FxStruct_pick(["notifyCodeConfigurationId"]),
      ),
      payload: Schemas_UpdateNotifyCodeConfigurationInput.mapFields(
        FxStruct_pick([
          "notifyCodeConfigurationName",
          "channelParameters",
          "deletionProtectionEnabled",
          "codeConfigurationParameters",
        ]),
      ),
    },
    input: Schemas_UpdateNotifyCodeConfigurationInput,
    output: Schemas_UpdateNotifyCodeConfigurationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const updateRegistrationsFromBrandProfileOperation = () =>
  ({
    name: "UpdateRegistrationsFromBrandProfile",
    method: "POST",
    path: "/v1/brand-profiles/:brandProfileId/update-registrations",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRegistrationsFromBrandProfileInput.mapFields(
        FxStruct_pick(["brandProfileId"]),
      ),
      payload: Schemas_UpdateRegistrationsFromBrandProfileInput.mapFields(
        FxStruct_pick([
          "onAttributeConflict",
          "clientToken",
          "registrationIds",
          "smartMatch",
        ]),
      ),
    },
    input: Schemas_UpdateRegistrationsFromBrandProfileInput,
    output: Schemas_UpdateRegistrationsFromBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const validateNotifyCodeVerificationOperation = () =>
  ({
    name: "ValidateNotifyCodeVerification",
    method: "POST",
    path: "/v1/notify-code-verifications/validate",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ValidateNotifyCodeVerificationInput.mapFields(
        FxStruct_pick(["code", "referenceId", "destinationIdentity"]),
      ),
    },
    input: Schemas_ValidateNotifyCodeVerificationInput,
    output: Schemas_ValidateNotifyCodeVerificationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

/** Creates a brand profile. A brand profile is a lightweight container that holds your brand identity information as flexible attributes. After you create a brand profile, use the CreateBrandProfileAttributes operation to add company information, addresses, compliance documents, and logos. */
export const makeCreateBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(createBrandProfileOperation()),
  );

/** Creates up to 10 attributes for a brand profile in a single request. For attributes of type IMAGE or DOCUMENT, the response includes a presigned Amazon S3 URL that you use to upload the media. This operation is atomic: either all of the attributes are created, or none of them are. */
export const makeCreateBrandProfileAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createBrandProfileAttributesOperation(),
    ),
  );

/** Creates a brand profile and populates its attributes from an existing registration. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeCreateBrandProfileFromRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createBrandProfileFromRegistrationOperation(),
    ),
  );

/** Creates a notify code configuration. A notify code configuration is a reusable policy that defines how one-time passcodes are generated and rendered, including the code type, length, validity period, maximum number of attempts, and channel templates. */
export const makeCreateNotifyCodeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createNotifyCodeConfigurationOperation(),
    ),
  );

/** Creates one or more registrations in the DRAFT state and prefills their fields from the attributes of a brand profile. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeCreateRegistrationsFromBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createRegistrationsFromBrandProfileOperation(),
    ),
  );

/** Deletes a brand profile. This operation also deletes the attributes of the profile and any associated media. The request fails if deletion protection is enabled for the profile. */
export const makeDeleteBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(deleteBrandProfileOperation()),
  );

/** Deletes a brand profile attribute. If the attribute stores media, this operation also deletes the associated media. */
export const makeDeleteBrandProfileAttribute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      deleteBrandProfileAttributeOperation(),
    ),
  );

/** Deletes a notify code configuration. Verifications that are already in progress are not affected, because they capture the policy at the time that the passcode was sent. Success means AWS accepted the request. */
export const makeDeleteNotifyCodeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      deleteNotifyCodeConfigurationOperation(),
    ),
  );

/** Retrieves the metadata for a brand profile, including its name, status, deletion protection setting, and timestamps. To retrieve the attributes of the profile, use the ListBrandProfileAttributes operation. */
export const makeGetBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(getBrandProfileOperation()),
  );

/** Retrieves a single brand profile attribute. */
export const makeGetBrandProfileAttribute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      getBrandProfileAttributeOperation(),
    ),
  );

/** Retrieves the current state of an asynchronous job, including its status and any resources that it created or updated. */
export const makeGetJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(getJobOperation()),
  );

/** Retrieves a notify code configuration. */
export const makeGetNotifyCodeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      getNotifyCodeConfigurationOperation(),
    ),
  );

/** Retrieves a paginated list of the attributes for a brand profile. This call returns one page. Use listBrandProfileAttributesPages to read subsequent pages. */
export const makeListBrandProfileAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listBrandProfileAttributesOperation(),
    ),
  );

/** Retrieves a paginated list of the brand profiles in your account. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listBrandProfilesPages to read subsequent pages. */
export const makeListBrandProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listBrandProfilesOperation()),
  );

/** Retrieves a paginated list of the asynchronous jobs in your account. You can filter the results by status, brand profile, or operation type. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listJobsOperation()),
  );

/** Retrieves a paginated list of the notify code configurations in your account. This call returns one page. Use listNotifyCodeConfigurationsPages to read subsequent pages. */
export const makeListNotifyCodeConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listNotifyCodeConfigurationsOperation(),
    ),
  );

/** Retrieves a paginated list of the registrations that were created from a brand profile through the synchronization operations. This call returns one page. Use listRegistrationsFromBrandProfilePages to read subsequent pages. */
export const makeListRegistrationsFromBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listRegistrationsFromBrandProfileOperation(),
    ),
  );

/** Retrieves the tags that are associated with a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listTagsForResourceOperation()),
  );

/** Generates a one-time passcode and delivers it to a recipient over the requested channel. The passcode policy is captured from the referenced notify code configuration at the time of the request, so later updates to the configuration do not affect verifications that are already in progress. */
export const makeSendNotifyCodeVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      sendNotifyCodeVerificationOperation(),
    ),
  );

/** Adds or overwrites the tags on a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(tagResourceOperation()),
  );

/** Removes the specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(untagResourceOperation()),
  );

/** Updates the name or the deletion protection setting of a brand profile. To change the information that is stored in the profile, use the brand profile attribute operations. */
export const makeUpdateBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(updateBrandProfileOperation()),
  );

/** Updates the value, description, or category of an existing brand profile attribute. */
export const makeUpdateBrandProfileAttribute = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateBrandProfileAttributeOperation(),
    ),
  );

/** Imports or refreshes the attributes of an existing brand profile from an existing registration. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeUpdateBrandProfileFromRegistration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateBrandProfileFromRegistrationOperation(),
    ),
  );

/** Updates the mutable fields of a notify code configuration. Only the fields that you supply are changed. For the template and language fields, supplying an empty value clears the currently stored value. */
export const makeUpdateNotifyCodeConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateNotifyCodeConfigurationOperation(),
    ),
  );

/** Repushes the attributes of a brand profile into existing DRAFT registrations. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeUpdateRegistrationsFromBrandProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateRegistrationsFromBrandProfileOperation(),
    ),
  );

/** Validates a one-time passcode that a recipient submitted. Validation succeeds when the passcode matches, the validity period has not elapsed, and the maximum number of attempts has not been exceeded. */
export const makeValidateNotifyCodeVerification = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      validateNotifyCodeVerificationOperation(),
    ),
  );

/** The makeEndUserMessagingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEndUserMessagingClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(endUserMessagingService);
    const bindOperationPages = aws.bindOperationPages(endUserMessagingService);
    const listBrandProfileAttributesOperationDefinition =
      listBrandProfileAttributesOperation();
    const listBrandProfilesOperationDefinition = listBrandProfilesOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listNotifyCodeConfigurationsOperationDefinition =
      listNotifyCodeConfigurationsOperation();
    const listRegistrationsFromBrandProfileOperationDefinition =
      listRegistrationsFromBrandProfileOperation();
    return {
      /** Creates a brand profile. A brand profile is a lightweight container that holds your brand identity information as flexible attributes. After you create a brand profile, use the CreateBrandProfileAttributes operation to add company information, addresses, compliance documents, and logos. */
      createBrandProfile: bindOperation(createBrandProfileOperation()),
      /** Creates up to 10 attributes for a brand profile in a single request. For attributes of type IMAGE or DOCUMENT, the response includes a presigned Amazon S3 URL that you use to upload the media. This operation is atomic: either all of the attributes are created, or none of them are. */
      createBrandProfileAttributes: bindOperation(
        createBrandProfileAttributesOperation(),
      ),
      /** Creates a brand profile and populates its attributes from an existing registration. This operation runs asynchronously. Use the GetJob operation to track its progress. */
      createBrandProfileFromRegistration: bindOperation(
        createBrandProfileFromRegistrationOperation(),
      ),
      /** Creates a notify code configuration. A notify code configuration is a reusable policy that defines how one-time passcodes are generated and rendered, including the code type, length, validity period, maximum number of attempts, and channel templates. */
      createNotifyCodeConfiguration: bindOperation(
        createNotifyCodeConfigurationOperation(),
      ),
      /** Creates one or more registrations in the DRAFT state and prefills their fields from the attributes of a brand profile. This operation runs asynchronously. Use the GetJob operation to track its progress. */
      createRegistrationsFromBrandProfile: bindOperation(
        createRegistrationsFromBrandProfileOperation(),
      ),
      /** Deletes a brand profile. This operation also deletes the attributes of the profile and any associated media. The request fails if deletion protection is enabled for the profile. */
      deleteBrandProfile: bindOperation(deleteBrandProfileOperation()),
      /** Deletes a brand profile attribute. If the attribute stores media, this operation also deletes the associated media. */
      deleteBrandProfileAttribute: bindOperation(
        deleteBrandProfileAttributeOperation(),
      ),
      /** Deletes a notify code configuration. Verifications that are already in progress are not affected, because they capture the policy at the time that the passcode was sent. Success means AWS accepted the request. */
      deleteNotifyCodeConfiguration: bindOperation(
        deleteNotifyCodeConfigurationOperation(),
      ),
      /** Retrieves the metadata for a brand profile, including its name, status, deletion protection setting, and timestamps. To retrieve the attributes of the profile, use the ListBrandProfileAttributes operation. */
      getBrandProfile: bindOperation(getBrandProfileOperation()),
      /** Retrieves a single brand profile attribute. */
      getBrandProfileAttribute: bindOperation(
        getBrandProfileAttributeOperation(),
      ),
      /** Retrieves the current state of an asynchronous job, including its status and any resources that it created or updated. */
      getJob: bindOperation(getJobOperation()),
      /** Retrieves a notify code configuration. */
      getNotifyCodeConfiguration: bindOperation(
        getNotifyCodeConfigurationOperation(),
      ),
      /** Retrieves a paginated list of the attributes for a brand profile. This call returns one page. Use listBrandProfileAttributesPages to read subsequent pages. */
      listBrandProfileAttributes: bindOperation(
        listBrandProfileAttributesOperationDefinition,
      ),
      /** Retrieves a paginated list of the brand profiles in your account. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listBrandProfilesPages to read subsequent pages. */
      listBrandProfiles: bindOperation(listBrandProfilesOperationDefinition),
      /** Retrieves a paginated list of the asynchronous jobs in your account. You can filter the results by status, brand profile, or operation type. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** Retrieves a paginated list of the notify code configurations in your account. This call returns one page. Use listNotifyCodeConfigurationsPages to read subsequent pages. */
      listNotifyCodeConfigurations: bindOperation(
        listNotifyCodeConfigurationsOperationDefinition,
      ),
      /** Retrieves a paginated list of the registrations that were created from a brand profile through the synchronization operations. This call returns one page. Use listRegistrationsFromBrandProfilePages to read subsequent pages. */
      listRegistrationsFromBrandProfile: bindOperation(
        listRegistrationsFromBrandProfileOperationDefinition,
      ),
      /** Retrieves the tags that are associated with a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Generates a one-time passcode and delivers it to a recipient over the requested channel. The passcode policy is captured from the referenced notify code configuration at the time of the request, so later updates to the configuration do not affect verifications that are already in progress. */
      sendNotifyCodeVerification: bindOperation(
        sendNotifyCodeVerificationOperation(),
      ),
      /** Adds or overwrites the tags on a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the name or the deletion protection setting of a brand profile. To change the information that is stored in the profile, use the brand profile attribute operations. */
      updateBrandProfile: bindOperation(updateBrandProfileOperation()),
      /** Updates the value, description, or category of an existing brand profile attribute. */
      updateBrandProfileAttribute: bindOperation(
        updateBrandProfileAttributeOperation(),
      ),
      /** Imports or refreshes the attributes of an existing brand profile from an existing registration. This operation runs asynchronously. Use the GetJob operation to track its progress. */
      updateBrandProfileFromRegistration: bindOperation(
        updateBrandProfileFromRegistrationOperation(),
      ),
      /** Updates the mutable fields of a notify code configuration. Only the fields that you supply are changed. For the template and language fields, supplying an empty value clears the currently stored value. */
      updateNotifyCodeConfiguration: bindOperation(
        updateNotifyCodeConfigurationOperation(),
      ),
      /** Repushes the attributes of a brand profile into existing DRAFT registrations. This operation runs asynchronously. Use the GetJob operation to track its progress. */
      updateRegistrationsFromBrandProfile: bindOperation(
        updateRegistrationsFromBrandProfileOperation(),
      ),
      /** Validates a one-time passcode that a recipient submitted. Validation succeeds when the passcode matches, the validity period has not elapsed, and the maximum number of attempts has not been exceeded. */
      validateNotifyCodeVerification: bindOperation(
        validateNotifyCodeVerificationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBrandProfileAttributesPages: bindOperationPages(
        listBrandProfileAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listBrandProfilesPages: bindOperationPages(
        listBrandProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotifyCodeConfigurationsPages: bindOperationPages(
        listNotifyCodeConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistrationsFromBrandProfilePages: bindOperationPages(
        listRegistrationsFromBrandProfileOperationDefinition,
      ),
    };
  },
);
