import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Void } from "effect/Schema";
import {
  AbortEnvironmentUpdateMessage,
  ApplicationDescriptionMessage,
  ApplicationDescriptionsMessage,
  ApplicationResourceLifecycleDescriptionMessage,
  ApplicationVersionDescriptionMessage,
  ApplicationVersionDescriptionsMessage,
  ApplyEnvironmentManagedActionRequest,
  ApplyEnvironmentManagedActionResult,
  AssociateEnvironmentOperationsRoleMessage,
  CheckDNSAvailabilityMessage,
  CheckDNSAvailabilityResultMessage,
  CodeBuildNotInServiceRegionException,
  ComposeEnvironmentsMessage,
  ConfigurationOptionsDescription,
  ConfigurationSettingsDescription1,
  ConfigurationSettingsDescriptions,
  ConfigurationSettingsValidationMessages,
  CreateApplicationMessage,
  CreateApplicationVersionMessage,
  CreateConfigurationTemplateMessage,
  CreateEnvironmentMessage,
  CreatePlatformVersionRequest,
  CreatePlatformVersionResult,
  CreateStorageLocationResultMessage,
  DeleteApplicationMessage,
  DeleteApplicationVersionMessage,
  DeleteConfigurationTemplateMessage,
  DeleteEnvironmentConfigurationMessage,
  DeletePlatformVersionRequest,
  DeletePlatformVersionResult,
  DescribeAccountAttributesResult,
  DescribeApplicationsMessage,
  DescribeApplicationVersionsMessage,
  DescribeConfigurationOptionsMessage,
  DescribeConfigurationSettingsMessage,
  DescribeEnvironmentHealthRequest,
  DescribeEnvironmentHealthResult,
  DescribeEnvironmentManagedActionHistoryRequest,
  DescribeEnvironmentManagedActionHistoryResult,
  DescribeEnvironmentManagedActionsRequest,
  DescribeEnvironmentManagedActionsResult,
  DescribeEnvironmentResourcesMessage,
  DescribeEnvironmentsMessage,
  DescribeEventsMessage,
  DescribeInstancesHealthRequest,
  DescribeInstancesHealthResult,
  DescribePlatformVersionRequest,
  DescribePlatformVersionResult,
  DisassociateEnvironmentOperationsRoleMessage,
  ElasticBeanstalkServiceException,
  EnvironmentDescription1,
  EnvironmentDescriptionsMessage,
  EnvironmentResourceDescriptionsMessage,
  EventDescriptionsMessage,
  InsufficientPrivilegesException,
  InvalidRequestException,
  ListAvailableSolutionStacksResultMessage,
  ListPlatformBranchesRequest,
  ListPlatformBranchesResult,
  ListPlatformVersionsRequest,
  ListPlatformVersionsResult,
  ListTagsForResourceMessage,
  ManagedActionInvalidStateException,
  OperationInProgressException,
  PlatformVersionStillReferencedException,
  RebuildEnvironmentMessage,
  RequestEnvironmentInfoMessage,
  ResourceNotFoundException,
  ResourceTagsDescriptionMessage,
  ResourceTypeNotSupportedException,
  RestartAppServerMessage,
  RetrieveEnvironmentInfoMessage,
  RetrieveEnvironmentInfoResultMessage,
  S3LocationNotInServiceRegionException,
  S3SubscriptionRequiredException,
  SourceBundleDeletionException,
  SwapEnvironmentCNAMEsMessage,
  TerminateEnvironmentMessage,
  TooManyApplicationsException,
  TooManyApplicationVersionsException,
  TooManyBucketsException,
  TooManyConfigurationTemplatesException,
  TooManyEnvironmentsException,
  TooManyPlatformsException,
  TooManyTagsException,
  Unit,
  UpdateApplicationMessage,
  UpdateApplicationResourceLifecycleMessage,
  UpdateApplicationVersionMessage,
  UpdateConfigurationTemplateMessage,
  UpdateEnvironmentMessage,
  UpdateTagsForResourceMessage,
  ValidateConfigurationSettingsMessage,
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
  schema: InsufficientPrivilegesException,
};

