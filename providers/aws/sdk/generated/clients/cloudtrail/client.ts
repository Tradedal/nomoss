import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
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

const cloudTrailErrorChannelARNInvalidException = {
  name: "ChannelARNInvalidException",
  code: "ChannelARNInvalid",
  retryable: null,
  schema: Schemas.ChannelARNInvalidException,
};

const cloudTrailErrorCloudTrailARNInvalidException = {
  name: "CloudTrailARNInvalidException",
  code: "CloudTrailARNInvalid",
  retryable: null,
  schema: Schemas.CloudTrailARNInvalidException,
};

const cloudTrailErrorEventDataStoreARNInvalidException = {
  name: "EventDataStoreARNInvalidException",
  code: "EventDataStoreARNInvalid",
  retryable: null,
  schema: Schemas.EventDataStoreARNInvalidException,
};

const cloudTrailErrorInactiveEventDataStoreException = {
  name: "InactiveEventDataStoreException",
  code: "InactiveEventDataStore",
  retryable: null,
  schema: Schemas.InactiveEventDataStoreException,
};

const cloudTrailErrorInvalidTagParameterException = {
  name: "InvalidTagParameterException",
  code: "InvalidTagParameter",
  retryable: null,
  schema: Schemas.InvalidTagParameterException,
};

const cloudTrailErrorInvalidTrailNameException = {
  name: "InvalidTrailNameException",
  code: "InvalidTrailName",
  retryable: null,
  schema: Schemas.InvalidTrailNameException,
};

const cloudTrailErrorNotOrganizationMasterAccountException = {
  name: "NotOrganizationMasterAccountException",
  code: "NotOrganizationMasterAccount",
  retryable: null,
  schema: Schemas.NotOrganizationMasterAccountException,
};

const cloudTrailErrorOperationNotPermittedException = {
  name: "OperationNotPermittedException",
  code: "OperationNotPermitted",
  retryable: null,
  schema: Schemas.OperationNotPermittedException,
};

const cloudTrailErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFound",
  retryable: null,
  schema: Schemas.ResourceNotFoundException,
};

const cloudTrailErrorResourceTypeNotSupportedException = {
  name: "ResourceTypeNotSupportedException",
  code: "ResourceTypeNotSupported",
  retryable: null,
  schema: Schemas.ResourceTypeNotSupportedException,
};

const cloudTrailErrorTagsLimitExceededException = {
  name: "TagsLimitExceededException",
  code: "TagsLimitExceeded",
  retryable: null,
  schema: Schemas.TagsLimitExceededException,
};

const cloudTrailErrorUnsupportedOperationException = {
  name: "UnsupportedOperationException",
  code: "UnsupportedOperation",
  retryable: null,
  schema: Schemas.UnsupportedOperationException,
};

const cloudTrailErrorNoManagementAccountSLRExistsException = {
  name: "NoManagementAccountSLRExistsException",
  code: "NoManagementAccountSLRExists",
  retryable: null,
  schema: Schemas.NoManagementAccountSLRExistsException,
};

const cloudTrailErrorChannelNotFoundException = {
  name: "ChannelNotFoundException",
  code: "ChannelNotFound",
  retryable: null,
  schema: Schemas.ChannelNotFoundException,
};

const cloudTrailErrorEventDataStoreNotFoundException = {
  name: "EventDataStoreNotFoundException",
  code: "EventDataStoreNotFound",
  retryable: null,
  schema: Schemas.EventDataStoreNotFoundException,
};

const cloudTrailErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: Schemas.ConflictException,
};

const cloudTrailErrorInactiveQueryException = {
  name: "InactiveQueryException",
  code: "InactiveQuery",
  retryable: null,
  schema: Schemas.InactiveQueryException,
};

const cloudTrailErrorInvalidParameterException = {
  name: "InvalidParameterException",
  code: "InvalidParameter",
  retryable: null,
  schema: Schemas.InvalidParameterException,
};

const cloudTrailErrorQueryIdNotFoundException = {
  name: "QueryIdNotFoundException",
  code: "QueryIdNotFound",
  retryable: null,
  schema: Schemas.QueryIdNotFoundException,
};

const cloudTrailErrorChannelAlreadyExistsException = {
  name: "ChannelAlreadyExistsException",
  code: "ChannelAlreadyExists",
  retryable: null,
  schema: Schemas.ChannelAlreadyExistsException,
};

const cloudTrailErrorChannelMaxLimitExceededException = {
  name: "ChannelMaxLimitExceededException",
  code: "ChannelMaxLimitExceeded",
  retryable: null,
  schema: Schemas.ChannelMaxLimitExceededException,
};

const cloudTrailErrorInvalidEventDataStoreCategoryException = {
  name: "InvalidEventDataStoreCategoryException",
  code: "InvalidEventDataStoreCategory",
  retryable: null,
  schema: Schemas.InvalidEventDataStoreCategoryException,
};

const cloudTrailErrorInvalidSourceException = {
  name: "InvalidSourceException",
  code: "InvalidSource",
  retryable: null,
  schema: Schemas.InvalidSourceException,
};

const cloudTrailErrorInsufficientEncryptionPolicyException = {
  name: "InsufficientEncryptionPolicyException",
  code: "InsufficientEncryptionPolicy",
  retryable: null,
  schema: Schemas.InsufficientEncryptionPolicyException,
};

const cloudTrailErrorInvalidQueryStatementException = {
  name: "InvalidQueryStatementException",
  code: "InvalidQueryStatement",
  retryable: null,
  schema: Schemas.InvalidQueryStatementException,
};

const cloudTrailErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaExceeded",
  retryable: null,
  schema: Schemas.ServiceQuotaExceededException,
};

const cloudTrailErrorCloudTrailAccessNotEnabledException = {
  name: "CloudTrailAccessNotEnabledException",
  code: "CloudTrailAccessNotEnabled",
  retryable: null,
  schema: Schemas.CloudTrailAccessNotEnabledException,
};

const cloudTrailErrorEventDataStoreAlreadyExistsException = {
  name: "EventDataStoreAlreadyExistsException",
  code: "EventDataStoreAlreadyExists",
  retryable: null,
  schema: Schemas.EventDataStoreAlreadyExistsException,
};

