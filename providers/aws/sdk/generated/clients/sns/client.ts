import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import * as FxEffect from "effect/Effect";
import * as FxSchema from "effect/Schema";
import * as Schemas from "./schemas.js";

export const snsService: AwsServiceDefinition = {
  service: "com.amazonaws.sns#AmazonSimpleNotificationService",
  version: "2010-03-31",
  protocol: "awsQuery",
  signingName: "sns",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sns.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://sns-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://sns.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sns.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://sns-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://sns-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://sns-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://sns-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://sns-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://sns-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://sns.amazonaws.com/doc/2010-03-31/",
};

const snsErrorAuthorizationErrorException = {
  name: "AuthorizationErrorException",
  code: "AuthorizationError",
  retryable: null,
  schema: Schemas.AuthorizationErrorException,
};

const snsErrorInternalErrorException = {
  name: "InternalErrorException",
  code: "InternalError",
  retryable: null,
  schema: Schemas.InternalErrorException,
};

const snsErrorInvalidParameterException = {
  name: "InvalidParameterException",
  code: "InvalidParameter",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const snsErrorNotFoundException = {
  name: "NotFoundException",
  code: "NotFound",
  retryable: null,
  schema: Schemas.NotFoundException,
};

const snsErrorThrottledException = {
  name: "ThrottledException",
  code: "Throttled",
  retryable: null,
  schema: Schemas.ThrottledException,
};

const snsErrorFilterPolicyLimitExceededException = {
  name: "FilterPolicyLimitExceededException",
  code: "FilterPolicyLimitExceeded",
  retryable: null,
  schema: Schemas.FilterPolicyLimitExceededException,
};

const snsErrorReplayLimitExceededException = {
  name: "ReplayLimitExceededException",
  code: "ReplayLimitExceeded",
  retryable: null,
  schema: Schemas.ReplayLimitExceededException,
};

const snsErrorSubscriptionLimitExceededException = {
  name: "SubscriptionLimitExceededException",
  code: "SubscriptionLimitExceeded",
  retryable: null,
  schema: Schemas.SubscriptionLimitExceededException,
};

const snsErrorOptedOutException = {
  name: "OptedOutException",
  code: "OptedOut",
  retryable: null,
  schema: Schemas.OptedOutException,
};

const snsErrorUserErrorException = {
  name: "UserErrorException",
  code: "UserError",
  retryable: null,
  schema: Schemas.UserErrorException,
};

const snsErrorConcurrentAccessException = {
  name: "ConcurrentAccessException",
  code: "ConcurrentAccess",
  retryable: null,
  schema: Schemas.ConcurrentAccessException,
};

const snsErrorInvalidSecurityException = {
  name: "InvalidSecurityException",
  code: "InvalidSecurity",
  retryable: null,
  schema: Schemas.InvalidSecurityException,
};

const snsErrorStaleTagException = {
  name: "StaleTagException",
  code: "StaleTag",
  retryable: null,
  schema: Schemas.StaleTagException,
};

const snsErrorTagLimitExceededException = {
  name: "TagLimitExceededException",
  code: "TagLimitExceeded",
  retryable: null,
  schema: Schemas.TagLimitExceededException,
};

const snsErrorTagPolicyException = {
  name: "TagPolicyException",
  code: "TagPolicy",
  retryable: null,
  schema: Schemas.TagPolicyException,
};

const snsErrorTopicLimitExceededException = {
  name: "TopicLimitExceededException",
  code: "TopicLimitExceeded",
  retryable: null,
  schema: Schemas.TopicLimitExceededException,
};

const snsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFound",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const snsErrorInvalidStateException = {
  name: "InvalidStateException",
  code: "InvalidState",
  retryable: null,
  schema: Schemas.InvalidStateException,
};

const snsErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas.ValidationException,
};

const snsErrorEndpointDisabledException = {
  name: "EndpointDisabledException",
  code: "EndpointDisabled",
  retryable: null,
  schema: Schemas.EndpointDisabledException,
};

const snsErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  code: "ParameterValueInvalid",
  retryable: null,
  schema: Schemas.InvalidParameterValueException,
};

const snsErrorKMSAccessDeniedException = {
  name: "KMSAccessDeniedException",
  code: "KMSAccessDenied",
  retryable: null,
  schema: Schemas.KMSAccessDeniedException,
};

const snsErrorKMSDisabledException = {
  name: "KMSDisabledException",
  code: "KMSDisabled",
  retryable: null,
  schema: Schemas.KMSDisabledException,
};