const elasticBeanstalkErrorElasticBeanstalkServiceException = {
  name: "ElasticBeanstalkServiceException",
  retryable: null,
  schema: ElasticBeanstalkServiceException,
};

const elasticBeanstalkErrorManagedActionInvalidStateException = {
  name: "ManagedActionInvalidStateException",
  code: "ManagedActionInvalidStateException",
  retryable: null,
  schema: ManagedActionInvalidStateException,
};

const elasticBeanstalkErrorTooManyEnvironmentsException = {
  name: "TooManyEnvironmentsException",
  code: "TooManyEnvironmentsException",
  retryable: null,
  schema: TooManyEnvironmentsException,
};

const elasticBeanstalkErrorTooManyApplicationsException = {
  name: "TooManyApplicationsException",
  code: "TooManyApplicationsException",
  retryable: null,
  schema: TooManyApplicationsException,
};

const elasticBeanstalkErrorCodeBuildNotInServiceRegionException = {
  name: "CodeBuildNotInServiceRegionException",
  code: "CodeBuildNotInServiceRegionException",
  retryable: null,
  schema: CodeBuildNotInServiceRegionException,
};

const elasticBeanstalkErrorS3LocationNotInServiceRegionException = {
  name: "S3LocationNotInServiceRegionException",
  code: "S3LocationNotInServiceRegionException",
  retryable: null,
  schema: S3LocationNotInServiceRegionException,
};

const elasticBeanstalkErrorTooManyApplicationVersionsException = {
  name: "TooManyApplicationVersionsException",
  retryable: null,
  schema: TooManyApplicationVersionsException,
};

const elasticBeanstalkErrorTooManyBucketsException = {
  name: "TooManyBucketsException",
  code: "TooManyBucketsException",
  retryable: null,
  schema: TooManyBucketsException,
};

const elasticBeanstalkErrorTooManyConfigurationTemplatesException = {
  name: "TooManyConfigurationTemplatesException",
  code: "TooManyConfigurationTemplatesException",
  retryable: null,
  schema: TooManyConfigurationTemplatesException,
};

const elasticBeanstalkErrorTooManyPlatformsException = {
  name: "TooManyPlatformsException",
  code: "TooManyPlatformsException",
  retryable: null,
  schema: TooManyPlatformsException,
};

const elasticBeanstalkErrorS3SubscriptionRequiredException = {
  name: "S3SubscriptionRequiredException",
  code: "S3SubscriptionRequiredException",
  retryable: null,
  schema: S3SubscriptionRequiredException,
};

const elasticBeanstalkErrorOperationInProgressException = {
  name: "OperationInProgressException",
  code: "OperationInProgressFailure",
  retryable: null,
  schema: OperationInProgressException,
};

const elasticBeanstalkErrorSourceBundleDeletionException = {
  name: "SourceBundleDeletionException",
  code: "SourceBundleDeletionFailure",
  retryable: null,
  schema: SourceBundleDeletionException,
};

const elasticBeanstalkErrorPlatformVersionStillReferencedException = {
  name: "PlatformVersionStillReferencedException",
  code: "PlatformVersionStillReferencedException",
  retryable: null,
  schema: PlatformVersionStillReferencedException,
};

