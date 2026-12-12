import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AbortEnvironmentUpdateMessage as Schemas_AbortEnvironmentUpdateMessage,
  ApplicationDescriptionMessage as Schemas_ApplicationDescriptionMessage,
  ApplicationDescriptionsMessage as Schemas_ApplicationDescriptionsMessage,
  ApplicationResourceLifecycleDescriptionMessage as Schemas_ApplicationResourceLifecycleDescriptionMessage,
  ApplicationVersionDescriptionMessage as Schemas_ApplicationVersionDescriptionMessage,
  ApplicationVersionDescriptionsMessage as Schemas_ApplicationVersionDescriptionsMessage,
  ApplyEnvironmentManagedActionRequest as Schemas_ApplyEnvironmentManagedActionRequest,
  ApplyEnvironmentManagedActionResult as Schemas_ApplyEnvironmentManagedActionResult,
  AssociateEnvironmentOperationsRoleMessage as Schemas_AssociateEnvironmentOperationsRoleMessage,
  CheckDNSAvailabilityMessage as Schemas_CheckDNSAvailabilityMessage,
  CheckDNSAvailabilityResultMessage as Schemas_CheckDNSAvailabilityResultMessage,
  CodeBuildNotInServiceRegionException as Schemas_CodeBuildNotInServiceRegionException,
  ComposeEnvironmentsMessage as Schemas_ComposeEnvironmentsMessage,
  ConfigurationOptionsDescription as Schemas_ConfigurationOptionsDescription,
  ConfigurationSettingsDescription1 as Schemas_ConfigurationSettingsDescription1,
  ConfigurationSettingsDescriptions as Schemas_ConfigurationSettingsDescriptions,
  ConfigurationSettingsValidationMessages as Schemas_ConfigurationSettingsValidationMessages,
  CreateApplicationMessage as Schemas_CreateApplicationMessage,
  CreateApplicationVersionMessage as Schemas_CreateApplicationVersionMessage,
  CreateConfigurationTemplateMessage as Schemas_CreateConfigurationTemplateMessage,
  CreateEnvironmentMessage as Schemas_CreateEnvironmentMessage,
  CreatePlatformVersionRequest as Schemas_CreatePlatformVersionRequest,
  CreatePlatformVersionResult as Schemas_CreatePlatformVersionResult,
  CreateStorageLocationResultMessage as Schemas_CreateStorageLocationResultMessage,
  DeleteApplicationMessage as Schemas_DeleteApplicationMessage,
  DeleteApplicationVersionMessage as Schemas_DeleteApplicationVersionMessage,
  DeleteConfigurationTemplateMessage as Schemas_DeleteConfigurationTemplateMessage,
  DeleteEnvironmentConfigurationMessage as Schemas_DeleteEnvironmentConfigurationMessage,
  DeletePlatformVersionRequest as Schemas_DeletePlatformVersionRequest,
  DeletePlatformVersionResult as Schemas_DeletePlatformVersionResult,
  DescribeAccountAttributesResult as Schemas_DescribeAccountAttributesResult,
  DescribeApplicationsMessage as Schemas_DescribeApplicationsMessage,
  DescribeApplicationVersionsMessage as Schemas_DescribeApplicationVersionsMessage,
  DescribeConfigurationOptionsMessage as Schemas_DescribeConfigurationOptionsMessage,
  DescribeConfigurationSettingsMessage as Schemas_DescribeConfigurationSettingsMessage,
  DescribeEnvironmentHealthRequest as Schemas_DescribeEnvironmentHealthRequest,
  DescribeEnvironmentHealthResult as Schemas_DescribeEnvironmentHealthResult,
  DescribeEnvironmentManagedActionHistoryRequest as Schemas_DescribeEnvironmentManagedActionHistoryRequest,
  DescribeEnvironmentManagedActionHistoryResult as Schemas_DescribeEnvironmentManagedActionHistoryResult,
  DescribeEnvironmentManagedActionsRequest as Schemas_DescribeEnvironmentManagedActionsRequest,
  DescribeEnvironmentManagedActionsResult as Schemas_DescribeEnvironmentManagedActionsResult,
  DescribeEnvironmentResourcesMessage as Schemas_DescribeEnvironmentResourcesMessage,
  DescribeEnvironmentsMessage as Schemas_DescribeEnvironmentsMessage,
  DescribeEventsMessage as Schemas_DescribeEventsMessage,
  DescribeInstancesHealthRequest as Schemas_DescribeInstancesHealthRequest,
  DescribeInstancesHealthResult as Schemas_DescribeInstancesHealthResult,
  DescribePlatformVersionRequest as Schemas_DescribePlatformVersionRequest,
  DescribePlatformVersionResult as Schemas_DescribePlatformVersionResult,
  DisassociateEnvironmentOperationsRoleMessage as Schemas_DisassociateEnvironmentOperationsRoleMessage,
  ElasticBeanstalkServiceException as Schemas_ElasticBeanstalkServiceException,
  EnvironmentDescription1 as Schemas_EnvironmentDescription1,
  EnvironmentDescriptionsMessage as Schemas_EnvironmentDescriptionsMessage,
  EnvironmentResourceDescriptionsMessage as Schemas_EnvironmentResourceDescriptionsMessage,
  EventDescriptionsMessage as Schemas_EventDescriptionsMessage,
  InsufficientPrivilegesException as Schemas_InsufficientPrivilegesException,
  InvalidRequestException as Schemas_InvalidRequestException,
  ListAvailableSolutionStacksResultMessage as Schemas_ListAvailableSolutionStacksResultMessage,
  ListPlatformBranchesRequest as Schemas_ListPlatformBranchesRequest,
  ListPlatformBranchesResult as Schemas_ListPlatformBranchesResult,
  ListPlatformVersionsRequest as Schemas_ListPlatformVersionsRequest,
  ListPlatformVersionsResult as Schemas_ListPlatformVersionsResult,
  ListTagsForResourceMessage as Schemas_ListTagsForResourceMessage,
  ManagedActionInvalidStateException as Schemas_ManagedActionInvalidStateException,
  OperationInProgressException as Schemas_OperationInProgressException,
  PlatformVersionStillReferencedException as Schemas_PlatformVersionStillReferencedException,
  RebuildEnvironmentMessage as Schemas_RebuildEnvironmentMessage,
  RequestEnvironmentInfoMessage as Schemas_RequestEnvironmentInfoMessage,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ResourceTagsDescriptionMessage as Schemas_ResourceTagsDescriptionMessage,
  ResourceTypeNotSupportedException as Schemas_ResourceTypeNotSupportedException,
  RestartAppServerMessage as Schemas_RestartAppServerMessage,
  RetrieveEnvironmentInfoMessage as Schemas_RetrieveEnvironmentInfoMessage,
  RetrieveEnvironmentInfoResultMessage as Schemas_RetrieveEnvironmentInfoResultMessage,
  S3LocationNotInServiceRegionException as Schemas_S3LocationNotInServiceRegionException,
  S3SubscriptionRequiredException as Schemas_S3SubscriptionRequiredException,
  SourceBundleDeletionException as Schemas_SourceBundleDeletionException,
  SwapEnvironmentCNAMEsMessage as Schemas_SwapEnvironmentCNAMEsMessage,
  TerminateEnvironmentMessage as Schemas_TerminateEnvironmentMessage,
  TooManyApplicationsException as Schemas_TooManyApplicationsException,
  TooManyApplicationVersionsException as Schemas_TooManyApplicationVersionsException,
  TooManyBucketsException as Schemas_TooManyBucketsException,
  TooManyConfigurationTemplatesException as Schemas_TooManyConfigurationTemplatesException,
  TooManyEnvironmentsException as Schemas_TooManyEnvironmentsException,
  TooManyPlatformsException as Schemas_TooManyPlatformsException,
  TooManyTagsException as Schemas_TooManyTagsException,
  Unit as Schemas_Unit,
  UpdateApplicationMessage as Schemas_UpdateApplicationMessage,
  UpdateApplicationResourceLifecycleMessage as Schemas_UpdateApplicationResourceLifecycleMessage,
  UpdateApplicationVersionMessage as Schemas_UpdateApplicationVersionMessage,
  UpdateConfigurationTemplateMessage as Schemas_UpdateConfigurationTemplateMessage,
  UpdateEnvironmentMessage as Schemas_UpdateEnvironmentMessage,
  UpdateTagsForResourceMessage as Schemas_UpdateTagsForResourceMessage,
  ValidateConfigurationSettingsMessage as Schemas_ValidateConfigurationSettingsMessage,
} from "./schemas.js";