const cloudTrailErrorEventDataStoreMaxLimitExceededException = {
  name: "EventDataStoreMaxLimitExceededException",
  code: "EventDataStoreMaxLimitExceeded",
  retryable: null,
  schema: Schemas.EventDataStoreMaxLimitExceededException,
};

const cloudTrailErrorInsufficientDependencyServiceAccessPermissionException = {
  name: "InsufficientDependencyServiceAccessPermissionException",
  code: "InsufficientDependencyServiceAccessPermission",
  retryable: null,
  schema: Schemas.InsufficientDependencyServiceAccessPermissionException,
};

const cloudTrailErrorInvalidEventSelectorsException = {
  name: "InvalidEventSelectorsException",
  code: "InvalidEventSelectors",
  retryable: null,
  schema: Schemas.InvalidEventSelectorsException,
};

const cloudTrailErrorInvalidKmsKeyIdException = {
  name: "InvalidKmsKeyIdException",
  code: "InvalidKmsKeyId",
  retryable: null,
  schema: Schemas.InvalidKmsKeyIdException,
};

const cloudTrailErrorKmsException = {
  name: "KmsException",
  code: "KmsException",
  retryable: null,
  schema: Schemas.KmsException,
};

const cloudTrailErrorKmsKeyNotFoundException = {
  name: "KmsKeyNotFoundException",
  code: "KmsKeyNotFound",
  retryable: null,
  schema: Schemas.KmsKeyNotFoundException,
};

const cloudTrailErrorOrganizationNotInAllFeaturesModeException = {
  name: "OrganizationNotInAllFeaturesModeException",
  code: "OrganizationNotInAllFeaturesMode",
  retryable: null,
  schema: Schemas.OrganizationNotInAllFeaturesModeException,
};

const cloudTrailErrorOrganizationsNotInUseException = {
  name: "OrganizationsNotInUseException",
  code: "OrganizationsNotInUse",
  retryable: null,
  schema: Schemas.OrganizationsNotInUseException,
};

const cloudTrailErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const cloudTrailErrorCloudTrailInvalidClientTokenIdException = {
  name: "CloudTrailInvalidClientTokenIdException",
  code: "CloudTrailInvalidClientTokenId",
  retryable: null,
  schema: Schemas.CloudTrailInvalidClientTokenIdException,
};

const cloudTrailErrorCloudWatchLogsDeliveryUnavailableException = {
  name: "CloudWatchLogsDeliveryUnavailableException",
  code: "CloudWatchLogsDeliveryUnavailable",
  retryable: null,
  schema: Schemas.CloudWatchLogsDeliveryUnavailableException,
};

const cloudTrailErrorInvalidCloudWatchLogsLogGroupArnException = {
  name: "InvalidCloudWatchLogsLogGroupArnException",
  code: "InvalidCloudWatchLogsLogGroupArn",
  retryable: null,
  schema: Schemas.InvalidCloudWatchLogsLogGroupArnException,
};

const cloudTrailErrorInvalidCloudWatchLogsRoleArnException = {
  name: "InvalidCloudWatchLogsRoleArnException",
  code: "InvalidCloudWatchLogsRoleArn",
  retryable: null,
  schema: Schemas.InvalidCloudWatchLogsRoleArnException,
};

const cloudTrailErrorInvalidParameterCombinationException = {
  name: "InvalidParameterCombinationException",
  code: "InvalidParameterCombinationError",
  retryable: null,
  schema: Schemas.InvalidParameterCombinationException,
};

const cloudTrailErrorInvalidS3BucketNameException = {
  name: "InvalidS3BucketNameException",
  code: "InvalidS3BucketName",
  retryable: null,
  schema: Schemas.InvalidS3BucketNameException,
};

const cloudTrailErrorInvalidS3PrefixException = {
  name: "InvalidS3PrefixException",
  code: "InvalidS3Prefix",
  retryable: null,
  schema: Schemas.InvalidS3PrefixException,
};

const cloudTrailErrorInvalidSnsTopicNameException = {
  name: "InvalidSnsTopicNameException",
  code: "InvalidSnsTopicName",
  retryable: null,
  schema: Schemas.InvalidSnsTopicNameException,
};

const cloudTrailErrorKmsKeyDisabledException = {
  name: "KmsKeyDisabledException",
  code: "KmsKeyDisabled",
  retryable: null,
  schema: Schemas.KmsKeyDisabledException,
};

const cloudTrailErrorTrailAlreadyExistsException = {
  name: "TrailAlreadyExistsException",
  code: "TrailAlreadyExists",
  retryable: null,
  schema: Schemas.TrailAlreadyExistsException,
};

const cloudTrailErrorInsufficientS3BucketPolicyException = {
  name: "InsufficientS3BucketPolicyException",
  code: "InsufficientS3BucketPolicy",
  retryable: null,
  schema: Schemas.InsufficientS3BucketPolicyException,
};

const cloudTrailErrorInsufficientSnsTopicPolicyException = {
  name: "InsufficientSnsTopicPolicyException",
  code: "InsufficientSnsTopicPolicy",
  retryable: null,
  schema: Schemas.InsufficientSnsTopicPolicyException,
};

const cloudTrailErrorMaximumNumberOfTrailsExceededException = {
  name: "MaximumNumberOfTrailsExceededException",
  code: "MaximumNumberOfTrailsExceeded",
  retryable: null,
  schema: Schemas.MaximumNumberOfTrailsExceededException,
};

const cloudTrailErrorS3BucketDoesNotExistException = {
  name: "S3BucketDoesNotExistException",
  code: "S3BucketDoesNotExist",
  retryable: null,
  schema: Schemas.S3BucketDoesNotExistException,
};

const cloudTrailErrorTrailNotProvidedException = {
  name: "TrailNotProvidedException",
  code: "TrailNotProvided",
  retryable: null,
  schema: Schemas.TrailNotProvidedException,
};

const cloudTrailErrorChannelExistsForEDSException = {
  name: "ChannelExistsForEDSException",
  code: "ChannelExistsForEDS",
  retryable: null,
  schema: Schemas.ChannelExistsForEDSException,
};

const cloudTrailErrorEventDataStoreFederationEnabledException = {
  name: "EventDataStoreFederationEnabledException",
  code: "EventDataStoreFederationEnabled",
  retryable: null,
  schema: Schemas.EventDataStoreFederationEnabledException,
};