const elasticBeanstalkErrorInvalidRequestException = {
  name: "InvalidRequestException",
  code: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const elasticBeanstalkErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const elasticBeanstalkErrorResourceTypeNotSupportedException = {
  name: "ResourceTypeNotSupportedException",
  code: "ResourceTypeNotSupportedException",
  retryable: null,
  schema: ResourceTypeNotSupportedException,
};

const elasticBeanstalkErrorTooManyTagsException = {
  name: "TooManyTagsException",
  code: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const abortEnvironmentUpdateOperation = () =>
  queryOperation({
    name: "AbortEnvironmentUpdate",
    input: AbortEnvironmentUpdateMessage,
    output: Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const applyEnvironmentManagedActionOperation = () =>
  queryOperation({
    name: "ApplyEnvironmentManagedAction",
    input: ApplyEnvironmentManagedActionRequest,
    output: ApplyEnvironmentManagedActionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorManagedActionInvalidStateException,
    ],
  } as const);

const associateEnvironmentOperationsRoleOperation = () =>
  queryOperation({
    name: "AssociateEnvironmentOperationsRole",
    input: AssociateEnvironmentOperationsRoleMessage,
    output: Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const checkDNSAvailabilityOperation = () =>
  queryOperation({
    name: "CheckDNSAvailability",
    input: CheckDNSAvailabilityMessage,
    output: CheckDNSAvailabilityResultMessage,
    errors: [],
  } as const);

const composeEnvironmentsOperation = () =>
  queryOperation({
    name: "ComposeEnvironments",
    input: ComposeEnvironmentsMessage,
    output: EnvironmentDescriptionsMessage,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyEnvironmentsException,
    ],
  } as const);

const createApplicationOperation = () =>
  queryOperation({
    name: "CreateApplication",
    input: CreateApplicationMessage,
    output: ApplicationDescriptionMessage,
    errors: [elasticBeanstalkErrorTooManyApplicationsException],
  } as const);

const createApplicationVersionOperation = () =>
  queryOperation({
    name: "CreateApplicationVersion",
    input: CreateApplicationVersionMessage,
    output: ApplicationVersionDescriptionMessage,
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
    input: CreateConfigurationTemplateMessage,
    output: ConfigurationSettingsDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
      elasticBeanstalkErrorTooManyConfigurationTemplatesException,
    ],
  } as const);

const createEnvironmentOperation = () =>
  queryOperation({
    name: "CreateEnvironment",
    input: CreateEnvironmentMessage,
    output: EnvironmentDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyEnvironmentsException,
    ],
  } as const);

const createPlatformVersionOperation = () =>
  queryOperation({
    name: "CreatePlatformVersion",
    input: CreatePlatformVersionRequest,
    output: CreatePlatformVersionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyPlatformsException,
    ],
  } as const);

const createStorageLocationOperation = () =>
  queryOperation({
    name: "CreateStorageLocation",
    input: Unit,
    output: CreateStorageLocationResultMessage,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorS3SubscriptionRequiredException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const deleteApplicationOperation = () =>
  queryOperation({
    name: "DeleteApplication",
    input: DeleteApplicationMessage,
    output: Void,
    errors: [elasticBeanstalkErrorOperationInProgressException],
  } as const);

const deleteApplicationVersionOperation = () =>
  queryOperation({
    name: "DeleteApplicationVersion",
    input: DeleteApplicationVersionMessage,
    output: Void,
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
    input: DeleteConfigurationTemplateMessage,
    output: Void,
    errors: [elasticBeanstalkErrorOperationInProgressException],
  } as const);

const deleteEnvironmentConfigurationOperation = () =>
  queryOperation({
    name: "DeleteEnvironmentConfiguration",
    input: DeleteEnvironmentConfigurationMessage,
    output: Void,
    errors: [],
  } as const);

const deletePlatformVersionOperation = () =>
  queryOperation({
    name: "DeletePlatformVersion",
    input: DeletePlatformVersionRequest,
    output: DeletePlatformVersionResult,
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
    input: Unit,
    output: DescribeAccountAttributesResult,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const describeApplicationVersionsOperation = () =>
  queryOperation({
    name: "DescribeApplicationVersions",
    input: DescribeApplicationVersionsMessage,
    output: ApplicationVersionDescriptionsMessage,
    errors: [],
  } as const);

const describeApplicationsOperation = () =>
  queryOperation({
    name: "DescribeApplications",
    input: DescribeApplicationsMessage,
    output: ApplicationDescriptionsMessage,
    errors: [],
  } as const);

const describeConfigurationOptionsOperation = () =>
  queryOperation({
    name: "DescribeConfigurationOptions",
    input: DescribeConfigurationOptionsMessage,
    output: ConfigurationOptionsDescription,
    errors: [elasticBeanstalkErrorTooManyBucketsException],
  } as const);

const describeConfigurationSettingsOperation = () =>
  queryOperation({
    name: "DescribeConfigurationSettings",
    input: DescribeConfigurationSettingsMessage,
    output: ConfigurationSettingsDescriptions,
    errors: [elasticBeanstalkErrorTooManyBucketsException],
  } as const);

const describeEnvironmentHealthOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentHealth",
    input: DescribeEnvironmentHealthRequest,
    output: DescribeEnvironmentHealthResult,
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
    input: DescribeEnvironmentManagedActionHistoryRequest,
    output: DescribeEnvironmentManagedActionHistoryResult,
    errors: [elasticBeanstalkErrorElasticBeanstalkServiceException],
  } as const);

const describeEnvironmentManagedActionsOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentManagedActions",
    input: DescribeEnvironmentManagedActionsRequest,
    output: DescribeEnvironmentManagedActionsResult,
    errors: [elasticBeanstalkErrorElasticBeanstalkServiceException],
  } as const);

const describeEnvironmentResourcesOperation = () =>
  queryOperation({
    name: "DescribeEnvironmentResources",
    input: DescribeEnvironmentResourcesMessage,
    output: EnvironmentResourceDescriptionsMessage,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const describeEnvironmentsOperation = () =>
  queryOperation({
    name: "DescribeEnvironments",
    input: DescribeEnvironmentsMessage,
    output: EnvironmentDescriptionsMessage,
    errors: [],
  } as const);

const describeEventsOperation = () =>
  queryOperation({
    name: "DescribeEvents",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: DescribeEventsMessage,
    output: EventDescriptionsMessage,
    errors: [],
  } as const);

const describeInstancesHealthOperation = () =>
  queryOperation({
    name: "DescribeInstancesHealth",
    input: DescribeInstancesHealthRequest,
    output: DescribeInstancesHealthResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInvalidRequestException,
    ],
  } as const);

const describePlatformVersionOperation = () =>
  queryOperation({
    name: "DescribePlatformVersion",
    input: DescribePlatformVersionRequest,
    output: DescribePlatformVersionResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
    ],
  } as const);

const disassociateEnvironmentOperationsRoleOperation = () =>
  queryOperation({
    name: "DisassociateEnvironmentOperationsRole",
    input: DisassociateEnvironmentOperationsRoleMessage,
    output: Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const listAvailableSolutionStacksOperation = () =>
  queryOperation({
    name: "ListAvailableSolutionStacks",
    input: Unit,
    output: ListAvailableSolutionStacksResultMessage,
    errors: [],
  } as const);

const listPlatformBranchesOperation = () =>
  queryOperation({
    name: "ListPlatformBranches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListPlatformBranchesRequest,
    output: ListPlatformBranchesResult,
    errors: [],
  } as const);

const listPlatformVersionsOperation = () =>
  queryOperation({
    name: "ListPlatformVersions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: ListPlatformVersionsRequest,
    output: ListPlatformVersionsResult,
    errors: [
      elasticBeanstalkErrorElasticBeanstalkServiceException,
      elasticBeanstalkErrorInsufficientPrivilegesException,
    ],
  } as const);

const listTagsForResourceOperation = () =>
  queryOperation({
    name: "ListTagsForResource",
    input: ListTagsForResourceMessage,
    output: ResourceTagsDescriptionMessage,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorResourceNotFoundException,
      elasticBeanstalkErrorResourceTypeNotSupportedException,
    ],
  } as const);

const rebuildEnvironmentOperation = () =>
  queryOperation({
    name: "RebuildEnvironment",
    input: RebuildEnvironmentMessage,
    output: Void,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const requestEnvironmentInfoOperation = () =>
  queryOperation({
    name: "RequestEnvironmentInfo",
    input: RequestEnvironmentInfoMessage,
    output: Void,
    errors: [],
  } as const);

const restartAppServerOperation = () =>
  queryOperation({
    name: "RestartAppServer",
    input: RestartAppServerMessage,
    output: Void,
    errors: [],
  } as const);

const retrieveEnvironmentInfoOperation = () =>
  queryOperation({
    name: "RetrieveEnvironmentInfo",
    input: RetrieveEnvironmentInfoMessage,
    output: RetrieveEnvironmentInfoResultMessage,
    errors: [],
  } as const);

const swapEnvironmentCNAMEsOperation = () =>
  queryOperation({
    name: "SwapEnvironmentCNAMEs",
    input: SwapEnvironmentCNAMEsMessage,
    output: Void,
    errors: [],
  } as const);

const terminateEnvironmentOperation = () =>
  queryOperation({
    name: "TerminateEnvironment",
    input: TerminateEnvironmentMessage,
    output: EnvironmentDescription1,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const updateApplicationOperation = () =>
  queryOperation({
    name: "UpdateApplication",
    input: UpdateApplicationMessage,
    output: ApplicationDescriptionMessage,
    errors: [],
  } as const);

const updateApplicationResourceLifecycleOperation = () =>
  queryOperation({
    name: "UpdateApplicationResourceLifecycle",
    input: UpdateApplicationResourceLifecycleMessage,
    output: ApplicationResourceLifecycleDescriptionMessage,
    errors: [elasticBeanstalkErrorInsufficientPrivilegesException],
  } as const);

const updateApplicationVersionOperation = () =>
  queryOperation({
    name: "UpdateApplicationVersion",
    input: UpdateApplicationVersionMessage,
    output: ApplicationVersionDescriptionMessage,
    errors: [],
  } as const);

const updateConfigurationTemplateOperation = () =>
  queryOperation({
    name: "UpdateConfigurationTemplate",
    input: UpdateConfigurationTemplateMessage,
    output: ConfigurationSettingsDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const updateEnvironmentOperation = () =>
  queryOperation({
    name: "UpdateEnvironment",
    input: UpdateEnvironmentMessage,
    output: EnvironmentDescription1,
    errors: [
      elasticBeanstalkErrorInsufficientPrivilegesException,
      elasticBeanstalkErrorTooManyBucketsException,
    ],
  } as const);

const updateTagsForResourceOperation = () =>
  queryOperation({
    name: "UpdateTagsForResource",
    input: UpdateTagsForResourceMessage,
    output: Void,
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
    input: ValidateConfigurationSettingsMessage,
    output: ConfigurationSettingsValidationMessages,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      abortEnvironmentUpdateOperation(),
    ),
  );

/** Applies a scheduled managed action immediately. A managed action can be applied only if its status is Scheduled. Get the status and action ID of a managed action with DescribeEnvironmentManagedActions. */
export const makeApplyEnvironmentManagedAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      applyEnvironmentManagedActionOperation(),
    ),
  );

/** The operations role feature of Elastic Beanstalk is in beta release and is subject to change. Success means AWS accepted the request. */
export const makeAssociateEnvironmentOperationsRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      associateEnvironmentOperationsRoleOperation(),
    ),
  );

/** Checks if the specified CNAME is available. */
export const makeCheckDNSAvailability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(checkDNSAvailabilityOperation()),
  );

/** Create or update a group of environments that each run a separate component of a single application. Takes a list of version labels that specify application source bundles for each of the environments to create or update. The name of each environment and other required information must be included in the source bundles in an environment manifest named env.yaml. See Compose Environments for details. */
export const makeComposeEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(composeEnvironmentsOperation()),
  );

/** Creates an application that has one configuration template named default and no application versions. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(createApplicationOperation()),
  );

/** Creates an application version for the specified application. You can create an application version from a source bundle in Amazon S3, a commit in CodeCommit, or the output of an CodeBuild build as follows: */
export const makeCreateApplicationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createApplicationVersionOperation(),
    ),
  );

