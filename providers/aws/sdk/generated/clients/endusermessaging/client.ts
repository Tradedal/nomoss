import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateAgreementAcceptanceInput,
  CreateAgreementAcceptanceResponseContent,
  CreateBrandProfileAttributesInput,
  CreateBrandProfileAttributesResponseContent,
  CreateBrandProfileFromRegistrationInput,
  CreateBrandProfileFromRegistrationResponseContent,
  CreateBrandProfileInput,
  CreateBrandProfileResponseContent,
  CreateNotifyCodeConfigurationInput,
  CreateNotifyCodeConfigurationResponseContent,
  CreateRegistrationsFromBrandProfileInput,
  CreateRegistrationsFromBrandProfileResponseContent,
  DeleteAgreementAcceptanceInput,
  DeleteBrandProfileAttributeInput,
  DeleteBrandProfileAttributeResponseContent,
  DeleteBrandProfileInput,
  DeleteBrandProfileResponseContent,
  DeleteNotifyCodeConfigurationInput,
  GetAgreementAcceptanceInput,
  GetAgreementAcceptanceResponseContent,
  GetAgreementInput,
  GetAgreementResponseContent,
  GetBrandProfileAttributeInput,
  GetBrandProfileAttributeResponseContent,
  GetBrandProfileInput,
  GetBrandProfileResponseContent,
  GetJobInput,
  GetJobResponseContent,
  GetNotifyCodeConfigurationInput,
  GetNotifyCodeConfigurationResponseContent,
  InternalServerException,
  ListAgreementAcceptancesInput,
  ListAgreementAcceptancesResponseContent,
  ListAgreementsInput,
  ListAgreementsResponseContent,
  ListBrandProfileAttributesInput,
  ListBrandProfileAttributesResponseContent,
  ListBrandProfilesInput,
  ListBrandProfilesResponseContent,
  ListJobsInput,
  ListJobsResponseContent,
  ListNotifyCodeConfigurationsInput,
  ListNotifyCodeConfigurationsResponseContent,
  ListRegistrationsFromBrandProfileInput,
  ListRegistrationsFromBrandProfileResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ResourceNotFoundException,
  SendNotifyCodeVerificationInput,
  SendNotifyCodeVerificationResponseContent,
  ServiceQuotaExceededException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateAgreementAcceptanceInput,
  UpdateAgreementAcceptanceResponseContent,
  UpdateBrandProfileAttributeInput,
  UpdateBrandProfileAttributeResponseContent,
  UpdateBrandProfileFromRegistrationInput,
  UpdateBrandProfileFromRegistrationResponseContent,
  UpdateBrandProfileInput,
  UpdateBrandProfileResponseContent,
  UpdateNotifyCodeConfigurationInput,
  UpdateNotifyCodeConfigurationResponseContent,
  UpdateRegistrationsFromBrandProfileInput,
  UpdateRegistrationsFromBrandProfileResponseContent,
  ValidateNotifyCodeVerificationInput,
  ValidateNotifyCodeVerificationResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const endUserMessagingErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const endUserMessagingErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const endUserMessagingErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const endUserMessagingErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const endUserMessagingErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const endUserMessagingErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const createAgreementAcceptanceOperation = () =>
  ({
    name: "CreateAgreementAcceptance",
    method: "POST",
    path: "/v1/agreement-acceptances",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateAgreementAcceptanceInput.mapFields(
        pick(["agreementName", "tags"]),
      ),
    },
    input: CreateAgreementAcceptanceInput,
    output: CreateAgreementAcceptanceResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorServiceQuotaExceededException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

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
      payload: CreateBrandProfileInput.mapFields(
        pick([
          "clientToken",
          "brandProfileName",
          "deletionProtectionEnabled",
          "tags",
        ]),
      ),
    },
    input: CreateBrandProfileInput,
    output: CreateBrandProfileResponseContent,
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
      params: CreateBrandProfileAttributesInput.mapFields(
        pick(["brandProfileId"]),
      ),
      payload: CreateBrandProfileAttributesInput.mapFields(
        pick(["clientToken", "attributes"]),
      ),
    },
    input: CreateBrandProfileAttributesInput,
    output: CreateBrandProfileAttributesResponseContent,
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
      payload: CreateBrandProfileFromRegistrationInput.mapFields(
        pick([
          "clientToken",
          "registrationId",
          "brandProfileName",
          "smartMatch",
          "tags",
        ]),
      ),
    },
    input: CreateBrandProfileFromRegistrationInput,
    output: CreateBrandProfileFromRegistrationResponseContent,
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
      payload: CreateNotifyCodeConfigurationInput.mapFields(
        pick([
          "clientToken",
          "notifyCodeConfigurationName",
          "channelParameters",
          "deletionProtectionEnabled",
          "codeConfigurationParameters",
          "tags",
        ]),
      ),
    },
    input: CreateNotifyCodeConfigurationInput,
    output: CreateNotifyCodeConfigurationResponseContent,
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
      params: CreateRegistrationsFromBrandProfileInput.mapFields(
        pick(["brandProfileId"]),
      ),
      payload: CreateRegistrationsFromBrandProfileInput.mapFields(
        pick(["registrationTypes", "clientToken", "smartMatch"]),
      ),
    },
    input: CreateRegistrationsFromBrandProfileInput,
    output: CreateRegistrationsFromBrandProfileResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const deleteAgreementAcceptanceOperation = () =>
  ({
    name: "DeleteAgreementAcceptance",
    method: "DELETE",
    path: "/v1/agreement-acceptances/{acceptanceId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAgreementAcceptanceInput.mapFields(pick(["acceptanceId"])),
    },
    input: DeleteAgreementAcceptanceInput,
    output: Empty(200),
    errors: [
      endUserMessagingErrorAccessDeniedException,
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
      params: DeleteBrandProfileInput.mapFields(pick(["brandProfileId"])),
    },
    input: DeleteBrandProfileInput,
    output: DeleteBrandProfileResponseContent,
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
      params: DeleteBrandProfileAttributeInput.mapFields(
        pick(["brandProfileId", "attributeName"]),
      ),
    },
    input: DeleteBrandProfileAttributeInput,
    output: DeleteBrandProfileAttributeResponseContent,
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
      params: DeleteNotifyCodeConfigurationInput.mapFields(
        pick(["notifyCodeConfigurationId"]),
      ),
    },
    input: DeleteNotifyCodeConfigurationInput,
    output: Empty(200),
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const getAgreementOperation = () =>
  ({
    name: "GetAgreement",
    method: "GET",
    path: "/v1/agreements/:agreementName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgreementInput.mapFields(pick(["agreementName"])),
      query: GetAgreementInput.mapFields(pick(["agreementVersion"])),
    },
    input: GetAgreementInput,
    output: GetAgreementResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const getAgreementAcceptanceOperation = () =>
  ({
    name: "GetAgreementAcceptance",
    method: "GET",
    path: "/v1/agreement-acceptances/{acceptanceId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAgreementAcceptanceInput.mapFields(pick(["acceptanceId"])),
      query: GetAgreementAcceptanceInput.mapFields(pick(["includeAgreement"])),
    },
    input: GetAgreementAcceptanceInput,
    output: GetAgreementAcceptanceResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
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
      params: GetBrandProfileInput.mapFields(pick(["brandProfileId"])),
    },
    input: GetBrandProfileInput,
    output: GetBrandProfileResponseContent,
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
      params: GetBrandProfileAttributeInput.mapFields(
        pick(["brandProfileId", "attributeName"]),
      ),
    },
    input: GetBrandProfileAttributeInput,
    output: GetBrandProfileAttributeResponseContent,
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
      params: GetJobInput.mapFields(pick(["jobId"])),
    },
    input: GetJobInput,
    output: GetJobResponseContent,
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
      params: GetNotifyCodeConfigurationInput.mapFields(
        pick(["notifyCodeConfigurationId"]),
      ),
    },
    input: GetNotifyCodeConfigurationInput,
    output: GetNotifyCodeConfigurationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listAgreementAcceptancesOperation = () =>
  ({
    name: "ListAgreementAcceptances",
    method: "POST",
    path: "/v1/agreement-acceptances/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListAgreementAcceptancesInput.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListAgreementAcceptancesInput,
    output: ListAgreementAcceptancesResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const listAgreementsOperation = () =>
  ({
    name: "ListAgreements",
    method: "POST",
    path: "/v1/agreements/list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListAgreementsInput.mapFields(
        pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: ListAgreementsInput,
    output: ListAgreementsResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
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
      params: ListBrandProfileAttributesInput.mapFields(
        pick(["brandProfileId"]),
      ),
      query: ListBrandProfileAttributesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListBrandProfileAttributesInput,
    output: ListBrandProfileAttributesResponseContent,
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
      query: ListBrandProfilesInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListBrandProfilesInput,
    output: ListBrandProfilesResponseContent,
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
      query: ListJobsInput.mapFields(
        pick([
          "brandProfileId",
          "maxResults",
          "nextToken",
          "operationType",
          "status",
        ]),
      ),
    },
    input: ListJobsInput,
    output: ListJobsResponseContent,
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
      query: ListNotifyCodeConfigurationsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListNotifyCodeConfigurationsInput,
    output: ListNotifyCodeConfigurationsResponseContent,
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
      params: ListRegistrationsFromBrandProfileInput.mapFields(
        pick(["brandProfileId"]),
      ),
      query: ListRegistrationsFromBrandProfileInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListRegistrationsFromBrandProfileInput,
    output: ListRegistrationsFromBrandProfileResponseContent,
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
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      payload: SendNotifyCodeVerificationInput.mapFields(
        pick([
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
    input: SendNotifyCodeVerificationInput,
    output: SendNotifyCodeVerificationResponseContent,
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(200),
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(200),
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorResourceNotFoundException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

const updateAgreementAcceptanceOperation = () =>
  ({
    name: "UpdateAgreementAcceptance",
    method: "PUT",
    path: "/v1/agreement-acceptances/{acceptanceId+}",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgreementAcceptanceInput.mapFields(pick(["acceptanceId"])),
      payload: UpdateAgreementAcceptanceInput.mapFields(
        pick(["acceptedAgreementVersion", "acceptanceStatus"]),
      ),
    },
    input: UpdateAgreementAcceptanceInput,
    output: UpdateAgreementAcceptanceResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorConflictException,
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
      params: UpdateBrandProfileInput.mapFields(pick(["brandProfileId"])),
      payload: UpdateBrandProfileInput.mapFields(
        pick(["brandProfileName", "deletionProtectionEnabled"]),
      ),
    },
    input: UpdateBrandProfileInput,
    output: UpdateBrandProfileResponseContent,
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
      params: UpdateBrandProfileAttributeInput.mapFields(
        pick(["brandProfileId", "attributeName"]),
      ),
      payload: UpdateBrandProfileAttributeInput.mapFields(
        pick(["attributeValue", "description", "attachmentBody", "category"]),
      ),
    },
    input: UpdateBrandProfileAttributeInput,
    output: UpdateBrandProfileAttributeResponseContent,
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
      params: UpdateBrandProfileFromRegistrationInput.mapFields(
        pick(["brandProfileId"]),
      ),
      payload: UpdateBrandProfileFromRegistrationInput.mapFields(
        pick([
          "onAttributeConflict",
          "clientToken",
          "registrationId",
          "smartMatch",
        ]),
      ),
    },
    input: UpdateBrandProfileFromRegistrationInput,
    output: UpdateBrandProfileFromRegistrationResponseContent,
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
      params: UpdateNotifyCodeConfigurationInput.mapFields(
        pick(["notifyCodeConfigurationId"]),
      ),
      payload: UpdateNotifyCodeConfigurationInput.mapFields(
        pick([
          "notifyCodeConfigurationName",
          "channelParameters",
          "deletionProtectionEnabled",
          "codeConfigurationParameters",
        ]),
      ),
    },
    input: UpdateNotifyCodeConfigurationInput,
    output: UpdateNotifyCodeConfigurationResponseContent,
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
      params: UpdateRegistrationsFromBrandProfileInput.mapFields(
        pick(["brandProfileId"]),
      ),
      payload: UpdateRegistrationsFromBrandProfileInput.mapFields(
        pick([
          "onAttributeConflict",
          "clientToken",
          "registrationIds",
          "smartMatch",
        ]),
      ),
    },
    input: UpdateRegistrationsFromBrandProfileInput,
    output: UpdateRegistrationsFromBrandProfileResponseContent,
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
      payload: ValidateNotifyCodeVerificationInput.mapFields(
        pick(["code", "referenceId", "destinationIdentity"]),
      ),
    },
    input: ValidateNotifyCodeVerificationInput,
    output: ValidateNotifyCodeVerificationResponseContent,
    errors: [
      endUserMessagingErrorAccessDeniedException,
      endUserMessagingErrorInternalServerException,
      endUserMessagingErrorThrottlingException,
      endUserMessagingErrorValidationException,
    ],
  }) as const;

