import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AddTagsToOnPremisesInstancesInput,
  AlarmsLimitExceededException,
  ApplicationAlreadyExistsException,
  ApplicationDoesNotExistException,
  ApplicationLimitExceededException,
  ApplicationNameRequiredException,
  ArnNotSupportedException,
  BatchGetApplicationRevisionsInput,
  BatchGetApplicationRevisionsOutput,
  BatchGetApplicationsInput,
  BatchGetApplicationsOutput,
  BatchGetDeploymentGroupsInput,
  BatchGetDeploymentGroupsOutput,
  BatchGetDeploymentInstancesInput,
  BatchGetDeploymentInstancesOutput,
  BatchGetDeploymentsInput,
  BatchGetDeploymentsOutput,
  BatchGetDeploymentTargetsInput,
  BatchGetDeploymentTargetsOutput,
  BatchGetOnPremisesInstancesInput,
  BatchGetOnPremisesInstancesOutput,
  BatchLimitExceededException,
  BucketNameFilterRequiredException,
  ContinueDeploymentInput,
  CreateApplicationInput,
  CreateApplicationOutput,
  CreateDeploymentConfigInput,
  CreateDeploymentConfigOutput,
  CreateDeploymentGroupInput,
  CreateDeploymentGroupOutput,
  CreateDeploymentInput,
  CreateDeploymentOutput,
  DeleteApplicationInput,
  DeleteDeploymentConfigInput,
  DeleteDeploymentGroupInput,
  DeleteDeploymentGroupOutput,
  DeleteGitHubAccountTokenInput,
  DeleteGitHubAccountTokenOutput,
  DeleteResourcesByExternalIdInput,
  DeploymentAlreadyCompletedException,
  DeploymentConfigAlreadyExistsException,
  DeploymentConfigDoesNotExistException,
  DeploymentConfigInUseException,
  DeploymentConfigLimitExceededException,
  DeploymentConfigNameRequiredException,
  DeploymentDoesNotExistException,
  DeploymentGroupAlreadyExistsException,
  DeploymentGroupDoesNotExistException,
  DeploymentGroupLimitExceededException,
  DeploymentGroupNameRequiredException,
  DeploymentIdRequiredException,
  DeploymentIsNotInReadyStateException,
  DeploymentLimitExceededException,
  DeploymentNotStartedException,
  DeploymentTargetDoesNotExistException,
  DeploymentTargetIdRequiredException,
  DeploymentTargetListSizeExceededException,
  DeregisterOnPremisesInstanceInput,
  DescriptionTooLongException,
  ECSServiceMappingLimitExceededException,
  GetApplicationInput,
  GetApplicationOutput,
  GetApplicationRevisionInput,
  GetApplicationRevisionOutput,
  GetDeploymentConfigInput,
  GetDeploymentConfigOutput,
  GetDeploymentGroupInput,
  GetDeploymentGroupOutput,
  GetDeploymentInput,
  GetDeploymentInstanceInput,
  GetDeploymentInstanceOutput,
  GetDeploymentOutput,
  GetDeploymentTargetInput,
  GetDeploymentTargetOutput,
  GetOnPremisesInstanceInput,
  GetOnPremisesInstanceOutput,
  GitHubAccountTokenDoesNotExistException,
  GitHubAccountTokenNameRequiredException,
  IamArnRequiredException,
  IamSessionArnAlreadyRegisteredException,
  IamUserArnAlreadyRegisteredException,
  IamUserArnRequiredException,
  InstanceDoesNotExistException,
  InstanceIdRequiredException,
  InstanceLimitExceededException,
  InstanceNameAlreadyRegisteredException,
  InstanceNameRequiredException,
  InstanceNotRegisteredException,
  InvalidAlarmConfigException,
  InvalidApplicationNameException,
  InvalidArnException,
  InvalidAutoRollbackConfigException,
  InvalidAutoScalingGroupException,
  InvalidAutoScalingGroupProcessToSuspendException,
  InvalidBlueGreenDeploymentConfigurationException,
  InvalidBucketNameFilterException,
  InvalidComputePlatformException,
  InvalidDeployedStateFilterException,
  InvalidDeploymentConfigNameException,
  InvalidDeploymentGroupNameException,
  InvalidDeploymentIdException,
  InvalidDeploymentInstanceTypeException,
  InvalidDeploymentStatusException,
  InvalidDeploymentStyleException,
  InvalidDeploymentTargetIdException,
  InvalidDeploymentWaitTypeException,
  InvalidEC2TagCombinationException,
  InvalidEC2TagException,
  InvalidECSServiceException,
  InvalidExternalIdException,
  InvalidFileExistsBehaviorException,
  InvalidGitHubAccountTokenException,
  InvalidGitHubAccountTokenNameException,
  InvalidIamSessionArnException,
  InvalidIamUserArnException,
  InvalidIgnoreApplicationStopFailuresValueException,
  InvalidInputException,
  InvalidInstanceNameException,
  InvalidInstanceStatusException,
  InvalidInstanceTypeException,
  InvalidKeyPrefixFilterException,
  InvalidLifecycleEventHookExecutionIdException,
  InvalidLifecycleEventHookExecutionStatusException,
  InvalidLoadBalancerInfoException,
  InvalidMinimumHealthyHostValueException,
  InvalidNextTokenException,
  InvalidOnPremisesTagCombinationException,
  InvalidOperationException,
  InvalidRegistrationStatusException,
  InvalidRevisionException,
  InvalidRoleException,
  InvalidSortByException,
  InvalidSortOrderException,
  InvalidTagException,
  InvalidTagFilterException,
  InvalidTagsToAddException,
  InvalidTargetFilterNameException,
  InvalidTargetGroupPairException,
  InvalidTargetInstancesException,
  InvalidTimeRangeException,
  InvalidTrafficRoutingConfigurationException,
  InvalidTriggerConfigException,
  InvalidUpdateOutdatedInstancesOnlyValueException,
  InvalidZonalDeploymentConfigurationException,
  LifecycleEventAlreadyCompletedException,
  LifecycleHookLimitExceededException,
  ListApplicationRevisionsInput,
  ListApplicationRevisionsOutput,
  ListApplicationsInput,
  ListApplicationsOutput,
  ListDeploymentConfigsInput,
  ListDeploymentConfigsOutput,
  ListDeploymentGroupsInput,
  ListDeploymentGroupsOutput,
  ListDeploymentInstancesInput,
  ListDeploymentInstancesOutput,
  ListDeploymentsInput,
  ListDeploymentsOutput,
  ListDeploymentTargetsInput,
  ListDeploymentTargetsOutput,
  ListGitHubAccountTokenNamesInput,
  ListGitHubAccountTokenNamesOutput,
  ListOnPremisesInstancesInput,
  ListOnPremisesInstancesOutput,
  ListTagsForResourceInput,
  ListTagsForResourceOutput,
  MultipleIamArnsProvidedException,
  OperationNotSupportedException,
  PutLifecycleEventHookExecutionStatusInput,
  PutLifecycleEventHookExecutionStatusOutput,
  RegisterApplicationRevisionInput,
  RegisterOnPremisesInstanceInput,
  RemoveTagsFromOnPremisesInstancesInput,
  ResourceArnRequiredException,
  ResourceValidationException,
  RevisionDoesNotExistException,
  RevisionRequiredException,
  RoleRequiredException,
  SkipWaitTimeForInstanceTerminationInput,
  StopDeploymentInput,
  StopDeploymentOutput,
  TagLimitExceededException,
  TagRequiredException,
  TagResourceInput,
  TagSetListLimitExceededException,
  ThrottlingException,
  TriggerTargetsLimitExceededException,
  UnsupportedActionForDeploymentTypeException,
  UntagResourceInput,
  UpdateApplicationInput,
  UpdateDeploymentGroupInput,
  UpdateDeploymentGroupOutput,
} from "./schemas.js";