/** Creates an Elastic Beanstalk configuration template, associated with a specific Elastic Beanstalk application. You define application configuration settings in a configuration template. You can then use the configuration template to deploy different versions of the application with the same configuration settings. */
export const makeCreateConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createConfigurationTemplateOperation(),
    ),
  );

/** Launches an Elastic Beanstalk environment for the specified application using the specified configuration. */
export const makeCreateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(createEnvironmentOperation()),
  );

/** Create a new version of your custom platform. */
export const makeCreatePlatformVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createPlatformVersionOperation(),
    ),
  );

/** Creates a bucket in Amazon S3 to store application versions, logs, and other files used by Elastic Beanstalk environments. The Elastic Beanstalk console and EB CLI call this API the first time you create an environment in a region. If the storage location already exists, CreateStorageLocation still returns the bucket name but does not create a new bucket. */
export const makeCreateStorageLocation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      createStorageLocationOperation(),
    ),
  );

/** Deletes the specified application along with all associated versions and configurations. The application versions will not be deleted from your Amazon S3 bucket. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(deleteApplicationOperation()),
  );

/** Deletes the specified version from the specified application. Success means AWS accepted the request. */
export const makeDeleteApplicationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deleteApplicationVersionOperation(),
    ),
  );

/** Deletes the specified configuration template. Success means AWS accepted the request. */
export const makeDeleteConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deleteConfigurationTemplateOperation(),
    ),
  );