const snsErrorKMSInvalidStateException = {
  name: "KMSInvalidStateException",
  code: "KMSInvalidState",
  retryable: null,
  schema: Schemas.KMSInvalidStateException,
};

const snsErrorKMSNotFoundException = {
  name: "KMSNotFoundException",
  code: "KMSNotFound",
  retryable: null,
  schema: Schemas.KMSNotFoundException,
};

const snsErrorKMSOptInRequired = {
  name: "KMSOptInRequired",
  code: "KMSOptInRequired",
  retryable: null,
  schema: Schemas.KMSOptInRequired,
};

const snsErrorKMSThrottlingException = {
  name: "KMSThrottlingException",
  code: "KMSThrottling",
  retryable: null,
  schema: Schemas.KMSThrottlingException,
};

const snsErrorPlatformApplicationDisabledException = {
  name: "PlatformApplicationDisabledException",
  code: "PlatformApplicationDisabled",
  retryable: null,
  schema: Schemas.PlatformApplicationDisabledException,
};

const snsErrorBatchEntryIdsNotDistinctException = {
  name: "BatchEntryIdsNotDistinctException",
  code: "BatchEntryIdsNotDistinct",
  retryable: null,
  schema: Schemas.BatchEntryIdsNotDistinctException,
};

const snsErrorBatchRequestTooLongException = {
  name: "BatchRequestTooLongException",
  code: "BatchRequestTooLong",
  retryable: null,
  schema: Schemas.BatchRequestTooLongException,
};

const snsErrorEmptyBatchRequestException = {
  name: "EmptyBatchRequestException",
  code: "EmptyBatchRequest",
  retryable: null,
  schema: Schemas.EmptyBatchRequestException,
};

const snsErrorInvalidBatchEntryIdException = {
  name: "InvalidBatchEntryIdException",
  code: "InvalidBatchEntryId",
  retryable: null,
  schema: Schemas.InvalidBatchEntryIdException,
};

const snsErrorTooManyEntriesInBatchRequestException = {
  name: "TooManyEntriesInBatchRequestException",
  code: "TooManyEntriesInBatchRequest",
  retryable: null,
  schema: Schemas.TooManyEntriesInBatchRequestException,
};

const snsErrorVerificationException = {
  name: "VerificationException",
  retryable: null,
  schema: Schemas.VerificationException,
};

const addPermissionOperation = () =>
  queryOperation({
    name: "AddPermission",
    input: Schemas.AddPermissionInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const checkIfPhoneNumberIsOptedOutOperation = () =>
  queryOperation({
    name: "CheckIfPhoneNumberIsOptedOut",
    input: Schemas.CheckIfPhoneNumberIsOptedOutInput,
    output: Schemas.CheckIfPhoneNumberIsOptedOutResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorThrottledException,
    ],
  } as const);

const confirmSubscriptionOperation = () =>
  queryOperation({
    name: "ConfirmSubscription",
    input: Schemas.ConfirmSubscriptionInput,
    output: Schemas.ConfirmSubscriptionResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorFilterPolicyLimitExceededException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
      snsErrorReplayLimitExceededException,
      snsErrorSubscriptionLimitExceededException,
    ],
  } as const);

const createPlatformApplicationOperation = () =>
  queryOperation({
    name: "CreatePlatformApplication",
    input: Schemas.CreatePlatformApplicationInput,
    output: Schemas.CreatePlatformApplicationResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
    ],
  } as const);

const createPlatformEndpointOperation = () =>
  queryOperation({
    name: "CreatePlatformEndpoint",
    input: Schemas.CreatePlatformEndpointInput,
    output: Schemas.CreateEndpointResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const createSMSSandboxPhoneNumberOperation = () =>
  queryOperation({
    name: "CreateSMSSandboxPhoneNumber",
    input: Schemas.CreateSMSSandboxPhoneNumberInput,
    output: Schemas.CreateSMSSandboxPhoneNumberResult,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorOptedOutException,
      snsErrorThrottledException,
      snsErrorUserErrorException,
    ],
  } as const);

const createTopicOperation = () =>
  queryOperation({
    name: "CreateTopic",
    input: Schemas.CreateTopicInput,
    output: Schemas.CreateTopicResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorConcurrentAccessException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorStaleTagException,
      snsErrorTagLimitExceededException,
      snsErrorTagPolicyException,
      snsErrorTopicLimitExceededException,
    ],
  } as const);