export const codeDeployService: AwsServiceDefinition = {
  service: "com.amazonaws.codedeploy#CodeDeploy_20141006",
  version: "2014-10-06",
  protocol: "awsJson1_1",
  signingName: "codedeploy",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codedeploy.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codedeploy.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codedeploy.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codedeploy.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codedeploy.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codedeploy.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codedeploy-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://codedeploy-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codedeploy-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codedeploy-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codedeploy-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codedeploy-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codedeploy.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codedeploy.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codedeploy.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codedeploy.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codedeploy.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codedeploy.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://codedeploy-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://codedeploy-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://codedeploy-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://codedeploy-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://codedeploy-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://codedeploy-fips.{region}.api.amazonwebservices.eu",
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

const codeDeployErrorInstanceLimitExceededException = {
  name: "InstanceLimitExceededException",
  retryable: null,
  schema: InstanceLimitExceededException,
};

const codeDeployErrorInstanceNameRequiredException = {
  name: "InstanceNameRequiredException",
  retryable: null,
  schema: InstanceNameRequiredException,
};

const codeDeployErrorInstanceNotRegisteredException = {
  name: "InstanceNotRegisteredException",
  retryable: null,
  schema: InstanceNotRegisteredException,
};

const codeDeployErrorInvalidInstanceNameException = {
  name: "InvalidInstanceNameException",
  retryable: null,
  schema: InvalidInstanceNameException,
};

const codeDeployErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: InvalidTagException,
};

const codeDeployErrorTagLimitExceededException = {
  name: "TagLimitExceededException",
  retryable: null,
  schema: TagLimitExceededException,
};

const codeDeployErrorTagRequiredException = {
  name: "TagRequiredException",
  retryable: null,
  schema: TagRequiredException,
};

const codeDeployErrorApplicationDoesNotExistException = {
  name: "ApplicationDoesNotExistException",
  retryable: null,
  schema: ApplicationDoesNotExistException,
};

const codeDeployErrorApplicationNameRequiredException = {
  name: "ApplicationNameRequiredException",
  retryable: null,
  schema: ApplicationNameRequiredException,
};

const codeDeployErrorBatchLimitExceededException = {
  name: "BatchLimitExceededException",
  retryable: null,
  schema: BatchLimitExceededException,
};

const codeDeployErrorInvalidApplicationNameException = {
  name: "InvalidApplicationNameException",
  retryable: null,
  schema: InvalidApplicationNameException,
};

const codeDeployErrorInvalidRevisionException = {
  name: "InvalidRevisionException",
  retryable: null,
  schema: InvalidRevisionException,
};

const codeDeployErrorRevisionRequiredException = {
  name: "RevisionRequiredException",
  retryable: null,
  schema: RevisionRequiredException,
};

const codeDeployErrorDeploymentConfigDoesNotExistException = {
  name: "DeploymentConfigDoesNotExistException",
  retryable: null,
  schema: DeploymentConfigDoesNotExistException,
};

const codeDeployErrorDeploymentGroupNameRequiredException = {
  name: "DeploymentGroupNameRequiredException",
  retryable: null,
  schema: DeploymentGroupNameRequiredException,
};

const codeDeployErrorInvalidDeploymentGroupNameException = {
  name: "InvalidDeploymentGroupNameException",
  retryable: null,
  schema: InvalidDeploymentGroupNameException,
};

const codeDeployErrorDeploymentDoesNotExistException = {
  name: "DeploymentDoesNotExistException",
  retryable: null,
  schema: DeploymentDoesNotExistException,
};

const codeDeployErrorDeploymentIdRequiredException = {
  name: "DeploymentIdRequiredException",
  retryable: null,
  schema: DeploymentIdRequiredException,
};

const codeDeployErrorInstanceIdRequiredException = {
  name: "InstanceIdRequiredException",
  retryable: null,
  schema: InstanceIdRequiredException,
};

const codeDeployErrorInvalidComputePlatformException = {
  name: "InvalidComputePlatformException",
  retryable: null,
  schema: InvalidComputePlatformException,
};

const codeDeployErrorInvalidDeploymentIdException = {
  name: "InvalidDeploymentIdException",
  retryable: null,
  schema: InvalidDeploymentIdException,
};

const codeDeployErrorDeploymentNotStartedException = {
  name: "DeploymentNotStartedException",
  retryable: null,
  schema: DeploymentNotStartedException,
};

const codeDeployErrorDeploymentTargetDoesNotExistException = {
  name: "DeploymentTargetDoesNotExistException",
  retryable: null,
  schema: DeploymentTargetDoesNotExistException,
};

const codeDeployErrorDeploymentTargetIdRequiredException = {
  name: "DeploymentTargetIdRequiredException",
  retryable: null,
  schema: DeploymentTargetIdRequiredException,
};

const codeDeployErrorDeploymentTargetListSizeExceededException = {
  name: "DeploymentTargetListSizeExceededException",
  retryable: null,
  schema: DeploymentTargetListSizeExceededException,
};

const codeDeployErrorInstanceDoesNotExistException = {
  name: "InstanceDoesNotExistException",
  retryable: null,
  schema: InstanceDoesNotExistException,
};

const codeDeployErrorInvalidDeploymentTargetIdException = {
  name: "InvalidDeploymentTargetIdException",
  retryable: null,
  schema: InvalidDeploymentTargetIdException,
};

const codeDeployErrorDeploymentAlreadyCompletedException = {
  name: "DeploymentAlreadyCompletedException",
  retryable: null,
  schema: DeploymentAlreadyCompletedException,
};

const codeDeployErrorDeploymentIsNotInReadyStateException = {
  name: "DeploymentIsNotInReadyStateException",
  retryable: null,
  schema: DeploymentIsNotInReadyStateException,
};

const codeDeployErrorInvalidDeploymentStatusException = {
  name: "InvalidDeploymentStatusException",
  retryable: null,
  schema: InvalidDeploymentStatusException,
};

const codeDeployErrorInvalidDeploymentWaitTypeException = {
  name: "InvalidDeploymentWaitTypeException",
  retryable: null,
  schema: InvalidDeploymentWaitTypeException,
};

const codeDeployErrorUnsupportedActionForDeploymentTypeException = {
  name: "UnsupportedActionForDeploymentTypeException",
  retryable: null,
  schema: UnsupportedActionForDeploymentTypeException,
};

const codeDeployErrorApplicationAlreadyExistsException = {
  name: "ApplicationAlreadyExistsException",
  retryable: null,
  schema: ApplicationAlreadyExistsException,
};

const codeDeployErrorApplicationLimitExceededException = {
  name: "ApplicationLimitExceededException",
  retryable: null,
  schema: ApplicationLimitExceededException,
};

const codeDeployErrorInvalidTagsToAddException = {
  name: "InvalidTagsToAddException",
  retryable: null,
  schema: InvalidTagsToAddException,
};

const codeDeployErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const codeDeployErrorAlarmsLimitExceededException = {
  name: "AlarmsLimitExceededException",
  retryable: null,
  schema: AlarmsLimitExceededException,
};

const codeDeployErrorDeploymentGroupDoesNotExistException = {
  name: "DeploymentGroupDoesNotExistException",
  retryable: null,
  schema: DeploymentGroupDoesNotExistException,
};

const codeDeployErrorDeploymentLimitExceededException = {
  name: "DeploymentLimitExceededException",
  retryable: null,
  schema: DeploymentLimitExceededException,
};

const codeDeployErrorDescriptionTooLongException = {
  name: "DescriptionTooLongException",
  retryable: null,
  schema: DescriptionTooLongException,
};

const codeDeployErrorInvalidAlarmConfigException = {
  name: "InvalidAlarmConfigException",
  retryable: null,
  schema: InvalidAlarmConfigException,
};

const codeDeployErrorInvalidAutoRollbackConfigException = {
  name: "InvalidAutoRollbackConfigException",
  retryable: null,
  schema: InvalidAutoRollbackConfigException,
};

const codeDeployErrorInvalidAutoScalingGroupException = {
  name: "InvalidAutoScalingGroupException",
  retryable: null,
  schema: InvalidAutoScalingGroupException,
};

const codeDeployErrorInvalidAutoScalingGroupProcessToSuspendException = {
  name: "InvalidAutoScalingGroupProcessToSuspendException",
  retryable: null,
  schema: InvalidAutoScalingGroupProcessToSuspendException,
};

const codeDeployErrorInvalidDeploymentConfigNameException = {
  name: "InvalidDeploymentConfigNameException",
  retryable: null,
  schema: InvalidDeploymentConfigNameException,
};

const codeDeployErrorInvalidECSServiceException = {
  name: "InvalidECSServiceException",
  retryable: null,
  schema: InvalidECSServiceException,
};

const codeDeployErrorInvalidFileExistsBehaviorException = {
  name: "InvalidFileExistsBehaviorException",
  retryable: null,
  schema: InvalidFileExistsBehaviorException,
};