/** Deletes the draft configuration associated with the running environment. Success means AWS accepted the request. */
export const makeDeleteEnvironmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deleteEnvironmentConfigurationOperation(),
    ),
  );

/** Deletes the specified version of a custom platform. */
export const makeDeletePlatformVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      deletePlatformVersionOperation(),
    ),
  );

/** Returns attributes related to Elastic Beanstalk that are associated with the calling Amazon Web Services account. */
export const makeDescribeAccountAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeAccountAttributesOperation(),
    ),
  );

/** Retrieve a list of application versions. */
export const makeDescribeApplicationVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeApplicationVersionsOperation(),
    ),
  );

/** Returns the descriptions of existing applications. */
export const makeDescribeApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(describeApplicationsOperation()),
  );

/** Describes the configuration options that are used in a particular configuration template or environment, or that a specified solution stack defines. The description includes the values the options, their default values, and an indication of the required action on a running environment if an option value is changed. */
export const makeDescribeConfigurationOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeConfigurationOptionsOperation(),
    ),
  );

/** Returns a description of the settings for the specified configuration set, that is, either a configuration template or the configuration set associated with a running environment. */
export const makeDescribeConfigurationSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeConfigurationSettingsOperation(),
    ),
  );

/** Returns information about the overall health of the specified environment. The DescribeEnvironmentHealth operation is only available with Elastic Beanstalk Enhanced Health. */
export const makeDescribeEnvironmentHealth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentHealthOperation(),
    ),
  );