const deleteEndpointOperation = () =>
  queryOperation({
    name: "DeleteEndpoint",
    input: Schemas.DeleteEndpointInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
    ],
  } as const);

const deletePlatformApplicationOperation = () =>
  queryOperation({
    name: "DeletePlatformApplication",
    input: Schemas.DeletePlatformApplicationInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
    ],
  } as const);

const deleteSMSSandboxPhoneNumberOperation = () =>
  queryOperation({
    name: "DeleteSMSSandboxPhoneNumber",
    input: Schemas.DeleteSMSSandboxPhoneNumberInput,
    output: Schemas.DeleteSMSSandboxPhoneNumberResult,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorResourceNotFoundException,
      snsErrorThrottledException,
      snsErrorUserErrorException,
    ],
  } as const);

const deleteTopicOperation = () =>
  queryOperation({
    name: "DeleteTopic",
    input: Schemas.DeleteTopicInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorConcurrentAccessException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidStateException,
      snsErrorNotFoundException,
      snsErrorStaleTagException,
      snsErrorTagPolicyException,
    ],
  } as const);

const getDataProtectionPolicyOperation = () =>
  queryOperation({
    name: "GetDataProtectionPolicy",
    input: Schemas.GetDataProtectionPolicyInput,
    output: Schemas.GetDataProtectionPolicyResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorNotFoundException,
    ],
  } as const);

const getEndpointAttributesOperation = () =>
  queryOperation({
    name: "GetEndpointAttributes",
    input: Schemas.GetEndpointAttributesInput,
    output: Schemas.GetEndpointAttributesResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const getPlatformApplicationAttributesOperation = () =>
  queryOperation({
    name: "GetPlatformApplicationAttributes",
    input: Schemas.GetPlatformApplicationAttributesInput,
    output: Schemas.GetPlatformApplicationAttributesResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const getSMSAttributesOperation = () =>
  queryOperation({
    name: "GetSMSAttributes",
    input: Schemas.GetSMSAttributesInput,
    output: Schemas.GetSMSAttributesResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorThrottledException,
    ],
  } as const);

const getSMSSandboxAccountStatusOperation = () =>
  queryOperation({
    name: "GetSMSSandboxAccountStatus",
    input: Schemas.GetSMSSandboxAccountStatusInput,
    output: Schemas.GetSMSSandboxAccountStatusResult,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorThrottledException,
    ],
  } as const);

const getSubscriptionAttributesOperation = () =>
  queryOperation({
    name: "GetSubscriptionAttributes",
    input: Schemas.GetSubscriptionAttributesInput,
    output: Schemas.GetSubscriptionAttributesResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const getTopicAttributesOperation = () =>
  queryOperation({
    name: "GetTopicAttributes",
    input: Schemas.GetTopicAttributesInput,
    output: Schemas.GetTopicAttributesResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorNotFoundException,
    ],
  } as const);

const listEndpointsByPlatformApplicationOperation = () =>
  queryOperation({
    name: "ListEndpointsByPlatformApplication",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListEndpointsByPlatformApplicationInput,
    output: Schemas.ListEndpointsByPlatformApplicationResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const listOriginationNumbersOperation = () =>
  queryOperation({
    name: "ListOriginationNumbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListOriginationNumbersRequest,
    output: Schemas.ListOriginationNumbersResult,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorThrottledException,
      snsErrorValidationException,
    ],
  } as const);

const listPhoneNumbersOptedOutOperation = () =>
  queryOperation({
    name: "ListPhoneNumbersOptedOut",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    input: Schemas.ListPhoneNumbersOptedOutInput,
    output: Schemas.ListPhoneNumbersOptedOutResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorThrottledException,
    ],
  } as const);

const listPlatformApplicationsOperation = () =>
  queryOperation({
    name: "ListPlatformApplications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListPlatformApplicationsInput,
    output: Schemas.ListPlatformApplicationsResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
    ],
  } as const);

const listSMSSandboxPhoneNumbersOperation = () =>
  queryOperation({
    name: "ListSMSSandboxPhoneNumbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSMSSandboxPhoneNumbersInput,
    output: Schemas.ListSMSSandboxPhoneNumbersResult,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorResourceNotFoundException,
      snsErrorThrottledException,
    ],
  } as const);

const listSubscriptionsOperation = () =>
  queryOperation({
    name: "ListSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSubscriptionsInput,
    output: Schemas.ListSubscriptionsResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
    ],
  } as const);