const codeDeployErrorInvalidGitHubAccountTokenException = {
  name: "InvalidGitHubAccountTokenException",
  retryable: null,
  schema: InvalidGitHubAccountTokenException,
};

const codeDeployErrorInvalidIgnoreApplicationStopFailuresValueException = {
  name: "InvalidIgnoreApplicationStopFailuresValueException",
  retryable: null,
  schema: InvalidIgnoreApplicationStopFailuresValueException,
};

const codeDeployErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: InvalidInputException,
};

const codeDeployErrorInvalidLoadBalancerInfoException = {
  name: "InvalidLoadBalancerInfoException",
  retryable: null,
  schema: InvalidLoadBalancerInfoException,
};

const codeDeployErrorInvalidRoleException = {
  name: "InvalidRoleException",
  retryable: null,
  schema: InvalidRoleException,
};

const codeDeployErrorInvalidTargetInstancesException = {
  name: "InvalidTargetInstancesException",
  retryable: null,
  schema: InvalidTargetInstancesException,
};

const codeDeployErrorInvalidTrafficRoutingConfigurationException = {
  name: "InvalidTrafficRoutingConfigurationException",
  retryable: null,
  schema: InvalidTrafficRoutingConfigurationException,
};

const codeDeployErrorInvalidUpdateOutdatedInstancesOnlyValueException = {
  name: "InvalidUpdateOutdatedInstancesOnlyValueException",
  retryable: null,
  schema: InvalidUpdateOutdatedInstancesOnlyValueException,
};

const codeDeployErrorRevisionDoesNotExistException = {
  name: "RevisionDoesNotExistException",
  retryable: null,
  schema: RevisionDoesNotExistException,
};

const codeDeployErrorDeploymentConfigAlreadyExistsException = {
  name: "DeploymentConfigAlreadyExistsException",
  retryable: null,
  schema: DeploymentConfigAlreadyExistsException,
};

const codeDeployErrorDeploymentConfigLimitExceededException = {
  name: "DeploymentConfigLimitExceededException",
  retryable: null,
  schema: DeploymentConfigLimitExceededException,
};

const codeDeployErrorDeploymentConfigNameRequiredException = {
  name: "DeploymentConfigNameRequiredException",
  retryable: null,
  schema: DeploymentConfigNameRequiredException,
};

const codeDeployErrorInvalidMinimumHealthyHostValueException = {
  name: "InvalidMinimumHealthyHostValueException",
  retryable: null,
  schema: InvalidMinimumHealthyHostValueException,
};

const codeDeployErrorInvalidZonalDeploymentConfigurationException = {
  name: "InvalidZonalDeploymentConfigurationException",
  retryable: null,
  schema: InvalidZonalDeploymentConfigurationException,
};

const codeDeployErrorDeploymentGroupAlreadyExistsException = {
  name: "DeploymentGroupAlreadyExistsException",
  retryable: null,
  schema: DeploymentGroupAlreadyExistsException,
};

const codeDeployErrorDeploymentGroupLimitExceededException = {
  name: "DeploymentGroupLimitExceededException",
  retryable: null,
  schema: DeploymentGroupLimitExceededException,
};

const codeDeployErrorECSServiceMappingLimitExceededException = {
  name: "ECSServiceMappingLimitExceededException",
  retryable: null,
  schema: ECSServiceMappingLimitExceededException,
};

const codeDeployErrorInvalidBlueGreenDeploymentConfigurationException = {
  name: "InvalidBlueGreenDeploymentConfigurationException",
  retryable: null,
  schema: InvalidBlueGreenDeploymentConfigurationException,
};

const codeDeployErrorInvalidDeploymentStyleException = {
  name: "InvalidDeploymentStyleException",
  retryable: null,
  schema: InvalidDeploymentStyleException,
};

const codeDeployErrorInvalidEC2TagCombinationException = {
  name: "InvalidEC2TagCombinationException",
  retryable: null,
  schema: InvalidEC2TagCombinationException,
};

const codeDeployErrorInvalidEC2TagException = {
  name: "InvalidEC2TagException",
  retryable: null,
  schema: InvalidEC2TagException,
};

const codeDeployErrorInvalidOnPremisesTagCombinationException = {
  name: "InvalidOnPremisesTagCombinationException",
  retryable: null,
  schema: InvalidOnPremisesTagCombinationException,
};

const codeDeployErrorInvalidTargetGroupPairException = {
  name: "InvalidTargetGroupPairException",
  retryable: null,
  schema: InvalidTargetGroupPairException,
};

const codeDeployErrorInvalidTriggerConfigException = {
  name: "InvalidTriggerConfigException",
  retryable: null,
  schema: InvalidTriggerConfigException,
};

const codeDeployErrorLifecycleHookLimitExceededException = {
  name: "LifecycleHookLimitExceededException",
  retryable: null,
  schema: LifecycleHookLimitExceededException,
};

const codeDeployErrorRoleRequiredException = {
  name: "RoleRequiredException",
  retryable: null,
  schema: RoleRequiredException,
};

const codeDeployErrorTagSetListLimitExceededException = {
  name: "TagSetListLimitExceededException",
  retryable: null,
  schema: TagSetListLimitExceededException,
};

const codeDeployErrorTriggerTargetsLimitExceededException = {
  name: "TriggerTargetsLimitExceededException",
  retryable: null,
  schema: TriggerTargetsLimitExceededException,
};

const codeDeployErrorDeploymentConfigInUseException = {
  name: "DeploymentConfigInUseException",
  retryable: null,
  schema: DeploymentConfigInUseException,
};

const codeDeployErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: InvalidOperationException,
};

const codeDeployErrorGitHubAccountTokenDoesNotExistException = {
  name: "GitHubAccountTokenDoesNotExistException",
  retryable: null,
  schema: GitHubAccountTokenDoesNotExistException,
};

const codeDeployErrorGitHubAccountTokenNameRequiredException = {
  name: "GitHubAccountTokenNameRequiredException",
  retryable: null,
  schema: GitHubAccountTokenNameRequiredException,
};

const codeDeployErrorInvalidGitHubAccountTokenNameException = {
  name: "InvalidGitHubAccountTokenNameException",
  retryable: null,
  schema: InvalidGitHubAccountTokenNameException,
};

const codeDeployErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: OperationNotSupportedException,
};

const codeDeployErrorResourceValidationException = {
  name: "ResourceValidationException",
  retryable: null,
  schema: ResourceValidationException,
};

const codeDeployErrorBucketNameFilterRequiredException = {
  name: "BucketNameFilterRequiredException",
  retryable: null,
  schema: BucketNameFilterRequiredException,
};

const codeDeployErrorInvalidBucketNameFilterException = {
  name: "InvalidBucketNameFilterException",
  retryable: null,
  schema: InvalidBucketNameFilterException,
};

const codeDeployErrorInvalidDeployedStateFilterException = {
  name: "InvalidDeployedStateFilterException",
  retryable: null,
  schema: InvalidDeployedStateFilterException,
};

const codeDeployErrorInvalidKeyPrefixFilterException = {
  name: "InvalidKeyPrefixFilterException",
  retryable: null,
  schema: InvalidKeyPrefixFilterException,
};

const codeDeployErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const codeDeployErrorInvalidSortByException = {
  name: "InvalidSortByException",
  retryable: null,
  schema: InvalidSortByException,
};

const codeDeployErrorInvalidSortOrderException = {
  name: "InvalidSortOrderException",
  retryable: null,
  schema: InvalidSortOrderException,
};

const codeDeployErrorInvalidDeploymentInstanceTypeException = {
  name: "InvalidDeploymentInstanceTypeException",
  retryable: null,
  schema: InvalidDeploymentInstanceTypeException,
};

const codeDeployErrorInvalidInstanceStatusException = {
  name: "InvalidInstanceStatusException",
  retryable: null,
  schema: InvalidInstanceStatusException,
};

const codeDeployErrorInvalidInstanceTypeException = {
  name: "InvalidInstanceTypeException",
  retryable: null,
  schema: InvalidInstanceTypeException,
};

const codeDeployErrorInvalidTargetFilterNameException = {
  name: "InvalidTargetFilterNameException",
  retryable: null,
  schema: InvalidTargetFilterNameException,
};

const codeDeployErrorInvalidExternalIdException = {
  name: "InvalidExternalIdException",
  retryable: null,
  schema: InvalidExternalIdException,
};