export const elasticBeanstalkService: AwsServiceDefinition = {
  service: "com.amazonaws.elasticbeanstalk#AWSElasticBeanstalkService",
  version: "2010-12-01",
  protocol: "awsQuery",
  signingName: "elasticbeanstalk",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticbeanstalk.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticbeanstalk.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticbeanstalk.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticbeanstalk.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticbeanstalk.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticbeanstalk.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://elasticbeanstalk-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://elasticbeanstalk.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticbeanstalk-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticbeanstalk-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticbeanstalk-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticbeanstalk-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticbeanstalk-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticbeanstalk.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticbeanstalk.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticbeanstalk.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticbeanstalk.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticbeanstalk.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticbeanstalk.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://elasticbeanstalk-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://elasticbeanstalk-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://elasticbeanstalk-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://elasticbeanstalk-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://elasticbeanstalk-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://elasticbeanstalk-fips.{region}.api.amazonwebservices.eu",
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
  xmlNamespace: "http://elasticbeanstalk.amazonaws.com/docs/2010-12-01/",
};

const elasticBeanstalkErrorInsufficientPrivilegesException = {
  name: "InsufficientPrivilegesException",
  code: "InsufficientPrivilegesException",
  retryable: null,
  schema: Schemas_InsufficientPrivilegesException,
};

const elasticBeanstalkErrorElasticBeanstalkServiceException = {
  name: "ElasticBeanstalkServiceException",
  retryable: null,
  schema: Schemas_ElasticBeanstalkServiceException,
};

const elasticBeanstalkErrorManagedActionInvalidStateException = {
  name: "ManagedActionInvalidStateException",
  code: "ManagedActionInvalidStateException",
  retryable: null,
  schema: Schemas_ManagedActionInvalidStateException,
};

const elasticBeanstalkErrorTooManyEnvironmentsException = {
  name: "TooManyEnvironmentsException",
  code: "TooManyEnvironmentsException",
  retryable: null,
  schema: Schemas_TooManyEnvironmentsException,
};

const elasticBeanstalkErrorTooManyApplicationsException = {
  name: "TooManyApplicationsException",
  code: "TooManyApplicationsException",
  retryable: null,
  schema: Schemas_TooManyApplicationsException,
};