const listSubscriptionsByTopicOperation = () =>
  queryOperation({
    name: "ListSubscriptionsByTopic",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSubscriptionsByTopicInput,
    output: Schemas.ListSubscriptionsByTopicResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorConcurrentAccessException,
      snsErrorInvalidParameterException,
      snsErrorResourceNotFoundException,
      snsErrorTagPolicyException,
    ],
  } as const);

const listTopicsOperation = () =>
  queryOperation({
    name: "ListTopics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListTopicsInput,
    output: Schemas.ListTopicsResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
    ],
  } as const);

const optInPhoneNumberOperation = () =>
  queryOperation({
    name: "OptInPhoneNumber",
    input: Schemas.OptInPhoneNumberInput,
    output: Schemas.OptInPhoneNumberResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorThrottledException,
    ],
  } as const);

const publishOperation = () =>
  queryOperation({
    name: "Publish",
    input: Schemas.PublishInput,
    output: Schemas.PublishResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorEndpointDisabledException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidParameterValueException,
      snsErrorInvalidSecurityException,
      snsErrorKMSAccessDeniedException,
      snsErrorKMSDisabledException,
      snsErrorKMSInvalidStateException,
      snsErrorKMSNotFoundException,
      snsErrorKMSOptInRequired,
      snsErrorKMSThrottlingException,
      snsErrorNotFoundException,
      snsErrorPlatformApplicationDisabledException,
      snsErrorValidationException,
    ],
  } as const);

const publishBatchOperation = () =>
  queryOperation({
    name: "PublishBatch",
    input: Schemas.PublishBatchInput,
    output: Schemas.PublishBatchResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorBatchEntryIdsNotDistinctException,
      snsErrorBatchRequestTooLongException,
      snsErrorEmptyBatchRequestException,
      snsErrorEndpointDisabledException,
      snsErrorInternalErrorException,
      snsErrorInvalidBatchEntryIdException,
      snsErrorInvalidParameterException,
      snsErrorInvalidParameterValueException,
      snsErrorInvalidSecurityException,
      snsErrorKMSAccessDeniedException,
      snsErrorKMSDisabledException,
      snsErrorKMSInvalidStateException,
      snsErrorKMSNotFoundException,
      snsErrorKMSOptInRequired,
      snsErrorKMSThrottlingException,
      snsErrorNotFoundException,
      snsErrorPlatformApplicationDisabledException,
      snsErrorTooManyEntriesInBatchRequestException,
      snsErrorValidationException,
    ],
  } as const);

const putDataProtectionPolicyOperation = () =>
  queryOperation({
    name: "PutDataProtectionPolicy",
    input: Schemas.PutDataProtectionPolicyInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorNotFoundException,
    ],
  } as const);

const removePermissionOperation = () =>
  queryOperation({
    name: "RemovePermission",
    input: Schemas.RemovePermissionInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const setEndpointAttributesOperation = () =>
  queryOperation({
    name: "SetEndpointAttributes",
    input: Schemas.SetEndpointAttributesInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const setPlatformApplicationAttributesOperation = () =>
  queryOperation({
    name: "SetPlatformApplicationAttributes",
    input: Schemas.SetPlatformApplicationAttributesInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
    ],
  } as const);

const setSMSAttributesOperation = () =>
  queryOperation({
    name: "SetSMSAttributes",
    input: Schemas.SetSMSAttributesInput,
    output: Schemas.SetSMSAttributesResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorThrottledException,
    ],
  } as const);

const setSubscriptionAttributesOperation = () =>
  queryOperation({
    name: "SetSubscriptionAttributes",
    input: Schemas.SetSubscriptionAttributesInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorFilterPolicyLimitExceededException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorNotFoundException,
      snsErrorReplayLimitExceededException,
    ],
  } as const);

const setTopicAttributesOperation = () =>
  queryOperation({
    name: "SetTopicAttributes",
    input: Schemas.SetTopicAttributesInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorNotFoundException,
    ],
  } as const);

const subscribeOperation = () =>
  queryOperation({
    name: "Subscribe",
    input: Schemas.SubscribeInput,
    output: Schemas.SubscribeResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorFilterPolicyLimitExceededException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorNotFoundException,
      snsErrorReplayLimitExceededException,
      snsErrorSubscriptionLimitExceededException,
    ],
  } as const);