const cloudTrailErrorEventDataStoreHasOngoingImportException = {
  name: "EventDataStoreHasOngoingImportException",
  code: "EventDataStoreHasOngoingImport",
  retryable: null,
  schema: Schemas.EventDataStoreHasOngoingImportException,
};

const cloudTrailErrorEventDataStoreTerminationProtectedException = {
  name: "EventDataStoreTerminationProtectedException",
  code: "EventDataStoreTerminationProtectedException",
  retryable: null,
  schema: Schemas.EventDataStoreTerminationProtectedException,
};

const cloudTrailErrorResourceARNNotValidException = {
  name: "ResourceARNNotValidException",
  code: "ResourceARNNotValid",
  retryable: null,
  schema: Schemas.ResourceARNNotValidException,
};

const cloudTrailErrorResourcePolicyNotFoundException = {
  name: "ResourcePolicyNotFoundException",
  code: "ResourcePolicyNotFound",
  retryable: null,
  schema: Schemas.ResourcePolicyNotFoundException,
};

const cloudTrailErrorInvalidHomeRegionException = {
  name: "InvalidHomeRegionException",
  code: "InvalidHomeRegion",
  retryable: null,
  schema: Schemas.InvalidHomeRegionException,
};

const cloudTrailErrorTrailNotFoundException = {
  name: "TrailNotFoundException",
  code: "TrailNotFound",
  retryable: null,
  schema: Schemas.TrailNotFoundException,
};

const cloudTrailErrorAccountNotRegisteredException = {
  name: "AccountNotRegisteredException",
  code: "AccountNotRegistered",
  retryable: null,
  schema: Schemas.AccountNotRegisteredException,
};

const cloudTrailErrorNotOrganizationManagementAccountException = {
  name: "NotOrganizationManagementAccountException",
  code: "NotOrganizationManagementAccount",
  retryable: null,
  schema: Schemas.NotOrganizationManagementAccountException,
};

const cloudTrailErrorAccountNotFoundException = {
  name: "AccountNotFoundException",
  code: "AccountNotFound",
  retryable: null,
  schema: Schemas.AccountNotFoundException,
};

const cloudTrailErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  code: "ConcurrentModification",
  retryable: null,
  schema: Schemas.ConcurrentModificationException,
};

const cloudTrailErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "ResourceAccessDenied",
  retryable: null,
  schema: Schemas.AccessDeniedException,
};

const cloudTrailErrorGenerateResponseException = {
  name: "GenerateResponseException",
  code: "GenerateResponse",
  retryable: null,
  schema: Schemas.GenerateResponseException,
};

const cloudTrailErrorInvalidEventDataStoreStatusException = {
  name: "InvalidEventDataStoreStatusException",
  code: "InvalidEventDataStoreStatus",
  retryable: null,
  schema: Schemas.InvalidEventDataStoreStatusException,
};

const cloudTrailErrorImportNotFoundException = {
  name: "ImportNotFoundException",
  code: "ImportNotFound",
  retryable: null,
  schema: Schemas.ImportNotFoundException,
};

const cloudTrailErrorInsightNotEnabledException = {
  name: "InsightNotEnabledException",
  code: "InsightNotEnabled",
  retryable: null,
  schema: Schemas.InsightNotEnabledException,
};

const cloudTrailErrorInvalidMaxResultsException = {
  name: "InvalidMaxResultsException",
  code: "InvalidMaxResults",
  retryable: null,
  schema: Schemas.InvalidMaxResultsException,
};

const cloudTrailErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  code: "InvalidNextToken",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const cloudTrailErrorInvalidTimeRangeException = {
  name: "InvalidTimeRangeException",
  code: "InvalidTimeRange",
  retryable: null,
  schema: Schemas.InvalidTimeRangeException,
};

const cloudTrailErrorInvalidTokenException = {
  name: "InvalidTokenException",
  code: "InvalidToken",
  retryable: null,
  schema: Schemas.InvalidTokenException,
};

const cloudTrailErrorInvalidDateRangeException = {
  name: "InvalidDateRangeException",
  code: "InvalidDateRange",
  retryable: null,
  schema: Schemas.InvalidDateRangeException,
};

const cloudTrailErrorInvalidQueryStatusException = {
  name: "InvalidQueryStatusException",
  code: "InvalidQueryStatus",
  retryable: null,
  schema: Schemas.InvalidQueryStatusException,
};

const cloudTrailErrorInvalidEventCategoryException = {
  name: "InvalidEventCategoryException",
  code: "InvalidEventCategory",
  retryable: null,
  schema: Schemas.InvalidEventCategoryException,
};

const cloudTrailErrorInvalidLookupAttributesException = {
  name: "InvalidLookupAttributesException",
  code: "InvalidLookupAttributes",
  retryable: null,
  schema: Schemas.InvalidLookupAttributesException,
};

const cloudTrailErrorInsufficientIAMAccessPermissionException = {
  name: "InsufficientIAMAccessPermissionException",
  code: "InsufficientIAMAccessPermission",
  retryable: null,
  schema: Schemas.InsufficientIAMAccessPermissionException,
};

const cloudTrailErrorInvalidInsightSelectorsException = {
  name: "InvalidInsightSelectorsException",
  code: "InvalidInsightSelectors",
  retryable: null,
  schema: Schemas.InvalidInsightSelectorsException,
};

const cloudTrailErrorResourcePolicyNotValidException = {
  name: "ResourcePolicyNotValidException",
  code: "ResourcePolicyNotValid",
  retryable: null,
  schema: Schemas.ResourcePolicyNotValidException,
};

const cloudTrailErrorAccountRegisteredException = {
  name: "AccountRegisteredException",
  code: "AccountRegistered",
  retryable: null,
  schema: Schemas.AccountRegisteredException,
};

const cloudTrailErrorCannotDelegateManagementAccountException = {
  name: "CannotDelegateManagementAccountException",
  code: "CannotDelegateManagementAccount",
  retryable: null,
  schema: Schemas.CannotDelegateManagementAccountException,
};

const cloudTrailErrorDelegatedAdminAccountLimitExceededException = {
  name: "DelegatedAdminAccountLimitExceededException",
  code: "DelegatedAdminAccountLimitExceeded",
  retryable: null,
  schema: Schemas.DelegatedAdminAccountLimitExceededException,
};