const elasticBeanstalkErrorCodeBuildNotInServiceRegionException = {
  name: "CodeBuildNotInServiceRegionException",
  code: "CodeBuildNotInServiceRegionException",
  retryable: null,
  schema: Schemas_CodeBuildNotInServiceRegionException,
};

const elasticBeanstalkErrorS3LocationNotInServiceRegionException = {
  name: "S3LocationNotInServiceRegionException",
  code: "S3LocationNotInServiceRegionException",
  retryable: null,
  schema: Schemas_S3LocationNotInServiceRegionException,
};

const elasticBeanstalkErrorTooManyApplicationVersionsException = {
  name: "TooManyApplicationVersionsException",
  retryable: null,
  schema: Schemas_TooManyApplicationVersionsException,
};

const elasticBeanstalkErrorTooManyBucketsException = {
  name: "TooManyBucketsException",
  code: "TooManyBucketsException",
  retryable: null,
  schema: Schemas_TooManyBucketsException,
};

const elasticBeanstalkErrorTooManyConfigurationTemplatesException = {
  name: "TooManyConfigurationTemplatesException",
  code: "TooManyConfigurationTemplatesException",
  retryable: null,
  schema: Schemas_TooManyConfigurationTemplatesException,
};

const elasticBeanstalkErrorTooManyPlatformsException = {
  name: "TooManyPlatformsException",
  code: "TooManyPlatformsException",
  retryable: null,
  schema: Schemas_TooManyPlatformsException,
};

const elasticBeanstalkErrorS3SubscriptionRequiredException = {
  name: "S3SubscriptionRequiredException",
  code: "S3SubscriptionRequiredException",
  retryable: null,
  schema: Schemas_S3SubscriptionRequiredException,
};

const elasticBeanstalkErrorOperationInProgressException = {
  name: "OperationInProgressException",
  code: "OperationInProgressFailure",
  retryable: null,
  schema: Schemas_OperationInProgressException,
};

const elasticBeanstalkErrorSourceBundleDeletionException = {
  name: "SourceBundleDeletionException",
  code: "SourceBundleDeletionFailure",
  retryable: null,
  schema: Schemas_SourceBundleDeletionException,
};

const elasticBeanstalkErrorPlatformVersionStillReferencedException = {
  name: "PlatformVersionStillReferencedException",
  code: "PlatformVersionStillReferencedException",
  retryable: null,
  schema: Schemas_PlatformVersionStillReferencedException,
};

const elasticBeanstalkErrorInvalidRequestException = {
  name: "InvalidRequestException",
  code: "InvalidRequestException",
  retryable: null,
  schema: Schemas_InvalidRequestException,
};

const elasticBeanstalkErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const elasticBeanstalkErrorResourceTypeNotSupportedException = {
  name: "ResourceTypeNotSupportedException",
  code: "ResourceTypeNotSupportedException",
  retryable: null,
  schema: Schemas_ResourceTypeNotSupportedException,
};

const elasticBeanstalkErrorTooManyTagsException = {
  name: "TooManyTagsException",
  code: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const abortEnvironmentUpdateOperation = () =>
  queryOperation({
    name: "AbortEnvironmentUpdate",
    input: Schemas_AbortEnvironmentUpdateMessage,
    output: FxSchema_Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const applyEnvironmentManagedActionOperation = () =>
  queryOperation({
    name: "ApplyEnvironmentManagedAction",
    input: Schemas_ApplyEnvironmentManagedActionRequest,
    output: Schemas_ApplyEnvironmentManagedActionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorManagedActionInvalidStateException,
    ],
  } as const);

const associateEnvironmentOperationsRoleOperation = () =>
  queryOperation({
    name: "AssociateEnvironmentOperationsRole",
    input: Schemas_AssociateEnvironmentOperationsRoleMessage,
    output: FxSchema_Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const checkDNSAvailabilityOperation = () =>
  queryOperation({
    name: "CheckDNSAvailability",
    input: Schemas_CheckDNSAvailabilityMessage,
    output: Schemas_CheckDNSAvailabilityResultMessage,
    errors: [],
  } as const);

const composeEnvironmentsOperation = () =>
  queryOperation({
    name: "ComposeEnvironments",
    input: Schemas_ComposeEnvironmentsMessage,
    output: Schemas_EnvironmentDescriptionsMessage,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyEnvironmentsException,
    ],
  } as const);

const createApplicationOperation = () =>
  queryOperation({
    name: "CreateApplication",
    input: Schemas_CreateApplicationMessage,
    output: Schemas_ApplicationDescriptionMessage,
    errors: [elasticBeanstalkErrorTooManyApplicationsException],
  } as const);

const createApplicationVersionOperation = () =>
  queryOperation({
    name: "CreateApplicationVersion",
    input: Schemas_CreateApplicationVersionMessage,
    output: Schemas_ApplicationVersionDescriptionMessage,
    errors: [
      elasticBeanstalkErrorCodeBuildNotInServiceRegionException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorS3LocationNotInServiceRegionException,
      elasticBeanstalkErrorTooManyApplicationsException,
      elasticBeanstalkErrorTooManyApplicationVersionsException,
    ],
  } as const);

const createConfigurationTemplateOperation = () =>
  queryOperation({
    name: "CreateConfigurationTemplate",
    input: Schemas_CreateConfigurationTemplateMessage,
    output: Schemas_ConfigurationSettingsDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
      elasticBeanstalkErrorTooManyConfigurationTemplatesException,
    ],
  } as const);

const createEnvironmentOperation = () =>
  queryOperation({
    name: "CreateEnvironment",
    input: Schemas_CreateEnvironmentMessage,
    output: Schemas_EnvironmentDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyEnvironmentsException,
    ],
  } as const);

const createPlatformVersionOperation = () =>
  queryOperation({
    name: "CreatePlatformVersion",
    input: Schemas_CreatePlatformVersionRequest,
    output: Schemas_CreatePlatformVersionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyPlatformsException,
    ],
  } as const);