const tagResourceOperation = () =>
  queryOperation({
    name: "TagResource",
    input: Schemas.TagResourceRequest,
    output: Schemas.TagResourceResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorConcurrentAccessException,
      snsErrorInvalidParameterException,
      snsErrorResourceNotFoundException,
      snsErrorStaleTagException,
      snsErrorTagLimitExceededException,
      snsErrorTagPolicyException,
    ],
  } as const);

const unsubscribeOperation = () =>
  queryOperation({
    name: "Unsubscribe",
    input: Schemas.UnsubscribeInput,
    output: FxSchema.Void,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorInvalidSecurityException,
      snsErrorNotFoundException,
    ],
  } as const);

const untagResourceOperation = () =>
  queryOperation({
    name: "UntagResource",
    input: Schemas.UntagResourceRequest,
    output: Schemas.UntagResourceResponse,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorConcurrentAccessException,
      snsErrorInvalidParameterException,
      snsErrorResourceNotFoundException,
      snsErrorStaleTagException,
      snsErrorTagLimitExceededException,
      snsErrorTagPolicyException,
    ],
  } as const);

const verifySMSSandboxPhoneNumberOperation = () =>
  queryOperation({
    name: "VerifySMSSandboxPhoneNumber",
    input: Schemas.VerifySMSSandboxPhoneNumberInput,
    output: Schemas.VerifySMSSandboxPhoneNumberResult,
    errors: [
      snsErrorAuthorizationErrorException,
      snsErrorInternalErrorException,
      snsErrorInvalidParameterException,
      snsErrorResourceNotFoundException,
      snsErrorThrottledException,
      snsErrorVerificationException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(snsService.version);

/** Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions. Success means AWS accepted the request. */
export const makeAddPermission = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(addPermissionOperation()),
  );

/** Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out. */
export const makeCheckIfPhoneNumberIsOptedOut = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(checkIfPhoneNumberIsOptedOutOperation()),
  );

/** Verifies an endpoint owner's intent to receive messages by validating the token sent to the endpoint by an earlier Subscribe action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the AuthenticateOnUnsubscribe flag is set to "true". */
export const makeConfirmSubscription = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(confirmSubscriptionOperation()),
  );

/** Creates a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging), to which devices and mobile apps may register. You must specify PlatformPrincipal and PlatformCredential attributes when using the CreatePlatformApplication action. */
export const makeCreatePlatformApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(createPlatformApplicationOperation()),
  );

/** Creates an endpoint for a device and mobile app on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. CreatePlatformEndpoint requires the PlatformApplicationArn that is returned from CreatePlatformApplication. You can use the returned EndpointArn to send a message to a mobile app or by the Subscribe action for subscription to a topic. The CreatePlatformEndpoint action is idempotent, so if the requester already owns an endpoint with the same device token and attributes, that endpoint's ARN is returned without creating a new endpoint. For more information, see Using Amazon SNS Mobile Push Notifications. */
export const makeCreatePlatformEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(createPlatformEndpointOperation()),
  );

/** Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number. */
export const makeCreateSMSSandboxPhoneNumber = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(createSMSSandboxPhoneNumberOperation()),
  );

/** Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. This action is idempotent, so if the requester already owns a topic with the specified name, that topic's ARN is returned without creating a new topic. */
export const makeCreateTopic = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(createTopicOperation()),
  );

/** Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
export const makeDeleteEndpoint = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(deleteEndpointOperation()),
  );

/** Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
export const makeDeletePlatformApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(deletePlatformApplicationOperation()),
  );

/** Deletes an Amazon Web Services account's verified or pending phone number from the SMS sandbox. */
export const makeDeleteSMSSandboxPhoneNumber = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(deleteSMSSandboxPhoneNumberOperation()),
  );

/** Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error. Success means AWS accepted the request. */
export const makeDeleteTopic = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(deleteTopicOperation()),
  );

/** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. */
export const makeGetDataProtectionPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getDataProtectionPolicyOperation()),
  );

/** Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. */
export const makeGetEndpointAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getEndpointAttributesOperation()),
  );

/** Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. */
export const makeGetPlatformApplicationAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getPlatformApplicationAttributesOperation()),
  );

/** Returns the settings for sending SMS messages from your Amazon Web Services account. */
export const makeGetSMSAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getSMSAttributesOperation()),
  );