const codeDeployErrorInvalidTimeRangeException = {
  name: "InvalidTimeRangeException",
  retryable: null,
  schema: InvalidTimeRangeException,
};

const codeDeployErrorInvalidRegistrationStatusException = {
  name: "InvalidRegistrationStatusException",
  retryable: null,
  schema: InvalidRegistrationStatusException,
};

const codeDeployErrorInvalidTagFilterException = {
  name: "InvalidTagFilterException",
  retryable: null,
  schema: InvalidTagFilterException,
};

const codeDeployErrorArnNotSupportedException = {
  name: "ArnNotSupportedException",
  retryable: null,
  schema: ArnNotSupportedException,
};

const codeDeployErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: InvalidArnException,
};

const codeDeployErrorResourceArnRequiredException = {
  name: "ResourceArnRequiredException",
  retryable: null,
  schema: ResourceArnRequiredException,
};

const codeDeployErrorInvalidLifecycleEventHookExecutionIdException = {
  name: "InvalidLifecycleEventHookExecutionIdException",
  retryable: null,
  schema: InvalidLifecycleEventHookExecutionIdException,
};

const codeDeployErrorInvalidLifecycleEventHookExecutionStatusException = {
  name: "InvalidLifecycleEventHookExecutionStatusException",
  retryable: null,
  schema: InvalidLifecycleEventHookExecutionStatusException,
};

const codeDeployErrorLifecycleEventAlreadyCompletedException = {
  name: "LifecycleEventAlreadyCompletedException",
  retryable: null,
  schema: LifecycleEventAlreadyCompletedException,
};

const codeDeployErrorIamArnRequiredException = {
  name: "IamArnRequiredException",
  retryable: null,
  schema: IamArnRequiredException,
};

const codeDeployErrorIamSessionArnAlreadyRegisteredException = {
  name: "IamSessionArnAlreadyRegisteredException",
  retryable: null,
  schema: IamSessionArnAlreadyRegisteredException,
};

const codeDeployErrorIamUserArnAlreadyRegisteredException = {
  name: "IamUserArnAlreadyRegisteredException",
  retryable: null,
  schema: IamUserArnAlreadyRegisteredException,
};

const codeDeployErrorIamUserArnRequiredException = {
  name: "IamUserArnRequiredException",
  retryable: null,
  schema: IamUserArnRequiredException,
};

const codeDeployErrorInstanceNameAlreadyRegisteredException = {
  name: "InstanceNameAlreadyRegisteredException",
  retryable: null,
  schema: InstanceNameAlreadyRegisteredException,
};

const codeDeployErrorInvalidIamSessionArnException = {
  name: "InvalidIamSessionArnException",
  retryable: null,
  schema: InvalidIamSessionArnException,
};

const codeDeployErrorInvalidIamUserArnException = {
  name: "InvalidIamUserArnException",
  retryable: null,
  schema: InvalidIamUserArnException,
};

const codeDeployErrorMultipleIamArnsProvidedException = {
  name: "MultipleIamArnsProvidedException",
  retryable: null,
  schema: MultipleIamArnsProvidedException,
};

const addTagsToOnPremisesInstancesOperation = () =>
  ({
    name: "AddTagsToOnPremisesInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.AddTagsToOnPremisesInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AddTagsToOnPremisesInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AddTagsToOnPremisesInstancesInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorInstanceLimitExceededException,
      codeDeployErrorInstanceNameRequiredException,
      codeDeployErrorInstanceNotRegisteredException,
      codeDeployErrorInvalidInstanceNameException,
      codeDeployErrorInvalidTagException,
      codeDeployErrorTagLimitExceededException,
      codeDeployErrorTagRequiredException,
    ],
  }) as const;

const batchGetApplicationRevisionsOperation = () =>
  ({
    name: "BatchGetApplicationRevisions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetApplicationRevisions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetApplicationRevisionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetApplicationRevisionsInput,
    output: BatchGetApplicationRevisionsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorBatchLimitExceededException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidRevisionException,
      codeDeployErrorRevisionRequiredException,
    ],
  }) as const;

const batchGetApplicationsOperation = () =>
  ({
    name: "BatchGetApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetApplicationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetApplicationsInput,
    output: BatchGetApplicationsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorBatchLimitExceededException,
      codeDeployErrorInvalidApplicationNameException,
    ],
  }) as const;

const batchGetDeploymentGroupsOperation = () =>
  ({
    name: "BatchGetDeploymentGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetDeploymentGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDeploymentGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDeploymentGroupsInput,
    output: BatchGetDeploymentGroupsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorBatchLimitExceededException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
    ],
  }) as const;

const batchGetDeploymentInstancesOperation = () =>
  ({
    name: "BatchGetDeploymentInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetDeploymentInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDeploymentInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDeploymentInstancesInput,
    output: BatchGetDeploymentInstancesOutput,
    errors: [
      codeDeployErrorBatchLimitExceededException,
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorInstanceIdRequiredException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidInstanceNameException,
    ],
  }) as const;

const batchGetDeploymentTargetsOperation = () =>
  ({
    name: "BatchGetDeploymentTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetDeploymentTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDeploymentTargetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDeploymentTargetsInput,
    output: BatchGetDeploymentTargetsOutput,
    errors: [
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorDeploymentNotStartedException,
      codeDeployErrorDeploymentTargetDoesNotExistException,
      codeDeployErrorDeploymentTargetIdRequiredException,
      codeDeployErrorDeploymentTargetListSizeExceededException,
      codeDeployErrorInstanceDoesNotExistException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidDeploymentTargetIdException,
    ],
  }) as const;

const batchGetDeploymentsOperation = () =>
  ({
    name: "BatchGetDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetDeploymentsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetDeploymentsInput,
    output: BatchGetDeploymentsOutput,
    errors: [
      codeDeployErrorBatchLimitExceededException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorInvalidDeploymentIdException,
    ],
  }) as const;

const batchGetOnPremisesInstancesOperation = () =>
  ({
    name: "BatchGetOnPremisesInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.BatchGetOnPremisesInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: BatchGetOnPremisesInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchGetOnPremisesInstancesInput,
    output: BatchGetOnPremisesInstancesOutput,
    errors: [
      codeDeployErrorBatchLimitExceededException,
      codeDeployErrorInstanceNameRequiredException,
      codeDeployErrorInvalidInstanceNameException,
    ],
  }) as const;

const continueDeploymentOperation = () =>
  ({
    name: "ContinueDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ContinueDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ContinueDeploymentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ContinueDeploymentInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorDeploymentAlreadyCompletedException,
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorDeploymentIsNotInReadyStateException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidDeploymentStatusException,
      codeDeployErrorInvalidDeploymentWaitTypeException,
      codeDeployErrorUnsupportedActionForDeploymentTypeException,
    ],
  }) as const;

const createApplicationOperation = () =>
  ({
    name: "CreateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.CreateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateApplicationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateApplicationInput,
    output: CreateApplicationOutput,
    errors: [
      codeDeployErrorApplicationAlreadyExistsException,
      codeDeployErrorApplicationLimitExceededException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidTagsToAddException,
      codeDeployErrorThrottlingException,
    ],
  }) as const;

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.CreateDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDeploymentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDeploymentInput,
    output: CreateDeploymentOutput,
    errors: [
      codeDeployErrorAlarmsLimitExceededException,
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorDeploymentLimitExceededException,
      codeDeployErrorDescriptionTooLongException,
      codeDeployErrorInvalidAlarmConfigException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidAutoRollbackConfigException,
      codeDeployErrorInvalidAutoScalingGroupException,
      codeDeployErrorInvalidAutoScalingGroupProcessToSuspendException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidDeploymentConfigNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
      codeDeployErrorInvalidECSServiceException,
      codeDeployErrorInvalidFileExistsBehaviorException,
      codeDeployErrorInvalidGitHubAccountTokenException,
      codeDeployErrorInvalidIgnoreApplicationStopFailuresValueException,
      codeDeployErrorInvalidInputException,
      codeDeployErrorInvalidLoadBalancerInfoException,
      codeDeployErrorInvalidRevisionException,
      codeDeployErrorInvalidRoleException,
      codeDeployErrorInvalidTargetInstancesException,
      codeDeployErrorInvalidTrafficRoutingConfigurationException,
      codeDeployErrorInvalidUpdateOutdatedInstancesOnlyValueException,
      codeDeployErrorRevisionDoesNotExistException,
      codeDeployErrorRevisionRequiredException,
      codeDeployErrorThrottlingException,
    ],
  }) as const;