const createStorageLocationOperation = () =>
  queryOperation({
    name: "CreateStorageLocation",
    input: Schemas_Unit,
    output: Schemas_CreateStorageLocationResultMessage,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorS3SubscriptionRequiredException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const deleteApplicationOperation = () =>
  queryOperation({
    name: "DeleteApplication",
    input: Schemas_DeleteApplicationMessage,
    output: FxSchema_Void,
    errors: [elasticBeanstalkErrorOperationInProgressException],
  } as const);

const deleteApplicationVersionOperation = () =>
  queryOperation({
    name: "DeleteApplicationVersion",
    input: Schemas_DeleteApplicationVersionMessage,
    output: FxSchema_Void,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorOperationInProgressException,
      elasticBeanstalkErrorS3LocationNotInServiceRegionException,
      elasticBeanstalkErrorSourceBundleDeletionException,
    ],
  } as const);

const deleteConfigurationTemplateOperation = () =>
  queryOperation({
    name: "DeleteConfigurationTemplate",
    input: Schemas_DeleteConfigurationTemplateMessage,
    output: FxSchema_Void,
    errors: [elasticBeanstalkErrorOperationInProgressException],
  } as const);

const deleteEnvironmentConfigurationOperation = () =>
  queryOperation({
    name: "DeleteEnvironmentConfiguration",
    input: Schemas_DeleteEnvironmentConfigurationMessage,
    output: FxSchema_Void,
    errors: [],
  } as const);

const deletePlatformVersionOperation = () =>
  queryOperation({
    name: "DeletePlatformVersion",
    input: Schemas_DeletePlatformVersionRequest,
    output: Schemas_DeletePlatformVersionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorOperationInProgressException,
      elasticBeanstalkErrorPlatformVersionStillReferencedException,
    ],
  } as const);

const describeAccountAttributesOperation = () =>
  queryOperation({
    name: "DescribeAccountAttributes",
    input: Schemas_Unit,
    output: Schemas_DescribeAccountAttributesResult,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const describeApplicationVersionsOperation = () =>
  queryOperation({
    name: "DescribeApplicationVersions",
    input: Schemas_DescribeApplicationVersionsMessage,
    output: Schemas_ApplicationVersionDescriptionsMessage,
    errors: [],
  } as const);

const describeApplicationsOperation = () =>
  queryOperation({
    name: "DescribeApplications",
    input: Schemas_DescribeApplicationsMessage,
    output: Schemas_ApplicationDescriptionsMessage,
    errors: [],
  } as const);

const describeConfigurationOptionsOperation = () =>
  queryOperation({
    name: "DescribeConfigurationOptions",
    input: Schemas_DescribeConfigurationOptionsMessage,
    output: Schemas_ConfigurationOptionsDescription,
    errors: [elasticBeanstalkErrorTooManyBucketsException],
  } as const);

const describeConfigurationSettingsOperation = () =>
  queryOperation({
    name: "DescribeConfigurationSettings",
    input: Schemas_DescribeConfigurationSettingsMessage,
    output: Schemas_ConfigurationSettingsDescriptions,
    errors: [elasticBeanstalkErrorTooManyBucketsException],
  } as const);

const describeEnvironmentHealthOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentHealth",
    input: Schemas_DescribeEnvironmentHealthRequest,
    output: Schemas_DescribeEnvironmentHealthResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInvalidRequestException,
    ],
  } as const);

const describeEnvironmentManagedActionHistoryOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentManagedActionHistory",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_DescribeEnvironmentManagedActionHistoryRequest,
    output: Schemas_DescribeEnvironmentManagedActionHistoryResult,
    errors: [elasticBeanstalkErrorElasticBeanstalkServiceException],
  } as const);

const describeEnvironmentManagedActionsOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentManagedActions",
    input: Schemas_DescribeEnvironmentManagedActionsRequest,
    output: Schemas_DescribeEnvironmentManagedActionsResult,
    errors: [elasticBeanstalkErrorElasticBeanstalkServiceException],
  } as const);

const describeEnvironmentResourcesOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentResources",
    input: Schemas_DescribeEnvironmentResourcesMessage,
    output: Schemas_EnvironmentResourceDescriptionsMessage,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const describeEnvironmentsOperation = () =>
  queryOperation({
    name: "DescribeEnvironments",
    input: Schemas_DescribeEnvironmentsMessage,
    output: Schemas_EnvironmentDescriptionsMessage,
    errors: [],
  } as const);

const describeEventsOperation = () =>
  queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_DescribeEventsMessage,
    output: Schemas_EventDescriptionsMessage,
    errors: [],
  } as const);

const describeInstancesHealthOperation = () =>
  queryOperation({
    name: "DescribeInstancesHealth",
    input: Schemas_DescribeInstancesHealthRequest,
    output: Schemas_DescribeInstancesHealthResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInvalidRequestException,
    ],
  } as const);