const cloudTrailErrorAccountHasOngoingImportException = {
  name: "AccountHasOngoingImportException",
  code: "AccountHasOngoingImport",
  retryable: null,
  schema: Schemas.AccountHasOngoingImportException,
};

const cloudTrailErrorInvalidImportSourceException = {
  name: "InvalidImportSourceException",
  code: "InvalidImportSource",
  retryable: null,
  schema: Schemas.InvalidImportSourceException,
};

const cloudTrailErrorMaxConcurrentQueriesException = {
  name: "MaxConcurrentQueriesException",
  code: "MaxConcurrentQueries",
  retryable: null,
  schema: Schemas.MaxConcurrentQueriesException,
};

const addTagsOperation = () =>
  ({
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
      cloudTrailErrorChannelARNInvalidException,
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidTagParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorResourceTypeNotSupportedException,
      cloudTrailErrorTagsLimitExceededException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorChannelNotFoundException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const cancelQueryOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInactiveQueryException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorQueryIdNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const createChannelOperation = () =>
  ({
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
      cloudTrailErrorChannelAlreadyExistsException,
      cloudTrailErrorChannelMaxLimitExceededException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidSourceException,
      cloudTrailErrorInvalidTagParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorTagsLimitExceededException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const createDashboardOperation = () =>
  ({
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
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidQueryStatementException,
      cloudTrailErrorInvalidTagParameterException,
      cloudTrailErrorServiceQuotaExceededException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const createEventDataStoreOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorEventDataStoreAlreadyExistsException,
      cloudTrailErrorEventDataStoreMaxLimitExceededException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidEventSelectorsException,
      cloudTrailErrorInvalidKmsKeyIdException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidTagParameterException,
      cloudTrailErrorKmsException,
      cloudTrailErrorKmsKeyNotFoundException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorOrganizationsNotInUseException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const createTrailOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorCloudTrailInvalidClientTokenIdException,
      cloudTrailErrorCloudWatchLogsDeliveryUnavailableException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidCloudWatchLogsLogGroupArnException,
      cloudTrailErrorInvalidCloudWatchLogsRoleArnException,
      cloudTrailErrorInvalidKmsKeyIdException,
      cloudTrailErrorInvalidParameterCombinationException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidS3BucketNameException,
      cloudTrailErrorInvalidS3PrefixException,
      cloudTrailErrorInvalidSnsTopicNameException,
      cloudTrailErrorInvalidTagParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorKmsException,
      cloudTrailErrorKmsKeyDisabledException,
      cloudTrailErrorKmsKeyNotFoundException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorTagsLimitExceededException,
      cloudTrailErrorTrailAlreadyExistsException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorInsufficientS3BucketPolicyException,
      cloudTrailErrorInsufficientSnsTopicPolicyException,
      cloudTrailErrorMaximumNumberOfTrailsExceededException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorOrganizationsNotInUseException,
      cloudTrailErrorS3BucketDoesNotExistException,
      cloudTrailErrorTrailNotProvidedException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const deleteChannelOperation = () =>
  ({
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
      cloudTrailErrorChannelARNInvalidException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorChannelNotFoundException,
    ],
  }) as const;

const deleteDashboardOperation = () =>
  ({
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
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const deleteEventDataStoreOperation = () =>
  ({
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
      cloudTrailErrorChannelExistsForEDSException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorEventDataStoreFederationEnabledException,
      cloudTrailErrorEventDataStoreHasOngoingImportException,
      cloudTrailErrorEventDataStoreTerminationProtectedException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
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
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorResourceARNNotValidException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorResourceTypeNotSupportedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorResourcePolicyNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const deleteTrailOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const deregisterOrganizationDelegatedAdminOperation = () =>
  ({
    name: "DeregisterOrganizationDelegatedAdmin",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CloudTrail_20131101.DeregisterOrganizationDelegatedAdmin",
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
      cloudTrailErrorAccountNotRegisteredException,
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNotOrganizationManagementAccountException,
      cloudTrailErrorAccountNotFoundException,
      cloudTrailErrorOrganizationsNotInUseException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const describeQueryOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorQueryIdNotFoundException,
    ],
  }) as const;

const describeTrailsOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
    ],
  }) as const;

const disableFederationOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorConcurrentModificationException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorAccessDeniedException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorOrganizationsNotInUseException,
    ],
  }) as const;

const enableFederationOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorConcurrentModificationException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorEventDataStoreFederationEnabledException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorAccessDeniedException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorOrganizationsNotInUseException,
    ],
  }) as const;

const generateQueryOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorGenerateResponseException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const getChannelOperation = () =>
  ({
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
      cloudTrailErrorChannelARNInvalidException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorChannelNotFoundException,
    ],
  }) as const;

const getDashboardOperation = () =>
  ({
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
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const getEventConfigurationOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidEventDataStoreStatusException,
      cloudTrailErrorInvalidParameterCombinationException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorTrailNotFoundException,
    ],
  }) as const;

const getEventDataStoreOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const getEventSelectorsOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorTrailNotFoundException,
    ],
  }) as const;

const getImportOperation = () =>
  ({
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
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorImportNotFoundException,
    ],
  }) as const;

const getInsightSelectorsOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInsightNotEnabledException,
      cloudTrailErrorInvalidParameterCombinationException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const getQueryResultsOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidMaxResultsException,
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorQueryIdNotFoundException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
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
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorResourceARNNotValidException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorResourceTypeNotSupportedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorResourcePolicyNotFoundException,
    ],
  }) as const;

const getTrailOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorTrailNotFoundException,
    ],
  }) as const;

const getTrailStatusOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorTrailNotFoundException,
    ],
  }) as const;