const createDeploymentConfigOperation = () =>
  ({
    name: "CreateDeploymentConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.CreateDeploymentConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDeploymentConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDeploymentConfigInput,
    output: CreateDeploymentConfigOutput,
    errors: [
      codeDeployErrorDeploymentConfigAlreadyExistsException,
      codeDeployErrorDeploymentConfigLimitExceededException,
      codeDeployErrorDeploymentConfigNameRequiredException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidDeploymentConfigNameException,
      codeDeployErrorInvalidMinimumHealthyHostValueException,
      codeDeployErrorInvalidTrafficRoutingConfigurationException,
      codeDeployErrorInvalidZonalDeploymentConfigurationException,
    ],
  }) as const;

const createDeploymentGroupOperation = () =>
  ({
    name: "CreateDeploymentGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.CreateDeploymentGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateDeploymentGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateDeploymentGroupInput,
    output: CreateDeploymentGroupOutput,
    errors: [
      codeDeployErrorAlarmsLimitExceededException,
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupAlreadyExistsException,
      codeDeployErrorDeploymentGroupLimitExceededException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorECSServiceMappingLimitExceededException,
      codeDeployErrorInvalidAlarmConfigException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidAutoRollbackConfigException,
      codeDeployErrorInvalidAutoScalingGroupException,
      codeDeployErrorInvalidAutoScalingGroupProcessToSuspendException,
      codeDeployErrorInvalidBlueGreenDeploymentConfigurationException,
      codeDeployErrorInvalidDeploymentConfigNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
      codeDeployErrorInvalidDeploymentStyleException,
      codeDeployErrorInvalidEC2TagCombinationException,
      codeDeployErrorInvalidEC2TagException,
      codeDeployErrorInvalidECSServiceException,
      codeDeployErrorInvalidInputException,
      codeDeployErrorInvalidLoadBalancerInfoException,
      codeDeployErrorInvalidOnPremisesTagCombinationException,
      codeDeployErrorInvalidRoleException,
      codeDeployErrorInvalidTagException,
      codeDeployErrorInvalidTagsToAddException,
      codeDeployErrorInvalidTargetGroupPairException,
      codeDeployErrorInvalidTrafficRoutingConfigurationException,
      codeDeployErrorInvalidTriggerConfigException,
      codeDeployErrorLifecycleHookLimitExceededException,
      codeDeployErrorRoleRequiredException,
      codeDeployErrorTagSetListLimitExceededException,
      codeDeployErrorThrottlingException,
      codeDeployErrorTriggerTargetsLimitExceededException,
    ],
  }) as const;

const deleteApplicationOperation = () =>
  ({
    name: "DeleteApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.DeleteApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteApplicationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteApplicationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidRoleException,
    ],
  }) as const;

const deleteDeploymentConfigOperation = () =>
  ({
    name: "DeleteDeploymentConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.DeleteDeploymentConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDeploymentConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDeploymentConfigInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorDeploymentConfigInUseException,
      codeDeployErrorDeploymentConfigNameRequiredException,
      codeDeployErrorInvalidDeploymentConfigNameException,
      codeDeployErrorInvalidOperationException,
    ],
  }) as const;

const deleteDeploymentGroupOperation = () =>
  ({
    name: "DeleteDeploymentGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.DeleteDeploymentGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteDeploymentGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteDeploymentGroupInput,
    output: DeleteDeploymentGroupOutput,
    errors: [
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
      codeDeployErrorInvalidRoleException,
    ],
  }) as const;

const deleteGitHubAccountTokenOperation = () =>
  ({
    name: "DeleteGitHubAccountToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.DeleteGitHubAccountToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteGitHubAccountTokenInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteGitHubAccountTokenInput,
    output: DeleteGitHubAccountTokenOutput,
    errors: [
      codeDeployErrorGitHubAccountTokenDoesNotExistException,
      codeDeployErrorGitHubAccountTokenNameRequiredException,
      codeDeployErrorInvalidGitHubAccountTokenNameException,
      codeDeployErrorOperationNotSupportedException,
      codeDeployErrorResourceValidationException,
    ],
  }) as const;

const deleteResourcesByExternalIdOperation = () =>
  ({
    name: "DeleteResourcesByExternalId",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.DeleteResourcesByExternalId",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResourcesByExternalIdInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourcesByExternalIdInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [],
  }) as const;

const deregisterOnPremisesInstanceOperation = () =>
  ({
    name: "DeregisterOnPremisesInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.DeregisterOnPremisesInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeregisterOnPremisesInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeregisterOnPremisesInstanceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorInstanceNameRequiredException,
      codeDeployErrorInvalidInstanceNameException,
    ],
  }) as const;

const getApplicationOperation = () =>
  ({
    name: "GetApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationInput,
    output: GetApplicationOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
    ],
  }) as const;

const getApplicationRevisionOperation = () =>
  ({
    name: "GetApplicationRevision",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetApplicationRevision",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetApplicationRevisionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetApplicationRevisionInput,
    output: GetApplicationRevisionOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidRevisionException,
      codeDeployErrorRevisionDoesNotExistException,
      codeDeployErrorRevisionRequiredException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeploymentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeploymentInput,
    output: GetDeploymentOutput,
    errors: [
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorInvalidDeploymentIdException,
    ],
  }) as const;

const getDeploymentConfigOperation = () =>
  ({
    name: "GetDeploymentConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetDeploymentConfig",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeploymentConfigInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeploymentConfigInput,
    output: GetDeploymentConfigOutput,
    errors: [
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentConfigNameRequiredException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidDeploymentConfigNameException,
    ],
  }) as const;

const getDeploymentGroupOperation = () =>
  ({
    name: "GetDeploymentGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetDeploymentGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeploymentGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeploymentGroupInput,
    output: GetDeploymentGroupOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
    ],
  }) as const;

const getDeploymentInstanceOperation = () =>
  ({
    name: "GetDeploymentInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetDeploymentInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeploymentInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeploymentInstanceInput,
    output: GetDeploymentInstanceOutput,
    errors: [
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorInstanceDoesNotExistException,
      codeDeployErrorInstanceIdRequiredException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidInstanceNameException,
    ],
  }) as const;

const getDeploymentTargetOperation = () =>
  ({
    name: "GetDeploymentTarget",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetDeploymentTarget",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDeploymentTargetInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDeploymentTargetInput,
    output: GetDeploymentTargetOutput,
    errors: [
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorDeploymentNotStartedException,
      codeDeployErrorDeploymentTargetDoesNotExistException,
      codeDeployErrorDeploymentTargetIdRequiredException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidDeploymentTargetIdException,
      codeDeployErrorInvalidInstanceNameException,
    ],
  }) as const;

const getOnPremisesInstanceOperation = () =>
  ({
    name: "GetOnPremisesInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.GetOnPremisesInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetOnPremisesInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetOnPremisesInstanceInput,
    output: GetOnPremisesInstanceOutput,
    errors: [
      codeDeployErrorInstanceNameRequiredException,
      codeDeployErrorInstanceNotRegisteredException,
      codeDeployErrorInvalidInstanceNameException,
    ],
  }) as const;

const listApplicationRevisionsOperation = () =>
  ({
    name: "ListApplicationRevisions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListApplicationRevisions",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListApplicationRevisionsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationRevisionsInput,
    output: ListApplicationRevisionsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorBucketNameFilterRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidBucketNameFilterException,
      codeDeployErrorInvalidDeployedStateFilterException,
      codeDeployErrorInvalidKeyPrefixFilterException,
      codeDeployErrorInvalidNextTokenException,
      codeDeployErrorInvalidSortByException,
      codeDeployErrorInvalidSortOrderException,
    ],
  }) as const;

const listApplicationsOperation = () =>
  ({
    name: "ListApplications",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListApplications",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListApplicationsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListApplicationsInput,
    output: ListApplicationsOutput,
    errors: [codeDeployErrorInvalidNextTokenException],
  }) as const;

const listDeploymentConfigsOperation = () =>
  ({
    name: "ListDeploymentConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListDeploymentConfigs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListDeploymentConfigsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeploymentConfigsInput,
    output: ListDeploymentConfigsOutput,
    errors: [codeDeployErrorInvalidNextTokenException],
  }) as const;

