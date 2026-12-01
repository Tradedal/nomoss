import { AwsClient } from "@nomoss/aws";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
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
        locations: ["us-gov-west-1", "us-gov-east-1"],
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

const snsErrors = {
  AuthorizationErrorException: {
    name: "AuthorizationErrorException",
    code: "AuthorizationError",
    retryable: null,
    schema: Schemas.AuthorizationErrorException,
  },
  InternalErrorException: {
    name: "InternalErrorException",
    code: "InternalError",
    retryable: null,
    schema: Schemas.InternalErrorException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    code: "InvalidParameter",
    retryable: null,
    schema: Schemas.InvalidParameterException,
  },
  NotFoundException: {
    name: "NotFoundException",
    code: "NotFound",
    retryable: null,
    schema: Schemas.NotFoundException,
  },
  ThrottledException: {
    name: "ThrottledException",
    code: "Throttled",
    retryable: null,
    schema: Schemas.ThrottledException,
  },
  FilterPolicyLimitExceededException: {
    name: "FilterPolicyLimitExceededException",
    code: "FilterPolicyLimitExceeded",
    retryable: null,
    schema: Schemas.FilterPolicyLimitExceededException,
  },
  ReplayLimitExceededException: {
    name: "ReplayLimitExceededException",
    code: "ReplayLimitExceeded",
    retryable: null,
    schema: Schemas.ReplayLimitExceededException,
  },
  SubscriptionLimitExceededException: {
    name: "SubscriptionLimitExceededException",
    code: "SubscriptionLimitExceeded",
    retryable: null,
    schema: Schemas.SubscriptionLimitExceededException,
  },
  OptedOutException: {
    name: "OptedOutException",
    code: "OptedOut",
    retryable: null,
    schema: Schemas.OptedOutException,
  },
  UserErrorException: {
    name: "UserErrorException",
    code: "UserError",
    retryable: null,
    schema: Schemas.UserErrorException,
  },
  ConcurrentAccessException: {
    name: "ConcurrentAccessException",
    code: "ConcurrentAccess",
    retryable: null,
    schema: Schemas.ConcurrentAccessException,
  },
  InvalidSecurityException: {
    name: "InvalidSecurityException",
    code: "InvalidSecurity",
    retryable: null,
    schema: Schemas.InvalidSecurityException,
  },
  StaleTagException: {
    name: "StaleTagException",
    code: "StaleTag",
    retryable: null,
    schema: Schemas.StaleTagException,
  },
  TagLimitExceededException: {
    name: "TagLimitExceededException",
    code: "TagLimitExceeded",
    retryable: null,
    schema: Schemas.TagLimitExceededException,
  },
  TagPolicyException: {
    name: "TagPolicyException",
    code: "TagPolicy",
    retryable: null,
    schema: Schemas.TagPolicyException,
  },
  TopicLimitExceededException: {
    name: "TopicLimitExceededException",
    code: "TopicLimitExceeded",
    retryable: null,
    schema: Schemas.TopicLimitExceededException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFound",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  InvalidStateException: {
    name: "InvalidStateException",
    code: "InvalidState",
    retryable: null,
    schema: Schemas.InvalidStateException,
  },
  ValidationException: {
    name: "ValidationException",
    code: "ValidationException",
    retryable: null,
    schema: Schemas.ValidationException,
  },
  EndpointDisabledException: {
    name: "EndpointDisabledException",
    code: "EndpointDisabled",
    retryable: null,
    schema: Schemas.EndpointDisabledException,
  },
  InvalidParameterValueException: {
    name: "InvalidParameterValueException",
    code: "ParameterValueInvalid",
    retryable: null,
    schema: Schemas.InvalidParameterValueException,
  },
  KMSAccessDeniedException: {
    name: "KMSAccessDeniedException",
    code: "KMSAccessDenied",
    retryable: null,
    schema: Schemas.KMSAccessDeniedException,
  },
  KMSDisabledException: {
    name: "KMSDisabledException",
    code: "KMSDisabled",
    retryable: null,
    schema: Schemas.KMSDisabledException,
  },
  KMSInvalidStateException: {
    name: "KMSInvalidStateException",
    code: "KMSInvalidState",
    retryable: null,
    schema: Schemas.KMSInvalidStateException,
  },
  KMSNotFoundException: {
    name: "KMSNotFoundException",
    code: "KMSNotFound",
    retryable: null,
    schema: Schemas.KMSNotFoundException,
  },
  KMSOptInRequired: {
    name: "KMSOptInRequired",
    code: "KMSOptInRequired",
    retryable: null,
    schema: Schemas.KMSOptInRequired,
  },
  KMSThrottlingException: {
    name: "KMSThrottlingException",
    code: "KMSThrottling",
    retryable: null,
    schema: Schemas.KMSThrottlingException,
  },
  PlatformApplicationDisabledException: {
    name: "PlatformApplicationDisabledException",
    code: "PlatformApplicationDisabled",
    retryable: null,
    schema: Schemas.PlatformApplicationDisabledException,
  },
  BatchEntryIdsNotDistinctException: {
    name: "BatchEntryIdsNotDistinctException",
    code: "BatchEntryIdsNotDistinct",
    retryable: null,
    schema: Schemas.BatchEntryIdsNotDistinctException,
  },
  BatchRequestTooLongException: {
    name: "BatchRequestTooLongException",
    code: "BatchRequestTooLong",
    retryable: null,
    schema: Schemas.BatchRequestTooLongException,
  },
  EmptyBatchRequestException: {
    name: "EmptyBatchRequestException",
    code: "EmptyBatchRequest",
    retryable: null,
    schema: Schemas.EmptyBatchRequestException,
  },
  InvalidBatchEntryIdException: {
    name: "InvalidBatchEntryIdException",
    code: "InvalidBatchEntryId",
    retryable: null,
    schema: Schemas.InvalidBatchEntryIdException,
  },
  TooManyEntriesInBatchRequestException: {
    name: "TooManyEntriesInBatchRequestException",
    code: "TooManyEntriesInBatchRequest",
    retryable: null,
    schema: Schemas.TooManyEntriesInBatchRequestException,
  },
  VerificationException: {
    name: "VerificationException",
    retryable: null,
    schema: Schemas.VerificationException,
  },
};

