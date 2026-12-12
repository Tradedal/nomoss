import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AcceptPageRequest as Schemas_AcceptPageRequest,
  AccessDeniedException as Schemas_AccessDeniedException,
  ActivateContactChannelRequest as Schemas_ActivateContactChannelRequest,
  ConflictException as Schemas_ConflictException,
  CreateContactChannelRequest as Schemas_CreateContactChannelRequest,
  CreateContactChannelResult as Schemas_CreateContactChannelResult,
  CreateContactRequest as Schemas_CreateContactRequest,
  CreateContactResult as Schemas_CreateContactResult,
  CreateRotationOverrideRequest as Schemas_CreateRotationOverrideRequest,
  CreateRotationOverrideResult as Schemas_CreateRotationOverrideResult,
  CreateRotationRequest as Schemas_CreateRotationRequest,
  CreateRotationResult as Schemas_CreateRotationResult,
  DataEncryptionException as Schemas_DataEncryptionException,
  DeactivateContactChannelRequest as Schemas_DeactivateContactChannelRequest,
  DeleteContactChannelRequest as Schemas_DeleteContactChannelRequest,
  DeleteContactRequest as Schemas_DeleteContactRequest,
  DeleteRotationOverrideRequest as Schemas_DeleteRotationOverrideRequest,
  DeleteRotationRequest as Schemas_DeleteRotationRequest,
  DescribeEngagementRequest as Schemas_DescribeEngagementRequest,
  DescribeEngagementResult as Schemas_DescribeEngagementResult,
  DescribePageRequest as Schemas_DescribePageRequest,
  DescribePageResult as Schemas_DescribePageResult,
  GetContactChannelRequest as Schemas_GetContactChannelRequest,
  GetContactChannelResult as Schemas_GetContactChannelResult,
  GetContactPolicyRequest as Schemas_GetContactPolicyRequest,
  GetContactPolicyResult as Schemas_GetContactPolicyResult,
  GetContactRequest as Schemas_GetContactRequest,
  GetContactResult as Schemas_GetContactResult,
  GetRotationOverrideRequest as Schemas_GetRotationOverrideRequest,
  GetRotationOverrideResult as Schemas_GetRotationOverrideResult,
  GetRotationRequest as Schemas_GetRotationRequest,
  GetRotationResult as Schemas_GetRotationResult,
  InternalServerException as Schemas_InternalServerException,
  ListContactChannelsRequest as Schemas_ListContactChannelsRequest,
  ListContactChannelsResult as Schemas_ListContactChannelsResult,
  ListContactsRequest as Schemas_ListContactsRequest,
  ListContactsResult as Schemas_ListContactsResult,
  ListEngagementsRequest as Schemas_ListEngagementsRequest,
  ListEngagementsResult as Schemas_ListEngagementsResult,
  ListPageReceiptsRequest as Schemas_ListPageReceiptsRequest,
  ListPageReceiptsResult as Schemas_ListPageReceiptsResult,
  ListPageResolutionsRequest as Schemas_ListPageResolutionsRequest,
  ListPageResolutionsResult as Schemas_ListPageResolutionsResult,
  ListPagesByContactRequest as Schemas_ListPagesByContactRequest,
  ListPagesByContactResult as Schemas_ListPagesByContactResult,
  ListPagesByEngagementRequest as Schemas_ListPagesByEngagementRequest,
  ListPagesByEngagementResult as Schemas_ListPagesByEngagementResult,
  ListPreviewRotationShiftsRequest as Schemas_ListPreviewRotationShiftsRequest,
  ListPreviewRotationShiftsResult as Schemas_ListPreviewRotationShiftsResult,
  ListRotationOverridesRequest as Schemas_ListRotationOverridesRequest,
  ListRotationOverridesResult as Schemas_ListRotationOverridesResult,
  ListRotationShiftsRequest as Schemas_ListRotationShiftsRequest,
  ListRotationShiftsResult as Schemas_ListRotationShiftsResult,
  ListRotationsRequest as Schemas_ListRotationsRequest,
  ListRotationsResult as Schemas_ListRotationsResult,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResult as Schemas_ListTagsForResourceResult,
  PutContactPolicyRequest as Schemas_PutContactPolicyRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SendActivationCodeRequest as Schemas_SendActivationCodeRequest,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartEngagementRequest as Schemas_StartEngagementRequest,
  StartEngagementResult as Schemas_StartEngagementResult,
  StopEngagementRequest as Schemas_StopEngagementRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateContactChannelRequest as Schemas_UpdateContactChannelRequest,
  UpdateContactRequest as Schemas_UpdateContactRequest,
  UpdateRotationRequest as Schemas_UpdateRotationRequest,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ssmContactsService: AwsServiceDefinition = {
  service: "com.amazonaws.ssmcontacts#SSMContacts",
  version: "2021-05-03",
  protocol: "awsJson1_1",
  signingName: "ssm-contacts",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-contacts.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-contacts.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-contacts.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-contacts.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-contacts.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-contacts.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-contacts-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-contacts-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-contacts-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-contacts-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-contacts-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-contacts-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-contacts.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-contacts.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-contacts.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-contacts.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-contacts.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-contacts.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ssm-contacts-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ssm-contacts-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ssm-contacts-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ssm-contacts-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ssm-contacts-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ssm-contacts-fips.{region}.api.amazonwebservices.eu",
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

const ssmContactsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const ssmContactsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ssmContactsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ssmContactsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const ssmContactsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const ssmContactsErrorDataEncryptionException = {
  name: "DataEncryptionException",
  retryable: null,
  schema: Schemas_DataEncryptionException,
};

const ssmContactsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ssmContactsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const acceptPageOperation = () =>
  ({
    name: "AcceptPage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.AcceptPage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_AcceptPageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_AcceptPageRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const activateContactChannelOperation = () =>
  ({
    name: "ActivateContactChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ActivateContactChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ActivateContactChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ActivateContactChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const createContactOperation = () =>
  ({
    name: "CreateContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.CreateContact",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContactRequest,
    output: Schemas_CreateContactResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorServiceQuotaExceededException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const createContactChannelOperation = () =>
  ({
    name: "CreateContactChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.CreateContactChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_CreateContactChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateContactChannelRequest,
    output: Schemas_CreateContactChannelResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const createRotationOperation = () =>
  ({
    name: "CreateRotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.CreateRotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRotationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRotationRequest,
    output: Schemas_CreateRotationResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorServiceQuotaExceededException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const createRotationOverrideOperation = () =>
  ({
    name: "CreateRotationOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.CreateRotationOverride",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRotationOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRotationOverrideRequest,
    output: Schemas_CreateRotationOverrideResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorServiceQuotaExceededException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const deactivateContactChannelOperation = () =>
  ({
    name: "DeactivateContactChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DeactivateContactChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeactivateContactChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeactivateContactChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const deleteContactOperation = () =>
  ({
    name: "DeleteContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DeleteContact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContactRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const deleteContactChannelOperation = () =>
  ({
    name: "DeleteContactChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DeleteContactChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteContactChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteContactChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const deleteRotationOperation = () =>
  ({
    name: "DeleteRotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DeleteRotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRotationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRotationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const deleteRotationOverrideOperation = () =>
  ({
    name: "DeleteRotationOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DeleteRotationOverride",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRotationOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRotationOverrideRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const describeEngagementOperation = () =>
  ({
    name: "DescribeEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DescribeEngagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeEngagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeEngagementRequest,
    output: Schemas_DescribeEngagementResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const describePageOperation = () =>
  ({
    name: "DescribePage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.DescribePage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribePageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribePageRequest,
    output: Schemas_DescribePageResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const getContactOperation = () =>
  ({
    name: "GetContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.GetContact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContactRequest,
    output: Schemas_GetContactResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const getContactChannelOperation = () =>
  ({
    name: "GetContactChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.GetContactChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContactChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContactChannelRequest,
    output: Schemas_GetContactChannelResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const getContactPolicyOperation = () =>
  ({
    name: "GetContactPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.GetContactPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetContactPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetContactPolicyRequest,
    output: Schemas_GetContactPolicyResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const getRotationOperation = () =>
  ({
    name: "GetRotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.GetRotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRotationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRotationRequest,
    output: Schemas_GetRotationResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const getRotationOverrideOperation = () =>
  ({
    name: "GetRotationOverride",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.GetRotationOverride",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRotationOverrideRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRotationOverrideRequest,
    output: Schemas_GetRotationOverrideResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listContactChannelsOperation = () =>
  ({
    name: "ListContactChannels",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListContactChannels",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContactChannelsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListContactChannelsRequest,
    output: Schemas_ListContactChannelsResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listContactsOperation = () =>
  ({
    name: "ListContacts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListContacts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListContactsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListContactsRequest,
    output: Schemas_ListContactsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listEngagementsOperation = () =>
  ({
    name: "ListEngagements",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListEngagements",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListEngagementsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListEngagementsRequest,
    output: Schemas_ListEngagementsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listPageReceiptsOperation = () =>
  ({
    name: "ListPageReceipts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListPageReceipts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPageReceiptsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPageReceiptsRequest,
    output: Schemas_ListPageReceiptsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listPageResolutionsOperation = () =>
  ({
    name: "ListPageResolutions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListPageResolutions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPageResolutionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPageResolutionsRequest,
    output: Schemas_ListPageResolutionsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listPagesByContactOperation = () =>
  ({
    name: "ListPagesByContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListPagesByContact",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPagesByContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPagesByContactRequest,
    output: Schemas_ListPagesByContactResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listPagesByEngagementOperation = () =>
  ({
    name: "ListPagesByEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListPagesByEngagement",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPagesByEngagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPagesByEngagementRequest,
    output: Schemas_ListPagesByEngagementResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listPreviewRotationShiftsOperation = () =>
  ({
    name: "ListPreviewRotationShifts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListPreviewRotationShifts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPreviewRotationShiftsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPreviewRotationShiftsRequest,
    output: Schemas_ListPreviewRotationShiftsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listRotationOverridesOperation = () =>
  ({
    name: "ListRotationOverrides",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListRotationOverrides",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRotationOverridesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRotationOverridesRequest,
    output: Schemas_ListRotationOverridesResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listRotationShiftsOperation = () =>
  ({
    name: "ListRotationShifts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListRotationShifts",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRotationShiftsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRotationShiftsRequest,
    output: Schemas_ListRotationShiftsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listRotationsOperation = () =>
  ({
    name: "ListRotations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListRotations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRotationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListRotationsRequest,
    output: Schemas_ListRotationsResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResult,
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const putContactPolicyOperation = () =>
  ({
    name: "PutContactPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.PutContactPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutContactPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutContactPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const sendActivationCodeOperation = () =>
  ({
    name: "SendActivationCode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.SendActivationCode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SendActivationCodeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SendActivationCodeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorServiceQuotaExceededException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const startEngagementOperation = () =>
  ({
    name: "StartEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.StartEngagement",
      "content-type": "application/x-amz-json-1.1",
    },
    idempotencyTokens: ["IdempotencyToken"],
    requestFields: {
      payload: Schemas_StartEngagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StartEngagementRequest,
    output: Schemas_StartEngagementResult,
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const stopEngagementOperation = () =>
  ({
    name: "StopEngagement",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.StopEngagement",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_StopEngagementRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_StopEngagementRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorServiceQuotaExceededException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const updateContactOperation = () =>
  ({
    name: "UpdateContact",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.UpdateContact",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateContactRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateContactRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorServiceQuotaExceededException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const updateContactChannelOperation = () =>
  ({
    name: "UpdateContactChannel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.UpdateContactChannel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateContactChannelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateContactChannelRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorDataEncryptionException,
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

const updateRotationOperation = () =>
  ({
    name: "UpdateRotation",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SSMContacts.UpdateRotation",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateRotationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateRotationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ssmContactsErrorValidationException,
      ssmContactsErrorAccessDeniedException,
      ssmContactsErrorResourceNotFoundException,
      ssmContactsErrorConflictException,
      ssmContactsErrorThrottlingException,
      ssmContactsErrorInternalServerException,
    ],
  }) as const;

/** Used to acknowledge an engagement to a contact channel during an incident. Success means AWS accepted the request. */
export const makeAcceptPage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(acceptPageOperation()),
  );

/** Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated. Success means AWS accepted the request. */
export const makeActivateContactChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(activateContactChannelOperation()),
  );

/** Contacts are either the contacts that Incident Manager engages during an incident or the escalation plans that Incident Manager uses to engage contacts in phases during an incident. */
export const makeCreateContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(createContactOperation()),
  );

/** A contact channel is the method that Incident Manager uses to engage your contact. */
export const makeCreateContactChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(createContactChannelOperation()),
  );

/** Creates a rotation in an on-call schedule. */
export const makeCreateRotation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(createRotationOperation()),
  );

/** Creates an override for a rotation in an on-call schedule. */
export const makeCreateRotationOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(createRotationOverrideOperation()),
  );

/** To no longer receive Incident Manager engagements to a contact channel, you can deactivate the channel. Success means AWS accepted the request. */
export const makeDeactivateContactChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(deactivateContactChannelOperation()),
  );

/** To remove a contact from Incident Manager, you can delete the contact. However, deleting a contact does not remove it from escalation plans and related response plans. Deleting an escalation plan also does not remove it from all related response plans. To modify an escalation plan, we recommend using the UpdateContact action to specify a different existing contact. Success means AWS accepted the request. */
export const makeDeleteContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(deleteContactOperation()),
  );

/** To stop receiving engagements on a contact channel, you can delete the channel from a contact. Deleting the contact channel does not remove it from the contact's engagement plan, but the stage that includes the channel will be ignored. If you delete the only contact channel for a contact, you'll no longer be able to engage that contact during an incident. Success means AWS accepted the request. */
export const makeDeleteContactChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(deleteContactChannelOperation()),
  );

/** Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule, this operation deletes it from all of them. Success means AWS accepted the request. */
export const makeDeleteRotation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(deleteRotationOperation()),
  );

/** Deletes an existing override for an on-call rotation. Success means AWS accepted the request. */
export const makeDeleteRotationOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(deleteRotationOverrideOperation()),
  );

/** Incident Manager uses engagements to engage contacts and escalation plans during an incident. Use this command to describe the engagement that occurred during an incident. */
export const makeDescribeEngagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(describeEngagementOperation()),
  );

/** Lists details of the engagement to a contact channel. */
export const makeDescribePage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(describePageOperation()),
  );

/** Retrieves information about the specified contact or escalation plan. */
export const makeGetContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(getContactOperation()),
  );

/** List details about a specific contact channel. */
export const makeGetContactChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(getContactChannelOperation()),
  );

/** Retrieves the resource policies attached to the specified contact or escalation plan. */
export const makeGetContactPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(getContactPolicyOperation()),
  );

/** Retrieves information about an on-call rotation. */
export const makeGetRotation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(getRotationOperation()),
  );

/** Retrieves information about an override to an on-call rotation. */
export const makeGetRotationOverride = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(getRotationOverrideOperation()),
  );

/** Lists all contact channels for the specified contact. This call returns one page. Use listContactChannelsPages to read subsequent pages. */
export const makeListContactChannels = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listContactChannelsOperation()),
  );

/** Lists all contacts and escalation plans in Incident Manager. This call returns one page. Use listContactsPages to read subsequent pages. */
export const makeListContacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listContactsOperation()),
  );

/** Lists all engagements that have happened in an incident. This call returns one page. Use listEngagementsPages to read subsequent pages. */
export const makeListEngagements = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listEngagementsOperation()),
  );

/** Lists all of the engagements to contact channels that have been acknowledged. This call returns one page. Use listPageReceiptsPages to read subsequent pages. */
export const makeListPageReceipts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listPageReceiptsOperation()),
  );

/** Returns the resolution path of an engagement. For example, the escalation plan engaged in an incident might target an on-call schedule that includes several contacts in a rotation, but just one contact on-call when the incident starts. The resolution path indicates the hierarchy of escalation plan > on-call schedule > contact. This call returns one page. Use listPageResolutionsPages to read subsequent pages. */
export const makeListPageResolutions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listPageResolutionsOperation()),
  );

/** Lists the engagements to a contact's contact channels. This call returns one page. Use listPagesByContactPages to read subsequent pages. */
export const makeListPagesByContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listPagesByContactOperation()),
  );

/** Lists the engagements to contact channels that occurred by engaging a contact. This call returns one page. Use listPagesByEngagementPages to read subsequent pages. */
export const makeListPagesByEngagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listPagesByEngagementOperation()),
  );

/** Returns a list of shifts based on rotation configuration parameters. This call returns one page. Use listPreviewRotationShiftsPages to read subsequent pages. */
export const makeListPreviewRotationShifts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listPreviewRotationShiftsOperation()),
  );

/** Retrieves a list of overrides currently specified for an on-call rotation. This call returns one page. Use listRotationOverridesPages to read subsequent pages. */
export const makeListRotationOverrides = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listRotationOverridesOperation()),
  );

/** Returns a list of shifts generated by an existing rotation in the system. This call returns one page. Use listRotationShiftsPages to read subsequent pages. */
export const makeListRotationShifts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listRotationShiftsOperation()),
  );

/** Retrieves a list of on-call rotations. This call returns one page. Use listRotationsPages to read subsequent pages. */
export const makeListRotations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listRotationsOperation()),
  );

/** Lists the tags of a contact, escalation plan, rotation, or on-call schedule. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(listTagsForResourceOperation()),
  );

/** Adds a resource policy to the specified contact or escalation plan. The resource policy is used to share the contact or escalation plan using Resource Access Manager (RAM). For more information about cross-account sharing, see Setting up cross-account functionality. Success means AWS accepted the request. */
export const makePutContactPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(putContactPolicyOperation()),
  );

/** Sends an activation code to a contact channel. The contact can use this code to activate the contact channel in the console or with the ActivateChannel operation. Incident Manager can't engage a contact channel until it has been activated. Success means AWS accepted the request. */
export const makeSendActivationCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(sendActivationCodeOperation()),
  );

/** Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident. */
export const makeStartEngagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(startEngagementOperation()),
  );

/** Stops an engagement before it finishes the final stage of the escalation plan or engagement plan. Further contacts aren't engaged. Success means AWS accepted the request. */
export const makeStopEngagement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(stopEngagementOperation()),
  );

/** Tags a contact or escalation plan. You can tag only contacts and escalation plans in the first region of your replication set. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(tagResourceOperation()),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(untagResourceOperation()),
  );

/** Updates the contact or escalation plan specified. Success means AWS accepted the request. */
export const makeUpdateContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(updateContactOperation()),
  );

/** Updates a contact's contact channel. Success means AWS accepted the request. */
export const makeUpdateContactChannel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(updateContactChannelOperation()),
  );

/** Updates the information specified for an on-call rotation. Success means AWS accepted the request. */
export const makeUpdateRotation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ssmContactsService)(updateRotationOperation()),
  );

/** The makeSSMContactsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSSMContactsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ssmContactsService);
    const bindOperationPages = aws.bindOperationPages(ssmContactsService);
    const listContactChannelsOperationDefinition =
      listContactChannelsOperation();
    const listContactsOperationDefinition = listContactsOperation();
    const listEngagementsOperationDefinition = listEngagementsOperation();
    const listPageReceiptsOperationDefinition = listPageReceiptsOperation();
    const listPageResolutionsOperationDefinition =
      listPageResolutionsOperation();
    const listPagesByContactOperationDefinition = listPagesByContactOperation();
    const listPagesByEngagementOperationDefinition =
      listPagesByEngagementOperation();
    const listPreviewRotationShiftsOperationDefinition =
      listPreviewRotationShiftsOperation();
    const listRotationOverridesOperationDefinition =
      listRotationOverridesOperation();
    const listRotationShiftsOperationDefinition = listRotationShiftsOperation();
    const listRotationsOperationDefinition = listRotationsOperation();
    return {
      /** Used to acknowledge an engagement to a contact channel during an incident. Success means AWS accepted the request. */
      acceptPage: bindOperation(acceptPageOperation()),
      /** Activates a contact's contact channel. Incident Manager can't engage a contact until the contact channel has been activated. Success means AWS accepted the request. */
      activateContactChannel: bindOperation(activateContactChannelOperation()),
      /** Contacts are either the contacts that Incident Manager engages during an incident or the escalation plans that Incident Manager uses to engage contacts in phases during an incident. */
      createContact: bindOperation(createContactOperation()),
      /** A contact channel is the method that Incident Manager uses to engage your contact. */
      createContactChannel: bindOperation(createContactChannelOperation()),
      /** Creates a rotation in an on-call schedule. */
      createRotation: bindOperation(createRotationOperation()),
      /** Creates an override for a rotation in an on-call schedule. */
      createRotationOverride: bindOperation(createRotationOverrideOperation()),
      /** To no longer receive Incident Manager engagements to a contact channel, you can deactivate the channel. Success means AWS accepted the request. */
      deactivateContactChannel: bindOperation(
        deactivateContactChannelOperation(),
      ),
      /** To remove a contact from Incident Manager, you can delete the contact. However, deleting a contact does not remove it from escalation plans and related response plans. Deleting an escalation plan also does not remove it from all related response plans. To modify an escalation plan, we recommend using the UpdateContact action to specify a different existing contact. Success means AWS accepted the request. */
      deleteContact: bindOperation(deleteContactOperation()),
      /** To stop receiving engagements on a contact channel, you can delete the channel from a contact. Deleting the contact channel does not remove it from the contact's engagement plan, but the stage that includes the channel will be ignored. If you delete the only contact channel for a contact, you'll no longer be able to engage that contact during an incident. Success means AWS accepted the request. */
      deleteContactChannel: bindOperation(deleteContactChannelOperation()),
      /** Deletes a rotation from the system. If a rotation belongs to more than one on-call schedule, this operation deletes it from all of them. Success means AWS accepted the request. */
      deleteRotation: bindOperation(deleteRotationOperation()),
      /** Deletes an existing override for an on-call rotation. Success means AWS accepted the request. */
      deleteRotationOverride: bindOperation(deleteRotationOverrideOperation()),
      /** Incident Manager uses engagements to engage contacts and escalation plans during an incident. Use this command to describe the engagement that occurred during an incident. */
      describeEngagement: bindOperation(describeEngagementOperation()),
      /** Lists details of the engagement to a contact channel. */
      describePage: bindOperation(describePageOperation()),
      /** Retrieves information about the specified contact or escalation plan. */
      getContact: bindOperation(getContactOperation()),
      /** List details about a specific contact channel. */
      getContactChannel: bindOperation(getContactChannelOperation()),
      /** Retrieves the resource policies attached to the specified contact or escalation plan. */
      getContactPolicy: bindOperation(getContactPolicyOperation()),
      /** Retrieves information about an on-call rotation. */
      getRotation: bindOperation(getRotationOperation()),
      /** Retrieves information about an override to an on-call rotation. */
      getRotationOverride: bindOperation(getRotationOverrideOperation()),
      /** Lists all contact channels for the specified contact. This call returns one page. Use listContactChannelsPages to read subsequent pages. */
      listContactChannels: bindOperation(
        listContactChannelsOperationDefinition,
      ),
      /** Lists all contacts and escalation plans in Incident Manager. This call returns one page. Use listContactsPages to read subsequent pages. */
      listContacts: bindOperation(listContactsOperationDefinition),
      /** Lists all engagements that have happened in an incident. This call returns one page. Use listEngagementsPages to read subsequent pages. */
      listEngagements: bindOperation(listEngagementsOperationDefinition),
      /** Lists all of the engagements to contact channels that have been acknowledged. This call returns one page. Use listPageReceiptsPages to read subsequent pages. */
      listPageReceipts: bindOperation(listPageReceiptsOperationDefinition),
      /** Returns the resolution path of an engagement. For example, the escalation plan engaged in an incident might target an on-call schedule that includes several contacts in a rotation, but just one contact on-call when the incident starts. The resolution path indicates the hierarchy of escalation plan > on-call schedule > contact. This call returns one page. Use listPageResolutionsPages to read subsequent pages. */
      listPageResolutions: bindOperation(
        listPageResolutionsOperationDefinition,
      ),
      /** Lists the engagements to a contact's contact channels. This call returns one page. Use listPagesByContactPages to read subsequent pages. */
      listPagesByContact: bindOperation(listPagesByContactOperationDefinition),
      /** Lists the engagements to contact channels that occurred by engaging a contact. This call returns one page. Use listPagesByEngagementPages to read subsequent pages. */
      listPagesByEngagement: bindOperation(
        listPagesByEngagementOperationDefinition,
      ),
      /** Returns a list of shifts based on rotation configuration parameters. This call returns one page. Use listPreviewRotationShiftsPages to read subsequent pages. */
      listPreviewRotationShifts: bindOperation(
        listPreviewRotationShiftsOperationDefinition,
      ),
      /** Retrieves a list of overrides currently specified for an on-call rotation. This call returns one page. Use listRotationOverridesPages to read subsequent pages. */
      listRotationOverrides: bindOperation(
        listRotationOverridesOperationDefinition,
      ),
      /** Returns a list of shifts generated by an existing rotation in the system. This call returns one page. Use listRotationShiftsPages to read subsequent pages. */
      listRotationShifts: bindOperation(listRotationShiftsOperationDefinition),
      /** Retrieves a list of on-call rotations. This call returns one page. Use listRotationsPages to read subsequent pages. */
      listRotations: bindOperation(listRotationsOperationDefinition),
      /** Lists the tags of a contact, escalation plan, rotation, or on-call schedule. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Adds a resource policy to the specified contact or escalation plan. The resource policy is used to share the contact or escalation plan using Resource Access Manager (RAM). For more information about cross-account sharing, see Setting up cross-account functionality. Success means AWS accepted the request. */
      putContactPolicy: bindOperation(putContactPolicyOperation()),
      /** Sends an activation code to a contact channel. The contact can use this code to activate the contact channel in the console or with the ActivateChannel operation. Incident Manager can't engage a contact channel until it has been activated. Success means AWS accepted the request. */
      sendActivationCode: bindOperation(sendActivationCodeOperation()),
      /** Starts an engagement to a contact or escalation plan. The engagement engages each contact specified in the incident. */
      startEngagement: bindOperation(startEngagementOperation()),
      /** Stops an engagement before it finishes the final stage of the escalation plan or engagement plan. Further contacts aren't engaged. Success means AWS accepted the request. */
      stopEngagement: bindOperation(stopEngagementOperation()),
      /** Tags a contact or escalation plan. You can tag only contacts and escalation plans in the first region of your replication set. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the contact or escalation plan specified. Success means AWS accepted the request. */
      updateContact: bindOperation(updateContactOperation()),
      /** Updates a contact's contact channel. Success means AWS accepted the request. */
      updateContactChannel: bindOperation(updateContactChannelOperation()),
      /** Updates the information specified for an on-call rotation. Success means AWS accepted the request. */
      updateRotation: bindOperation(updateRotationOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContactChannelsPages: bindOperationPages(
        listContactChannelsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listContactsPages: bindOperationPages(listContactsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEngagementsPages: bindOperationPages(
        listEngagementsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPageReceiptsPages: bindOperationPages(
        listPageReceiptsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPageResolutionsPages: bindOperationPages(
        listPageResolutionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPagesByContactPages: bindOperationPages(
        listPagesByContactOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPagesByEngagementPages: bindOperationPages(
        listPagesByEngagementOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPreviewRotationShiftsPages: bindOperationPages(
        listPreviewRotationShiftsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRotationOverridesPages: bindOperationPages(
        listRotationOverridesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRotationShiftsPages: bindOperationPages(
        listRotationShiftsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRotationsPages: bindOperationPages(listRotationsOperationDefinition),
    };
  },
);