/** Retrieves the SMS sandbox status for the calling Amazon Web Services account in the target Amazon Web Services Region. */
export const makeGetSMSSandboxAccountStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getSMSSandboxAccountStatusOperation()),
  );

/** Returns all of the properties of a subscription. */
export const makeGetSubscriptionAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getSubscriptionAttributesOperation()),
  );

/** Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user. */
export const makeGetTopicAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(getTopicAttributesOperation()),
  );

/** Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for ListEndpointsByPlatformApplication are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListEndpointsByPlatformApplication again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listEndpointsByPlatformApplicationPages to read subsequent pages. */
export const makeListEndpointsByPlatformApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(
      listEndpointsByPlatformApplicationOperation(),
    ),
  );

/** Lists the calling Amazon Web Services account's dedicated origination numbers and their metadata. For more information about origination numbers, see Origination numbers in the Amazon SNS Developer Guide. This call returns one page. Use listOriginationNumbersPages to read subsequent pages. */
export const makeListOriginationNumbers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listOriginationNumbersOperation()),
  );

/** Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them. This call returns one page. Use listPhoneNumbersOptedOutPages to read subsequent pages. */
export const makeListPhoneNumbersOptedOut = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listPhoneNumbersOptedOutOperation()),
  );

/** Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for ListPlatformApplications are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListPlatformApplications using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listPlatformApplicationsPages to read subsequent pages. */
export const makeListPlatformApplications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listPlatformApplicationsOperation()),
  );

/** Lists the calling Amazon Web Services account's current verified and pending destination phone numbers in the SMS sandbox. This call returns one page. Use listSMSSandboxPhoneNumbersPages to read subsequent pages. */
export const makeListSMSSandboxPhoneNumbers = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listSMSSandboxPhoneNumbersOperation()),
  );

/** Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptions call to get further results. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listSubscriptionsOperation()),
  );

/** Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptionsByTopic call to get further results. This call returns one page. Use listSubscriptionsByTopicPages to read subsequent pages. */
export const makeListSubscriptionsByTopic = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listSubscriptionsByTopicOperation()),
  );

/** List all tags added to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon Simple Notification Service Developer Guide. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listTagsForResourceOperation()),
  );

/** Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a NextToken is also returned. Use the NextToken parameter in a new ListTopics call to get further results. This call returns one page. Use listTopicsPages to read subsequent pages. */
export const makeListTopics = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(listTopicsOperation()),
  );

/** Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number. */
export const makeOptInPhoneNumber = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(optInPhoneNumberOperation()),
  );

/** Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the TargetArn). */
export const makePublish = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(publishOperation()),
  );

/** Publishes up to 10 messages to the specified topic in a single batch. This is a batch version of the Publish API. If you try to send more than 10 messages in a single batch request, you will receive a TooManyEntriesInBatchRequest exception. */
export const makePublishBatch = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(publishBatchOperation()),
  );

/** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. Success means AWS accepted the request. */
export const makePutDataProtectionPolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(putDataProtectionPolicyOperation()),
  );

/** Removes a statement from a topic's access control policy. Success means AWS accepted the request. */
export const makeRemovePermission = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(removePermissionOperation()),
  );

/** Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
export const makeSetEndpointAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(setEndpointAttributesOperation()),
  );

/** Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. For information on configuring attributes for message delivery status, see Using Amazon SNS Application Attributes for Message Delivery Status. Success means AWS accepted the request. */
export const makeSetPlatformApplicationAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(setPlatformApplicationAttributesOperation()),
  );

/** Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports. */
export const makeSetSMSAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(setSMSAttributesOperation()),
  );

/** Allows a subscription owner to set an attribute of the subscription to a new value. Success means AWS accepted the request. */
export const makeSetSubscriptionAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(setSubscriptionAttributesOperation()),
  );

/** Allows a topic owner to set an attribute of the topic to a new value. Success means AWS accepted the request. */
export const makeSetTopicAttributes = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(setTopicAttributesOperation()),
  );

/** Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the ConfirmSubscription action to confirm the subscription. */
export const makeSubscribe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(subscribeOperation()),
  );

/** Add tags to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(tagResourceOperation()),
  );

/** Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the Unsubscribe call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the Unsubscribe request was unintended. Success means AWS accepted the request. */
export const makeUnsubscribe = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(unsubscribeOperation()),
  );

/** Remove tags from the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(untagResourceOperation()),
  );

/** Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account. */
export const makeVerifySMSSandboxPhoneNumber = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(snsService)(verifySMSSandboxPhoneNumberOperation()),
  );