const describePlatformVersionOperation = () =>
  queryOperation({
    name: "DescribePlatformVersion",
    input: Schemas_DescribePlatformVersionRequest,
    output: Schemas_DescribePlatformVersionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
    ],
  } as const);

const disassociateEnvironmentOperationsRoleOperation = () =>
  queryOperation({
    name: "DisassociateEnvironmentOperationsRole",
    input: Schemas_DisassociateEnvironmentOperationsRoleMessage,
    output: FxSchema_Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const listAvailableSolutionStacksOperation = () =>
  queryOperation({
    name: "ListAvailableSolutionStacks",
    input: Schemas_Unit,
    output: Schemas_ListAvailableSolutionStacksResultMessage,
    errors: [],
  } as const);

const listPlatformBranchesOperation = () =>
  queryOperation({
    name: "ListPlatformBranches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_ListPlatformBranchesRequest,
    output: Schemas_ListPlatformBranchesResult,
    errors: [],
  } as const);

const listPlatformVersionsOperation = () =>
  queryOperation({
    name: "ListPlatformVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_ListPlatformVersionsRequest,
    output: Schemas_ListPlatformVersionsResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: Schemas_ListTagsForResourceMessage,
    output: Schemas_ResourceTagsDescriptionMessage,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorResourceNotFoundException,
      elasticBeanstalkErrorResourceTypeNotSupportedException,
    ],
  } as const);

const rebuildEnvironmentOperation = () =>
  queryOperation({
    name: "RebuildEnvironment",
    input: Schemas_RebuildEnvironmentMessage,
    output: FxSchema_Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const requestEnvironmentInfoOperation = () =>
  queryOperation({
    name: "RequestEnvironmentInfo",
    input: Schemas_RequestEnvironmentInfoMessage,
    output: FxSchema_Void,
    errors: [],
  } as const);

const restartAppServerOperation = () =>
  queryOperation({
    name: "RestartAppServer",
    input: Schemas_RestartAppServerMessage,
    output: FxSchema_Void,
    errors: [],
  } as const);

const retrieveEnvironmentInfoOperation = () =>
  queryOperation({
    name: "RetrieveEnvironmentInfo",
    input: Schemas_RetrieveEnvironmentInfoMessage,
    output: Schemas_RetrieveEnvironmentInfoResultMessage,
    errors: [],
  } as const);

const swapEnvironmentCNAMEsOperation = () =>
  queryOperation({
    name: "SwapEnvironmentCNAMEs",
    input: Schemas_SwapEnvironmentCNAMEsMessage,
    output: FxSchema_Void,
    errors: [],
  } as const);

const terminateEnvironmentOperation = () =>
  queryOperation({
    name: "TerminateEnvironment",
    input: Schemas_TerminateEnvironmentMessage,
    output: Schemas_EnvironmentDescription1,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const updateApplicationOperation = () =>
  queryOperation({
    name: "UpdateApplication",
    input: Schemas_UpdateApplicationMessage,
    output: Schemas_ApplicationDescriptionMessage,
    errors: [],
  } as const);

const updateApplicationResourceLifecycleOperation = () =>
  queryOperation({
    name: "UpdateApplicationResourceLifecycle",
    input: Schemas_UpdateApplicationResourceLifecycleMessage,
    output: Schemas_ApplicationResourceLifecycleDescriptionMessage,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const updateApplicationVersionOperation = () =>
  queryOperation({
    name: "UpdateApplicationVersion",
    input: Schemas_UpdateApplicationVersionMessage,
    output: Schemas_ApplicationVersionDescriptionMessage,
    errors: [],
  } as const);

const updateConfigurationTemplateOperation = () =>
  queryOperation({
    name: "UpdateConfigurationTemplate",
    input: Schemas_UpdateConfigurationTemplateMessage,
    output: Schemas_ConfigurationSettingsDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const updateEnvironmentOperation = () =>
  queryOperation({
    name: "UpdateEnvironment",
    input: Schemas_UpdateEnvironmentMessage,
    output: Schemas_EnvironmentDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const updateTagsForResourceOperation = () =>
  queryOperation({
    name: "UpdateTagsForResource",
    input: Schemas_UpdateTagsForResourceMessage,
    output: FxSchema_Void,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorOperationInProgressException,
      elasticBeanstalkErrorResourceNotFoundException,
      elasticBeanstalkErrorResourceTypeNotSupportedException,
      elasticBeanstalkErrorTooManyTagsException,
    ],
  } as const);

const validateConfigurationSettingsOperation = () =>
  queryOperation({
    name: "ValidateConfigurationSettings",
    input: Schemas_ValidateConfigurationSettingsMessage,
    output: Schemas_ConfigurationSettingsValidationMessages,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(
  elasticBeanstalkService.version,
);

/** Cancels in-progress environment configuration update or application version deployment. Success means AWS accepted the request. */
export const makeAbortEnvironmentUpdate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      abortEnvironmentUpdateOperation(),
    ),
  );

/** Applies a scheduled managed action immediately. A managed action can be applied only if its status is Scheduled. Get the status and action ID of a managed action with DescribeEnvironmentManagedActions. */
export const makeApplyEnvironmentManagedAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      applyEnvironmentManagedActionOperation(),
    ),
  );

/** The operations role feature of Elastic Beanstalk is in beta release and is subject to change. Success means AWS accepted the request. */
export const makeAssociateEnvironmentOperationsRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      associateEnvironmentOperationsRoleOperation(),
    ),
  );

/** Checks if the specified CNAME is available. */
export const makeCheckDNSAvailability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(checkDNSAvailabilityOperation()),
  );

/** Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named env.yaml. See Compose Environments for details. */
export const makeComposeEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(composeEnvironmentsOperation()),
  );

/** Creates an application that has one configuration template named default and no application versions. */
export const makeCreateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(createApplicationOperation()),
  );

/** Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in CodeCommit, or the output of an CodeBuild build as follows: */
export const makeCreateApplicationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createApplicationVersionOperation(),
    ),
  );

/** Creates an Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings. */
export const makeCreateConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createConfigurationTemplateOperation(),
    ),
  );