/** Accepts an agreement for your account. An account has at most one agreement acceptance for each agreement, in any status. If you withdrew an acceptance, use UpdateAgreementAcceptance to accept again. If AWS revoked your acceptance, you can't create a new one. */
export const makeCreateAgreementAcceptance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createAgreementAcceptanceOperation(),
    ),
  );

/** Creates a brand profile. A brand profile is a lightweight container that holds your brand identity information as flexible attributes. After you create a brand profile, use the CreateBrandProfileAttributes operation to add company information, addresses, compliance documents, and logos. */
export const makeCreateBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(createBrandProfileOperation()),
  );

/** Creates up to 10 attributes for a brand profile in a single request. For attributes of type IMAGE or DOCUMENT, the response includes a presigned Amazon S3 URL that you use to upload the media. This operation is atomic: either all of the attributes are created, or none of them are. */
export const makeCreateBrandProfileAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createBrandProfileAttributesOperation(),
    ),
  );

/** Creates a brand profile and populates its attributes from an existing registration. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeCreateBrandProfileFromRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createBrandProfileFromRegistrationOperation(),
    ),
  );

/** Creates a notify code configuration. A notify code configuration is a reusable policy that defines how one-time passcodes are generated and rendered, including the code type, length, validity period, maximum number of attempts, and channel templates. */
export const makeCreateNotifyCodeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createNotifyCodeConfigurationOperation(),
    ),
  );