const listDeploymentGroupsOperation = () =>
  ({
    name: "ListDeploymentGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListDeploymentGroups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListDeploymentGroupsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeploymentGroupsInput,
    output: ListDeploymentGroupsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidNextTokenException,
    ],
  }) as const;

const listDeploymentInstancesOperation = () =>
  ({
    name: "ListDeploymentInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListDeploymentInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListDeploymentInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeploymentInstancesInput,
    output: ListDeploymentInstancesOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorDeploymentNotStartedException,
      codeDeployErrorInvalidComputePlatformException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidDeploymentInstanceTypeException,
      codeDeployErrorInvalidInstanceStatusException,
      codeDeployErrorInvalidInstanceTypeException,
      codeDeployErrorInvalidNextTokenException,
      codeDeployErrorInvalidTargetFilterNameException,
    ],
  }) as const;

const listDeploymentTargetsOperation = () =>
  ({
    name: "ListDeploymentTargets",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListDeploymentTargets",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListDeploymentTargetsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeploymentTargetsInput,
    output: ListDeploymentTargetsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorDeploymentNotStartedException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidDeploymentInstanceTypeException,
      codeDeployErrorInvalidInstanceStatusException,
      codeDeployErrorInvalidInstanceTypeException,
      codeDeployErrorInvalidNextTokenException,
      codeDeployErrorInvalidTargetFilterNameException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListDeployments",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListDeploymentsInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListDeploymentsInput,
    output: ListDeploymentsOutput,
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
      codeDeployErrorInvalidDeploymentStatusException,
      codeDeployErrorInvalidExternalIdException,
      codeDeployErrorInvalidInputException,
      codeDeployErrorInvalidNextTokenException,
      codeDeployErrorInvalidTimeRangeException,
    ],
  }) as const;

const listGitHubAccountTokenNamesOperation = () =>
  ({
    name: "ListGitHubAccountTokenNames",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListGitHubAccountTokenNames",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListGitHubAccountTokenNamesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListGitHubAccountTokenNamesInput,
    output: ListGitHubAccountTokenNamesOutput,
    errors: [
      codeDeployErrorInvalidNextTokenException,
      codeDeployErrorOperationNotSupportedException,
      codeDeployErrorResourceValidationException,
    ],
  }) as const;

const listOnPremisesInstancesOperation = () =>
  ({
    name: "ListOnPremisesInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListOnPremisesInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListOnPremisesInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListOnPremisesInstancesInput,
    output: ListOnPremisesInstancesOutput,
    errors: [
      codeDeployErrorInvalidNextTokenException,
      codeDeployErrorInvalidRegistrationStatusException,
      codeDeployErrorInvalidTagFilterException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ListTagsForResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceOutput,
    errors: [
      codeDeployErrorArnNotSupportedException,
      codeDeployErrorInvalidArnException,
      codeDeployErrorResourceArnRequiredException,
    ],
  }) as const;

const putLifecycleEventHookExecutionStatusOperation = () =>
  ({
    name: "PutLifecycleEventHookExecutionStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutLifecycleEventHookExecutionStatusInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutLifecycleEventHookExecutionStatusInput,
    output: PutLifecycleEventHookExecutionStatusOutput,
    errors: [
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorInvalidLifecycleEventHookExecutionIdException,
      codeDeployErrorInvalidLifecycleEventHookExecutionStatusException,
      codeDeployErrorLifecycleEventAlreadyCompletedException,
      codeDeployErrorUnsupportedActionForDeploymentTypeException,
    ],
  }) as const;

const registerApplicationRevisionOperation = () =>
  ({
    name: "RegisterApplicationRevision",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.RegisterApplicationRevision",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterApplicationRevisionInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterApplicationRevisionInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDescriptionTooLongException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidRevisionException,
      codeDeployErrorRevisionRequiredException,
    ],
  }) as const;

const registerOnPremisesInstanceOperation = () =>
  ({
    name: "RegisterOnPremisesInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.RegisterOnPremisesInstance",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RegisterOnPremisesInstanceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RegisterOnPremisesInstanceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorIamArnRequiredException,
      codeDeployErrorIamSessionArnAlreadyRegisteredException,
      codeDeployErrorIamUserArnAlreadyRegisteredException,
      codeDeployErrorIamUserArnRequiredException,
      codeDeployErrorInstanceNameAlreadyRegisteredException,
      codeDeployErrorInstanceNameRequiredException,
      codeDeployErrorInvalidIamSessionArnException,
      codeDeployErrorInvalidIamUserArnException,
      codeDeployErrorInvalidInstanceNameException,
      codeDeployErrorMultipleIamArnsProvidedException,
    ],
  }) as const;

const removeTagsFromOnPremisesInstancesOperation = () =>
  ({
    name: "RemoveTagsFromOnPremisesInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RemoveTagsFromOnPremisesInstancesInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RemoveTagsFromOnPremisesInstancesInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorInstanceLimitExceededException,
      codeDeployErrorInstanceNameRequiredException,
      codeDeployErrorInstanceNotRegisteredException,
      codeDeployErrorInvalidInstanceNameException,
      codeDeployErrorInvalidTagException,
      codeDeployErrorTagLimitExceededException,
      codeDeployErrorTagRequiredException,
    ],
  }) as const;

const skipWaitTimeForInstanceTerminationOperation = () =>
  ({
    name: "SkipWaitTimeForInstanceTermination",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.SkipWaitTimeForInstanceTermination",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SkipWaitTimeForInstanceTerminationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SkipWaitTimeForInstanceTerminationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorDeploymentAlreadyCompletedException,
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorDeploymentNotStartedException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorUnsupportedActionForDeploymentTypeException,
    ],
  }) as const;

const stopDeploymentOperation = () =>
  ({
    name: "StopDeployment",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.StopDeployment",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: StopDeploymentInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: StopDeploymentInput,
    output: StopDeploymentOutput,
    errors: [
      codeDeployErrorDeploymentAlreadyCompletedException,
      codeDeployErrorDeploymentDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentIdRequiredException,
      codeDeployErrorInvalidDeploymentIdException,
      codeDeployErrorUnsupportedActionForDeploymentTypeException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorArnNotSupportedException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorInvalidArnException,
      codeDeployErrorInvalidTagsToAddException,
      codeDeployErrorResourceArnRequiredException,
      codeDeployErrorTagRequiredException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorArnNotSupportedException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorInvalidArnException,
      codeDeployErrorInvalidTagsToAddException,
      codeDeployErrorResourceArnRequiredException,
      codeDeployErrorTagRequiredException,
    ],
  }) as const;

const updateApplicationOperation = () =>
  ({
    name: "UpdateApplication",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.UpdateApplication",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateApplicationInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateApplicationInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      codeDeployErrorApplicationAlreadyExistsException,
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorInvalidApplicationNameException,
    ],
  }) as const;

const updateDeploymentGroupOperation = () =>
  ({
    name: "UpdateDeploymentGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "CodeDeploy_20141006.UpdateDeploymentGroup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UpdateDeploymentGroupInput.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UpdateDeploymentGroupInput,
    output: UpdateDeploymentGroupOutput,
    errors: [
      codeDeployErrorAlarmsLimitExceededException,
      codeDeployErrorApplicationDoesNotExistException,
      codeDeployErrorApplicationNameRequiredException,
      codeDeployErrorDeploymentConfigDoesNotExistException,
      codeDeployErrorDeploymentGroupAlreadyExistsException,
      codeDeployErrorDeploymentGroupDoesNotExistException,
      codeDeployErrorDeploymentGroupNameRequiredException,
      codeDeployErrorECSServiceMappingLimitExceededException,
      codeDeployErrorInvalidAlarmConfigException,
      codeDeployErrorInvalidApplicationNameException,
      codeDeployErrorInvalidAutoRollbackConfigException,
      codeDeployErrorInvalidAutoScalingGroupException,
      codeDeployErrorInvalidAutoScalingGroupProcessToSuspendException,
      codeDeployErrorInvalidBlueGreenDeploymentConfigurationException,
      codeDeployErrorInvalidDeploymentConfigNameException,
      codeDeployErrorInvalidDeploymentGroupNameException,
      codeDeployErrorInvalidDeploymentStyleException,
      codeDeployErrorInvalidEC2TagCombinationException,
      codeDeployErrorInvalidEC2TagException,
      codeDeployErrorInvalidECSServiceException,
      codeDeployErrorInvalidInputException,
      codeDeployErrorInvalidLoadBalancerInfoException,
      codeDeployErrorInvalidOnPremisesTagCombinationException,
      codeDeployErrorInvalidRoleException,
      codeDeployErrorInvalidTagException,
      codeDeployErrorInvalidTargetGroupPairException,
      codeDeployErrorInvalidTrafficRoutingConfigurationException,
      codeDeployErrorInvalidTriggerConfigException,
      codeDeployErrorLifecycleHookLimitExceededException,
      codeDeployErrorTagSetListLimitExceededException,
      codeDeployErrorThrottlingException,
      codeDeployErrorTriggerTargetsLimitExceededException,
    ],
  }) as const;