/** Launches an Elastic Beanstalk environment for the specified application using the specified configuration. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(createEnvironmentOperation()),
  );

/** Create a new version of your custom platform. */
export const makeCreatePlatformVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createPlatformVersionOperation(),
    ),
  );

/** Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, CreateStorageLocation still returns the bucket name but does not create a new bucket. */
export const makeCreateStorageLocation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createStorageLocationOperation(),
    ),
  );

/** Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(deleteApplicationOperation()),
  );

/** Deletes the specified version from the specified application. Success means AWS accepted the request. */
export const makeDeleteApplicationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deleteApplicationVersionOperation(),
    ),
  );

/** Deletes the specified configuration template. Success means AWS accepted the request. */
export const makeDeleteConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deleteConfigurationTemplateOperation(),
    ),
  );

/** Deletes the draft configuration associated with the running environment. Success means AWS accepted the request. */
export const makeDeleteEnvironmentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deleteEnvironmentConfigurationOperation(),
    ),
  );

/** Deletes the specified version of a custom platform. */
export const makeDeletePlatformVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deletePlatformVersionOperation(),
    ),
  );

/** Returns attributes related to Elastic Beanstalk that are associated with the calling Amazon Web Services account. */
export const makeDescribeAccountAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeAccountAttributesOperation(),
    ),
  );

/** Retrieve a list of application versions. */
export const makeDescribeApplicationVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeApplicationVersionsOperation(),
    ),
  );

/** Returns the descriptions of existing applications. */
export const makeDescribeApplications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(describeApplicationsOperation()),
  );

/** Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed. */
export const makeDescribeConfigurationOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeConfigurationOptionsOperation(),
    ),
  );

/** Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment. */
export const makeDescribeConfigurationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeConfigurationSettingsOperation(),
    ),
  );

/** Returns information about the overall health of the specified environment. The DescribeEnvironmentHealth operation is only available with Elastic Beanstalk Enhanced Health. */
export const makeDescribeEnvironmentHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentHealthOperation(),
    ),
  );

/** Lists an environment's completed and failed managed actions. This call returns one page. Use describeEnvironmentManagedActionHistoryPages to read subsequent pages. */
export const makeDescribeEnvironmentManagedActionHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentManagedActionHistoryOperation(),
    ),
  );

/** Lists an environment's upcoming and in-progress managed actions. */
export const makeDescribeEnvironmentManagedActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentManagedActionsOperation(),
    ),
  );

/** Returns Amazon Web Services resources for this environment. */
export const makeDescribeEnvironmentResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentResourcesOperation(),
    ),
  );

/** Returns descriptions for existing environments. */
export const makeDescribeEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(describeEnvironmentsOperation()),
  );

/** Returns list of event descriptions matching criteria up to the last 6 weeks. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(describeEventsOperation()),
  );

/** Retrieves detailed information about the health of instances in your Elastic Beanstalk environments. This operation requires enhanced health reporting. */
export const makeDescribeInstancesHealth = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeInstancesHealthOperation(),
    ),
  );

/** Describes a platform version. Provides full details. Compare to ListPlatformVersions, which provides summary information about a list of platform versions. */
export const makeDescribePlatformVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describePlatformVersionOperation(),
    ),
  );

/** The operations role feature of Elastic Beanstalk is in beta release and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateEnvironmentOperationsRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      disassociateEnvironmentOperationsRoleOperation(),
    ),
  );

/** Returns a list of the available solution stack names, with the public version first and then in reverse chronological order. */
export const makeListAvailableSolutionStacks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      listAvailableSolutionStacksOperation(),
    ),
  );

/** Lists the platform branches available for your account in an Amazon Web Services Region. Provides summary information about each platform branch. This call returns one page. Use listPlatformBranchesPages to read subsequent pages. */
export const makeListPlatformBranches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(listPlatformBranchesOperation()),
  );

/** Lists the platform versions available for your account in an Amazon Web Services Region. Provides summary information about each platform version. Compare to DescribePlatformVersion, which provides full details about a single platform version. This call returns one page. Use listPlatformVersionsPages to read subsequent pages. */
export const makeListPlatformVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(listPlatformVersionsOperation()),
  );

/** Return the tags applied to an Elastic Beanstalk resource. The response contains a list of tag key-value pairs. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(listTagsForResourceOperation()),
  );

/** Deletes and recreates all of the Amazon Web Services resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart. Success means AWS accepted the request. */
export const makeRebuildEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(rebuildEnvironmentOperation()),
  );

/** Initiates a request to compile the specified type of information of the deployed environment. Success means AWS accepted the request. */
export const makeRequestEnvironmentInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      requestEnvironmentInfoOperation(),
    ),
  );