/** Creates one or more registrations in the DRAFT state and prefills their fields from the attributes of a brand profile. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeCreateRegistrationsFromBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      createRegistrationsFromBrandProfileOperation(),
    ),
  );

/** Deletes an agreement acceptance. A later CreateAgreementAcceptance returns a new ID. You can't delete an agreement acceptance while its status is REVOKED. To withdraw your acceptance but keep the record visible, use UpdateAgreementAcceptance with an acceptanceStatus of WITHDRAWN. Success means AWS accepted the request. */
export const makeDeleteAgreementAcceptance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      deleteAgreementAcceptanceOperation(),
    ),
  );

/** Deletes a brand profile. This operation also deletes the attributes of the profile and any associated media. The request fails if deletion protection is enabled for the profile. */
export const makeDeleteBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(deleteBrandProfileOperation()),
  );

/** Deletes a brand profile attribute. If the attribute stores media, this operation also deletes the associated media. */
export const makeDeleteBrandProfileAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      deleteBrandProfileAttributeOperation(),
    ),
  );

/** Deletes a notify code configuration. Verifications that are already in progress are not affected, because they capture the policy at the time that the passcode was sent. Success means AWS accepted the request. */
export const makeDeleteNotifyCodeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      deleteNotifyCodeConfigurationOperation(),
    ),
  );

