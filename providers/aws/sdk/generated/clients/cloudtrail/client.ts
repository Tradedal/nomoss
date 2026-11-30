import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  AccessDeniedException,
  AccountHasOngoingImportException,
  AccountNotFoundException,
  AccountNotRegisteredException,
  AccountRegisteredException,
  AddTagsRequest,
  CancelQueryRequest,
  CancelQueryResponse,
  CannotDelegateManagementAccountException,
  ChannelAlreadyExistsException,
  ChannelARNInvalidException,
  ChannelExistsForEDSException,
  ChannelMaxLimitExceededException,
  ChannelNotFoundException,
  CloudTrailAccessNotEnabledException,
  CloudTrailARNInvalidException,
  CloudTrailInvalidClientTokenIdException,
  CloudWatchLogsDeliveryUnavailableException,
  ConcurrentModificationException,
  ConflictException,
  CreateChannelRequest,
  CreateChannelResponse,
  CreateDashboardRequest,
  CreateDashboardResponse,
  CreateEventDataStoreRequest,
  CreateEventDataStoreResponse,
  CreateTrailRequest,
  CreateTrailResponse,
  DelegatedAdminAccountLimitExceededException,
  DeleteChannelRequest,
  DeleteDashboardRequest,
  DeleteEventDataStoreRequest,
  DeleteResourcePolicyRequest,
  DeleteTrailRequest,
  DeregisterOrganizationDelegatedAdminRequest,
  DescribeQueryRequest,
  DescribeQueryResponse,
  DescribeTrailsRequest,
  DescribeTrailsResponse,
  DisableFederationRequest,
  DisableFederationResponse,
  EnableFederationRequest,
  EnableFederationResponse,
  EventDataStoreAlreadyExistsException,
  EventDataStoreARNInvalidException,
  EventDataStoreFederationEnabledException,
  EventDataStoreHasOngoingImportException,
  EventDataStoreMaxLimitExceededException,
  EventDataStoreNotFoundException,
  EventDataStoreTerminationProtectedException,
  GenerateQueryRequest,
  GenerateQueryResponse,
  GenerateResponseException,
  GetChannelRequest,
  GetChannelResponse,
  GetDashboardRequest,
  GetDashboardResponse,
  GetEventConfigurationRequest,
  GetEventConfigurationResponse,
  GetEventDataStoreRequest,
  GetEventDataStoreResponse,
  GetEventSelectorsRequest,
  GetEventSelectorsResponse,
  GetImportRequest,
  GetImportResponse,
  GetInsightSelectorsRequest,
  GetInsightSelectorsResponse,
  GetQueryResultsRequest,
  GetQueryResultsResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  GetTrailRequest,
  GetTrailResponse,
  GetTrailStatusRequest,
  GetTrailStatusResponse,
  ImportNotFoundException,
  InactiveEventDataStoreException,
  InactiveQueryException,
  InsightNotEnabledException,
  InsufficientDependencyServiceAccessPermissionException,
  InsufficientEncryptionPolicyException,
  InsufficientIAMAccessPermissionException,
  InsufficientS3BucketPolicyException,
  InsufficientSnsTopicPolicyException,
  InvalidCloudWatchLogsLogGroupArnException,
  InvalidCloudWatchLogsRoleArnException,
  InvalidDateRangeException,
  InvalidEventCategoryException,
  InvalidEventDataStoreCategoryException,
  InvalidEventDataStoreStatusException,
  InvalidEventSelectorsException,
  InvalidHomeRegionException,
  InvalidImportSourceException,
  InvalidInsightSelectorsException,
  InvalidKmsKeyIdException,
  InvalidLookupAttributesException,
  InvalidMaxResultsException,
  InvalidNextTokenException,
  InvalidParameterCombinationException,
  InvalidParameterException,
  InvalidQueryStatementException,
  InvalidQueryStatusException,
  InvalidS3BucketNameException,
  InvalidS3PrefixException,
  InvalidSnsTopicNameException,
  InvalidSourceException,
  InvalidTagParameterException,
  InvalidTimeRangeException,
  InvalidTokenException,
  InvalidTrailNameException,
  KmsException,
  KmsKeyDisabledException,
  KmsKeyNotFoundException,
  ListChannelsRequest,
  ListChannelsResponse,
  ListDashboardsRequest,
  ListDashboardsResponse,
  ListEventDataStoresRequest,
  ListEventDataStoresResponse,
  ListImportFailuresRequest,
  ListImportFailuresResponse,
  ListImportsRequest,
  ListImportsResponse,
  ListInsightsDataRequest,
  ListInsightsDataResponse,
  ListInsightsMetricDataRequest,
  ListInsightsMetricDataResponse,
  ListPublicKeysRequest,
  ListPublicKeysResponse,
  ListQueriesRequest,
  ListQueriesResponse,
  ListTagsRequest,
  ListTagsResponse,
  ListTrailsRequest,
  ListTrailsResponse,
  LookupEventsRequest,
  LookupEventsResponse,
  MaxConcurrentQueriesException,
  MaximumNumberOfTrailsExceededException,
  NoManagementAccountSLRExistsException,
  NotOrganizationManagementAccountException,
  NotOrganizationMasterAccountException,
  OperationNotPermittedException,
  OrganizationNotInAllFeaturesModeException,
  OrganizationsNotInUseException,
  PutEventConfigurationRequest,
  PutEventConfigurationResponse,
  PutEventSelectorsRequest,
  PutEventSelectorsResponse,
  PutInsightSelectorsRequest,
  PutInsightSelectorsResponse,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  QueryIdNotFoundException,
  RegisterOrganizationDelegatedAdminRequest,
  RemoveTagsRequest,
  ResourceARNNotValidException,
  ResourceNotFoundException,
  ResourcePolicyNotFoundException,
  ResourcePolicyNotValidException,
  ResourceTypeNotSupportedException,
  RestoreEventDataStoreRequest,
  RestoreEventDataStoreResponse,
  S3BucketDoesNotExistException,
  SearchSampleQueriesRequest,
  SearchSampleQueriesResponse,
  ServiceQuotaExceededException,
  StartDashboardRefreshRequest,
  StartDashboardRefreshResponse,
  StartEventDataStoreIngestionRequest,
  StartImportRequest,
  StartImportResponse,
  StartLoggingRequest,
  StartQueryRequest,
  StartQueryResponse,
  StopEventDataStoreIngestionRequest,
  StopImportRequest,
  StopImportResponse,
  StopLoggingRequest,
  TagsLimitExceededException,
  ThrottlingException,
  TrailAlreadyExistsException,
  TrailNotFoundException,
  TrailNotProvidedException,
  UnsupportedOperationException,
  UpdateChannelRequest,
  UpdateChannelResponse,
  UpdateDashboardRequest,
  UpdateDashboardResponse,
  UpdateEventDataStoreRequest,
  UpdateEventDataStoreResponse,
  UpdateTrailRequest,
  UpdateTrailResponse,
} from "./schemas.js";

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
        locations: ["us-gov-west-1", "us-gov-east-1"],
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
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ChannelARNInvalidException,
  },
  CloudTrailARNInvalidException: {
    name: "CloudTrailARNInvalidException",
    code: "CloudTrailARNInvalid",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudTrailARNInvalidException,
  },
  EventDataStoreARNInvalidException: {
    name: "EventDataStoreARNInvalidException",
    code: "EventDataStoreARNInvalid",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventDataStoreARNInvalidException,
  },
  InactiveEventDataStoreException: {
    name: "InactiveEventDataStoreException",
    code: "InactiveEventDataStore",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InactiveEventDataStoreException,
  },
  InvalidTagParameterException: {
    name: "InvalidTagParameterException",
    code: "InvalidTagParameter",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTagParameterException,
  },
  InvalidTrailNameException: {
    name: "InvalidTrailNameException",
    code: "InvalidTrailName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTrailNameException,
  },
  NotOrganizationMasterAccountException: {
    name: "NotOrganizationMasterAccountException",
    code: "NotOrganizationMasterAccount",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: NotOrganizationMasterAccountException,
  },
  OperationNotPermittedException: {
    name: "OperationNotPermittedException",
    code: "OperationNotPermitted",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OperationNotPermittedException,
  },
  ResourceNotFoundException: {
    name: "ResourceNotFoundException",
    code: "ResourceNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceNotFoundException,
  },
  ResourceTypeNotSupportedException: {
    name: "ResourceTypeNotSupportedException",
    code: "ResourceTypeNotSupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceTypeNotSupportedException,
  },
  TagsLimitExceededException: {
    name: "TagsLimitExceededException",
    code: "TagsLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagsLimitExceededException,
  },
  UnsupportedOperationException: {
    name: "UnsupportedOperationException",
    code: "UnsupportedOperation",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedOperationException,
  },
  NoManagementAccountSLRExistsException: {
    name: "NoManagementAccountSLRExistsException",
    code: "NoManagementAccountSLRExists",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: NoManagementAccountSLRExistsException,
  },
  ChannelNotFoundException: {
    name: "ChannelNotFoundException",
    code: "ChannelNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ChannelNotFoundException,
  },
  EventDataStoreNotFoundException: {
    name: "EventDataStoreNotFoundException",
    code: "EventDataStoreNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: EventDataStoreNotFoundException,
  },
  ConflictException: {
    name: "ConflictException",
    code: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  InactiveQueryException: {
    name: "InactiveQueryException",
    code: "InactiveQuery",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InactiveQueryException,
  },
  InvalidParameterException: {
    name: "InvalidParameterException",
    code: "InvalidParameter",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  QueryIdNotFoundException: {
    name: "QueryIdNotFoundException",
    code: "QueryIdNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: QueryIdNotFoundException,
  },
  ChannelAlreadyExistsException: {
    name: "ChannelAlreadyExistsException",
    code: "ChannelAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ChannelAlreadyExistsException,
  },
  ChannelMaxLimitExceededException: {
    name: "ChannelMaxLimitExceededException",
    code: "ChannelMaxLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ChannelMaxLimitExceededException,
  },
  InvalidEventDataStoreCategoryException: {
    name: "InvalidEventDataStoreCategoryException",
    code: "InvalidEventDataStoreCategory",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEventDataStoreCategoryException,
  },
  InvalidSourceException: {
    name: "InvalidSourceException",
    code: "InvalidSource",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSourceException,
  },
  InsufficientEncryptionPolicyException: {
    name: "InsufficientEncryptionPolicyException",
    code: "InsufficientEncryptionPolicy",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientEncryptionPolicyException,
  },
  InvalidQueryStatementException: {
    name: "InvalidQueryStatementException",
    code: "InvalidQueryStatement",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidQueryStatementException,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    code: "ServiceQuotaExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
  CloudTrailAccessNotEnabledException: {
    name: "CloudTrailAccessNotEnabledException",
    code: "CloudTrailAccessNotEnabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudTrailAccessNotEnabledException,
  },
  EventDataStoreAlreadyExistsException: {
    name: "EventDataStoreAlreadyExistsException",
    code: "EventDataStoreAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventDataStoreAlreadyExistsException,
  },
  EventDataStoreMaxLimitExceededException: {
    name: "EventDataStoreMaxLimitExceededException",
    code: "EventDataStoreMaxLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventDataStoreMaxLimitExceededException,
  },
  InsufficientDependencyServiceAccessPermissionException: {
    name: "InsufficientDependencyServiceAccessPermissionException",
    code: "InsufficientDependencyServiceAccessPermission",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientDependencyServiceAccessPermissionException,
  },
  InvalidEventSelectorsException: {
    name: "InvalidEventSelectorsException",
    code: "InvalidEventSelectors",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEventSelectorsException,
  },
  InvalidKmsKeyIdException: {
    name: "InvalidKmsKeyIdException",
    code: "InvalidKmsKeyId",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidKmsKeyIdException,
  },
  KmsException: {
    name: "KmsException",
    code: "KmsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsException,
  },
  KmsKeyNotFoundException: {
    name: "KmsKeyNotFoundException",
    code: "KmsKeyNotFound",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsKeyNotFoundException,
  },
  OrganizationNotInAllFeaturesModeException: {
    name: "OrganizationNotInAllFeaturesModeException",
    code: "OrganizationNotInAllFeaturesMode",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OrganizationNotInAllFeaturesModeException,
  },
  OrganizationsNotInUseException: {
    name: "OrganizationsNotInUseException",
    code: "OrganizationsNotInUse",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: OrganizationsNotInUseException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    code: "ThrottlingException",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: ThrottlingException,
  },
  CloudTrailInvalidClientTokenIdException: {
    name: "CloudTrailInvalidClientTokenIdException",
    code: "CloudTrailInvalidClientTokenId",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudTrailInvalidClientTokenIdException,
  },
  CloudWatchLogsDeliveryUnavailableException: {
    name: "CloudWatchLogsDeliveryUnavailableException",
    code: "CloudWatchLogsDeliveryUnavailable",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CloudWatchLogsDeliveryUnavailableException,
  },
  InvalidCloudWatchLogsLogGroupArnException: {
    name: "InvalidCloudWatchLogsLogGroupArnException",
    code: "InvalidCloudWatchLogsLogGroupArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCloudWatchLogsLogGroupArnException,
  },
  InvalidCloudWatchLogsRoleArnException: {
    name: "InvalidCloudWatchLogsRoleArnException",
    code: "InvalidCloudWatchLogsRoleArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidCloudWatchLogsRoleArnException,
  },
  InvalidParameterCombinationException: {
    name: "InvalidParameterCombinationException",
    code: "InvalidParameterCombinationError",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterCombinationException,
  },
  InvalidS3BucketNameException: {
    name: "InvalidS3BucketNameException",
    code: "InvalidS3BucketName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidS3BucketNameException,
  },
  InvalidS3PrefixException: {
    name: "InvalidS3PrefixException",
    code: "InvalidS3Prefix",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidS3PrefixException,
  },
  InvalidSnsTopicNameException: {
    name: "InvalidSnsTopicNameException",
    code: "InvalidSnsTopicName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSnsTopicNameException,
  },
  KmsKeyDisabledException: {
    name: "KmsKeyDisabledException",
    code: "KmsKeyDisabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsKeyDisabledException,
  },
  TrailAlreadyExistsException: {
    name: "TrailAlreadyExistsException",
    code: "TrailAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TrailAlreadyExistsException,
  },
  InsufficientS3BucketPolicyException: {
    name: "InsufficientS3BucketPolicyException",
    code: "InsufficientS3BucketPolicy",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InsufficientS3BucketPolicyException,
  },
  InsufficientSnsTopicPolicyException: {
    name: "InsufficientSnsTopicPolicyException",
    code: "InsufficientSnsTopicPolicy",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: InsufficientSnsTopicPolicyException,
  },
  MaximumNumberOfTrailsExceededException: {
    name: "MaximumNumberOfTrailsExceededException",
    code: "MaximumNumberOfTrailsExceeded",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: MaximumNumberOfTrailsExceededException,
  },
  S3BucketDoesNotExistException: {
    name: "S3BucketDoesNotExistException",
    code: "S3BucketDoesNotExist",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: S3BucketDoesNotExistException,
  },
  TrailNotProvidedException: {
    name: "TrailNotProvidedException",
    code: "TrailNotProvided",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TrailNotProvidedException,
  },
  ChannelExistsForEDSException: {
    name: "ChannelExistsForEDSException",
    code: "ChannelExistsForEDS",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ChannelExistsForEDSException,
  },
  EventDataStoreFederationEnabledException: {
    name: "EventDataStoreFederationEnabledException",
    code: "EventDataStoreFederationEnabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventDataStoreFederationEnabledException,
  },
  EventDataStoreHasOngoingImportException: {
    name: "EventDataStoreHasOngoingImportException",
    code: "EventDataStoreHasOngoingImport",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventDataStoreHasOngoingImportException,
  },
  EventDataStoreTerminationProtectedException: {
    name: "EventDataStoreTerminationProtectedException",
    code: "EventDataStoreTerminationProtectedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EventDataStoreTerminationProtectedException,
  },
  ResourceARNNotValidException: {
    name: "ResourceARNNotValidException",
    code: "ResourceARNNotValid",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceARNNotValidException,
  },
  ResourcePolicyNotFoundException: {
    name: "ResourcePolicyNotFoundException",
    code: "ResourcePolicyNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ResourcePolicyNotFoundException,
  },
  InvalidHomeRegionException: {
    name: "InvalidHomeRegionException",
    code: "InvalidHomeRegion",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidHomeRegionException,
  },
  TrailNotFoundException: {
    name: "TrailNotFoundException",
    code: "TrailNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: TrailNotFoundException,
  },
  AccountNotRegisteredException: {
    name: "AccountNotRegisteredException",
    code: "AccountNotRegistered",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountNotRegisteredException,
  },
  NotOrganizationManagementAccountException: {
    name: "NotOrganizationManagementAccountException",
    code: "NotOrganizationManagementAccount",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: NotOrganizationManagementAccountException,
  },
  AccountNotFoundException: {
    name: "AccountNotFoundException",
    code: "AccountNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: AccountNotFoundException,
  },
  ConcurrentModificationException: {
    name: "ConcurrentModificationException",
    code: "ConcurrentModification",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ConcurrentModificationException,
  },
  AccessDeniedException: {
    name: "AccessDeniedException",
    code: "ResourceAccessDenied",
    fault: "client",
    httpStatus: 403,
    retryable: null,
    schema: AccessDeniedException,
  },
  GenerateResponseException: {
    name: "GenerateResponseException",
    code: "GenerateResponse",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GenerateResponseException,
  },
  InvalidEventDataStoreStatusException: {
    name: "InvalidEventDataStoreStatusException",
    code: "InvalidEventDataStoreStatus",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEventDataStoreStatusException,
  },
  ImportNotFoundException: {
    name: "ImportNotFoundException",
    code: "ImportNotFound",
    fault: "client",
    httpStatus: 404,
    retryable: null,
    schema: ImportNotFoundException,
  },
  InsightNotEnabledException: {
    name: "InsightNotEnabledException",
    code: "InsightNotEnabled",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsightNotEnabledException,
  },
  InvalidMaxResultsException: {
    name: "InvalidMaxResultsException",
    code: "InvalidMaxResults",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidMaxResultsException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    code: "InvalidNextToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextTokenException,
  },
  InvalidTimeRangeException: {
    name: "InvalidTimeRangeException",
    code: "InvalidTimeRange",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTimeRangeException,
  },
  InvalidTokenException: {
    name: "InvalidTokenException",
    code: "InvalidToken",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTokenException,
  },
  InvalidDateRangeException: {
    name: "InvalidDateRangeException",
    code: "InvalidDateRange",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDateRangeException,
  },
  InvalidQueryStatusException: {
    name: "InvalidQueryStatusException",
    code: "InvalidQueryStatus",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidQueryStatusException,
  },
  InvalidEventCategoryException: {
    name: "InvalidEventCategoryException",
    code: "InvalidEventCategory",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEventCategoryException,
  },
  InvalidLookupAttributesException: {
    name: "InvalidLookupAttributesException",
    code: "InvalidLookupAttributes",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLookupAttributesException,
  },
  InsufficientIAMAccessPermissionException: {
    name: "InsufficientIAMAccessPermissionException",
    code: "InsufficientIAMAccessPermission",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InsufficientIAMAccessPermissionException,
  },
  InvalidInsightSelectorsException: {
    name: "InvalidInsightSelectorsException",
    code: "InvalidInsightSelectors",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInsightSelectorsException,
  },
  ResourcePolicyNotValidException: {
    name: "ResourcePolicyNotValidException",
    code: "ResourcePolicyNotValid",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourcePolicyNotValidException,
  },
  AccountRegisteredException: {
    name: "AccountRegisteredException",
    code: "AccountRegistered",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountRegisteredException,
  },
  CannotDelegateManagementAccountException: {
    name: "CannotDelegateManagementAccountException",
    code: "CannotDelegateManagementAccount",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: CannotDelegateManagementAccountException,
  },
  DelegatedAdminAccountLimitExceededException: {
    name: "DelegatedAdminAccountLimitExceededException",
    code: "DelegatedAdminAccountLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DelegatedAdminAccountLimitExceededException,
  },
  AccountHasOngoingImportException: {
    name: "AccountHasOngoingImportException",
    code: "AccountHasOngoingImport",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AccountHasOngoingImportException,
  },
  InvalidImportSourceException: {
    name: "InvalidImportSourceException",
    code: "InvalidImportSource",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidImportSourceException,
  },
  MaxConcurrentQueriesException: {
    name: "MaxConcurrentQueriesException",
    code: "MaxConcurrentQueries",
    fault: "client",
    httpStatus: 429,
    retryable: null,
    schema: MaxConcurrentQueriesException,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AddTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AddTagsRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CancelQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CancelQueryRequest,
  output: CancelQueryResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateChannelRequest,
  output: CreateChannelResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDashboardRequest,
  output: CreateDashboardResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateEventDataStoreRequest,
  output: CreateEventDataStoreResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateTrailRequest,
  output: CreateTrailResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteChannelRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDashboardRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteEventDataStoreRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResourcePolicyRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteTrailRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterOrganizationDelegatedAdminRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterOrganizationDelegatedAdminRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeQueryRequest,
  output: DescribeQueryResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeTrailsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeTrailsRequest,
  output: DescribeTrailsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DisableFederationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DisableFederationRequest,
  output: DisableFederationResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: EnableFederationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: EnableFederationRequest,
  output: EnableFederationResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GenerateQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GenerateQueryRequest,
  output: GenerateQueryResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetChannelRequest,
  output: GetChannelResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDashboardRequest,
  output: GetDashboardResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetEventConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetEventConfigurationRequest,
  output: GetEventConfigurationResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetEventDataStoreRequest,
  output: GetEventDataStoreResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetEventSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetEventSelectorsRequest,
  output: GetEventSelectorsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetImportRequest,
  output: GetImportResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetInsightSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetInsightSelectorsRequest,
  output: GetInsightSelectorsResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
  },
  requestFields: {
    payload: GetQueryResultsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetQueryResultsRequest,
  output: GetQueryResultsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetResourcePolicyRequest,
  output: GetResourcePolicyResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetTrailRequest,
  output: GetTrailResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetTrailStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetTrailStatusRequest,
  output: GetTrailStatusResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListChannelsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListChannelsRequest,
  output: ListChannelsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListDashboardsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDashboardsRequest,
  output: ListDashboardsResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListEventDataStoresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListEventDataStoresRequest,
  output: ListEventDataStoresResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Failures",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListImportFailuresRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListImportFailuresRequest,
  output: ListImportFailuresResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Imports",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListImportsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListImportsRequest,
  output: ListImportsResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Events",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListInsightsDataRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListInsightsDataRequest,
  output: ListInsightsDataResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListInsightsMetricDataRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListInsightsMetricDataRequest,
  output: ListInsightsMetricDataResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "PublicKeyList",
  },
  requestFields: {
    payload: ListPublicKeysRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListPublicKeysRequest,
  output: ListPublicKeysResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: ListQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListQueriesRequest,
  output: ListQueriesResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "ResourceTagList",
  },
  requestFields: {
    payload: ListTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsRequest,
  output: ListTagsResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Trails",
  },
  requestFields: {
    payload: ListTrailsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTrailsRequest,
  output: ListTrailsResponse,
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
  idempotencyTokens: [],
  pagination: {
    inputToken: "NextToken",
    outputToken: "NextToken",
    items: "Events",
    pageSize: "MaxResults",
  },
  requestFields: {
    payload: LookupEventsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: LookupEventsRequest,
  output: LookupEventsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutEventConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutEventConfigurationRequest,
  output: PutEventConfigurationResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutEventSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutEventSelectorsRequest,
  output: PutEventSelectorsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutInsightSelectorsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutInsightSelectorsRequest,
  output: PutInsightSelectorsResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutResourcePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutResourcePolicyRequest,
  output: PutResourcePolicyResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterOrganizationDelegatedAdminRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterOrganizationDelegatedAdminRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RemoveTagsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RemoveTagsRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RestoreEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RestoreEventDataStoreRequest,
  output: RestoreEventDataStoreResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SearchSampleQueriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SearchSampleQueriesRequest,
  output: SearchSampleQueriesResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartDashboardRefreshRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartDashboardRefreshRequest,
  output: StartDashboardRefreshResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartEventDataStoreIngestionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartEventDataStoreIngestionRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartImportRequest,
  output: StartImportResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartLoggingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartLoggingRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartQueryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartQueryRequest,
  output: StartQueryResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopEventDataStoreIngestionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopEventDataStoreIngestionRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopImportRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopImportRequest,
  output: StopImportResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopLoggingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopLoggingRequest,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateChannelRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateChannelRequest,
  output: UpdateChannelResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDashboardRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDashboardRequest,
  output: UpdateDashboardResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateEventDataStoreRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateEventDataStoreRequest,
  output: UpdateEventDataStoreResponse,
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
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateTrailRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateTrailRequest,
  output: UpdateTrailResponse,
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