/** Causes the environment to restart the application container server running on each Amazon EC2 instance. Success means AWS accepted the request. */
export const makeRestartAppServer = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(restartAppServerOperation()),
  );

/** Retrieves the compiled information from a RequestEnvironmentInfo request. */
export const makeRetrieveEnvironmentInfo = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      retrieveEnvironmentInfoOperation(),
    ),
  );

/** Swaps the CNAMEs of two environments. Success means AWS accepted the request. */
export const makeSwapEnvironmentCNAMEs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      swapEnvironmentCNAMEsOperation(),
    ),
  );

/** Terminates the specified environment. */
export const makeTerminateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(terminateEnvironmentOperation()),
  );

/** Updates the specified application to have the specified properties. */
export const makeUpdateApplication = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(updateApplicationOperation()),
  );

/** Modifies lifecycle settings for an application. */
export const makeUpdateApplicationResourceLifecycle = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateApplicationResourceLifecycleOperation(),
    ),
  );

/** Updates the specified application version to have the specified properties. */
export const makeUpdateApplicationVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateApplicationVersionOperation(),
    ),
  );

/** Updates the specified configuration template to have the specified properties or configuration option values. */
export const makeUpdateConfigurationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateConfigurationTemplateOperation(),
    ),
  );

/** Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(updateEnvironmentOperation()),
  );

/** Update the list of tags applied to an Elastic Beanstalk resource. Two lists can be passed: TagsToAdd for tags to add or update, and TagsToRemove. Success means AWS accepted the request. */
export const makeUpdateTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateTagsForResourceOperation(),
    ),
  );

/** Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid. */
export const makeValidateConfigurationSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      validateConfigurationSettingsOperation(),
    ),
  );