/** Retrieves an agreement, including a presigned URL for its document. If the agreement name or version doesn't exist, the operation returns a ValidationException. The operation also returns agreements that aren't active, so that you can preview upcoming features. */
export const makeGetAgreement = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(getAgreementOperation()),
  );

/** Retrieves an agreement acceptance. */
export const makeGetAgreementAcceptance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      getAgreementAcceptanceOperation(),
    ),
  );

/** Retrieves the metadata for a brand profile, including its name, status, deletion protection setting, and timestamps. To retrieve the attributes of the profile, use the ListBrandProfileAttributes operation. */
export const makeGetBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(getBrandProfileOperation()),
  );

/** Retrieves a single brand profile attribute. */
export const makeGetBrandProfileAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      getBrandProfileAttributeOperation(),
    ),
  );

/** Retrieves the current state of an asynchronous job, including its status and any resources that it created or updated. */
export const makeGetJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(getJobOperation()),
  );

/** Retrieves a notify code configuration. */
export const makeGetNotifyCodeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      getNotifyCodeConfigurationOperation(),
    ),
  );

/** Retrieves a paginated list of the agreement acceptances in your account. The response doesn't include the agreements. Use the nextToken parameter to retrieve additional results. You can filter by the agreementName and acceptanceStatus names. This call returns one page. Use listAgreementAcceptancesPages to read subsequent pages. */
export const makeListAgreementAcceptances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listAgreementAcceptancesOperation(),
    ),
  );