const listChannelsOperation = () =>
  ({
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
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const listDashboardsOperation = () =>
  ({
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
    errors: [cloudTrailErrorUnsupportedOperationException],
  }) as const;

const listEventDataStoresOperation = () =>
  ({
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
      cloudTrailErrorInvalidMaxResultsException,
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
    ],
  }) as const;

const listImportFailuresOperation = () =>
  ({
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
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const listImportsOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const listInsightsDataOperation = () =>
  ({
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
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const listInsightsMetricDataOperation = () =>
  ({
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
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const listPublicKeysOperation = () =>
  ({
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
      cloudTrailErrorInvalidTimeRangeException,
      cloudTrailErrorInvalidTokenException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const listQueriesOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidDateRangeException,
      cloudTrailErrorInvalidMaxResultsException,
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidQueryStatusException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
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
      cloudTrailErrorChannelARNInvalidException,
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidTokenException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorResourceTypeNotSupportedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const listTrailsOperation = () =>
  ({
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
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const lookupEventsOperation = () =>
  ({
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
      cloudTrailErrorInvalidEventCategoryException,
      cloudTrailErrorInvalidLookupAttributesException,
      cloudTrailErrorInvalidMaxResultsException,
      cloudTrailErrorInvalidNextTokenException,
      cloudTrailErrorInvalidTimeRangeException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const putEventConfigurationOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInsufficientIAMAccessPermissionException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidEventDataStoreStatusException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidParameterCombinationException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const putEventSelectorsOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidEventSelectorsException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const putInsightSelectorsOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidInsightSelectorsException,
      cloudTrailErrorInvalidParameterCombinationException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorKmsException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorInsufficientS3BucketPolicyException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorS3BucketDoesNotExistException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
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
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorResourceARNNotValidException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorResourcePolicyNotValidException,
      cloudTrailErrorResourceTypeNotSupportedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const registerOrganizationDelegatedAdminOperation = () =>
  ({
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
      cloudTrailErrorAccountRegisteredException,
      cloudTrailErrorCannotDelegateManagementAccountException,
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorDelegatedAdminAccountLimitExceededException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInsufficientIAMAccessPermissionException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNotOrganizationManagementAccountException,
      cloudTrailErrorAccountNotFoundException,
      cloudTrailErrorOrganizationsNotInUseException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const removeTagsOperation = () =>
  ({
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
      cloudTrailErrorChannelARNInvalidException,
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidTagParameterException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorResourceTypeNotSupportedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorChannelNotFoundException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const restoreEventDataStoreOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorEventDataStoreMaxLimitExceededException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidEventDataStoreStatusException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorOrganizationsNotInUseException,
    ],
  }) as const;

const searchSampleQueriesOperation = () =>
  ({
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
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
    ],
  }) as const;

const startDashboardRefreshOperation = () =>
  ({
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
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorServiceQuotaExceededException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const startEventDataStoreIngestionOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidEventDataStoreStatusException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const startImportOperation = () =>
  ({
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
      cloudTrailErrorAccountHasOngoingImportException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidEventDataStoreStatusException,
      cloudTrailErrorInvalidImportSourceException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorImportNotFoundException,
    ],
  }) as const;

const startLoggingOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const startQueryOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidQueryStatementException,
      cloudTrailErrorInvalidS3BucketNameException,
      cloudTrailErrorInvalidS3PrefixException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorInsufficientS3BucketPolicyException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorS3BucketDoesNotExistException,
      cloudTrailErrorMaxConcurrentQueriesException,
    ],
  }) as const;

const stopEventDataStoreIngestionOperation = () =>
  ({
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
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidEventDataStoreStatusException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const stopImportOperation = () =>
  ({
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
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorImportNotFoundException,
    ],
  }) as const;

const stopLoggingOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const updateChannelOperation = () =>
  ({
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
      cloudTrailErrorChannelAlreadyExistsException,
      cloudTrailErrorChannelARNInvalidException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInvalidEventDataStoreCategoryException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorChannelNotFoundException,
      cloudTrailErrorEventDataStoreNotFoundException,
    ],
  }) as const;

const updateDashboardOperation = () =>
  ({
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
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidQueryStatementException,
      cloudTrailErrorResourceNotFoundException,
      cloudTrailErrorServiceQuotaExceededException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorConflictException,
    ],
  }) as const;

const updateEventDataStoreOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorEventDataStoreAlreadyExistsException,
      cloudTrailErrorEventDataStoreARNInvalidException,
      cloudTrailErrorEventDataStoreHasOngoingImportException,
      cloudTrailErrorInactiveEventDataStoreException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidEventSelectorsException,
      cloudTrailErrorInvalidInsightSelectorsException,
      cloudTrailErrorInvalidKmsKeyIdException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorKmsException,
      cloudTrailErrorKmsKeyNotFoundException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorEventDataStoreNotFoundException,
      cloudTrailErrorOrganizationsNotInUseException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

const updateTrailOperation = () =>
  ({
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
      cloudTrailErrorCloudTrailAccessNotEnabledException,
      cloudTrailErrorCloudTrailARNInvalidException,
      cloudTrailErrorCloudTrailInvalidClientTokenIdException,
      cloudTrailErrorCloudWatchLogsDeliveryUnavailableException,
      cloudTrailErrorInsufficientDependencyServiceAccessPermissionException,
      cloudTrailErrorInsufficientEncryptionPolicyException,
      cloudTrailErrorInvalidCloudWatchLogsLogGroupArnException,
      cloudTrailErrorInvalidCloudWatchLogsRoleArnException,
      cloudTrailErrorInvalidEventSelectorsException,
      cloudTrailErrorInvalidHomeRegionException,
      cloudTrailErrorInvalidKmsKeyIdException,
      cloudTrailErrorInvalidParameterCombinationException,
      cloudTrailErrorInvalidParameterException,
      cloudTrailErrorInvalidS3BucketNameException,
      cloudTrailErrorInvalidS3PrefixException,
      cloudTrailErrorInvalidSnsTopicNameException,
      cloudTrailErrorInvalidTrailNameException,
      cloudTrailErrorKmsException,
      cloudTrailErrorKmsKeyDisabledException,
      cloudTrailErrorKmsKeyNotFoundException,
      cloudTrailErrorNotOrganizationMasterAccountException,
      cloudTrailErrorOperationNotPermittedException,
      cloudTrailErrorOrganizationNotInAllFeaturesModeException,
      cloudTrailErrorUnsupportedOperationException,
      cloudTrailErrorInsufficientS3BucketPolicyException,
      cloudTrailErrorInsufficientSnsTopicPolicyException,
      cloudTrailErrorNoManagementAccountSLRExistsException,
      cloudTrailErrorOrganizationsNotInUseException,
      cloudTrailErrorS3BucketDoesNotExistException,
      cloudTrailErrorTrailNotFoundException,
      cloudTrailErrorTrailNotProvidedException,
      cloudTrailErrorConflictException,
      cloudTrailErrorThrottlingException,
    ],
  }) as const;

/** Adds one or more tags to a trail, event data store, dashboard, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home Region). Success means AWS accepted the request. */
export const makeAddTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(addTagsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeCancelQuery = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(cancelQueryOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeCreateChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(createChannelOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeCreateDashboard = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(createDashboardOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeCreateEventDataStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(createEventDataStoreOperation()),
  );

/** Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket. */
export const makeCreateTrail = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(createTrailOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
export const makeDeleteChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(deleteChannelOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
export const makeDeleteDashboard = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(deleteDashboardOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
export const makeDeleteEventDataStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(deleteEventDataStoreOperation()),
  );

/** Deletes the resource-based policy attached to the CloudTrail event data store, dashboard, or channel. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(deleteResourcePolicyOperation()),
  );

/** Deletes a trail. This operation must be called from the Region in which the trail was created. DeleteTrail cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. Success means AWS accepted the request. */
export const makeDeleteTrail = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(deleteTrailOperation()),
  );

/** Removes CloudTrail delegated administrator permissions from a member account in an organization. Success means AWS accepted the request. */
export const makeDeregisterOrganizationDelegatedAdmin = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(
      deregisterOrganizationDelegatedAdminOperation(),
    ),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeDescribeQuery = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(describeQueryOperation()),
  );

/** Retrieves settings for one or more trails associated with the current Region for your account. */
export const makeDescribeTrails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(describeTrailsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeDisableFederation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(disableFederationOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeEnableFederation = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(enableFederationOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeGenerateQuery = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(generateQueryOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeGetChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getChannelOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeGetDashboard = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getDashboardOperation()),
  );

/** Retrieves the current event configuration settings for the specified event data store or trail. The response includes maximum event size configuration, the context key selectors configured for the event data store, and any aggregation settings configured for the trail. */
export const makeGetEventConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getEventConfigurationOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeGetEventDataStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getEventDataStoreOperation()),
  );

/** Describes the settings for the event selectors that you configured for your trail. The information returned for your event selectors includes the following: */
export const makeGetEventSelectors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getEventSelectorsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeGetImport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getImportOperation()),
  );

/** Describes the settings for the Insights event selectors that you configured for your trail or event data store. GetInsightSelectors shows if CloudTrail Insights logging is enabled and which Insights types are configured with corresponding event categories. If you run GetInsightSelectors on a trail or event data store that does not have Insights events enabled, the operation throws the exception InsightNotEnabledException */
export const makeGetInsightSelectors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getInsightSelectorsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
export const makeGetQueryResults = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getQueryResultsOperation()),
  );

/** Retrieves the JSON text of the resource-based policy document attached to the CloudTrail event data store, dashboard, or channel. */
export const makeGetResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getResourcePolicyOperation()),
  );

/** Returns settings information for a specified trail. */
export const makeGetTrail = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getTrailOperation()),
  );

/** Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single Region. To return trail status from all Regions, you must call the operation on each Region. */
export const makeGetTrailStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(getTrailStatusOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listChannelsPages to read subsequent pages. */
export const makeListChannels = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listChannelsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeListDashboards = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listDashboardsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listEventDataStoresPages to read subsequent pages. */
export const makeListEventDataStores = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listEventDataStoresOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listImportFailuresPages to read subsequent pages. */
export const makeListImportFailures = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listImportFailuresOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listImportsPages to read subsequent pages. */
export const makeListImports = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listImportsOperation()),
  );

/** Returns Insights events generated on a trail that logs data events. You can list Insights events that occurred in a Region within the last 90 days. This call returns one page. Use listInsightsDataPages to read subsequent pages. */
export const makeListInsightsData = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listInsightsDataOperation()),
  );

/** Returns Insights metrics data for trails that have enabled Insights. The request must include the EventSource, EventName, and InsightType parameters. This call returns one page. Use listInsightsMetricDataPages to read subsequent pages. */
export const makeListInsightsMetricData = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listInsightsMetricDataOperation()),
  );

/** Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
export const makeListPublicKeys = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listPublicKeysOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listQueriesPages to read subsequent pages. */
export const makeListQueries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listQueriesOperation()),
  );

/** Lists the tags for the specified trails, event data stores, dashboards, or channels in the current Region. This call returns one page. Use listTagsPages to read subsequent pages. */
export const makeListTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listTagsOperation()),
  );

/** Lists trails that are in the current account. This call returns one page. Use listTrailsPages to read subsequent pages. */
export const makeListTrails = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(listTrailsOperation()),
  );

/** Looks up management events or CloudTrail Insights events that are captured by CloudTrail. You can look up events that occurred in a Region within the last 90 days. This call returns one page. Use lookupEventsPages to read subsequent pages. */
export const makeLookupEvents = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(lookupEventsOperation()),
  );

/** Updates the event configuration settings for the specified event data store or trail. This operation supports updating the maximum event size, adding or modifying context key selectors for event data store, and configuring aggregation settings for the trail. */
export const makePutEventConfiguration = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(putEventConfigurationOperation()),
  );

/** Configures event selectors (also referred to as basic event selectors) or advanced event selectors for your trail. You can use either AdvancedEventSelectors or EventSelectors, but not both. If you apply AdvancedEventSelectors to a trail, any existing EventSelectors are overwritten. */
export const makePutEventSelectors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(putEventSelectorsOperation()),
  );

/** Lets you enable Insights event logging on specific event categories by specifying the Insights selectors that you want to enable on an existing trail or event data store. You also use PutInsightSelectors to turn off Insights event logging, by passing an empty list of Insights types. The valid Insights event types are ApiErrorRateInsight and ApiCallRateInsight, and valid EventCategories are Management and Data. */
export const makePutInsightSelectors = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(putInsightSelectorsOperation()),
  );

/** Attaches a resource-based permission policy to a CloudTrail event data store, dashboard, or channel. For more information about resource-based policies, see CloudTrail resource-based policy examples in the CloudTrail User Guide. */
export const makePutResourcePolicy = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(putResourcePolicyOperation()),
  );

/** Registers an organization’s member account as the CloudTrail delegated administrator. Success means AWS accepted the request. */
export const makeRegisterOrganizationDelegatedAdmin = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(
      registerOrganizationDelegatedAdminOperation(),
    ),
  );