/** The makeElasticBeanstalkClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticBeanstalkClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(elasticBeanstalkService);
    const bindOperationPages = aws.bindOperationPages(elasticBeanstalkService);
    const describeEnvironmentManagedActionHistoryOperationDefinition =
      describeEnvironmentManagedActionHistoryOperation();
    const describeEventsOperationDefinition = describeEventsOperation();
    const listPlatformBranchesOperationDefinition =
      listPlatformBranchesOperation();
    const listPlatformVersionsOperationDefinition =
      listPlatformVersionsOperation();
    return {
      /** Cancels in-progress environment configuration update or application version deployment. Success means AWS accepted the request. */
      abortEnvironmentUpdate: bindOperation(abortEnvironmentUpdateOperation()),
      /** Applies a scheduled managed action immediately. A managed action can be applied only if its status is Scheduled. Get the status and action ID of a managed action with DescribeEnvironmentManagedActions. */
      applyEnvironmentManagedAction: bindOperation(
        applyEnvironmentManagedActionOperation(),
      ),
      /** The operations role feature of Elastic Beanstalk is in beta release and is subject to change. Success means AWS accepted the request. */
      associateEnvironmentOperationsRole: bindOperation(
        associateEnvironmentOperationsRoleOperation(),
      ),
      /** Checks if the specified CNAME is available. */
      checkDNSAvailability: bindOperation(checkDNSAvailabilityOperation()),
      /** Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named env.yaml. See Compose Environments for details. */
      composeEnvironments: bindOperation(composeEnvironmentsOperation()),
      /** Creates an application that has one configuration template named default and no application versions. */
      createApplication: bindOperation(createApplicationOperation()),
      /** Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in CodeCommit, or the output of an CodeBuild build as follows: */
      createApplicationVersion: bindOperation(
        createApplicationVersionOperation(),
      ),
      /** Creates an Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings. */
      createConfigurationTemplate: bindOperation(
        createConfigurationTemplateOperation(),
      ),
      /** Launches an Elastic Beanstalk environment for the specified application using the specified configuration. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Create a new version of your custom platform. */
      createPlatformVersion: bindOperation(createPlatformVersionOperation()),
      /** Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, CreateStorageLocation still returns the bucket name but does not create a new bucket. */
      createStorageLocation: bindOperation(createStorageLocationOperation()),
      /** Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket. Success means AWS accepted the request. */
      deleteApplication: bindOperation(deleteApplicationOperation()),
      /** Deletes the specified version from the specified application. Success means AWS accepted the request. */
      deleteApplicationVersion: bindOperation(
        deleteApplicationVersionOperation(),
      ),
      /** Deletes the specified configuration template. Success means AWS accepted the request. */
      deleteConfigurationTemplate: bindOperation(
        deleteConfigurationTemplateOperation(),
      ),
      /** Deletes the draft configuration associated with the running environment. Success means AWS accepted the request. */
      deleteEnvironmentConfiguration: bindOperation(
        deleteEnvironmentConfigurationOperation(),
      ),
      /** Deletes the specified version of a custom platform. */
      deletePlatformVersion: bindOperation(deletePlatformVersionOperation()),
      /** Returns attributes related to Elastic Beanstalk that are associated with the calling Amazon Web Services account. */
      describeAccountAttributes: bindOperation(
        describeAccountAttributesOperation(),
      ),
      /** Retrieve a list of application versions. */
      describeApplicationVersions: bindOperation(
        describeApplicationVersionsOperation(),
      ),
      /** Returns the descriptions of existing applications. */
      describeApplications: bindOperation(describeApplicationsOperation()),
      /** Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed. */
      describeConfigurationOptions: bindOperation(
        describeConfigurationOptionsOperation(),
      ),
      /** Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment. */
      describeConfigurationSettings: bindOperation(
        describeConfigurationSettingsOperation(),
      ),
      /** Returns information about the overall health of the specified environment. The DescribeEnvironmentHealth operation is only available with Elastic Beanstalk Enhanced Health. */
      describeEnvironmentHealth: bindOperation(
        describeEnvironmentHealthOperation(),
      ),
      /** Lists an environment's completed and failed managed actions. This call returns one page. Use describeEnvironmentManagedActionHistoryPages to read subsequent pages. */
      describeEnvironmentManagedActionHistory: bindOperation(
        describeEnvironmentManagedActionHistoryOperationDefinition,
      ),
      /** Lists an environment's upcoming and in-progress managed actions. */
      describeEnvironmentManagedActions: bindOperation(
        describeEnvironmentManagedActionsOperation(),
      ),
      /** Returns Amazon Web Services resources for this environment. */
      describeEnvironmentResources: bindOperation(
        describeEnvironmentResourcesOperation(),
      ),
      /** Returns descriptions for existing environments. */
      describeEnvironments: bindOperation(describeEnvironmentsOperation()),
      /** Returns list of event descriptions matching criteria up to the last 6 weeks. This call returns one page. Use describeEventsPages to read subsequent pages. */
      describeEvents: bindOperation(describeEventsOperationDefinition),
      /** Retrieves detailed information about the health of instances in your Elastic Beanstalk environments. This operation requires enhanced health reporting. */
      describeInstancesHealth: bindOperation(
        describeInstancesHealthOperation(),
      ),
      /** Describes a platform version. Provides full details. Compare to ListPlatformVersions, which provides summary information about a list of platform versions. */
      describePlatformVersion: bindOperation(
        describePlatformVersionOperation(),
      ),
      /** The operations role feature of Elastic Beanstalk is in beta release and is subject to change. Success means AWS accepted the request. */
      disassociateEnvironmentOperationsRole: bindOperation(
        disassociateEnvironmentOperationsRoleOperation(),
      ),
      /** Returns a list of the available solution stack names, with the public version first and then in reverse chronological order. */
      listAvailableSolutionStacks: bindOperation(
        listAvailableSolutionStacksOperation(),
      ),
      /** Lists the platform branches available for your account in an Amazon Web Services Region. Provides summary information about each platform branch. This call returns one page. Use listPlatformBranchesPages to read subsequent pages. */
      listPlatformBranches: bindOperation(
        listPlatformBranchesOperationDefinition,
      ),
      /** Lists the platform versions available for your account in an Amazon Web Services Region. Provides summary information about each platform version. Compare to DescribePlatformVersion, which provides full details about a single platform version. This call returns one page. Use listPlatformVersionsPages to read subsequent pages. */
      listPlatformVersions: bindOperation(
        listPlatformVersionsOperationDefinition,
      ),
      /** Return the tags applied to an Elastic Beanstalk resource. The response contains a list of tag key-value pairs. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Deletes and recreates all of the Amazon Web Services resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart. Success means AWS accepted the request. */
      rebuildEnvironment: bindOperation(rebuildEnvironmentOperation()),
      /** Initiates a request to compile the specified type of information of the deployed environment. Success means AWS accepted the request. */
      requestEnvironmentInfo: bindOperation(requestEnvironmentInfoOperation()),
      /** Causes the environment to restart the application container server running on each Amazon EC2 instance. Success means AWS accepted the request. */
      restartAppServer: bindOperation(restartAppServerOperation()),
      /** Retrieves the compiled information from a RequestEnvironmentInfo request. */
      retrieveEnvironmentInfo: bindOperation(
        retrieveEnvironmentInfoOperation(),
      ),
      /** Swaps the CNAMEs of two environments. Success means AWS accepted the request. */
      swapEnvironmentCNAMEs: bindOperation(swapEnvironmentCNAMEsOperation()),
      /** Terminates the specified environment. */
      terminateEnvironment: bindOperation(terminateEnvironmentOperation()),
      /** Updates the specified application to have the specified properties. */
      updateApplication: bindOperation(updateApplicationOperation()),
      /** Modifies lifecycle settings for an application. */
      updateApplicationResourceLifecycle: bindOperation(
        updateApplicationResourceLifecycleOperation(),
      ),
      /** Updates the specified application version to have the specified properties. */
      updateApplicationVersion: bindOperation(
        updateApplicationVersionOperation(),
      ),
      /** Updates the specified configuration template to have the specified properties or configuration option values. */
      updateConfigurationTemplate: bindOperation(
        updateConfigurationTemplateOperation(),
      ),
      /** Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** Update the list of tags applied to an Elastic Beanstalk resource. Two lists can be passed: TagsToAdd for tags to add or update, and TagsToRemove. Success means AWS accepted the request. */
      updateTagsForResource: bindOperation(updateTagsForResourceOperation()),
      /** Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid. */
      validateConfigurationSettings: bindOperation(
        validateConfigurationSettingsOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEnvironmentManagedActionHistoryPages: bindOperationPages(
        describeEnvironmentManagedActionHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeEventsPages: bindOperationPages(
        describeEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlatformBranchesPages: bindOperationPages(
        listPlatformBranchesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPlatformVersionsPages: bindOperationPages(
        listPlatformVersionsOperationDefinition,
      ),
    };
  },
);