/** Retrieves a paginated list of agreements. The response doesn't include the agreementUrl of each agreement. To retrieve the document, use GetAgreement. Use the nextToken parameter to retrieve additional results. You can filter by the agreementName and agreementStatus names. This call returns one page. Use listAgreementsPages to read subsequent pages. */
export const makeListAgreements = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listAgreementsOperation()),
  );

/** Retrieves a paginated list of the attributes for a brand profile. This call returns one page. Use listBrandProfileAttributesPages to read subsequent pages. */
export const makeListBrandProfileAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listBrandProfileAttributesOperation(),
    ),
  );

/** Retrieves a paginated list of the brand profiles in your account. Use the nextToken parameter to retrieve additional results. This call returns one page. Use listBrandProfilesPages to read subsequent pages. */
export const makeListBrandProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listBrandProfilesOperation()),
  );

/** Retrieves a paginated list of the asynchronous jobs in your account. You can filter the results by status, brand profile, or operation type. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listJobsOperation()),
  );

/** Retrieves a paginated list of the notify code configurations in your account. This call returns one page. Use listNotifyCodeConfigurationsPages to read subsequent pages. */
export const makeListNotifyCodeConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listNotifyCodeConfigurationsOperation(),
    ),
  );

/** Retrieves a paginated list of the registrations that were created from a brand profile through the synchronization operations. This call returns one page. Use listRegistrationsFromBrandProfilePages to read subsequent pages. */
export const makeListRegistrationsFromBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      listRegistrationsFromBrandProfileOperation(),
    ),
  );

/** Retrieves the tags that are associated with a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(listTagsForResourceOperation()),
  );

/** Generates a one-time passcode and delivers it to a recipient over the requested channel. The passcode policy is captured from the referenced notify code configuration at the time of the request, so later updates to the configuration do not affect verifications that are already in progress. */
export const makeSendNotifyCodeVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      sendNotifyCodeVerificationOperation(),
    ),
  );

/** Adds or overwrites the tags on a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(tagResourceOperation()),
  );

/** Removes the specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(untagResourceOperation()),
  );

/** Withdraws an agreement acceptance, accepts again after a withdrawal, or accepts the latest version of the agreement. You can't update an agreement acceptance while its status is REVOKED. */
export const makeUpdateAgreementAcceptance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateAgreementAcceptanceOperation(),
    ),
  );

/** Updates the name or the deletion protection setting of a brand profile. To change the information that is stored in the profile, use the brand profile attribute operations. */
export const makeUpdateBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(updateBrandProfileOperation()),
  );

/** Updates the value, description, or category of an existing brand profile attribute. */
export const makeUpdateBrandProfileAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateBrandProfileAttributeOperation(),
    ),
  );