/** Adds tags to on-premises instances. Success means AWS accepted the request. */
export const makeAddTagsToOnPremisesInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      addTagsToOnPremisesInstancesOperation(),
    ),
  );

/** Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25. */
export const makeBatchGetApplicationRevisions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      batchGetApplicationRevisionsOperation(),
    ),
  );

/** Gets information about one or more applications. The maximum number of applications that can be returned is 100. */
export const makeBatchGetApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetApplicationsOperation()),
  );

/** Gets information about one or more deployment groups. */
export const makeBatchGetDeploymentGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetDeploymentGroupsOperation()),
  );

/** This method works, but is deprecated. Use BatchGetDeploymentTargets instead. */
export const makeBatchGetDeploymentInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      batchGetDeploymentInstancesOperation(),
    ),
  );

/** Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated BatchGetDeploymentInstances. The maximum number of targets that can be returned is 25. */
export const makeBatchGetDeploymentTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetDeploymentTargetsOperation()),
  );

/** Gets information about one or more deployments. The maximum number of deployments that can be returned is 25. */
export const makeBatchGetDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetDeploymentsOperation()),
  );

/** Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25. */
export const makeBatchGetOnPremisesInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      batchGetOnPremisesInstancesOperation(),
    ),
  );

/** For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) Success means AWS accepted the request. */
export const makeContinueDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(continueDeploymentOperation()),
  );

/** Creates an application. */
export const makeCreateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(createApplicationOperation()),
  );

/** Deploys an application revision through the specified deployment group. */
export const makeCreateDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(createDeploymentOperation()),
  );

/** Creates a deployment configuration. */
export const makeCreateDeploymentConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(createDeploymentConfigOperation()),
  );

/** Creates a deployment group to which application revisions are deployed. */
export const makeCreateDeploymentGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(createDeploymentGroupOperation()),
  );

/** Deletes an application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteApplicationOperation()),
  );

/** Deletes a deployment configuration. Success means AWS accepted the request. */
export const makeDeleteDeploymentConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteDeploymentConfigOperation()),
  );

/** Deletes a deployment group. */
export const makeDeleteDeploymentGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteDeploymentGroupOperation()),
  );

/** Deletes a GitHub account connection. */
export const makeDeleteGitHubAccountToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteGitHubAccountTokenOperation()),
  );

/** Deletes resources linked to an external ID. This action only applies if you have configured blue/green deployments through CloudFormation. Success means AWS accepted the request. */
export const makeDeleteResourcesByExternalId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      deleteResourcesByExternalIdOperation(),
    ),
  );

/** Deregisters an on-premises instance. Success means AWS accepted the request. */
export const makeDeregisterOnPremisesInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      deregisterOnPremisesInstanceOperation(),
    ),
  );

/** Gets information about an application. */
export const makeGetApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getApplicationOperation()),
  );

/** Gets information about an application revision. */
export const makeGetApplicationRevision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getApplicationRevisionOperation()),
  );

/** Gets information about a deployment. */
export const makeGetDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentOperation()),
  );

/** Gets information about a deployment configuration. */
export const makeGetDeploymentConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentConfigOperation()),
  );

/** Gets information about a deployment group. */
export const makeGetDeploymentGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentGroupOperation()),
  );

/** Gets information about an instance as part of a deployment. */
export const makeGetDeploymentInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentInstanceOperation()),
  );

/** Returns information about a deployment target. */
export const makeGetDeploymentTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentTargetOperation()),
  );

/** Gets information about an on-premises instance. */
export const makeGetOnPremisesInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(getOnPremisesInstanceOperation()),
  );

/** Lists information about revisions for an application. This call returns one page. Use listApplicationRevisionsPages to read subsequent pages. */
export const makeListApplicationRevisions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listApplicationRevisionsOperation()),
  );

/** Lists the applications registered with the user or Amazon Web Services account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listApplicationsOperation()),
  );

/** Lists the deployment configurations with the user or Amazon Web Services account. This call returns one page. Use listDeploymentConfigsPages to read subsequent pages. */
export const makeListDeploymentConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentConfigsOperation()),
  );

/** Lists the deployment groups for an application registered with the Amazon Web Services user or Amazon Web Services account. This call returns one page. Use listDeploymentGroupsPages to read subsequent pages. */
export const makeListDeploymentGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentGroupsOperation()),
  );

/** The newer BatchGetDeploymentTargets should be used instead because it works with all compute types. ListDeploymentInstances throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. This call returns one page. Use listDeploymentInstancesPages to read subsequent pages. */
export const makeListDeploymentInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentInstancesOperation()),
  );

/** Returns an array of target IDs that are associated a deployment. */
export const makeListDeploymentTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentTargetsOperation()),
  );

/** Lists the deployments in a deployment group for an application registered with the user or Amazon Web Services account. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentsOperation()),
  );

/** Lists the names of stored connections to GitHub accounts. */
export const makeListGitHubAccountTokenNames = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      listGitHubAccountTokenNamesOperation(),
    ),
  );

/** Gets a list of names for one or more on-premises instances. */
export const makeListOnPremisesInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listOnPremisesInstancesOperation()),
  );

/** Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(listTagsForResourceOperation()),
  );

/** Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are BeforeAllowTraffic and AfterAllowTraffic. For Amazon ECS deployments, the available lifecycle hooks are BeforeInstall, AfterInstall, AfterAllowTestTraffic, BeforeAllowTraffic, and AfterAllowTraffic. Lambda validation functions return Succeeded or Failed. For more information, see AppSpec 'hooks' Section for an Lambda Deployment and AppSpec 'hooks' Section for an Amazon ECS Deployment. */
export const makePutLifecycleEventHookExecutionStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      putLifecycleEventHookExecutionStatusOperation(),
    ),
  );

/** Registers with CodeDeploy a revision for the specified application. Success means AWS accepted the request. */
export const makeRegisterApplicationRevision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      registerApplicationRevisionOperation(),
    ),
  );

/** Registers an on-premises instance. Success means AWS accepted the request. */
export const makeRegisterOnPremisesInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(registerOnPremisesInstanceOperation()),
  );

/** Removes one or more tags from one or more on-premises instances. Success means AWS accepted the request. */
export const makeRemoveTagsFromOnPremisesInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      removeTagsFromOnPremisesInstancesOperation(),
    ),
  );

/** In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete. Success means AWS accepted the request. */
export const makeSkipWaitTimeForInstanceTermination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      skipWaitTimeForInstanceTerminationOperation(),
    ),
  );

/** Attempts to stop an ongoing deployment, or a deployment that is waiting to start. */
export const makeStopDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(stopDeploymentOperation()),
  );

/** Associates the list of tags in the input Tags parameter with the resource identified by the ResourceArn input parameter. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(tagResourceOperation()),
  );

/** Disassociates a resource from a list of tags. The resource is identified by the ResourceArn input parameter. The tags are identified by the list of keys in the TagKeys input parameter. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(untagResourceOperation()),
  );

/** Changes the name of an application. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(updateApplicationOperation()),
  );

/** Changes information about a deployment group. */
export const makeUpdateDeploymentGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(codeDeployService)(updateDeploymentGroupOperation()),
  );