/** Removes the specified tags from a trail, event data store, dashboard, or channel. Success means AWS accepted the request. */
export const makeRemoveTags = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(removeTagsOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeRestoreEventDataStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(restoreEventDataStoreOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeSearchSampleQueries = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(searchSampleQueriesOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeStartDashboardRefresh = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(startDashboardRefreshOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
export const makeStartEventDataStoreIngestion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(
      startEventDataStoreIngestionOperation(),
    ),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeStartImport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(startImportOperation()),
  );

/** Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all Regions, this operation must be called from the Region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. Success means AWS accepted the request. */
export const makeStartLogging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(startLoggingOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeStartQuery = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(startQueryOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
export const makeStopEventDataStoreIngestion = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(
      stopEventDataStoreIngestionOperation(),
    ),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeStopImport = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(stopImportOperation()),
  );

/** Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all Regions, this operation must be called from the Region in which the trail was created, or an InvalidHomeRegionException will occur. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail enabled in all Regions. Success means AWS accepted the request. */
export const makeStopLogging = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(stopLoggingOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeUpdateChannel = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(updateChannelOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeUpdateDashboard = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(updateDashboardOperation()),
  );

/** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
export const makeUpdateEventDataStore = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(updateEventDataStoreOperation()),
  );

/** Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. UpdateTrail must be called from the Region in which the trail was created; otherwise, an InvalidHomeRegionException is thrown. */
export const makeUpdateTrail = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(cloudTrailService)(updateTrailOperation()),
  );

/** The makeCloudTrailClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudTrailClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(cloudTrailService);
    const bindOperationPages = aws.bindOperationPages(cloudTrailService);
    const getQueryResultsOperationDefinition = getQueryResultsOperation();
    const listChannelsOperationDefinition = listChannelsOperation();
    const listEventDataStoresOperationDefinition =
      listEventDataStoresOperation();
    const listImportFailuresOperationDefinition = listImportFailuresOperation();
    const listImportsOperationDefinition = listImportsOperation();
    const listInsightsDataOperationDefinition = listInsightsDataOperation();
    const listInsightsMetricDataOperationDefinition =
      listInsightsMetricDataOperation();
    const listPublicKeysOperationDefinition = listPublicKeysOperation();
    const listQueriesOperationDefinition = listQueriesOperation();
    const listTagsOperationDefinition = listTagsOperation();
    const listTrailsOperationDefinition = listTrailsOperation();
    const lookupEventsOperationDefinition = lookupEventsOperation();
    return {
      /** Adds one or more tags to a trail, event data store, dashboard, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home Region). Success means AWS accepted the request. */
      addTags: bindOperation(addTagsOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      cancelQuery: bindOperation(cancelQueryOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      createChannel: bindOperation(createChannelOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      createDashboard: bindOperation(createDashboardOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      createEventDataStore: bindOperation(createEventDataStoreOperation()),
      /** Creates a trail that specifies the settings for delivery of log data to an Amazon S3 bucket. */
      createTrail: bindOperation(createTrailOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
      deleteChannel: bindOperation(deleteChannelOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
      deleteDashboard: bindOperation(deleteDashboardOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
      deleteEventDataStore: bindOperation(deleteEventDataStoreOperation()),
      /** Deletes the resource-based policy attached to the CloudTrail event data store, dashboard, or channel. Success means AWS accepted the request. */
      deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
      /** Deletes a trail. This operation must be called from the Region in which the trail was created. DeleteTrail cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. Success means AWS accepted the request. */
      deleteTrail: bindOperation(deleteTrailOperation()),
      /** Removes CloudTrail delegated administrator permissions from a member account in an organization. Success means AWS accepted the request. */
      deregisterOrganizationDelegatedAdmin: bindOperation(
        deregisterOrganizationDelegatedAdminOperation(),
      ),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      describeQuery: bindOperation(describeQueryOperation()),
      /** Retrieves settings for one or more trails associated with the current Region for your account. */
      describeTrails: bindOperation(describeTrailsOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      disableFederation: bindOperation(disableFederationOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      enableFederation: bindOperation(enableFederationOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      generateQuery: bindOperation(generateQueryOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      getChannel: bindOperation(getChannelOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      getDashboard: bindOperation(getDashboardOperation()),
      /** Retrieves the current event configuration settings for the specified event data store or trail. The response includes maximum event size configuration, the context key selectors configured for the event data store, and any aggregation settings configured for the trail. */
      getEventConfiguration: bindOperation(getEventConfigurationOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      getEventDataStore: bindOperation(getEventDataStoreOperation()),
      /** Describes the settings for the event selectors that you configured for your trail. The information returned for your event selectors includes the following: */
      getEventSelectors: bindOperation(getEventSelectorsOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      getImport: bindOperation(getImportOperation()),
      /** Describes the settings for the Insights event selectors that you configured for your trail or event data store. GetInsightSelectors shows if CloudTrail Insights logging is enabled and which Insights types are configured with corresponding event categories. If you run GetInsightSelectors on a trail or event data store that does not have Insights events enabled, the operation throws the exception InsightNotEnabledException */
      getInsightSelectors: bindOperation(getInsightSelectorsOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use getQueryResultsPages to read subsequent pages. */
      getQueryResults: bindOperation(getQueryResultsOperationDefinition),
      /** Retrieves the JSON text of the resource-based policy document attached to the CloudTrail event data store, dashboard, or channel. */
      getResourcePolicy: bindOperation(getResourcePolicyOperation()),
      /** Returns settings information for a specified trail. */
      getTrail: bindOperation(getTrailOperation()),
      /** Returns a JSON-formatted list of information about the specified trail. Fields include information on delivery errors, Amazon SNS and Amazon S3 errors, and start and stop logging times for each trail. This operation returns trail status from a single Region. To return trail status from all Regions, you must call the operation on each Region. */
      getTrailStatus: bindOperation(getTrailStatusOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listChannelsPages to read subsequent pages. */
      listChannels: bindOperation(listChannelsOperationDefinition),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      listDashboards: bindOperation(listDashboardsOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listEventDataStoresPages to read subsequent pages. */
      listEventDataStores: bindOperation(
        listEventDataStoresOperationDefinition,
      ),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listImportFailuresPages to read subsequent pages. */
      listImportFailures: bindOperation(listImportFailuresOperationDefinition),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listImportsPages to read subsequent pages. */
      listImports: bindOperation(listImportsOperationDefinition),
      /** Returns Insights events generated on a trail that logs data events. You can list Insights events that occurred in a Region within the last 90 days. This call returns one page. Use listInsightsDataPages to read subsequent pages. */
      listInsightsData: bindOperation(listInsightsDataOperationDefinition),
      /** Returns Insights metrics data for trails that have enabled Insights. The request must include the EventSource, EventName, and InsightType parameters. This call returns one page. Use listInsightsMetricDataPages to read subsequent pages. */
      listInsightsMetricData: bindOperation(
        listInsightsMetricDataOperationDefinition,
      ),
      /** Returns all public keys whose private keys were used to sign the digest files within the specified time range. The public key is needed to validate digest files that were signed with its corresponding private key. This call returns one page. Use listPublicKeysPages to read subsequent pages. */
      listPublicKeys: bindOperation(listPublicKeysOperationDefinition),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. This call returns one page. Use listQueriesPages to read subsequent pages. */
      listQueries: bindOperation(listQueriesOperationDefinition),
      /** Lists the tags for the specified trails, event data stores, dashboards, or channels in the current Region. This call returns one page. Use listTagsPages to read subsequent pages. */
      listTags: bindOperation(listTagsOperationDefinition),
      /** Lists trails that are in the current account. This call returns one page. Use listTrailsPages to read subsequent pages. */
      listTrails: bindOperation(listTrailsOperationDefinition),
      /** Looks up management events or CloudTrail Insights events that are captured by CloudTrail. You can look up events that occurred in a Region within the last 90 days. This call returns one page. Use lookupEventsPages to read subsequent pages. */
      lookupEvents: bindOperation(lookupEventsOperationDefinition),
      /** Updates the event configuration settings for the specified event data store or trail. This operation supports updating the maximum event size, adding or modifying context key selectors for event data store, and configuring aggregation settings for the trail. */
      putEventConfiguration: bindOperation(putEventConfigurationOperation()),
      /** Configures event selectors (also referred to as basic event selectors) or advanced event selectors for your trail. You can use either AdvancedEventSelectors or EventSelectors, but not both. If you apply AdvancedEventSelectors to a trail, any existing EventSelectors are overwritten. */
      putEventSelectors: bindOperation(putEventSelectorsOperation()),
      /** Lets you enable Insights event logging on specific event categories by specifying the Insights selectors that you want to enable on an existing trail or event data store. You also use PutInsightSelectors to turn off Insights event logging, by passing an empty list of Insights types. The valid Insights event types are ApiErrorRateInsight and ApiCallRateInsight, and valid EventCategories are Management and Data. */
      putInsightSelectors: bindOperation(putInsightSelectorsOperation()),
      /** Attaches a resource-based permission policy to a CloudTrail event data store, dashboard, or channel. For more information about resource-based policies, see CloudTrail resource-based policy examples in the CloudTrail User Guide. */
      putResourcePolicy: bindOperation(putResourcePolicyOperation()),
      /** Registers an organization’s member account as the CloudTrail delegated administrator. Success means AWS accepted the request. */
      registerOrganizationDelegatedAdmin: bindOperation(
        registerOrganizationDelegatedAdminOperation(),
      ),
      /** Removes the specified tags from a trail, event data store, dashboard, or channel. Success means AWS accepted the request. */
      removeTags: bindOperation(removeTagsOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      restoreEventDataStore: bindOperation(restoreEventDataStoreOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      searchSampleQueries: bindOperation(searchSampleQueriesOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      startDashboardRefresh: bindOperation(startDashboardRefreshOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
      startEventDataStoreIngestion: bindOperation(
        startEventDataStoreIngestionOperation(),
      ),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      startImport: bindOperation(startImportOperation()),
      /** Starts the recording of Amazon Web Services API calls and log file delivery for a trail. For a trail that is enabled in all Regions, this operation must be called from the Region in which the trail was created. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail that is enabled in all Regions. Success means AWS accepted the request. */
      startLogging: bindOperation(startLoggingOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      startQuery: bindOperation(startQueryOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. Success means AWS accepted the request. */
      stopEventDataStoreIngestion: bindOperation(
        stopEventDataStoreIngestionOperation(),
      ),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      stopImport: bindOperation(stopImportOperation()),
      /** Suspends the recording of Amazon Web Services API calls and log file delivery for the specified trail. Under most circumstances, there is no need to use this action. You can update a trail without stopping it first. This action is the only way to stop recording. For a trail enabled in all Regions, this operation must be called from the Region in which the trail was created, or an InvalidHomeRegionException will occur. This operation cannot be called on the shadow trails (replicated trails in other Regions) of a trail enabled in all Regions. Success means AWS accepted the request. */
      stopLogging: bindOperation(stopLoggingOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      updateChannel: bindOperation(updateChannelOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      updateDashboard: bindOperation(updateDashboardOperation()),
      /** CloudTrail Lake will no longer be open to new customers starting May 31, 2026. If you would like to use CloudTrail Lake, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see CloudTrail Lake availability change. */
      updateEventDataStore: bindOperation(updateEventDataStoreOperation()),
      /** Updates trail settings that control what events you are logging, and how to handle log files. Changes to a trail do not require stopping the CloudTrail service. Use this action to designate an existing bucket for log delivery. If the existing bucket has previously been a target for CloudTrail log files, an IAM policy exists for the bucket. UpdateTrail must be called from the Region in which the trail was created; otherwise, an InvalidHomeRegionException is thrown. */
      updateTrail: bindOperation(updateTrailOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getQueryResultsPages: bindOperationPages(
        getQueryResultsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listChannelsPages: bindOperationPages(listChannelsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventDataStoresPages: bindOperationPages(
        listEventDataStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportFailuresPages: bindOperationPages(
        listImportFailuresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportsPages: bindOperationPages(listImportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInsightsDataPages: bindOperationPages(
        listInsightsDataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInsightsMetricDataPages: bindOperationPages(
        listInsightsMetricDataOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPublicKeysPages: bindOperationPages(
        listPublicKeysOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listQueriesPages: bindOperationPages(listQueriesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsPages: bindOperationPages(listTagsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTrailsPages: bindOperationPages(listTrailsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      lookupEventsPages: bindOperationPages(lookupEventsOperationDefinition),
    };
  },
);