/** Lists an environment's completed and failed managed actions. This call returns one page. Use describeEnvironmentManagedActionHistoryPages to read subsequent pages. */
export const makeDescribeEnvironmentManagedActionHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentManagedActionHistoryOperation(),
    ),
  );

/** Lists an environment's upcoming and in-progress managed actions. */
export const makeDescribeEnvironmentManagedActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentManagedActionsOperation(),
    ),
  );

/** Returns Amazon Web Services resources for this environment. */
export const makeDescribeEnvironmentResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeEnvironmentResourcesOperation(),
    ),
  );

/** Returns descriptions for existing environments. */
export const makeDescribeEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(describeEnvironmentsOperation()),
  );

/** Returns list of event descriptions matching criteria up to the last 6 weeks. This call returns one page. Use describeEventsPages to read subsequent pages. */
export const makeDescribeEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(describeEventsOperation()),
  );

/** Retrieves detailed information about the health of instances in your Elastic Beanstalk environments. This operation requires enhanced health reporting. */
export const makeDescribeInstancesHealth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describeInstancesHealthOperation(),
    ),
  );

/** Describes a platform version. Provides full details. Compare to ListPlatformVersions, which provides summary information about a list of platform versions. */
export const makeDescribePlatformVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      describePlatformVersionOperation(),
    ),
  );

