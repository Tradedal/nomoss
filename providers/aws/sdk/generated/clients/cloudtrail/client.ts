import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import * as Schemas from "./schemas.js";

export const cloudTrailService: AwsServiceDefinition = {
  service: "com.amazonaws.cloudtrail#CloudTrail_20131101",
  version: "2013-11-01",
  protocol: "awsJson1_1",
  signingName: "cloudtrail",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov-global"],
        url: "https://cloudtrail-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cloudtrail.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudtrail-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudtrail-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudtrail-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudtrail-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudtrail-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudtrail-fips.{region}.api.amazonwebservices.eu",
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

const cloudTrailErrors = {
  ChannelARNInvalidException: {
    name: "ChannelARNInvalidException",
    code: "ChannelARNInvalid",
    retryable: null,
    schema: Schemas.ChannelARNInvalidException,
  },
  CloudTrailARNInvalidException: {
    name: "CloudTrailARNInvalidException",
    code: "CloudTrailARNInvalid",
    retryable: null,
    schema: Schemas.CloudTrailARNInvalidException,
  },
  EventDataStoreARNInvalidException: {
    name: "EventDataStoreARNInvalidException",
    code: "EventDataStoreARNInvalid",
    retryable: null,
    schema: Schemas.EventDataStoreARNInvalidException,
  },
  InactiveEventDataStoreException: {
    name: "InactiveEventDataStoreException",
    code: "InactiveEventDataStore",
    retryable: null,
    schema: Schemas.InactiveEventDataStoreException,
  },
  InvalidTagParameterException: {
    name: "InvalidTagParameterException",
    code: "InvalidTagParameter",
    retryable: null,
    schema: Schemas.InvalidTagParameterException,
  },
  InvalidTrailNameException: {
    name: "InvalidTrailNameException",
    code: "InvalidTrailName",
    retryable: null,
    schema: Schemas.InvalidTrailNameException,
  },
  NotOrganizationMasterAccountException: {
    name: "NotOrganizationMasterAccountException",
    code: "NotOrganizationMasterAccount",
    retryable: null,
    schema: Schemas.NotOrganizationMasterAccountException,
  },
  OperationNotPermittedException: {
    name: "OperationNotPermittedException",
    code: "OperationNotPermitted",
    retryable: null,
    schema: Schemas.OperationNotPermittedException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFound",
    retryable: null,
    schema: Schemas.ResourceNotFoundException,
  },
  ResourceTypeNotSupportedException: {
    name: "ResourceTypeNotSupportedException",
    code: "ResourceTypeNotSupported",
    retryable: null,
    schema: Schemas.ResourceTypeNotSupportedException,
  },
  TagsLimitExceededException: {
    name: "TagsLimitExceededException",
    code: "TagsLimitExceeded",
    retryable: null,
    schema: Schemas.TagsLimitExceededException,
  },
  UnsupportedOperationException: {
    name: "UnsupportedOperationException",
    code: "UnsupportedOperation",
    retryable: null,
    schema: Schemas.UnsupportedOperationException,
  },
  NoManagementAccountSLRExistsException: {
    name: "NoManagementAccountSLRExistsException",
    code: "NoManagementAccountSLRExists",
    retryable: null,
    schema: Schemas.NoManagementAccountSLRExistsException,
  },
  ChannelNotFoundException: {
    name: "ChannelNotFoundException",
    code: "ChannelNotFound",
    retryable: null,
    schema: Schemas.ChannelNotFoundException,
  },
  EventDataStoreNotFoundException: {
    name: "EventDataStoreNotFoundException",
    code: "EventDataStoreNotFound",
    retryable: null,
    schema: Schemas.EventDataStoreNotFoundException,
  },
  ConflictException: {
    name: "ConflictException",
    code: "ConflictException",
    retryable: null,
    schema: Schemas.ConflictException,
  },
  InactiveQueryException: {
    name: "InactiveQueryException",
    code: "InactiveQuery",
    retryable: null,
    schema: Schemas.InactiveQueryException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    code: "InvalidParameter",
    retryable: null,
    schema: Schemas.InvalidParameterException,
  },
  QueryIdNotFoundException: {
    name: "QueryIdNotFoundException",
    code: "QueryIdNotFound",
    retryable: null,
    schema: Schemas.QueryIdNotFoundException,
  },
  ChannelAlreadyExistsException: {
    name: "ChannelAlreadyExistsException",
    code: "ChannelAlreadyExists",
    retryable: null,
    schema: Schemas.ChannelAlreadyExistsException,
  },
  ChannelMaxLimitExceededException: {
    name: "ChannelMaxLimitExceededException",
    code: "ChannelMaxLimitExceeded",
    retryable: null,
    schema: Schemas.ChannelMaxLimitExceededException,
  },
  InvalidEventDataStoreCategoryException: {
    name: "InvalidEventDataStoreCategoryException",
    code: "InvalidEventDataStoreCategory",
    retryable: null,
    schema: Schemas.InvalidEventDataStoreCategoryException,
  },
  InvalidSourceException: {
    name: "InvalidSourceException",
    code: "InvalidSource",
    retryable: null,
    schema: Schemas.InvalidSourceException,
  },
  InsufficientEncryptionPolicyException: {
    name: "InsufficientEncryptionPolicyException",
    code: "InsufficientEncryptionPolicy",
    retryable: null,
    schema: Schemas.InsufficientEncryptionPolicyException,
  },
  InvalidQueryStatementException: {
    name: "InvalidQueryStatementException",
    code: "InvalidQueryStatement",
    retryable: null,
    schema: Schemas.InvalidQueryStatementException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    code: "ServiceQuotaExceeded",
    retryable: null,
    schema: Schemas.ServiceQuotaExceededException,
  },
  CloudTrailAccessNotEnabledException: {
    name: "CloudTrailAccessNotEnabledException",
    code: "CloudTrailAccessNotEnabled",
    retryable: null,
    schema: Schemas.CloudTrailAccessNotEnabledException,
  },
  EventDataStoreAlreadyExistsException: {
    name: "EventDataStoreAlreadyExistsException",
    code: "EventDataStoreAlreadyExists",
    retryable: null,
    schema: Schemas.EventDataStoreAlreadyExistsException,
  },
  EventDataStoreMaxLimitExceededException: {
    name: "EventDataStoreMaxLimitExceededException",
    code: "EventDataStoreMaxLimitExceeded",
    retryable: null,
    schema: Schemas.EventDataStoreMaxLimitExceededException,
  },
  InsufficientDependencyServiceAccessPermissionException: {
    name: "InsufficientDependencyServiceAccessPermissionException",
    code: "InsufficientDependencyServiceAccessPermission",
    retryable: null,
    schema: Schemas.InsufficientDependencyServiceAccessPermissionException,
  },
  InvalidEventSelectorsException: {
    name: "InvalidEventSelectorsException",
    code: "InvalidEventSelectors",
    retryable: null,
    schema: Schemas.InvalidEventSelectorsException,
  },
  InvalidKmsKeyIdException: {
    name: "InvalidKmsKeyIdException",
    code: "InvalidKmsKeyId",
    retryable: null,
    schema: Schemas.InvalidKmsKeyIdException,
  },
  KmsException: {
    name: "KmsException",
    code: "KmsException",
    retryable: null,
    schema: Schemas.KmsException,
  },
  KmsKeyNotFoundException: {
    name: "KmsKeyNotFoundException",
    code: "KmsKeyNotFound",
    retryable: null,
    schema: Schemas.KmsKeyNotFoundException,
  },
  OrganizationNotInAllFeaturesModeException: {
    name: "OrganizationNotInAllFeaturesModeException",
    code: "OrganizationNotInAllFeaturesMode",
    retryable: null,
    schema: Schemas.OrganizationNotInAllFeaturesModeException,
  },
  OrganizationsNotInUseException: {
    name: "OrganizationsNotInUseException",
    code: "OrganizationsNotInUse",
    retryable: null,
    schema: Schemas.OrganizationsNotInUseException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "ThrottlingException",
    retryable: null,
    schema: Schemas.ThrottlingException,
  },
  CloudTrailInvalidClientTokenIdException: {
    name: "CloudTrailInvalidClientTokenIdException",
    code: "CloudTrailInvalidClientTokenId",
    retryable: null,
    schema: Schemas.CloudTrailInvalidClientTokenIdException,
  },
  CloudWatchLogsDeliveryUnavailableException: {
    name: "CloudWatchLogsDeliveryUnavailableException",
    code: "CloudWatchLogsDeliveryUnavailable",
    retryable: null,
    schema: Schemas.CloudWatchLogsDeliveryUnavailableException,
  },
  InvalidCloudWatchLogsLogGroupArnException: {
    name: "InvalidCloudWatchLogsLogGroupArnException",
    code: "InvalidCloudWatchLogsLogGroupArn",
    retryable: null,
    schema: Schemas.InvalidCloudWatchLogsLogGroupArnException,
  },
  InvalidCloudWatchLogsRoleArnException: {
    name: "InvalidCloudWatchLogsRoleArnException",
    code: "InvalidCloudWatchLogsRoleArn",
    retryable: null,
    schema: Schemas.InvalidCloudWatchLogsRoleArnException,
  },
  InvalidParameterCombinationException: {
    name: "InvalidParameterCombinationException",
    code: "InvalidParameterCombinationError",
    retryable: null,
    schema: Schemas.InvalidParameterCombinationException,
  },
  InvalidS3BucketNameException: {
    name: "InvalidS3BucketNameException",
    code: "InvalidS3BucketName",
    retryable: null,
    schema: Schemas.InvalidS3BucketNameException,
  },
  InvalidS3PrefixException: {
    name: "InvalidS3PrefixException",
    code: "InvalidS3Prefix",
    retryable: null,
    schema: Schemas.InvalidS3PrefixException,
  },
  InvalidSnsTopicNameException: {
    name: "InvalidSnsTopicNameException",
    code: "InvalidSnsTopicName",
    retryable: null,
    schema: Schemas.InvalidSnsTopicNameException,
  },
  KmsKeyDisabledException: {
    name: "KmsKeyDisabledException",
    code: "KmsKeyDisabled",
    retryable: null,
    schema: Schemas.KmsKeyDisabledException,
  },
  TrailAlreadyExistsException: {
    name: "TrailAlreadyExistsException",
    code: "TrailAlreadyExists",
    retryable: null,
    schema: Schemas.TrailAlreadyExistsException,
  },
  InsufficientS3BucketPolicyException: {
    name: "InsufficientS3BucketPolicyException",
    code: "InsufficientS3BucketPolicy",
    retryable: null,
    schema: Schemas.InsufficientS3BucketPolicyException,
  },
  InsufficientSnsTopicPolicyException: {
    name: "InsufficientSnsTopicPolicyException",
    code: "InsufficientSnsTopicPolicy",
    retryable: null,
    schema: Schemas.InsufficientSnsTopicPolicyException,
  },
  MaximumNumberOfTrailsExceededException: {
    name: "MaximumNumberOfTrailsExceededException",
    code: "MaximumNumberOfTrailsExceeded",
    retryable: null,
    schema: Schemas.MaximumNumberOfTrailsExceededException,
  },
  S3BucketDoesNotExistException: {
    name: "S3BucketDoesNotExistException",
    code: "S3BucketDoesNotExist",
    retryable: null,
    schema: Schemas.S3BucketDoesNotExistException,
  },
  TrailNotProvidedException: {
    name: "TrailNotProvidedException",
    code: "TrailNotProvided",
    retryable: null,
    schema: Schemas.TrailNotProvidedException,
  },
  ChannelExistsForEDSException: {
    name: "ChannelExistsForEDSException",
    code: "ChannelExistsForEDS",
    retryable: null,
    schema: Schemas.ChannelExistsForEDSException,
  },
  EventDataStoreFederationEnabledException: {
    name: "EventDataStoreFederationEnabledException",
    code: "EventDataStoreFederationEnabled",
    retryable: null,
    schema: Schemas.EventDataStoreFederationEnabledException,
  },
  EventDataStoreHasOngoingImportException: {
    name: "EventDataStoreHasOngoingImportException",
    code: "EventDataStoreHasOngoingImport",
    retryable: null,
    schema: Schemas.EventDataStoreHasOngoingImportException,
  },
  EventDataStoreTerminationProtectedException: {
    name: "EventDataStoreTerminationProtectedException",
    code: "EventDataStoreTerminationProtectedException",
    retryable: null,
    schema: Schemas.EventDataStoreTerminationProtectedException,
  },
  ResourceARNNotValidException: {
    name: "ResourceARNNotValidException",
    code: "ResourceARNNotValid",
    retryable: null,
    schema: Schemas.ResourceARNNotValidException,
  },
  ResourcePolicyNotFoundException: {
    name: "ResourcePolicyNotFoundException",
    code: "ResourcePolicyNotFound",
    retryable: null,
    schema: Schemas.ResourcePolicyNotFoundException,
  },
  InvalidHomeRegionException: {
    name: "InvalidHomeRegionException",
    code: "InvalidHomeRegion",
    retryable: null,
    schema: Schemas.InvalidHomeRegionException,
  },
  TrailNotFoundException: {
    name: "TrailNotFoundException",
    code: "TrailNotFound",
    retryable: null,
    schema: Schemas.TrailNotFoundException,
  },
  AccountNotRegisteredException: {
    name: "AccountNotRegisteredException",
    code: "AccountNotRegistered",
    retryable: null,
    schema: Schemas.AccountNotRegisteredException,
  },
  NotOrganizationManagementAccountException: {
    name: "NotOrganizationManagementAccountException",
    code: "NotOrganizationManagementAccount",
    retryable: null,
    schema: Schemas.NotOrganizationManagementAccountException,
  },
  AccountNotFoundException: {
    name: "AccountNotFoundException",
    code: "AccountNotFound",
    retryable: null,
    schema: Schemas.AccountNotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModification",
    retryable: null,
    schema: Schemas.ConcurrentModificationException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    code: "ResourceAccessDenied",
    retryable: null,
    schema: Schemas.AccessDeniedException,
  },
  GenerateResponseException: {
    name: "GenerateResponseException",
    code: "GenerateResponse",
    retryable: null,
    schema: Schemas.GenerateResponseException,
  },
  InvalidEventDataStoreStatusException: {
    name: "InvalidEventDataStoreStatusException",
    code: "InvalidEventDataStoreStatus",
    retryable: null,
    schema: Schemas.InvalidEventDataStoreStatusException,
  },
  ImportNotFoundException: {
    name: "ImportNotFoundException",
    code: "ImportNotFound",
    retryable: null,
    schema: Schemas.ImportNotFoundException,
  },
  InsightNotEnabledException: {
    name: "InsightNotEnabledException",
    code: "InsightNotEnabled",
    retryable: null,
    schema: Schemas.InsightNotEnabledException,
  },
  InvalidMaxResultsException: {
    name: "InvalidMaxResultsException",
    code: "InvalidMaxResults",
    retryable: null,
    schema: Schemas.InvalidMaxResultsException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    code: "InvalidNextToken",
    retryable: null,
    schema: Schemas.InvalidNextTokenException,
  },
  InvalidTimeRangeException: {
    name: "InvalidTimeRangeException",
    code: "InvalidTimeRange",
    retryable: null,
    schema: Schemas.InvalidTimeRangeException,
  },
  InvalidTokenException: {
    name: "InvalidTokenException",
    code: "InvalidToken",
    retryable: null,
    schema: Schemas.InvalidTokenException,
  },
  InvalidDateRangeException: {
    name: "InvalidDateRangeException",
    code: "InvalidDateRange",
    retryable: null,
    schema: Schemas.InvalidDateRangeException,
  },
  InvalidQueryStatusException: {
    name: "InvalidQueryStatusException",
    code: "InvalidQueryStatus",
    retryable: null,
    schema: Schemas.InvalidQueryStatusException,
  },
  InvalidEventCategoryException: {
    name: "InvalidEventCategoryException",
    code: "InvalidEventCategory",
    retryable: null,
    schema: Schemas.InvalidEventCategoryException,
  },
  InvalidLookupAttributesException: {
    name: "InvalidLookupAttributesException",
    code: "InvalidLookupAttributes",
    retryable: null,
    schema: Schemas.InvalidLookupAttributesException,
  },
  InsufficientIAMAccessPermissionException: {
    name: "InsufficientIAMAccessPermissionException",
    code: "InsufficientIAMAccessPermission",
    retryable: null,
    schema: Schemas.InsufficientIAMAccessPermissionException,
  },
  InvalidInsightSelectorsException: {
    name: "InvalidInsightSelectorsException",
    code: "InvalidInsightSelectors",
    retryable: null,
    schema: Schemas.InvalidInsightSelectorsException,
  },
  ResourcePolicyNotValidException: {
    name: "ResourcePolicyNotValidException",
    code: "ResourcePolicyNotValid",
    retryable: null,
    schema: Schemas.ResourcePolicyNotValidException,
  },
  AccountRegisteredException: {
    name: "AccountRegisteredException",
    code: "AccountRegistered",
    retryable: null,
    schema: Schemas.AccountRegisteredException,
  },
  CannotDelegateManagementAccountException: {
    name: "CannotDelegateManagementAccountException",
    code: "CannotDelegateManagementAccount",
    retryable: null,
    schema: Schemas.CannotDelegateManagementAccountException,
  },
  DelegatedAdminAccountLimitExceededException: {
    name: "DelegatedAdminAccountLimitExceededException",
    code: "DelegatedAdminAccountLimitExceeded",
    retryable: null,
    schema: Schemas.DelegatedAdminAccountLimitExceededException,
  },
  AccountHasOngoingImportException: {
    name: "AccountHasOngoingImportException",
    code: "AccountHasOngoingImport",
    retryable: null,
    schema: Schemas.AccountHasOngoingImportException,
  },
  InvalidImportSourceException: {
    name: "InvalidImportSourceException",
    code: "InvalidImportSource",
    retryable: null,
    schema: Schemas.InvalidImportSourceException,
  },
  MaxConcurrentQueriesException: {
    name: "MaxConcurrentQueriesException",
    code: "MaxConcurrentQueries",
    retryable: null,
    schema: Schemas.MaxConcurrentQueriesException,
  },
};

const addTagsOperation = {
  name: "AddTags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.AddTags",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.AddTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.AddTagsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.ChannelARNInvalidException,
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidTagParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ResourceTypeNotSupportedException,
    cloudTrailErrors.TagsLimitExceededException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.ChannelNotFoundException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const cancelQueryOperation = {
  name: "CancelQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.CancelQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CancelQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CancelQueryRequest,
  output: Schemas.CancelQueryResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InactiveQueryException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.QueryIdNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const createChannelOperation = {
  name: "CreateChannel",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.CreateChannel",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateChannelRequest,
  output: Schemas.CreateChannelResponse,
  errors: [
    cloudTrailErrors.ChannelAlreadyExistsException,
    cloudTrailErrors.ChannelMaxLimitExceededException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidSourceException,
    cloudTrailErrors.InvalidTagParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.TagsLimitExceededException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const createDashboardOperation = {
  name: "CreateDashboard",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.CreateDashboard",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateDashboardRequest,
  output: Schemas.CreateDashboardResponse,
  errors: [
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidQueryStatementException,
    cloudTrailErrors.InvalidTagParameterException,
    cloudTrailErrors.ServiceQuotaExceededException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const createEventDataStoreOperation = {
  name: "CreateEventDataStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.CreateEventDataStore",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateEventDataStoreRequest,
  output: Schemas.CreateEventDataStoreResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.EventDataStoreAlreadyExistsException,
    cloudTrailErrors.EventDataStoreMaxLimitExceededException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidEventSelectorsException,
    cloudTrailErrors.InvalidKmsKeyIdException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidTagParameterException,
    cloudTrailErrors.KmsException,
    cloudTrailErrors.KmsKeyNotFoundException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.OrganizationsNotInUseException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const createTrailOperation = {
  name: "CreateTrail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.CreateTrail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.CreateTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.CreateTrailRequest,
  output: Schemas.CreateTrailResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.CloudTrailInvalidClientTokenIdException,
    cloudTrailErrors.CloudWatchLogsDeliveryUnavailableException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidCloudWatchLogsLogGroupArnException,
    cloudTrailErrors.InvalidCloudWatchLogsRoleArnException,
    cloudTrailErrors.InvalidKmsKeyIdException,
    cloudTrailErrors.InvalidParameterCombinationException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidS3BucketNameException,
    cloudTrailErrors.InvalidS3PrefixException,
    cloudTrailErrors.InvalidSnsTopicNameException,
    cloudTrailErrors.InvalidTagParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.KmsException,
    cloudTrailErrors.KmsKeyDisabledException,
    cloudTrailErrors.KmsKeyNotFoundException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.TagsLimitExceededException,
    cloudTrailErrors.TrailAlreadyExistsException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.InsufficientS3BucketPolicyException,
    cloudTrailErrors.InsufficientSnsTopicPolicyException,
    cloudTrailErrors.MaximumNumberOfTrailsExceededException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.OrganizationsNotInUseException,
    cloudTrailErrors.S3BucketDoesNotExistException,
    cloudTrailErrors.TrailNotProvidedException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const deleteChannelOperation = {
  name: "DeleteChannel",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DeleteChannel",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteChannelRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.ChannelARNInvalidException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ChannelNotFoundException,
  ],
} as const;

const deleteDashboardOperation = {
  name: "DeleteDashboard",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DeleteDashboard",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteDashboardRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const deleteEventDataStoreOperation = {
  name: "DeleteEventDataStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DeleteEventDataStore",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteEventDataStoreRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.ChannelExistsForEDSException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.EventDataStoreFederationEnabledException,
    cloudTrailErrors.EventDataStoreHasOngoingImportException,
    cloudTrailErrors.EventDataStoreTerminationProtectedException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const deleteResourcePolicyOperation = {
  name: "DeleteResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DeleteResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteResourcePolicyRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.ResourceARNNotValidException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ResourceTypeNotSupportedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ResourcePolicyNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const deleteTrailOperation = {
  name: "DeleteTrail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DeleteTrail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeleteTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeleteTrailRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const deregisterOrganizationDelegatedAdminOperation = {
  name: "DeregisterOrganizationDelegatedAdmin",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DeregisterOrganizationDelegatedAdminRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DeregisterOrganizationDelegatedAdminRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.AccountNotRegisteredException,
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NotOrganizationManagementAccountException,
    cloudTrailErrors.AccountNotFoundException,
    cloudTrailErrors.OrganizationsNotInUseException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const describeQueryOperation = {
  name: "DescribeQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DescribeQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeQueryRequest,
  output: Schemas.DescribeQueryResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.QueryIdNotFoundException,
  ],
} as const;

const describeTrailsOperation = {
  name: "DescribeTrails",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DescribeTrails",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DescribeTrailsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DescribeTrailsRequest,
  output: Schemas.DescribeTrailsResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
  ],
} as const;

const disableFederationOperation = {
  name: "DisableFederation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.DisableFederation",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.DisableFederationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.DisableFederationRequest,
  output: Schemas.DisableFederationResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.ConcurrentModificationException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.AccessDeniedException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.OrganizationsNotInUseException,
  ],
} as const;

const enableFederationOperation = {
  name: "EnableFederation",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.EnableFederation",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.EnableFederationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.EnableFederationRequest,
  output: Schemas.EnableFederationResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.ConcurrentModificationException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.EventDataStoreFederationEnabledException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.AccessDeniedException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.OrganizationsNotInUseException,
  ],
} as const;

const generateQueryOperation = {
  name: "GenerateQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GenerateQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GenerateQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GenerateQueryRequest,
  output: Schemas.GenerateQueryResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.GenerateResponseException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const getChannelOperation = {
  name: "GetChannel",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetChannel",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetChannelRequest,
  output: Schemas.GetChannelResponse,
  errors: [
    cloudTrailErrors.ChannelARNInvalidException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ChannelNotFoundException,
  ],
} as const;

const getDashboardOperation = {
  name: "GetDashboard",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetDashboard",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetDashboardRequest,
  output: Schemas.GetDashboardResponse,
  errors: [
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const getEventConfigurationOperation = {
  name: "GetEventConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetEventConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetEventConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetEventConfigurationRequest,
  output: Schemas.GetEventConfigurationResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidEventDataStoreStatusException,
    cloudTrailErrors.InvalidParameterCombinationException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.TrailNotFoundException,
  ],
} as const;

const getEventDataStoreOperation = {
  name: "GetEventDataStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetEventDataStore",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetEventDataStoreRequest,
  output: Schemas.GetEventDataStoreResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const getEventSelectorsOperation = {
  name: "GetEventSelectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetEventSelectors",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetEventSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetEventSelectorsRequest,
  output: Schemas.GetEventSelectorsResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.TrailNotFoundException,
  ],
} as const;

const getImportOperation = {
  name: "GetImport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetImport",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetImportRequest,
  output: Schemas.GetImportResponse,
  errors: [
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ImportNotFoundException,
  ],
} as const;

const getInsightSelectorsOperation = {
  name: "GetInsightSelectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetInsightSelectors",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetInsightSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetInsightSelectorsRequest,
  output: Schemas.GetInsightSelectorsResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InsightNotEnabledException,
    cloudTrailErrors.InvalidParameterCombinationException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const getQueryResultsOperation = {
  name: "GetQueryResults",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetQueryResults",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.GetQueryResultsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetQueryResultsRequest,
  output: Schemas.GetQueryResultsResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidMaxResultsException,
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.QueryIdNotFoundException,
  ],
} as const;

const getResourcePolicyOperation = {
  name: "GetResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetResourcePolicyRequest,
  output: Schemas.GetResourcePolicyResponse,
  errors: [
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.ResourceARNNotValidException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ResourceTypeNotSupportedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ResourcePolicyNotFoundException,
  ],
} as const;

const getTrailOperation = {
  name: "GetTrail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetTrail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetTrailRequest,
  output: Schemas.GetTrailResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.TrailNotFoundException,
  ],
} as const;

const getTrailStatusOperation = {
  name: "GetTrailStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.GetTrailStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.GetTrailStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.GetTrailStatusRequest,
  output: Schemas.GetTrailStatusResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.TrailNotFoundException,
  ],
} as const;

const listChannelsOperation = {
  name: "ListChannels",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListChannels",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListChannelsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListChannelsRequest,
  output: Schemas.ListChannelsResponse,
  errors: [
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const listDashboardsOperation = {
  name: "ListDashboards",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListDashboards",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.ListDashboardsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListDashboardsRequest,
  output: Schemas.ListDashboardsResponse,
  errors: [cloudTrailErrors.UnsupportedOperationException],
} as const;

const listEventDataStoresOperation = {
  name: "ListEventDataStores",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListEventDataStores",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListEventDataStoresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListEventDataStoresRequest,
  output: Schemas.ListEventDataStoresResponse,
  errors: [
    cloudTrailErrors.InvalidMaxResultsException,
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
  ],
} as const;

const listImportFailuresOperation = {
  name: "ListImportFailures",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListImportFailures",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListImportFailuresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListImportFailuresRequest,
  output: Schemas.ListImportFailuresResponse,
  errors: [
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const listImportsOperation = {
  name: "ListImports",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListImports",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListImportsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListImportsRequest,
  output: Schemas.ListImportsResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const listInsightsDataOperation = {
  name: "ListInsightsData",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListInsightsData",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListInsightsDataRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListInsightsDataRequest,
  output: Schemas.ListInsightsDataResponse,
  errors: [
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const listInsightsMetricDataOperation = {
  name: "ListInsightsMetricData",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListInsightsMetricData",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListInsightsMetricDataRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListInsightsMetricDataRequest,
  output: Schemas.ListInsightsMetricDataResponse,
  errors: [
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const listPublicKeysOperation = {
  name: "ListPublicKeys",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListPublicKeys",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListPublicKeysRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListPublicKeysRequest,
  output: Schemas.ListPublicKeysResponse,
  errors: [
    cloudTrailErrors.InvalidTimeRangeException,
    cloudTrailErrors.InvalidTokenException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const listQueriesOperation = {
  name: "ListQueries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListQueries",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListQueriesRequest,
  output: Schemas.ListQueriesResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidDateRangeException,
    cloudTrailErrors.InvalidMaxResultsException,
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidQueryStatusException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const listTagsOperation = {
  name: "ListTags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListTags",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListTagsRequest,
  output: Schemas.ListTagsResponse,
  errors: [
    cloudTrailErrors.ChannelARNInvalidException,
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidTokenException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ResourceTypeNotSupportedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const listTrailsOperation = {
  name: "ListTrails",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.ListTrails",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.ListTrailsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.ListTrailsRequest,
  output: Schemas.ListTrailsResponse,
  errors: [
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const lookupEventsOperation = {
  name: "LookupEvents",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.LookupEvents",
    "content-type": "application/x-amz-json-1.1",
  },
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: Schemas.LookupEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.LookupEventsRequest,
  output: Schemas.LookupEventsResponse,
  errors: [
    cloudTrailErrors.InvalidEventCategoryException,
    cloudTrailErrors.InvalidLookupAttributesException,
    cloudTrailErrors.InvalidMaxResultsException,
    cloudTrailErrors.InvalidNextTokenException,
    cloudTrailErrors.InvalidTimeRangeException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const putEventConfigurationOperation = {
  name: "PutEventConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.PutEventConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutEventConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutEventConfigurationRequest,
  output: Schemas.PutEventConfigurationResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InsufficientIAMAccessPermissionException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidEventDataStoreStatusException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidParameterCombinationException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const putEventSelectorsOperation = {
  name: "PutEventSelectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.PutEventSelectors",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutEventSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutEventSelectorsRequest,
  output: Schemas.PutEventSelectorsResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidEventSelectorsException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const putInsightSelectorsOperation = {
  name: "PutInsightSelectors",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.PutInsightSelectors",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutInsightSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutInsightSelectorsRequest,
  output: Schemas.PutInsightSelectorsResponse,
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidInsightSelectorsException,
    cloudTrailErrors.InvalidParameterCombinationException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.KmsException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.InsufficientS3BucketPolicyException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.S3BucketDoesNotExistException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const putResourcePolicyOperation = {
  name: "PutResourcePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.PutResourcePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.PutResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.PutResourcePolicyRequest,
  output: Schemas.PutResourcePolicyResponse,
  errors: [
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.ResourceARNNotValidException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ResourcePolicyNotValidException,
    cloudTrailErrors.ResourceTypeNotSupportedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const registerOrganizationDelegatedAdminOperation = {
  name: "RegisterOrganizationDelegatedAdmin",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.RegisterOrganizationDelegatedAdmin",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.RegisterOrganizationDelegatedAdminRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.RegisterOrganizationDelegatedAdminRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.AccountRegisteredException,
    cloudTrailErrors.CannotDelegateManagementAccountException,
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.DelegatedAdminAccountLimitExceededException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InsufficientIAMAccessPermissionException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NotOrganizationManagementAccountException,
    cloudTrailErrors.AccountNotFoundException,
    cloudTrailErrors.OrganizationsNotInUseException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const removeTagsOperation = {
  name: "RemoveTags",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.RemoveTags",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.RemoveTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.RemoveTagsRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.ChannelARNInvalidException,
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidTagParameterException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ResourceTypeNotSupportedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.ChannelNotFoundException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const restoreEventDataStoreOperation = {
  name: "RestoreEventDataStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.RestoreEventDataStore",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.RestoreEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.RestoreEventDataStoreRequest,
  output: Schemas.RestoreEventDataStoreResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.EventDataStoreMaxLimitExceededException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidEventDataStoreStatusException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.OrganizationsNotInUseException,
  ],
} as const;

const searchSampleQueriesOperation = {
  name: "SearchSampleQueries",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.SearchSampleQueries",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.SearchSampleQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.SearchSampleQueriesRequest,
  output: Schemas.SearchSampleQueriesResponse,
  errors: [
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
  ],
} as const;

const startDashboardRefreshOperation = {
  name: "StartDashboardRefresh",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StartDashboardRefresh",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StartDashboardRefreshRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StartDashboardRefreshRequest,
  output: Schemas.StartDashboardRefreshResponse,
  errors: [
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ServiceQuotaExceededException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const startEventDataStoreIngestionOperation = {
  name: "StartEventDataStoreIngestion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StartEventDataStoreIngestion",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StartEventDataStoreIngestionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StartEventDataStoreIngestionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidEventDataStoreStatusException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const startImportOperation = {
  name: "StartImport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StartImport",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StartImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StartImportRequest,
  output: Schemas.StartImportResponse,
  errors: [
    cloudTrailErrors.AccountHasOngoingImportException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidEventDataStoreStatusException,
    cloudTrailErrors.InvalidImportSourceException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ImportNotFoundException,
  ],
} as const;

const startLoggingOperation = {
  name: "StartLogging",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StartLogging",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StartLoggingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StartLoggingRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const startQueryOperation = {
  name: "StartQuery",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StartQuery",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StartQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StartQueryRequest,
  output: Schemas.StartQueryResponse,
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidQueryStatementException,
    cloudTrailErrors.InvalidS3BucketNameException,
    cloudTrailErrors.InvalidS3PrefixException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.InsufficientS3BucketPolicyException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.S3BucketDoesNotExistException,
    cloudTrailErrors.MaxConcurrentQueriesException,
  ],
} as const;

const stopEventDataStoreIngestionOperation = {
  name: "StopEventDataStoreIngestion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StopEventDataStoreIngestion",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StopEventDataStoreIngestionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StopEventDataStoreIngestionRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidEventDataStoreStatusException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const stopImportOperation = {
  name: "StopImport",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StopImport",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StopImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StopImportRequest,
  output: Schemas.StopImportResponse,
  errors: [
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ImportNotFoundException,
  ],
} as const;

const stopLoggingOperation = {
  name: "StopLogging",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.StopLogging",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.StopLoggingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.StopLoggingRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const updateChannelOperation = {
  name: "UpdateChannel",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.UpdateChannel",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateChannelRequest,
  output: Schemas.UpdateChannelResponse,
  errors: [
    cloudTrailErrors.ChannelAlreadyExistsException,
    cloudTrailErrors.ChannelARNInvalidException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InvalidEventDataStoreCategoryException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.ChannelNotFoundException,
    cloudTrailErrors.EventDataStoreNotFoundException,
  ],
} as const;

const updateDashboardOperation = {
  name: "UpdateDashboard",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.UpdateDashboard",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateDashboardRequest,
  output: Schemas.UpdateDashboardResponse,
  errors: [
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidQueryStatementException,
    cloudTrailErrors.ResourceNotFoundException,
    cloudTrailErrors.ServiceQuotaExceededException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.ConflictException,
  ],
} as const;

const updateEventDataStoreOperation = {
  name: "UpdateEventDataStore",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.UpdateEventDataStore",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateEventDataStoreRequest,
  output: Schemas.UpdateEventDataStoreResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.EventDataStoreAlreadyExistsException,
    cloudTrailErrors.EventDataStoreARNInvalidException,
    cloudTrailErrors.EventDataStoreHasOngoingImportException,
    cloudTrailErrors.InactiveEventDataStoreException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidEventSelectorsException,
    cloudTrailErrors.InvalidInsightSelectorsException,
    cloudTrailErrors.InvalidKmsKeyIdException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.KmsException,
    cloudTrailErrors.KmsKeyNotFoundException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.EventDataStoreNotFoundException,
    cloudTrailErrors.OrganizationsNotInUseException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

const updateTrailOperation = {
  name: "UpdateTrail",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CloudTrail_20131101.UpdateTrail",
    "content-type": "application/x-amz-json-1.1",
  },
  requestFields: {
    payload: Schemas.UpdateTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: Schemas.UpdateTrailRequest,
  output: Schemas.UpdateTrailResponse,
  errors: [
    cloudTrailErrors.CloudTrailAccessNotEnabledException,
    cloudTrailErrors.CloudTrailARNInvalidException,
    cloudTrailErrors.CloudTrailInvalidClientTokenIdException,
    cloudTrailErrors.CloudWatchLogsDeliveryUnavailableException,
    cloudTrailErrors.InsufficientDependencyServiceAccessPermissionException,
    cloudTrailErrors.InsufficientEncryptionPolicyException,
    cloudTrailErrors.InvalidCloudWatchLogsLogGroupArnException,
    cloudTrailErrors.InvalidCloudWatchLogsRoleArnException,
    cloudTrailErrors.InvalidEventSelectorsException,
    cloudTrailErrors.InvalidHomeRegionException,
    cloudTrailErrors.InvalidKmsKeyIdException,
    cloudTrailErrors.InvalidParameterCombinationException,
    cloudTrailErrors.InvalidParameterException,
    cloudTrailErrors.InvalidS3BucketNameException,
    cloudTrailErrors.InvalidS3PrefixException,
    cloudTrailErrors.InvalidSnsTopicNameException,
    cloudTrailErrors.InvalidTrailNameException,
    cloudTrailErrors.KmsException,
    cloudTrailErrors.KmsKeyDisabledException,
    cloudTrailErrors.KmsKeyNotFoundException,
    cloudTrailErrors.NotOrganizationMasterAccountException,
    cloudTrailErrors.OperationNotPermittedException,
    cloudTrailErrors.OrganizationNotInAllFeaturesModeException,
    cloudTrailErrors.UnsupportedOperationException,
    cloudTrailErrors.InsufficientS3BucketPolicyException,
    cloudTrailErrors.InsufficientSnsTopicPolicyException,
    cloudTrailErrors.NoManagementAccountSLRExistsException,
    cloudTrailErrors.OrganizationsNotInUseException,
    cloudTrailErrors.S3BucketDoesNotExistException,
    cloudTrailErrors.TrailNotFoundException,
    cloudTrailErrors.TrailNotProvidedException,
    cloudTrailErrors.ConflictException,
    cloudTrailErrors.ThrottlingException,
  ],
} as const;

/** The makeCloudTrailClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudTrailClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudTrailService);
  const bindOperationPages = aws.bindOperationPages(cloudTrailService);
  return {
    /** Adds one or more tags to a trail, event data store, dashboard, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home Region). Success means AWS accepted the request. */
    addTags: bindOperation(addTagsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    cancelQuery: bindOperation(cancelQueryOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    createChannel: bindOperation(createChannelOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    createDashboard: bindOperation(createDashboardOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    createEventDataStore: bindOperation(createEventDataStoreOperation),
    /** Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket. */
    createTrail: bindOperation(createTrailOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
    deleteChannel: bindOperation(deleteChannelOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
    deleteDashboard: bindOperation(deleteDashboardOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
    deleteEventDataStore: bindOperation(deleteEventDataStoreOperation),
    /** Deletes the resource-based policy attached to the CloudTrail event data store, dashboard, or channel. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation),
    /** Deletes a trail. This operation must be called from the Region in which the trail was created. DeleteTrail cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. Success means AWS accepted the request. */
    deleteTrail: bindOperation(deleteTrailOperation),
    /** Removes CloudTrail delegated administrator permissions from a member account in an organization. Success means AWS accepted the request. */
    deregisterOrganizationDelegatedAdmin: bindOperation(
      deregisterOrganizationDelegatedAdminOperation,
    ),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    describeQuery: bindOperation(describeQueryOperation),
    /** Retrieves settings for one or more trails associated with the current Region for your account. */
    describeTrails: bindOperation(describeTrailsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    disableFederation: bindOperation(disableFederationOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    enableFederation: bindOperation(enableFederationOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    generateQuery: bindOperation(generateQueryOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    getChannel: bindOperation(getChannelOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    getDashboard: bindOperation(getDashboardOperation),
    /** Retrieves the current event configuration settings for the specified event data store or trail. The response includes maximum event size configuration, the context key selectors configured for the event data store, and any aggregation settings configured for the trail. */
    getEventConfiguration: bindOperation(getEventConfigurationOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    getEventDataStore: bindOperation(getEventDataStoreOperation),
    /** Describes the settings for the event selectors that you configured for your trail. The information returned for your event selectors includes the following: */
    getEventSelectors: bindOperation(getEventSelectorsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    getImport: bindOperation(getImportOperation),
    /** Describes the settings for the Insights event selectors that you configured for your trail or event data store. GetInsightSelectors shows if CloudTrail Insights logging is enabled and which Insights types are configured with corresponding event categories. If you run GetInsightSelectors on a trail or event data store that does not have Insights events enabled, the operation throws the exception InsightNotEnabledException */
    getInsightSelectors: bindOperation(getInsightSelectorsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
    getQueryResults: bindOperation(getQueryResultsOperation),
    /** Retrieves the JSON text of the resource-based policy document attached to the CloudTrail event data store, dashboard, or channel. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation),
    /** Returns settings information for a specified trail. */
    getTrail: bindOperation(getTrailOperation),
    /** Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single Region. To return trail status from all Regions, you must call the operation on each Region. */
    getTrailStatus: bindOperation(getTrailStatusOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listChannelsPages to read subsequent pages. */
    listChannels: bindOperation(listChannelsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    listDashboards: bindOperation(listDashboardsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listEventDataStoresPages to read subsequent pages. */
    listEventDataStores: bindOperation(listEventDataStoresOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listImportFailuresPages to read subsequent pages. */
    listImportFailures: bindOperation(listImportFailuresOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listImportsPages to read subsequent pages. */
    listImports: bindOperation(listImportsOperation),
    /** Returns Insights events generated on a trail that logs data events. You can list Insights events that occurred in a Region within the last 90 days. This call returns one page. Use listInsightsDataPages to read subsequent pages. */
    listInsightsData: bindOperation(listInsightsDataOperation),
    /** Returns Insights metrics data for trails that have enabled Insights. The request must include the EventSource, EventName, and InsightType parameters. This call returns one page. Use listInsightsMetricDataPages to read subsequent pages. */
    listInsightsMetricData: bindOperation(listInsightsMetricDataOperation),
    /** Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
    listPublicKeys: bindOperation(listPublicKeysOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listQueriesPages to read subsequent pages. */
    listQueries: bindOperation(listQueriesOperation),
    /** Lists the tags for the specified trails, event data stores, dashboards, or channels in the current Region. This call returns one page. Use listTagsPages to read subsequent pages. */
    listTags: bindOperation(listTagsOperation),
    /** Lists trails that are in the current account. This call returns one page. Use listTrailsPages to read subsequent pages. */
    listTrails: bindOperation(listTrailsOperation),
    /** Looks up management events or CloudTrail Insights events that are captured by CloudTrail. You can look up events that occurred in a Region within the last 90 days. This call returns one page. Use lookupEventsPages to read subsequent pages. */
    lookupEvents: bindOperation(lookupEventsOperation),
    /** Updates the event configuration settings for the specified event data store or trail. This operation supports updating the maximum event size, adding or modifying context key selectors for event data store, and configuring aggregation settings for the trail. */
    putEventConfiguration: bindOperation(putEventConfigurationOperation),
    /** Configures event selectors (also referred to as basic event selectors) or advanced event selectors for your trail. You can use either AdvancedEventSelectors or EventSelectors, but not both. If you apply AdvancedEventSelectors to a trail, any existing EventSelectors are overwritten. */
    putEventSelectors: bindOperation(putEventSelectorsOperation),
    /** Lets you enable Insights event logging on specific event categories by specifying the Insights selectors that you want to enable on an existing trail or event data store. You also use PutInsightSelectors to turn off Insights event logging, by passing an empty list of Insights types. The valid Insights event types are ApiErrorRateInsight and ApiCallRateInsight, and valid EventCategories are Management and Data. */
    putInsightSelectors: bindOperation(putInsightSelectorsOperation),
    /** Attaches a resource-based permission policy to a CloudTrail event data store, dashboard, or channel. For more information about resource-based policies, see CloudTrail resource-based policy examples in the CloudTrail User Guide. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation),
    /** Registers an organization’s member account as the CloudTrail delegated administrator. Success means AWS accepted the request. */
    registerOrganizationDelegatedAdmin: bindOperation(
      registerOrganizationDelegatedAdminOperation,
    ),
    /** Removes the specified tags from a trail, event data store, dashboard, or channel. Success means AWS accepted the request. */
    removeTags: bindOperation(removeTagsOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    restoreEventDataStore: bindOperation(restoreEventDataStoreOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    searchSampleQueries: bindOperation(searchSampleQueriesOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    startDashboardRefresh: bindOperation(startDashboardRefreshOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
    startEventDataStoreIngestion: bindOperation(
      startEventDataStoreIngestionOperation,
    ),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    startImport: bindOperation(startImportOperation),
    /** Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all Regions, this operation must be called from the Region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. Success means AWS accepted the request. */
    startLogging: bindOperation(startLoggingOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    startQuery: bindOperation(startQueryOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
    stopEventDataStoreIngestion: bindOperation(
      stopEventDataStoreIngestionOperation,
    ),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    stopImport: bindOperation(stopImportOperation),
    /** Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all Regions, this operation must be called from the Region in which the trail was created, or an InvalidHomeRegionException will occur. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail enabled in all Regions. Success means AWS accepted the request. */
    stopLogging: bindOperation(stopLoggingOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    updateChannel: bindOperation(updateChannelOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    updateDashboard: bindOperation(updateDashboardOperation),
    /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
    updateEventDataStore: bindOperation(updateEventDataStoreOperation),
    /** Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. UpdateTrail must be called from the Region in which the trail was created; otherwise, an InvalidHomeRegionException is thrown. */
    updateTrail: bindOperation(updateTrailOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getQueryResultsPages: bindOperationPages(getQueryResultsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChannelsPages: bindOperationPages(listChannelsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEventDataStoresPages: bindOperationPages(listEventDataStoresOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportFailuresPages: bindOperationPages(listImportFailuresOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportsPages: bindOperationPages(listImportsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInsightsDataPages: bindOperationPages(listInsightsDataOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInsightsMetricDataPages: bindOperationPages(
      listInsightsMetricDataOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPublicKeysPages: bindOperationPages(listPublicKeysOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueriesPages: bindOperationPages(listQueriesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsPages: bindOperationPages(listTagsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrailsPages: bindOperationPages(listTrailsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    lookupEventsPages: bindOperationPages(lookupEventsOperation),
  };
});