/** Imports or refreshes the attributes of an existing brand profile from an existing registration. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeUpdateBrandProfileFromRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateBrandProfileFromRegistrationOperation(),
    ),
  );

/** Updates the mutable fields of a notify code configuration. Only the fields that you supply are changed. For the template and language fields, supplying an empty value clears the currently stored value. */
export const makeUpdateNotifyCodeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateNotifyCodeConfigurationOperation(),
    ),
  );

/** Repushes the attributes of a brand profile into existing DRAFT registrations. This operation runs asynchronously. Use the GetJob operation to track its progress. */
export const makeUpdateRegistrationsFromBrandProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      updateRegistrationsFromBrandProfileOperation(),
    ),
  );

/** Validates a one-time passcode that a recipient submitted. Validation succeeds when the passcode matches, the validity period has not elapsed, and the maximum number of attempts has not been exceeded. */
export const makeValidateNotifyCodeVerification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(endUserMessagingService)(
      validateNotifyCodeVerificationOperation(),
    ),
  );

/** The makeEndUserMessagingClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEndUserMessagingClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(endUserMessagingService);
    const bindOperationPages = aws.bindOperationPages(endUserMessagingService);
    const listAgreementAcceptancesOperationDefinition =
      listAgreementAcceptancesOperation();
    const listAgreementsOperationDefinition = listAgreementsOperation();
    const listBrandProfileAttributesOperationDefinition =
      listBrandProfileAttributesOperation();
    const listBrandProfilesOperationDefinition = listBrandProfilesOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listNotifyCodeConfigurationsOperationDefinition =
      listNotifyCodeConfigurationsOperation();
    const listRegistrationsFromBrandProfileOperationDefinition =
      listRegistrationsFromBrandProfileOperation();
    return {
      /** Accepts an agreement for your account. An account has at most one agreement acceptance for each agreement, in any status. If you withdrew an acceptance, use UpdateAgreementAcceptance to accept again. If AWS revoked your acceptance, you can't create a new one. */
      createAgreementAcceptance: bindOperation(
        createAgreementAcceptanceOperation(),
      ),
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
      /** Deletes an agreement acceptance. A later CreateAgreementAcceptance returns a new ID. You can't delete an agreement acceptance while its status is REVOKED. To withdraw your acceptance but keep the record visible, use UpdateAgreementAcceptance with an acceptanceStatus of WITHDRAWN. Success means AWS accepted the request. */
      deleteAgreementAcceptance: bindOperation(
        deleteAgreementAcceptanceOperation(),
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
      /** Retrieves an agreement, including a presigned URL for its document. If the agreement name or version doesn't exist, the operation returns a ValidationException. The operation also returns agreements that aren't active, so that you can preview upcoming features. */
      getAgreement: bindOperation(getAgreementOperation()),
      /** Retrieves an agreement acceptance. */
      getAgreementAcceptance: bindOperation(getAgreementAcceptanceOperation()),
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
      /** Retrieves a paginated list of the agreement acceptances in your account. The response doesn't include the agreements. Use the nextToken parameter to retrieve additional results. You can filter by the agreementName and acceptanceStatus names. This call returns one page. Use listAgreementAcceptancesPages to read subsequent pages. */
      listAgreementAcceptances: bindOperation(
        listAgreementAcceptancesOperationDefinition,
      ),
      /** Retrieves a paginated list of agreements. The response doesn't include the agreementUrl of each agreement. To retrieve the document, use GetAgreement. Use the nextToken parameter to retrieve additional results. You can filter by the agreementName and agreementStatus names. This call returns one page. Use listAgreementsPages to read subsequent pages. */
      listAgreements: bindOperation(listAgreementsOperationDefinition),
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
      /** Withdraws an agreement acceptance, accepts again after a withdrawal, or accepts the latest version of the agreement. You can't update an agreement acceptance while its status is REVOKED. */
      updateAgreementAcceptance: bindOperation(
        updateAgreementAcceptanceOperation(),
      ),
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
      listAgreementAcceptancesPages: bindOperationPages(
        listAgreementAcceptancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAgreementsPages: bindOperationPages(
        listAgreementsOperationDefinition,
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