/** The operations role feature of Elastic Beanstalk is in beta release and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateEnvironmentOperationsRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      disassociateEnvironmentOperationsRoleOperation(),
    ),
  );

/** Returns a list of the available solution stack names, with the public version first and then in reverse chronological order. */
export const makeListAvailableSolutionStacks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      listAvailableSolutionStacksOperation(),
    ),
  );

/** Lists the platform branches available for your account in an Amazon Web Services Region. Provides summary information about each platform branch. This call returns one page. Use listPlatformBranchesPages to read subsequent pages. */
export const makeListPlatformBranches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(listPlatformBranchesOperation()),
  );

/** Lists the platform versions available for your account in an Amazon Web Services Region. Provides summary information about each platform version. Compare to DescribePlatformVersion, which provides full details about a single platform version. This call returns one page. Use listPlatformVersionsPages to read subsequent pages. */
export const makeListPlatformVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(listPlatformVersionsOperation()),
  );

/** Return the tags applied to an Elastic Beanstalk resource. The response contains a list of tag key-value pairs. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(listTagsForResourceOperation()),
  );

/** Deletes and recreates all of the Amazon Web Services resources (for example: the Auto Scaling group, load balancer, etc.) for a specified environment and forces a restart. Success means AWS accepted the request. */
export const makeRebuildEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(rebuildEnvironmentOperation()),
  );

/** Initiates a request to compile the specified type of information of the deployed environment. Success means AWS accepted the request. */
export const makeRequestEnvironmentInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      requestEnvironmentInfoOperation(),
    ),
  );

/** Causes the environment to restart the application container server running on each Amazon EC2 instance. Success means AWS accepted the request. */
export const makeRestartAppServer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(restartAppServerOperation()),
  );

/** Retrieves the compiled information from a RequestEnvironmentInfo request. */
export const makeRetrieveEnvironmentInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      retrieveEnvironmentInfoOperation(),
    ),
  );

/** Swaps the CNAMEs of two environments. Success means AWS accepted the request. */
export const makeSwapEnvironmentCNAMEs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      swapEnvironmentCNAMEsOperation(),
    ),
  );

/** Terminates the specified environment. */
export const makeTerminateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(terminateEnvironmentOperation()),
  );

/** Updates the specified application to have the specified properties. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(updateApplicationOperation()),
  );

/** Modifies lifecycle settings for an application. */
export const makeUpdateApplicationResourceLifecycle = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateApplicationResourceLifecycleOperation(),
    ),
  );

/** Updates the specified application version to have the specified properties. */
export const makeUpdateApplicationVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateApplicationVersionOperation(),
    ),
  );

/** Updates the specified configuration template to have the specified properties or configuration option values. */
export const makeUpdateConfigurationTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateConfigurationTemplateOperation(),
    ),
  );

/** Updates the environment description, deploys a new application version, updates the configuration settings to an entirely new configuration template, or updates select configuration option values in the running environment. */
export const makeUpdateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(updateEnvironmentOperation()),
  );

/** Update the list of tags applied to an Elastic Beanstalk resource. Two lists can be passed: TagsToAdd for tags to add or update, and TagsToRemove. Success means AWS accepted the request. */
export const makeUpdateTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      updateTagsForResourceOperation(),
    ),
  );

/** Takes a set of configuration settings and either a configuration template or environment, and determines whether those values are valid. */
export const makeValidateConfigurationSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(elasticBeanstalkService)(
      validateConfigurationSettingsOperation(),
    ),
  );

/** The makeElasticBeanstalkClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeElasticBeanstalkClient = /* @__PURE__ */ map(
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