/** The makeSNSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSNSClient = /* @__PURE__ */ FxEffect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(snsService);
  const bindOperationPages = aws.bindOperationPages(snsService);
  const listEndpointsByPlatformApplicationOperationDefinition =
    listEndpointsByPlatformApplicationOperation();
  const listOriginationNumbersOperationDefinition =
    listOriginationNumbersOperation();
  const listPhoneNumbersOptedOutOperationDefinition =
    listPhoneNumbersOptedOutOperation();
  const listPlatformApplicationsOperationDefinition =
    listPlatformApplicationsOperation();
  const listSMSSandboxPhoneNumbersOperationDefinition =
    listSMSSandboxPhoneNumbersOperation();
  const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
  const listSubscriptionsByTopicOperationDefinition =
    listSubscriptionsByTopicOperation();
  const listTopicsOperationDefinition = listTopicsOperation();
  return {
    /** Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions. Success means AWS accepted the request. */
    addPermission: bindOperation(addPermissionOperation()),
    /** Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out. */
    checkIfPhoneNumberIsOptedOut: bindOperation(
      checkIfPhoneNumberIsOptedOutOperation(),
    ),
    /** Verifies an endpoint owner's intent to receive messages by validating the token sent to the endpoint by an earlier Subscribe action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the AuthenticateOnUnsubscribe flag is set to "true". */
    confirmSubscription: bindOperation(confirmSubscriptionOperation()),
    /** Creates a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging), to which devices and mobile apps may register. You must specify PlatformPrincipal and PlatformCredential attributes when using the CreatePlatformApplication action. */
    createPlatformApplication: bindOperation(
      createPlatformApplicationOperation(),
    ),
    /** Creates an endpoint for a device and mobile app on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. CreatePlatformEndpoint requires the PlatformApplicationArn that is returned from CreatePlatformApplication. You can use the returned EndpointArn to send a message to a mobile app or by the Subscribe action for subscription to a topic. The CreatePlatformEndpoint action is idempotent, so if the requester already owns an endpoint with the same device token and attributes, that endpoint's ARN is returned without creating a new endpoint. For more information, see Using Amazon SNS Mobile Push Notifications. */
    createPlatformEndpoint: bindOperation(createPlatformEndpointOperation()),
    /** Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number. */
    createSMSSandboxPhoneNumber: bindOperation(
      createSMSSandboxPhoneNumberOperation(),
    ),
    /** Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. This action is idempotent, so if the requester already owns a topic with the specified name, that topic's ARN is returned without creating a new topic. */
    createTopic: bindOperation(createTopicOperation()),
    /** Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    deleteEndpoint: bindOperation(deleteEndpointOperation()),
    /** Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    deletePlatformApplication: bindOperation(
      deletePlatformApplicationOperation(),
    ),
    /** Deletes an Amazon Web Services account's verified or pending phone number from the SMS sandbox. */
    deleteSMSSandboxPhoneNumber: bindOperation(
      deleteSMSSandboxPhoneNumberOperation(),
    ),
    /** Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error. Success means AWS accepted the request. */
    deleteTopic: bindOperation(deleteTopicOperation()),
    /** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. */
    getDataProtectionPolicy: bindOperation(getDataProtectionPolicyOperation()),
    /** Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. */
    getEndpointAttributes: bindOperation(getEndpointAttributesOperation()),
    /** Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. */
    getPlatformApplicationAttributes: bindOperation(
      getPlatformApplicationAttributesOperation(),
    ),
    /** Returns the settings for sending SMS messages from your Amazon Web Services account. */
    getSMSAttributes: bindOperation(getSMSAttributesOperation()),
    /** Retrieves the SMS sandbox status for the calling Amazon Web Services account in the target Amazon Web Services Region. */
    getSMSSandboxAccountStatus: bindOperation(
      getSMSSandboxAccountStatusOperation(),
    ),
    /** Returns all of the properties of a subscription. */
    getSubscriptionAttributes: bindOperation(
      getSubscriptionAttributesOperation(),
    ),
    /** Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user. */
    getTopicAttributes: bindOperation(getTopicAttributesOperation()),
    /** Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for ListEndpointsByPlatformApplication are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListEndpointsByPlatformApplication again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listEndpointsByPlatformApplicationPages to read subsequent pages. */
    listEndpointsByPlatformApplication: bindOperation(
      listEndpointsByPlatformApplicationOperationDefinition,
    ),
    /** Lists the calling Amazon Web Services account's dedicated origination numbers and their metadata. For more information about origination numbers, see Origination numbers in the Amazon SNS Developer Guide. This call returns one page. Use listOriginationNumbersPages to read subsequent pages. */
    listOriginationNumbers: bindOperation(
      listOriginationNumbersOperationDefinition,
    ),
    /** Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them. This call returns one page. Use listPhoneNumbersOptedOutPages to read subsequent pages. */
    listPhoneNumbersOptedOut: bindOperation(
      listPhoneNumbersOptedOutOperationDefinition,
    ),
    /** Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for ListPlatformApplications are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListPlatformApplications using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listPlatformApplicationsPages to read subsequent pages. */
    listPlatformApplications: bindOperation(
      listPlatformApplicationsOperationDefinition,
    ),
    /** Lists the calling Amazon Web Services account's current verified and pending destination phone numbers in the SMS sandbox. This call returns one page. Use listSMSSandboxPhoneNumbersPages to read subsequent pages. */
    listSMSSandboxPhoneNumbers: bindOperation(
      listSMSSandboxPhoneNumbersOperationDefinition,
    ),
    /** Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptions call to get further results. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
    listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
    /** Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptionsByTopic call to get further results. This call returns one page. Use listSubscriptionsByTopicPages to read subsequent pages. */
    listSubscriptionsByTopic: bindOperation(
      listSubscriptionsByTopicOperationDefinition,
    ),
    /** List all tags added to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon Simple Notification Service Developer Guide. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a NextToken is also returned. Use the NextToken parameter in a new ListTopics call to get further results. This call returns one page. Use listTopicsPages to read subsequent pages. */
    listTopics: bindOperation(listTopicsOperationDefinition),
    /** Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number. */
    optInPhoneNumber: bindOperation(optInPhoneNumberOperation()),
    /** Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the TargetArn). */
    publish: bindOperation(publishOperation()),
    /** Publishes up to 10 messages to the specified topic in a single batch. This is a batch version of the Publish API. If you try to send more than 10 messages in a single batch request, you will receive a TooManyEntriesInBatchRequest exception. */
    publishBatch: bindOperation(publishBatchOperation()),
    /** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. Success means AWS accepted the request. */
    putDataProtectionPolicy: bindOperation(putDataProtectionPolicyOperation()),
    /** Removes a statement from a topic's access control policy. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation()),
    /** Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    setEndpointAttributes: bindOperation(setEndpointAttributesOperation()),
    /** Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. For information on configuring attributes for message delivery status, see Using Amazon SNS Application Attributes for Message Delivery Status. Success means AWS accepted the request. */
    setPlatformApplicationAttributes: bindOperation(
      setPlatformApplicationAttributesOperation(),
    ),
    /** Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports. */
    setSMSAttributes: bindOperation(setSMSAttributesOperation()),
    /** Allows a subscription owner to set an attribute of the subscription to a new value. Success means AWS accepted the request. */
    setSubscriptionAttributes: bindOperation(
      setSubscriptionAttributesOperation(),
    ),
    /** Allows a topic owner to set an attribute of the topic to a new value. Success means AWS accepted the request. */
    setTopicAttributes: bindOperation(setTopicAttributesOperation()),
    /** Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the ConfirmSubscription action to confirm the subscription. */
    subscribe: bindOperation(subscribeOperation()),
    /** Add tags to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the Unsubscribe call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the Unsubscribe request was unintended. Success means AWS accepted the request. */
    unsubscribe: bindOperation(unsubscribeOperation()),
    /** Remove tags from the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account. */
    verifySMSSandboxPhoneNumber: bindOperation(
      verifySMSSandboxPhoneNumberOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEndpointsByPlatformApplicationPages: bindOperationPages(
      listEndpointsByPlatformApplicationOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOriginationNumbersPages: bindOperationPages(
      listOriginationNumbersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPhoneNumbersOptedOutPages: bindOperationPages(
      listPhoneNumbersOptedOutOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPlatformApplicationsPages: bindOperationPages(
      listPlatformApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSMSSandboxPhoneNumbersPages: bindOperationPages(
      listSMSSandboxPhoneNumbersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsPages: bindOperationPages(
      listSubscriptionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsByTopicPages: bindOperationPages(
      listSubscriptionsByTopicOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicsPages: bindOperationPages(listTopicsOperationDefinition),
  };
});