/** The makeCodeDeployClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeDeployClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codeDeployService);
  const bindOperationPages = aws.bindOperationPages(codeDeployService);
  const listApplicationRevisionsOperationDefinition =
    listApplicationRevisionsOperation();
  const listApplicationsOperationDefinition = listApplicationsOperation();
  const listDeploymentConfigsOperationDefinition =
    listDeploymentConfigsOperation();
  const listDeploymentGroupsOperationDefinition =
    listDeploymentGroupsOperation();
  const listDeploymentInstancesOperationDefinition =
    listDeploymentInstancesOperation();
  const listDeploymentsOperationDefinition = listDeploymentsOperation();
  return {
    /** Adds tags to on-premises instances. Success means AWS accepted the request. */
    addTagsToOnPremisesInstances: bindOperation(
      addTagsToOnPremisesInstancesOperation(),
    ),
    /** Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25. */
    batchGetApplicationRevisions: bindOperation(
      batchGetApplicationRevisionsOperation(),
    ),
    /** Gets information about one or more applications. The maximum number of applications that can be returned is 100. */
    batchGetApplications: bindOperation(batchGetApplicationsOperation()),
    /** Gets information about one or more deployment groups. */
    batchGetDeploymentGroups: bindOperation(
      batchGetDeploymentGroupsOperation(),
    ),
    /** This method works, but is deprecated. Use BatchGetDeploymentTargets instead. */
    batchGetDeploymentInstances: bindOperation(
      batchGetDeploymentInstancesOperation(),
    ),
    /** Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated BatchGetDeploymentInstances. The maximum number of targets that can be returned is 25. */
    batchGetDeploymentTargets: bindOperation(
      batchGetDeploymentTargetsOperation(),
    ),
    /** Gets information about one or more deployments. The maximum number of deployments that can be returned is 25. */
    batchGetDeployments: bindOperation(batchGetDeploymentsOperation()),
    /** Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25. */
    batchGetOnPremisesInstances: bindOperation(
      batchGetOnPremisesInstancesOperation(),
    ),
    /** For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) Success means AWS accepted the request. */
    continueDeployment: bindOperation(continueDeploymentOperation()),
    /** Creates an application. */
    createApplication: bindOperation(createApplicationOperation()),
    /** Deploys an application revision through the specified deployment group. */
    createDeployment: bindOperation(createDeploymentOperation()),
    /** Creates a deployment configuration. */
    createDeploymentConfig: bindOperation(createDeploymentConfigOperation()),
    /** Creates a deployment group to which application revisions are deployed. */
    createDeploymentGroup: bindOperation(createDeploymentGroupOperation()),
    /** Deletes an application. Success means AWS accepted the request. */
    deleteApplication: bindOperation(deleteApplicationOperation()),
    /** Deletes a deployment configuration. Success means AWS accepted the request. */
    deleteDeploymentConfig: bindOperation(deleteDeploymentConfigOperation()),
    /** Deletes a deployment group. */
    deleteDeploymentGroup: bindOperation(deleteDeploymentGroupOperation()),
    /** Deletes a GitHub account connection. */
    deleteGitHubAccountToken: bindOperation(
      deleteGitHubAccountTokenOperation(),
    ),
    /** Deletes resources linked to an external ID. This action only applies if you have configured blue/green deployments through CloudFormation. Success means AWS accepted the request. */
    deleteResourcesByExternalId: bindOperation(
      deleteResourcesByExternalIdOperation(),
    ),
    /** Deregisters an on-premises instance. Success means AWS accepted the request. */
    deregisterOnPremisesInstance: bindOperation(
      deregisterOnPremisesInstanceOperation(),
    ),
    /** Gets information about an application. */
    getApplication: bindOperation(getApplicationOperation()),
    /** Gets information about an application revision. */
    getApplicationRevision: bindOperation(getApplicationRevisionOperation()),
    /** Gets information about a deployment. */
    getDeployment: bindOperation(getDeploymentOperation()),
    /** Gets information about a deployment configuration. */
    getDeploymentConfig: bindOperation(getDeploymentConfigOperation()),
    /** Gets information about a deployment group. */
    getDeploymentGroup: bindOperation(getDeploymentGroupOperation()),
    /** Gets information about an instance as part of a deployment. */
    getDeploymentInstance: bindOperation(getDeploymentInstanceOperation()),
    /** Returns information about a deployment target. */
    getDeploymentTarget: bindOperation(getDeploymentTargetOperation()),
    /** Gets information about an on-premises instance. */
    getOnPremisesInstance: bindOperation(getOnPremisesInstanceOperation()),
    /** Lists information about revisions for an application. This call returns one page. Use listApplicationRevisionsPages to read subsequent pages. */
    listApplicationRevisions: bindOperation(
      listApplicationRevisionsOperationDefinition,
    ),
    /** Lists the applications registered with the user or Amazon Web Services account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
    listApplications: bindOperation(listApplicationsOperationDefinition),
    /** Lists the deployment configurations with the user or Amazon Web Services account. This call returns one page. Use listDeploymentConfigsPages to read subsequent pages. */
    listDeploymentConfigs: bindOperation(
      listDeploymentConfigsOperationDefinition,
    ),
    /** Lists the deployment groups for an application registered with the Amazon Web Services user or Amazon Web Services account. This call returns one page. Use listDeploymentGroupsPages to read subsequent pages. */
    listDeploymentGroups: bindOperation(
      listDeploymentGroupsOperationDefinition,
    ),
    /** The newer BatchGetDeploymentTargets should be used instead because it works with all compute types. ListDeploymentInstances throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. This call returns one page. Use listDeploymentInstancesPages to read subsequent pages. */
    listDeploymentInstances: bindOperation(
      listDeploymentInstancesOperationDefinition,
    ),
    /** Returns an array of target IDs that are associated a deployment. */
    listDeploymentTargets: bindOperation(listDeploymentTargetsOperation()),
    /** Lists the deployments in a deployment group for an application registered with the user or Amazon Web Services account. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
    listDeployments: bindOperation(listDeploymentsOperationDefinition),
    /** Lists the names of stored connections to GitHub accounts. */
    listGitHubAccountTokenNames: bindOperation(
      listGitHubAccountTokenNamesOperation(),
    ),
    /** Gets a list of names for one or more on-premises instances. */
    listOnPremisesInstances: bindOperation(listOnPremisesInstancesOperation()),
    /** Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are BeforeAllowTraffic and AfterAllowTraffic. For Amazon ECS deployments, the available lifecycle hooks are BeforeInstall, AfterInstall, AfterAllowTestTraffic, BeforeAllowTraffic, and AfterAllowTraffic. Lambda validation functions return Succeeded or Failed. For more information, see AppSpec 'hooks' Section for an Lambda Deployment and AppSpec 'hooks' Section for an Amazon ECS Deployment. */
    putLifecycleEventHookExecutionStatus: bindOperation(
      putLifecycleEventHookExecutionStatusOperation(),
    ),
    /** Registers with CodeDeploy a revision for the specified application. Success means AWS accepted the request. */
    registerApplicationRevision: bindOperation(
      registerApplicationRevisionOperation(),
    ),
    /** Registers an on-premises instance. Success means AWS accepted the request. */
    registerOnPremisesInstance: bindOperation(
      registerOnPremisesInstanceOperation(),
    ),
    /** Removes one or more tags from one or more on-premises instances. Success means AWS accepted the request. */
    removeTagsFromOnPremisesInstances: bindOperation(
      removeTagsFromOnPremisesInstancesOperation(),
    ),
    /** In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete. Success means AWS accepted the request. */
    skipWaitTimeForInstanceTermination: bindOperation(
      skipWaitTimeForInstanceTerminationOperation(),
    ),
    /** Attempts to stop an ongoing deployment, or a deployment that is waiting to start. */
    stopDeployment: bindOperation(stopDeploymentOperation()),
    /** Associates the list of tags in the input Tags parameter with the resource identified by the ResourceArn input parameter. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Disassociates a resource from a list of tags. The resource is identified by the ResourceArn input parameter. The tags are identified by the list of keys in the TagKeys input parameter. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Changes the name of an application. Success means AWS accepted the request. */
    updateApplication: bindOperation(updateApplicationOperation()),
    /** Changes information about a deployment group. */
    updateDeploymentGroup: bindOperation(updateDeploymentGroupOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationRevisionsPages: bindOperationPages(
      listApplicationRevisionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationsPages: bindOperationPages(
      listApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentConfigsPages: bindOperationPages(
      listDeploymentConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentGroupsPages: bindOperationPages(
      listDeploymentGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentInstancesPages: bindOperationPages(
      listDeploymentInstancesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentsPages: bindOperationPages(
      listDeploymentsOperationDefinition,
    ),
  };
});