/** The makeSNSClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSNSClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(snsService);
  const bindOperationPages = aws.bindOperationPages(snsService);
  const queryOperation = aws.queryCodec.operation(snsService.version);
  const addPermissionOperation = queryOperation({
    name: "AddPermission",
    input: Schemas.AddPermissionInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const checkIfPhoneNumberIsOptedOutOperation = queryOperation({
    name: "CheckIfPhoneNumberIsOptedOut",
    input: Schemas.CheckIfPhoneNumberIsOptedOutInput,
    output: Schemas.CheckIfPhoneNumberIsOptedOutResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const confirmSubscriptionOperation = queryOperation({
    name: "ConfirmSubscription",
    input: Schemas.ConfirmSubscriptionInput,
    output: Schemas.ConfirmSubscriptionResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.FilterPolicyLimitExceededException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
      snsErrors.ReplayLimitExceededException,
      snsErrors.SubscriptionLimitExceededException,
    ],
  } as const);
  const createPlatformApplicationOperation = queryOperation({
    name: "CreatePlatformApplication",
    input: Schemas.CreatePlatformApplicationInput,
    output: Schemas.CreatePlatformApplicationResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
    ],
  } as const);
  const createPlatformEndpointOperation = queryOperation({
    name: "CreatePlatformEndpoint",
    input: Schemas.CreatePlatformEndpointInput,
    output: Schemas.CreateEndpointResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const createSMSSandboxPhoneNumberOperation = queryOperation({
    name: "CreateSMSSandboxPhoneNumber",
    input: Schemas.CreateSMSSandboxPhoneNumberInput,
    output: Schemas.CreateSMSSandboxPhoneNumberResult,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.OptedOutException,
      snsErrors.ThrottledException,
      snsErrors.UserErrorException,
    ],
  } as const);
  const createTopicOperation = queryOperation({
    name: "CreateTopic",
    input: Schemas.CreateTopicInput,
    output: Schemas.CreateTopicResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.ConcurrentAccessException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.StaleTagException,
      snsErrors.TagLimitExceededException,
      snsErrors.TagPolicyException,
      snsErrors.TopicLimitExceededException,
    ],
  } as const);
  const deleteEndpointOperation = queryOperation({
    name: "DeleteEndpoint",
    input: Schemas.DeleteEndpointInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
    ],
  } as const);
  const deletePlatformApplicationOperation = queryOperation({
    name: "DeletePlatformApplication",
    input: Schemas.DeletePlatformApplicationInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
    ],
  } as const);
  const deleteSMSSandboxPhoneNumberOperation = queryOperation({
    name: "DeleteSMSSandboxPhoneNumber",
    input: Schemas.DeleteSMSSandboxPhoneNumberInput,
    output: Schemas.DeleteSMSSandboxPhoneNumberResult,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ResourceNotFoundException,
      snsErrors.ThrottledException,
      snsErrors.UserErrorException,
    ],
  } as const);
  const deleteTopicOperation = queryOperation({
    name: "DeleteTopic",
    input: Schemas.DeleteTopicInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.ConcurrentAccessException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidStateException,
      snsErrors.NotFoundException,
      snsErrors.StaleTagException,
      snsErrors.TagPolicyException,
    ],
  } as const);
  const getDataProtectionPolicyOperation = queryOperation({
    name: "GetDataProtectionPolicy",
    input: Schemas.GetDataProtectionPolicyInput,
    output: Schemas.GetDataProtectionPolicyResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const getEndpointAttributesOperation = queryOperation({
    name: "GetEndpointAttributes",
    input: Schemas.GetEndpointAttributesInput,
    output: Schemas.GetEndpointAttributesResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const getPlatformApplicationAttributesOperation = queryOperation({
    name: "GetPlatformApplicationAttributes",
    input: Schemas.GetPlatformApplicationAttributesInput,
    output: Schemas.GetPlatformApplicationAttributesResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const getSMSAttributesOperation = queryOperation({
    name: "GetSMSAttributes",
    input: Schemas.GetSMSAttributesInput,
    output: Schemas.GetSMSAttributesResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const getSMSSandboxAccountStatusOperation = queryOperation({
    name: "GetSMSSandboxAccountStatus",
    input: Schemas.GetSMSSandboxAccountStatusInput,
    output: Schemas.GetSMSSandboxAccountStatusResult,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const getSubscriptionAttributesOperation = queryOperation({
    name: "GetSubscriptionAttributes",
    input: Schemas.GetSubscriptionAttributesInput,
    output: Schemas.GetSubscriptionAttributesResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const getTopicAttributesOperation = queryOperation({
    name: "GetTopicAttributes",
    input: Schemas.GetTopicAttributesInput,
    output: Schemas.GetTopicAttributesResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const listEndpointsByPlatformApplicationOperation = queryOperation({
    name: "ListEndpointsByPlatformApplication",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListEndpointsByPlatformApplicationInput,
    output: Schemas.ListEndpointsByPlatformApplicationResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const listOriginationNumbersOperation = queryOperation({
    name: "ListOriginationNumbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListOriginationNumbersRequest,
    output: Schemas.ListOriginationNumbersResult,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ThrottledException,
      snsErrors.ValidationException,
    ],
  } as const);
  const listPhoneNumbersOptedOutOperation = queryOperation({
    name: "ListPhoneNumbersOptedOut",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    input: Schemas.ListPhoneNumbersOptedOutInput,
    output: Schemas.ListPhoneNumbersOptedOutResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const listPlatformApplicationsOperation = queryOperation({
    name: "ListPlatformApplications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListPlatformApplicationsInput,
    output: Schemas.ListPlatformApplicationsResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
    ],
  } as const);
  const listSMSSandboxPhoneNumbersOperation = queryOperation({
    name: "ListSMSSandboxPhoneNumbers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSMSSandboxPhoneNumbersInput,
    output: Schemas.ListSMSSandboxPhoneNumbersResult,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ResourceNotFoundException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const listSubscriptionsOperation = queryOperation({
    name: "ListSubscriptions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSubscriptionsInput,
    output: Schemas.ListSubscriptionsResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
    ],
  } as const);
  const listSubscriptionsByTopicOperation = queryOperation({
    name: "ListSubscriptionsByTopic",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListSubscriptionsByTopicInput,
    output: Schemas.ListSubscriptionsByTopicResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const listTagsForResourceOperation = queryOperation({
    name: "ListTagsForResource",
    input: Schemas.ListTagsForResourceRequest,
    output: Schemas.ListTagsForResourceResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.ConcurrentAccessException,
      snsErrors.InvalidParameterException,
      snsErrors.ResourceNotFoundException,
      snsErrors.TagPolicyException,
    ],
  } as const);
  const listTopicsOperation = queryOperation({
    name: "ListTopics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas.ListTopicsInput,
    output: Schemas.ListTopicsResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
    ],
  } as const);
  const optInPhoneNumberOperation = queryOperation({
    name: "OptInPhoneNumber",
    input: Schemas.OptInPhoneNumberInput,
    output: Schemas.OptInPhoneNumberResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const publishOperation = queryOperation({
    name: "Publish",
    input: Schemas.PublishInput,
    output: Schemas.PublishResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.EndpointDisabledException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidParameterValueException,
      snsErrors.InvalidSecurityException,
      snsErrors.KMSAccessDeniedException,
      snsErrors.KMSDisabledException,
      snsErrors.KMSInvalidStateException,
      snsErrors.KMSNotFoundException,
      snsErrors.KMSOptInRequired,
      snsErrors.KMSThrottlingException,
      snsErrors.NotFoundException,
      snsErrors.PlatformApplicationDisabledException,
      snsErrors.ValidationException,
    ],
  } as const);
  const publishBatchOperation = queryOperation({
    name: "PublishBatch",
    input: Schemas.PublishBatchInput,
    output: Schemas.PublishBatchResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.BatchEntryIdsNotDistinctException,
      snsErrors.BatchRequestTooLongException,
      snsErrors.EmptyBatchRequestException,
      snsErrors.EndpointDisabledException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidBatchEntryIdException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidParameterValueException,
      snsErrors.InvalidSecurityException,
      snsErrors.KMSAccessDeniedException,
      snsErrors.KMSDisabledException,
      snsErrors.KMSInvalidStateException,
      snsErrors.KMSNotFoundException,
      snsErrors.KMSOptInRequired,
      snsErrors.KMSThrottlingException,
      snsErrors.NotFoundException,
      snsErrors.PlatformApplicationDisabledException,
      snsErrors.TooManyEntriesInBatchRequestException,
      snsErrors.ValidationException,
    ],
  } as const);
  const putDataProtectionPolicyOperation = queryOperation({
    name: "PutDataProtectionPolicy",
    input: Schemas.PutDataProtectionPolicyInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const removePermissionOperation = queryOperation({
    name: "RemovePermission",
    input: Schemas.RemovePermissionInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const setEndpointAttributesOperation = queryOperation({
    name: "SetEndpointAttributes",
    input: Schemas.SetEndpointAttributesInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const setPlatformApplicationAttributesOperation = queryOperation({
    name: "SetPlatformApplicationAttributes",
    input: Schemas.SetPlatformApplicationAttributesInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const setSMSAttributesOperation = queryOperation({
    name: "SetSMSAttributes",
    input: Schemas.SetSMSAttributesInput,
    output: Schemas.SetSMSAttributesResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ThrottledException,
    ],
  } as const);
  const setSubscriptionAttributesOperation = queryOperation({
    name: "SetSubscriptionAttributes",
    input: Schemas.SetSubscriptionAttributesInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.FilterPolicyLimitExceededException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.NotFoundException,
      snsErrors.ReplayLimitExceededException,
    ],
  } as const);
  const setTopicAttributesOperation = queryOperation({
    name: "SetTopicAttributes",
    input: Schemas.SetTopicAttributesInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const subscribeOperation = queryOperation({
    name: "Subscribe",
    input: Schemas.SubscribeInput,
    output: Schemas.SubscribeResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.FilterPolicyLimitExceededException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.NotFoundException,
      snsErrors.ReplayLimitExceededException,
      snsErrors.SubscriptionLimitExceededException,
    ],
  } as const);
  const tagResourceOperation = queryOperation({
    name: "TagResource",
    input: Schemas.TagResourceRequest,
    output: Schemas.TagResourceResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.ConcurrentAccessException,
      snsErrors.InvalidParameterException,
      snsErrors.ResourceNotFoundException,
      snsErrors.StaleTagException,
      snsErrors.TagLimitExceededException,
      snsErrors.TagPolicyException,
    ],
  } as const);
  const unsubscribeOperation = queryOperation({
    name: "Unsubscribe",
    input: Schemas.UnsubscribeInput,
    output: Fx.Schema.Void,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.InvalidSecurityException,
      snsErrors.NotFoundException,
    ],
  } as const);
  const untagResourceOperation = queryOperation({
    name: "UntagResource",
    input: Schemas.UntagResourceRequest,
    output: Schemas.UntagResourceResponse,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.ConcurrentAccessException,
      snsErrors.InvalidParameterException,
      snsErrors.ResourceNotFoundException,
      snsErrors.StaleTagException,
      snsErrors.TagLimitExceededException,
      snsErrors.TagPolicyException,
    ],
  } as const);
  const verifySMSSandboxPhoneNumberOperation = queryOperation({
    name: "VerifySMSSandboxPhoneNumber",
    input: Schemas.VerifySMSSandboxPhoneNumberInput,
    output: Schemas.VerifySMSSandboxPhoneNumberResult,
    errors: [
      snsErrors.AuthorizationErrorException,
      snsErrors.InternalErrorException,
      snsErrors.InvalidParameterException,
      snsErrors.ResourceNotFoundException,
      snsErrors.ThrottledException,
      snsErrors.VerificationException,
    ],
  } as const);
  return {
    /** Adds a statement to a topic's access control policy, granting access for the specified Amazon Web Services accounts to the specified actions. Success means AWS accepted the request. */
    addPermission: bindOperation(addPermissionOperation),
    /** Accepts a phone number and indicates whether the phone holder has opted out of receiving SMS messages from your Amazon Web Services account. You cannot send SMS messages to a number that is opted out. */
    checkIfPhoneNumberIsOptedOut: bindOperation(
      checkIfPhoneNumberIsOptedOutOperation,
    ),
    /** Verifies an endpoint owner's intent to receive messages by validating the token sent to the endpoint by an earlier Subscribe action. If the token is valid, the action creates a new subscription and returns its Amazon Resource Name (ARN). This call requires an AWS signature only when the AuthenticateOnUnsubscribe flag is set to "true". */
    confirmSubscription: bindOperation(confirmSubscriptionOperation),
    /** Creates a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging), to which devices and mobile apps may register. You must specify PlatformPrincipal and PlatformCredential attributes when using the CreatePlatformApplication action. */
    createPlatformApplication: bindOperation(
      createPlatformApplicationOperation,
    ),
    /** Creates an endpoint for a device and mobile app on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. CreatePlatformEndpoint requires the PlatformApplicationArn that is returned from CreatePlatformApplication. You can use the returned EndpointArn to send a message to a mobile app or by the Subscribe action for subscription to a topic. The CreatePlatformEndpoint action is idempotent, so if the requester already owns an endpoint with the same device token and attributes, that endpoint's ARN is returned without creating a new endpoint. For more information, see Using Amazon SNS Mobile Push Notifications. */
    createPlatformEndpoint: bindOperation(createPlatformEndpointOperation),
    /** Adds a destination phone number to an Amazon Web Services account in the SMS sandbox and sends a one-time password (OTP) to that phone number. */
    createSMSSandboxPhoneNumber: bindOperation(
      createSMSSandboxPhoneNumberOperation,
    ),
    /** Creates a topic to which notifications can be published. Users can create at most 100,000 standard topics (at most 1,000 FIFO topics). For more information, see Creating an Amazon SNS topic in the Amazon SNS Developer Guide. This action is idempotent, so if the requester already owns a topic with the specified name, that topic's ARN is returned without creating a new topic. */
    createTopic: bindOperation(createTopicOperation),
    /** Deletes the endpoint for a device and mobile app from Amazon SNS. This action is idempotent. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    deleteEndpoint: bindOperation(deleteEndpointOperation),
    /** Deletes a platform application object for one of the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    deletePlatformApplication: bindOperation(
      deletePlatformApplicationOperation,
    ),
    /** Deletes an Amazon Web Services account's verified or pending phone number from the SMS sandbox. */
    deleteSMSSandboxPhoneNumber: bindOperation(
      deleteSMSSandboxPhoneNumberOperation,
    ),
    /** Deletes a topic and all its subscriptions. Deleting a topic might prevent some messages previously sent to the topic from being delivered to subscribers. This action is idempotent, so deleting a topic that does not exist does not result in an error. Success means AWS accepted the request. */
    deleteTopic: bindOperation(deleteTopicOperation),
    /** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. */
    getDataProtectionPolicy: bindOperation(getDataProtectionPolicyOperation),
    /** Retrieves the endpoint attributes for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. */
    getEndpointAttributes: bindOperation(getEndpointAttributesOperation),
    /** Retrieves the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. */
    getPlatformApplicationAttributes: bindOperation(
      getPlatformApplicationAttributesOperation,
    ),
    /** Returns the settings for sending SMS messages from your Amazon Web Services account. */
    getSMSAttributes: bindOperation(getSMSAttributesOperation),
    /** Retrieves the SMS sandbox status for the calling Amazon Web Services account in the target Amazon Web Services Region. */
    getSMSSandboxAccountStatus: bindOperation(
      getSMSSandboxAccountStatusOperation,
    ),
    /** Returns all of the properties of a subscription. */
    getSubscriptionAttributes: bindOperation(
      getSubscriptionAttributesOperation,
    ),
    /** Returns all of the properties of a topic. Topic properties returned might differ based on the authorization of the user. */
    getTopicAttributes: bindOperation(getTopicAttributesOperation),
    /** Lists the endpoints and endpoint attributes for devices in a supported push notification service, such as GCM (Firebase Cloud Messaging) and APNS. The results for ListEndpointsByPlatformApplication are paginated and return a limited list of endpoints, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListEndpointsByPlatformApplication again using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listEndpointsByPlatformApplicationPages to read subsequent pages. */
    listEndpointsByPlatformApplication: bindOperation(
      listEndpointsByPlatformApplicationOperation,
    ),
    /** Lists the calling Amazon Web Services account's dedicated origination numbers and their metadata. For more information about origination numbers, see Origination numbers in the Amazon SNS Developer Guide. This call returns one page. Use listOriginationNumbersPages to read subsequent pages. */
    listOriginationNumbers: bindOperation(listOriginationNumbersOperation),
    /** Returns a list of phone numbers that are opted out, meaning you cannot send SMS messages to them. This call returns one page. Use listPhoneNumbersOptedOutPages to read subsequent pages. */
    listPhoneNumbersOptedOut: bindOperation(listPhoneNumbersOptedOutOperation),
    /** Lists the platform application objects for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). The results for ListPlatformApplications are paginated and return a limited list of applications, up to 100. If additional records are available after the first page results, then a NextToken string will be returned. To receive the next page, you call ListPlatformApplications using the NextToken string received from the previous call. When there are no more records to return, NextToken will be null. For more information, see Using Amazon SNS Mobile Push Notifications. This call returns one page. Use listPlatformApplicationsPages to read subsequent pages. */
    listPlatformApplications: bindOperation(listPlatformApplicationsOperation),
    /** Lists the calling Amazon Web Services account's current verified and pending destination phone numbers in the SMS sandbox. This call returns one page. Use listSMSSandboxPhoneNumbersPages to read subsequent pages. */
    listSMSSandboxPhoneNumbers: bindOperation(
      listSMSSandboxPhoneNumbersOperation,
    ),
    /** Returns a list of the requester's subscriptions. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptions call to get further results. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
    listSubscriptions: bindOperation(listSubscriptionsOperation),
    /** Returns a list of the subscriptions to a specific topic. Each call returns a limited list of subscriptions, up to 100. If there are more subscriptions, a NextToken is also returned. Use the NextToken parameter in a new ListSubscriptionsByTopic call to get further results. This call returns one page. Use listSubscriptionsByTopicPages to read subsequent pages. */
    listSubscriptionsByTopic: bindOperation(listSubscriptionsByTopicOperation),
    /** List all tags added to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon Simple Notification Service Developer Guide. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Returns a list of the requester's topics. Each call returns a limited list of topics, up to 100. If there are more topics, a NextToken is also returned. Use the NextToken parameter in a new ListTopics call to get further results. This call returns one page. Use listTopicsPages to read subsequent pages. */
    listTopics: bindOperation(listTopicsOperation),
    /** Use this request to opt in a phone number that is opted out, which enables you to resume sending SMS messages to the number. */
    optInPhoneNumber: bindOperation(optInPhoneNumberOperation),
    /** Sends a message to an Amazon SNS topic, a text message (SMS message) directly to a phone number, or a message to a mobile platform endpoint (when you specify the TargetArn). */
    publish: bindOperation(publishOperation),
    /** Publishes up to 10 messages to the specified topic in a single batch. This is a batch version of the Publish API. If you try to send more than 10 messages in a single batch request, you will receive a TooManyEntriesInBatchRequest exception. */
    publishBatch: bindOperation(publishBatchOperation),
    /** Amazon SNS message data protection is no longer available to new customers. For more information and guidance on alternatives, see Amazon SNS message data protection availability change. Success means AWS accepted the request. */
    putDataProtectionPolicy: bindOperation(putDataProtectionPolicyOperation),
    /** Removes a statement from a topic's access control policy. Success means AWS accepted the request. */
    removePermission: bindOperation(removePermissionOperation),
    /** Sets the attributes for an endpoint for a device on one of the supported push notification services, such as GCM (Firebase Cloud Messaging) and APNS. For more information, see Using Amazon SNS Mobile Push Notifications. Success means AWS accepted the request. */
    setEndpointAttributes: bindOperation(setEndpointAttributesOperation),
    /** Sets the attributes of the platform application object for the supported push notification services, such as APNS and GCM (Firebase Cloud Messaging). For more information, see Using Amazon SNS Mobile Push Notifications. For information on configuring attributes for message delivery status, see Using Amazon SNS Application Attributes for Message Delivery Status. Success means AWS accepted the request. */
    setPlatformApplicationAttributes: bindOperation(
      setPlatformApplicationAttributesOperation,
    ),
    /** Use this request to set the default settings for sending SMS messages and receiving daily SMS usage reports. */
    setSMSAttributes: bindOperation(setSMSAttributesOperation),
    /** Allows a subscription owner to set an attribute of the subscription to a new value. Success means AWS accepted the request. */
    setSubscriptionAttributes: bindOperation(
      setSubscriptionAttributesOperation,
    ),
    /** Allows a topic owner to set an attribute of the topic to a new value. Success means AWS accepted the request. */
    setTopicAttributes: bindOperation(setTopicAttributesOperation),
    /** Subscribes an endpoint to an Amazon SNS topic. If the endpoint type is HTTP/S or email, or if the endpoint and the topic are not in the same Amazon Web Services account, the endpoint owner must run the ConfirmSubscription action to confirm the subscription. */
    subscribe: bindOperation(subscribeOperation),
    /** Add tags to the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes a subscription. If the subscription requires authentication for deletion, only the owner of the subscription or the topic's owner can unsubscribe, and an Amazon Web Services signature is required. If the Unsubscribe call does not require authentication and the requester is not the subscription owner, a final cancellation message is delivered to the endpoint, so that the endpoint owner can easily resubscribe to the topic if the Unsubscribe request was unintended. Success means AWS accepted the request. */
    unsubscribe: bindOperation(unsubscribeOperation),
    /** Remove tags from the specified Amazon SNS topic. For an overview, see Amazon SNS Tags in the Amazon SNS Developer Guide. */
    untagResource: bindOperation(untagResourceOperation),
    /** Verifies a destination phone number with a one-time password (OTP) for the calling Amazon Web Services account. */
    verifySMSSandboxPhoneNumber: bindOperation(
      verifySMSSandboxPhoneNumberOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEndpointsByPlatformApplicationPages: bindOperationPages(
      listEndpointsByPlatformApplicationOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOriginationNumbersPages: bindOperationPages(
      listOriginationNumbersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPhoneNumbersOptedOutPages: bindOperationPages(
      listPhoneNumbersOptedOutOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPlatformApplicationsPages: bindOperationPages(
      listPlatformApplicationsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSMSSandboxPhoneNumbersPages: bindOperationPages(
      listSMSSandboxPhoneNumbersOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsPages: bindOperationPages(listSubscriptionsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSubscriptionsByTopicPages: bindOperationPages(
      listSubscriptionsByTopicOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicsPages: bindOperationPages(listTopicsOperation),
  };
});
