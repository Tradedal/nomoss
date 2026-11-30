import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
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

const codeDeployErrors = {
  InstanceLimitExceededException: {
    name: "InstanceLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceLimitExceededException,
  },
  InstanceNameRequiredException: {
    name: "InstanceNameRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceNameRequiredException,
  },
  InstanceNotRegisteredException: {
    name: "InstanceNotRegisteredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceNotRegisteredException,
  },
  InvalidInstanceNameException: {
    name: "InvalidInstanceNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInstanceNameException,
  },
  InvalidTagException: {
    name: "InvalidTagException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTagException,
  },
  TagLimitExceededException: {
    name: "TagLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagLimitExceededException,
  },
  TagRequiredException: {
    name: "TagRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagRequiredException,
  },
  ApplicationDoesNotExistException: {
    name: "ApplicationDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ApplicationDoesNotExistException,
  },
  ApplicationNameRequiredException: {
    name: "ApplicationNameRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ApplicationNameRequiredException,
  },
  BatchLimitExceededException: {
    name: "BatchLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BatchLimitExceededException,
  },
  InvalidApplicationNameException: {
    name: "InvalidApplicationNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidApplicationNameException,
  },
  InvalidRevisionException: {
    name: "InvalidRevisionException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRevisionException,
  },
  RevisionRequiredException: {
    name: "RevisionRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RevisionRequiredException,
  },
  DeploymentConfigDoesNotExistException: {
    name: "DeploymentConfigDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentConfigDoesNotExistException,
  },
  DeploymentGroupNameRequiredException: {
    name: "DeploymentGroupNameRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentGroupNameRequiredException,
  },
  InvalidDeploymentGroupNameException: {
    name: "InvalidDeploymentGroupNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentGroupNameException,
  },
  DeploymentDoesNotExistException: {
    name: "DeploymentDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentDoesNotExistException,
  },
  DeploymentIdRequiredException: {
    name: "DeploymentIdRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentIdRequiredException,
  },
  InstanceIdRequiredException: {
    name: "InstanceIdRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceIdRequiredException,
  },
  InvalidComputePlatformException: {
    name: "InvalidComputePlatformException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidComputePlatformException,
  },
  InvalidDeploymentIdException: {
    name: "InvalidDeploymentIdException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentIdException,
  },
  DeploymentNotStartedException: {
    name: "DeploymentNotStartedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentNotStartedException,
  },
  DeploymentTargetDoesNotExistException: {
    name: "DeploymentTargetDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentTargetDoesNotExistException,
  },
  DeploymentTargetIdRequiredException: {
    name: "DeploymentTargetIdRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentTargetIdRequiredException,
  },
  DeploymentTargetListSizeExceededException: {
    name: "DeploymentTargetListSizeExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentTargetListSizeExceededException,
  },
  InstanceDoesNotExistException: {
    name: "InstanceDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceDoesNotExistException,
  },
  InvalidDeploymentTargetIdException: {
    name: "InvalidDeploymentTargetIdException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentTargetIdException,
  },
  DeploymentAlreadyCompletedException: {
    name: "DeploymentAlreadyCompletedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentAlreadyCompletedException,
  },
  DeploymentIsNotInReadyStateException: {
    name: "DeploymentIsNotInReadyStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentIsNotInReadyStateException,
  },
  InvalidDeploymentStatusException: {
    name: "InvalidDeploymentStatusException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentStatusException,
  },
  InvalidDeploymentWaitTypeException: {
    name: "InvalidDeploymentWaitTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentWaitTypeException,
  },
  UnsupportedActionForDeploymentTypeException: {
    name: "UnsupportedActionForDeploymentTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedActionForDeploymentTypeException,
  },
  ApplicationAlreadyExistsException: {
    name: "ApplicationAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ApplicationAlreadyExistsException,
  },
  ApplicationLimitExceededException: {
    name: "ApplicationLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ApplicationLimitExceededException,
  },
  InvalidTagsToAddException: {
    name: "InvalidTagsToAddException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTagsToAddException,
  },
  ThrottlingException: {
    name: "ThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ThrottlingException,
  },
  AlarmsLimitExceededException: {
    name: "AlarmsLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: AlarmsLimitExceededException,
  },
  DeploymentGroupDoesNotExistException: {
    name: "DeploymentGroupDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentGroupDoesNotExistException,
  },
  DeploymentLimitExceededException: {
    name: "DeploymentLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentLimitExceededException,
  },
  DescriptionTooLongException: {
    name: "DescriptionTooLongException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DescriptionTooLongException,
  },
  InvalidAlarmConfigException: {
    name: "InvalidAlarmConfigException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAlarmConfigException,
  },
  InvalidAutoRollbackConfigException: {
    name: "InvalidAutoRollbackConfigException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAutoRollbackConfigException,
  },
  InvalidAutoScalingGroupException: {
    name: "InvalidAutoScalingGroupException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAutoScalingGroupException,
  },
  InvalidAutoScalingGroupProcessToSuspendException: {
    name: "InvalidAutoScalingGroupProcessToSuspendException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidAutoScalingGroupProcessToSuspendException,
  },
  InvalidDeploymentConfigNameException: {
    name: "InvalidDeploymentConfigNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentConfigNameException,
  },
  InvalidECSServiceException: {
    name: "InvalidECSServiceException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidECSServiceException,
  },
  InvalidFileExistsBehaviorException: {
    name: "InvalidFileExistsBehaviorException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidFileExistsBehaviorException,
  },
  InvalidGitHubAccountTokenException: {
    name: "InvalidGitHubAccountTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidGitHubAccountTokenException,
  },
  InvalidIgnoreApplicationStopFailuresValueException: {
    name: "InvalidIgnoreApplicationStopFailuresValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIgnoreApplicationStopFailuresValueException,
  },
  InvalidInputException: {
    name: "InvalidInputException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInputException,
  },
  InvalidLoadBalancerInfoException: {
    name: "InvalidLoadBalancerInfoException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLoadBalancerInfoException,
  },
  InvalidRoleException: {
    name: "InvalidRoleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRoleException,
  },
  InvalidTargetInstancesException: {
    name: "InvalidTargetInstancesException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTargetInstancesException,
  },
  InvalidTrafficRoutingConfigurationException: {
    name: "InvalidTrafficRoutingConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTrafficRoutingConfigurationException,
  },
  InvalidUpdateOutdatedInstancesOnlyValueException: {
    name: "InvalidUpdateOutdatedInstancesOnlyValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidUpdateOutdatedInstancesOnlyValueException,
  },
  RevisionDoesNotExistException: {
    name: "RevisionDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RevisionDoesNotExistException,
  },
  DeploymentConfigAlreadyExistsException: {
    name: "DeploymentConfigAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentConfigAlreadyExistsException,
  },
  DeploymentConfigLimitExceededException: {
    name: "DeploymentConfigLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentConfigLimitExceededException,
  },
  DeploymentConfigNameRequiredException: {
    name: "DeploymentConfigNameRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentConfigNameRequiredException,
  },
  InvalidMinimumHealthyHostValueException: {
    name: "InvalidMinimumHealthyHostValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidMinimumHealthyHostValueException,
  },
  InvalidZonalDeploymentConfigurationException: {
    name: "InvalidZonalDeploymentConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidZonalDeploymentConfigurationException,
  },
  DeploymentGroupAlreadyExistsException: {
    name: "DeploymentGroupAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentGroupAlreadyExistsException,
  },
  DeploymentGroupLimitExceededException: {
    name: "DeploymentGroupLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentGroupLimitExceededException,
  },
  ECSServiceMappingLimitExceededException: {
    name: "ECSServiceMappingLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ECSServiceMappingLimitExceededException,
  },
  InvalidBlueGreenDeploymentConfigurationException: {
    name: "InvalidBlueGreenDeploymentConfigurationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidBlueGreenDeploymentConfigurationException,
  },
  InvalidDeploymentStyleException: {
    name: "InvalidDeploymentStyleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentStyleException,
  },
  InvalidEC2TagCombinationException: {
    name: "InvalidEC2TagCombinationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEC2TagCombinationException,
  },
  InvalidEC2TagException: {
    name: "InvalidEC2TagException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEC2TagException,
  },
  InvalidOnPremisesTagCombinationException: {
    name: "InvalidOnPremisesTagCombinationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOnPremisesTagCombinationException,
  },
  InvalidTargetGroupPairException: {
    name: "InvalidTargetGroupPairException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTargetGroupPairException,
  },
  InvalidTriggerConfigException: {
    name: "InvalidTriggerConfigException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTriggerConfigException,
  },
  LifecycleHookLimitExceededException: {
    name: "LifecycleHookLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LifecycleHookLimitExceededException,
  },
  RoleRequiredException: {
    name: "RoleRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RoleRequiredException,
  },
  TagSetListLimitExceededException: {
    name: "TagSetListLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TagSetListLimitExceededException,
  },
  TriggerTargetsLimitExceededException: {
    name: "TriggerTargetsLimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TriggerTargetsLimitExceededException,
  },
  DeploymentConfigInUseException: {
    name: "DeploymentConfigInUseException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: DeploymentConfigInUseException,
  },
  InvalidOperationException: {
    name: "InvalidOperationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidOperationException,
  },
  GitHubAccountTokenDoesNotExistException: {
    name: "GitHubAccountTokenDoesNotExistException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GitHubAccountTokenDoesNotExistException,
  },
  GitHubAccountTokenNameRequiredException: {
    name: "GitHubAccountTokenNameRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: GitHubAccountTokenNameRequiredException,
  },
  InvalidGitHubAccountTokenNameException: {
    name: "InvalidGitHubAccountTokenNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidGitHubAccountTokenNameException,
  },
  OperationNotSupportedException: {
    name: "OperationNotSupportedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: OperationNotSupportedException,
  },
  ResourceValidationException: {
    name: "ResourceValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceValidationException,
  },
  BucketNameFilterRequiredException: {
    name: "BucketNameFilterRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BucketNameFilterRequiredException,
  },
  InvalidBucketNameFilterException: {
    name: "InvalidBucketNameFilterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidBucketNameFilterException,
  },
  InvalidDeployedStateFilterException: {
    name: "InvalidDeployedStateFilterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeployedStateFilterException,
  },
  InvalidKeyPrefixFilterException: {
    name: "InvalidKeyPrefixFilterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidKeyPrefixFilterException,
  },
  InvalidNextTokenException: {
    name: "InvalidNextTokenException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidNextTokenException,
  },
  InvalidSortByException: {
    name: "InvalidSortByException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSortByException,
  },
  InvalidSortOrderException: {
    name: "InvalidSortOrderException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidSortOrderException,
  },
  InvalidDeploymentInstanceTypeException: {
    name: "InvalidDeploymentInstanceTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDeploymentInstanceTypeException,
  },
  InvalidInstanceStatusException: {
    name: "InvalidInstanceStatusException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInstanceStatusException,
  },
  InvalidInstanceTypeException: {
    name: "InvalidInstanceTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidInstanceTypeException,
  },
  InvalidTargetFilterNameException: {
    name: "InvalidTargetFilterNameException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTargetFilterNameException,
  },
  InvalidExternalIdException: {
    name: "InvalidExternalIdException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExternalIdException,
  },
  InvalidTimeRangeException: {
    name: "InvalidTimeRangeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTimeRangeException,
  },
  InvalidRegistrationStatusException: {
    name: "InvalidRegistrationStatusException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidRegistrationStatusException,
  },
  InvalidTagFilterException: {
    name: "InvalidTagFilterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTagFilterException,
  },
  ArnNotSupportedException: {
    name: "ArnNotSupportedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ArnNotSupportedException,
  },
  InvalidArnException: {
    name: "InvalidArnException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArnException,
  },
  ResourceArnRequiredException: {
    name: "ResourceArnRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ResourceArnRequiredException,
  },
  InvalidLifecycleEventHookExecutionIdException: {
    name: "InvalidLifecycleEventHookExecutionIdException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLifecycleEventHookExecutionIdException,
  },
  InvalidLifecycleEventHookExecutionStatusException: {
    name: "InvalidLifecycleEventHookExecutionStatusException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLifecycleEventHookExecutionStatusException,
  },
  LifecycleEventAlreadyCompletedException: {
    name: "LifecycleEventAlreadyCompletedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LifecycleEventAlreadyCompletedException,
  },
  IamArnRequiredException: {
    name: "IamArnRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IamArnRequiredException,
  },
  IamSessionArnAlreadyRegisteredException: {
    name: "IamSessionArnAlreadyRegisteredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IamSessionArnAlreadyRegisteredException,
  },
  IamUserArnAlreadyRegisteredException: {
    name: "IamUserArnAlreadyRegisteredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IamUserArnAlreadyRegisteredException,
  },
  IamUserArnRequiredException: {
    name: "IamUserArnRequiredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: IamUserArnRequiredException,
  },
  InstanceNameAlreadyRegisteredException: {
    name: "InstanceNameAlreadyRegisteredException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InstanceNameAlreadyRegisteredException,
  },
  InvalidIamSessionArnException: {
    name: "InvalidIamSessionArnException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIamSessionArnException,
  },
  InvalidIamUserArnException: {
    name: "InvalidIamUserArnException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidIamUserArnException,
  },
  MultipleIamArnsProvidedException: {
    name: "MultipleIamArnsProvidedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MultipleIamArnsProvidedException,
  },
};

const addTagsToOnPremisesInstancesOperation = {
  name: "AddTagsToOnPremisesInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.AddTagsToOnPremisesInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: AddTagsToOnPremisesInstancesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: AddTagsToOnPremisesInstancesInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.InstanceLimitExceededException,
    codeDeployErrors.InstanceNameRequiredException,
    codeDeployErrors.InstanceNotRegisteredException,
    codeDeployErrors.InvalidInstanceNameException,
    codeDeployErrors.InvalidTagException,
    codeDeployErrors.TagLimitExceededException,
    codeDeployErrors.TagRequiredException,
  ],
} as const;

const batchGetApplicationRevisionsOperation = {
  name: "BatchGetApplicationRevisions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetApplicationRevisions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetApplicationRevisionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetApplicationRevisionsInput,
  output: BatchGetApplicationRevisionsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.BatchLimitExceededException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidRevisionException,
    codeDeployErrors.RevisionRequiredException,
  ],
} as const;

const batchGetApplicationsOperation = {
  name: "BatchGetApplications",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetApplications",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetApplicationsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetApplicationsInput,
  output: BatchGetApplicationsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.BatchLimitExceededException,
    codeDeployErrors.InvalidApplicationNameException,
  ],
} as const;

const batchGetDeploymentGroupsOperation = {
  name: "BatchGetDeploymentGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetDeploymentGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetDeploymentGroupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetDeploymentGroupsInput,
  output: BatchGetDeploymentGroupsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.BatchLimitExceededException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
  ],
} as const;

const batchGetDeploymentInstancesOperation = {
  name: "BatchGetDeploymentInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetDeploymentInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetDeploymentInstancesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetDeploymentInstancesInput,
  output: BatchGetDeploymentInstancesOutput,
  errors: [
    codeDeployErrors.BatchLimitExceededException,
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.InstanceIdRequiredException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidInstanceNameException,
  ],
} as const;

const batchGetDeploymentTargetsOperation = {
  name: "BatchGetDeploymentTargets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetDeploymentTargets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetDeploymentTargetsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetDeploymentTargetsInput,
  output: BatchGetDeploymentTargetsOutput,
  errors: [
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.DeploymentNotStartedException,
    codeDeployErrors.DeploymentTargetDoesNotExistException,
    codeDeployErrors.DeploymentTargetIdRequiredException,
    codeDeployErrors.DeploymentTargetListSizeExceededException,
    codeDeployErrors.InstanceDoesNotExistException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidDeploymentTargetIdException,
  ],
} as const;

const batchGetDeploymentsOperation = {
  name: "BatchGetDeployments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetDeployments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetDeploymentsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetDeploymentsInput,
  output: BatchGetDeploymentsOutput,
  errors: [
    codeDeployErrors.BatchLimitExceededException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.InvalidDeploymentIdException,
  ],
} as const;

const batchGetOnPremisesInstancesOperation = {
  name: "BatchGetOnPremisesInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.BatchGetOnPremisesInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetOnPremisesInstancesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetOnPremisesInstancesInput,
  output: BatchGetOnPremisesInstancesOutput,
  errors: [
    codeDeployErrors.BatchLimitExceededException,
    codeDeployErrors.InstanceNameRequiredException,
    codeDeployErrors.InvalidInstanceNameException,
  ],
} as const;

const continueDeploymentOperation = {
  name: "ContinueDeployment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ContinueDeployment",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ContinueDeploymentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ContinueDeploymentInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.DeploymentAlreadyCompletedException,
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.DeploymentIsNotInReadyStateException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidDeploymentStatusException,
    codeDeployErrors.InvalidDeploymentWaitTypeException,
    codeDeployErrors.UnsupportedActionForDeploymentTypeException,
  ],
} as const;

const createApplicationOperation = {
  name: "CreateApplication",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.CreateApplication",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateApplicationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateApplicationInput,
  output: CreateApplicationOutput,
  errors: [
    codeDeployErrors.ApplicationAlreadyExistsException,
    codeDeployErrors.ApplicationLimitExceededException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidTagsToAddException,
    codeDeployErrors.ThrottlingException,
  ],
} as const;

const createDeploymentOperation = {
  name: "CreateDeployment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.CreateDeployment",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDeploymentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDeploymentInput,
  output: CreateDeploymentOutput,
  errors: [
    codeDeployErrors.AlarmsLimitExceededException,
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.DeploymentLimitExceededException,
    codeDeployErrors.DescriptionTooLongException,
    codeDeployErrors.InvalidAlarmConfigException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidAutoRollbackConfigException,
    codeDeployErrors.InvalidAutoScalingGroupException,
    codeDeployErrors.InvalidAutoScalingGroupProcessToSuspendException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidDeploymentConfigNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
    codeDeployErrors.InvalidECSServiceException,
    codeDeployErrors.InvalidFileExistsBehaviorException,
    codeDeployErrors.InvalidGitHubAccountTokenException,
    codeDeployErrors.InvalidIgnoreApplicationStopFailuresValueException,
    codeDeployErrors.InvalidInputException,
    codeDeployErrors.InvalidLoadBalancerInfoException,
    codeDeployErrors.InvalidRevisionException,
    codeDeployErrors.InvalidRoleException,
    codeDeployErrors.InvalidTargetInstancesException,
    codeDeployErrors.InvalidTrafficRoutingConfigurationException,
    codeDeployErrors.InvalidUpdateOutdatedInstancesOnlyValueException,
    codeDeployErrors.RevisionDoesNotExistException,
    codeDeployErrors.RevisionRequiredException,
    codeDeployErrors.ThrottlingException,
  ],
} as const;

const createDeploymentConfigOperation = {
  name: "CreateDeploymentConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.CreateDeploymentConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDeploymentConfigInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDeploymentConfigInput,
  output: CreateDeploymentConfigOutput,
  errors: [
    codeDeployErrors.DeploymentConfigAlreadyExistsException,
    codeDeployErrors.DeploymentConfigLimitExceededException,
    codeDeployErrors.DeploymentConfigNameRequiredException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidDeploymentConfigNameException,
    codeDeployErrors.InvalidMinimumHealthyHostValueException,
    codeDeployErrors.InvalidTrafficRoutingConfigurationException,
    codeDeployErrors.InvalidZonalDeploymentConfigurationException,
  ],
} as const;

const createDeploymentGroupOperation = {
  name: "CreateDeploymentGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.CreateDeploymentGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateDeploymentGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateDeploymentGroupInput,
  output: CreateDeploymentGroupOutput,
  errors: [
    codeDeployErrors.AlarmsLimitExceededException,
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupAlreadyExistsException,
    codeDeployErrors.DeploymentGroupLimitExceededException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.ECSServiceMappingLimitExceededException,
    codeDeployErrors.InvalidAlarmConfigException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidAutoRollbackConfigException,
    codeDeployErrors.InvalidAutoScalingGroupException,
    codeDeployErrors.InvalidAutoScalingGroupProcessToSuspendException,
    codeDeployErrors.InvalidBlueGreenDeploymentConfigurationException,
    codeDeployErrors.InvalidDeploymentConfigNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
    codeDeployErrors.InvalidDeploymentStyleException,
    codeDeployErrors.InvalidEC2TagCombinationException,
    codeDeployErrors.InvalidEC2TagException,
    codeDeployErrors.InvalidECSServiceException,
    codeDeployErrors.InvalidInputException,
    codeDeployErrors.InvalidLoadBalancerInfoException,
    codeDeployErrors.InvalidOnPremisesTagCombinationException,
    codeDeployErrors.InvalidRoleException,
    codeDeployErrors.InvalidTagException,
    codeDeployErrors.InvalidTagsToAddException,
    codeDeployErrors.InvalidTargetGroupPairException,
    codeDeployErrors.InvalidTrafficRoutingConfigurationException,
    codeDeployErrors.InvalidTriggerConfigException,
    codeDeployErrors.LifecycleHookLimitExceededException,
    codeDeployErrors.RoleRequiredException,
    codeDeployErrors.TagSetListLimitExceededException,
    codeDeployErrors.ThrottlingException,
    codeDeployErrors.TriggerTargetsLimitExceededException,
  ],
} as const;

const deleteApplicationOperation = {
  name: "DeleteApplication",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.DeleteApplication",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteApplicationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteApplicationInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidRoleException,
  ],
} as const;

const deleteDeploymentConfigOperation = {
  name: "DeleteDeploymentConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.DeleteDeploymentConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeploymentConfigInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeploymentConfigInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.DeploymentConfigInUseException,
    codeDeployErrors.DeploymentConfigNameRequiredException,
    codeDeployErrors.InvalidDeploymentConfigNameException,
    codeDeployErrors.InvalidOperationException,
  ],
} as const;

const deleteDeploymentGroupOperation = {
  name: "DeleteDeploymentGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.DeleteDeploymentGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteDeploymentGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteDeploymentGroupInput,
  output: DeleteDeploymentGroupOutput,
  errors: [
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
    codeDeployErrors.InvalidRoleException,
  ],
} as const;

const deleteGitHubAccountTokenOperation = {
  name: "DeleteGitHubAccountToken",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.DeleteGitHubAccountToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteGitHubAccountTokenInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteGitHubAccountTokenInput,
  output: DeleteGitHubAccountTokenOutput,
  errors: [
    codeDeployErrors.GitHubAccountTokenDoesNotExistException,
    codeDeployErrors.GitHubAccountTokenNameRequiredException,
    codeDeployErrors.InvalidGitHubAccountTokenNameException,
    codeDeployErrors.OperationNotSupportedException,
    codeDeployErrors.ResourceValidationException,
  ],
} as const;

const deleteResourcesByExternalIdOperation = {
  name: "DeleteResourcesByExternalId",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.DeleteResourcesByExternalId",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteResourcesByExternalIdInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteResourcesByExternalIdInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [],
} as const;

const deregisterOnPremisesInstanceOperation = {
  name: "DeregisterOnPremisesInstance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.DeregisterOnPremisesInstance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterOnPremisesInstanceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterOnPremisesInstanceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.InstanceNameRequiredException,
    codeDeployErrors.InvalidInstanceNameException,
  ],
} as const;

const getApplicationOperation = {
  name: "GetApplication",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetApplication",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetApplicationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetApplicationInput,
  output: GetApplicationOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
  ],
} as const;

const getApplicationRevisionOperation = {
  name: "GetApplicationRevision",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetApplicationRevision",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetApplicationRevisionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetApplicationRevisionInput,
  output: GetApplicationRevisionOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidRevisionException,
    codeDeployErrors.RevisionDoesNotExistException,
    codeDeployErrors.RevisionRequiredException,
  ],
} as const;

const getDeploymentOperation = {
  name: "GetDeployment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetDeployment",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeploymentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeploymentInput,
  output: GetDeploymentOutput,
  errors: [
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.InvalidDeploymentIdException,
  ],
} as const;

const getDeploymentConfigOperation = {
  name: "GetDeploymentConfig",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetDeploymentConfig",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeploymentConfigInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeploymentConfigInput,
  output: GetDeploymentConfigOutput,
  errors: [
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentConfigNameRequiredException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidDeploymentConfigNameException,
  ],
} as const;

const getDeploymentGroupOperation = {
  name: "GetDeploymentGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetDeploymentGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeploymentGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeploymentGroupInput,
  output: GetDeploymentGroupOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
  ],
} as const;

const getDeploymentInstanceOperation = {
  name: "GetDeploymentInstance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetDeploymentInstance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeploymentInstanceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeploymentInstanceInput,
  output: GetDeploymentInstanceOutput,
  errors: [
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.InstanceDoesNotExistException,
    codeDeployErrors.InstanceIdRequiredException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidInstanceNameException,
  ],
} as const;

const getDeploymentTargetOperation = {
  name: "GetDeploymentTarget",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetDeploymentTarget",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDeploymentTargetInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDeploymentTargetInput,
  output: GetDeploymentTargetOutput,
  errors: [
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.DeploymentNotStartedException,
    codeDeployErrors.DeploymentTargetDoesNotExistException,
    codeDeployErrors.DeploymentTargetIdRequiredException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidDeploymentTargetIdException,
    codeDeployErrors.InvalidInstanceNameException,
  ],
} as const;

const getOnPremisesInstanceOperation = {
  name: "GetOnPremisesInstance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.GetOnPremisesInstance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetOnPremisesInstanceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetOnPremisesInstanceInput,
  output: GetOnPremisesInstanceOutput,
  errors: [
    codeDeployErrors.InstanceNameRequiredException,
    codeDeployErrors.InstanceNotRegisteredException,
    codeDeployErrors.InvalidInstanceNameException,
  ],
} as const;

const listApplicationRevisionsOperation = {
  name: "ListApplicationRevisions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListApplicationRevisions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "revisions",
  },
  requestFields: {
    payload: ListApplicationRevisionsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListApplicationRevisionsInput,
  output: ListApplicationRevisionsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.BucketNameFilterRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidBucketNameFilterException,
    codeDeployErrors.InvalidDeployedStateFilterException,
    codeDeployErrors.InvalidKeyPrefixFilterException,
    codeDeployErrors.InvalidNextTokenException,
    codeDeployErrors.InvalidSortByException,
    codeDeployErrors.InvalidSortOrderException,
  ],
} as const;

const listApplicationsOperation = {
  name: "ListApplications",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListApplications",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "applications",
  },
  requestFields: {
    payload: ListApplicationsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListApplicationsInput,
  output: ListApplicationsOutput,
  errors: [codeDeployErrors.InvalidNextTokenException],
} as const;

const listDeploymentConfigsOperation = {
  name: "ListDeploymentConfigs",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListDeploymentConfigs",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "deploymentConfigsList",
  },
  requestFields: {
    payload: ListDeploymentConfigsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDeploymentConfigsInput,
  output: ListDeploymentConfigsOutput,
  errors: [codeDeployErrors.InvalidNextTokenException],
} as const;

const listDeploymentGroupsOperation = {
  name: "ListDeploymentGroups",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListDeploymentGroups",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "deploymentGroups",
  },
  requestFields: {
    payload: ListDeploymentGroupsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDeploymentGroupsInput,
  output: ListDeploymentGroupsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidNextTokenException,
  ],
} as const;

const listDeploymentInstancesOperation = {
  name: "ListDeploymentInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListDeploymentInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "instancesList",
  },
  requestFields: {
    payload: ListDeploymentInstancesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDeploymentInstancesInput,
  output: ListDeploymentInstancesOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.DeploymentNotStartedException,
    codeDeployErrors.InvalidComputePlatformException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidDeploymentInstanceTypeException,
    codeDeployErrors.InvalidInstanceStatusException,
    codeDeployErrors.InvalidInstanceTypeException,
    codeDeployErrors.InvalidNextTokenException,
    codeDeployErrors.InvalidTargetFilterNameException,
  ],
} as const;

const listDeploymentTargetsOperation = {
  name: "ListDeploymentTargets",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListDeploymentTargets",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListDeploymentTargetsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDeploymentTargetsInput,
  output: ListDeploymentTargetsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.DeploymentNotStartedException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidDeploymentInstanceTypeException,
    codeDeployErrors.InvalidInstanceStatusException,
    codeDeployErrors.InvalidInstanceTypeException,
    codeDeployErrors.InvalidNextTokenException,
    codeDeployErrors.InvalidTargetFilterNameException,
  ],
} as const;

const listDeploymentsOperation = {
  name: "ListDeployments",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListDeployments",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "deployments",
  },
  requestFields: {
    payload: ListDeploymentsInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListDeploymentsInput,
  output: ListDeploymentsOutput,
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
    codeDeployErrors.InvalidDeploymentStatusException,
    codeDeployErrors.InvalidExternalIdException,
    codeDeployErrors.InvalidInputException,
    codeDeployErrors.InvalidNextTokenException,
    codeDeployErrors.InvalidTimeRangeException,
  ],
} as const;

const listGitHubAccountTokenNamesOperation = {
  name: "ListGitHubAccountTokenNames",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListGitHubAccountTokenNames",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListGitHubAccountTokenNamesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListGitHubAccountTokenNamesInput,
  output: ListGitHubAccountTokenNamesOutput,
  errors: [
    codeDeployErrors.InvalidNextTokenException,
    codeDeployErrors.OperationNotSupportedException,
    codeDeployErrors.ResourceValidationException,
  ],
} as const;

const listOnPremisesInstancesOperation = {
  name: "ListOnPremisesInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListOnPremisesInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListOnPremisesInstancesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListOnPremisesInstancesInput,
  output: ListOnPremisesInstancesOutput,
  errors: [
    codeDeployErrors.InvalidNextTokenException,
    codeDeployErrors.InvalidRegistrationStatusException,
    codeDeployErrors.InvalidTagFilterException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceInput,
  output: ListTagsForResourceOutput,
  errors: [
    codeDeployErrors.ArnNotSupportedException,
    codeDeployErrors.InvalidArnException,
    codeDeployErrors.ResourceArnRequiredException,
  ],
} as const;

const putLifecycleEventHookExecutionStatusOperation = {
  name: "PutLifecycleEventHookExecutionStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutLifecycleEventHookExecutionStatusInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutLifecycleEventHookExecutionStatusInput,
  output: PutLifecycleEventHookExecutionStatusOutput,
  errors: [
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.InvalidLifecycleEventHookExecutionIdException,
    codeDeployErrors.InvalidLifecycleEventHookExecutionStatusException,
    codeDeployErrors.LifecycleEventAlreadyCompletedException,
    codeDeployErrors.UnsupportedActionForDeploymentTypeException,
  ],
} as const;

const registerApplicationRevisionOperation = {
  name: "RegisterApplicationRevision",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.RegisterApplicationRevision",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterApplicationRevisionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterApplicationRevisionInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DescriptionTooLongException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidRevisionException,
    codeDeployErrors.RevisionRequiredException,
  ],
} as const;

const registerOnPremisesInstanceOperation = {
  name: "RegisterOnPremisesInstance",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.RegisterOnPremisesInstance",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterOnPremisesInstanceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterOnPremisesInstanceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.IamArnRequiredException,
    codeDeployErrors.IamSessionArnAlreadyRegisteredException,
    codeDeployErrors.IamUserArnAlreadyRegisteredException,
    codeDeployErrors.IamUserArnRequiredException,
    codeDeployErrors.InstanceNameAlreadyRegisteredException,
    codeDeployErrors.InstanceNameRequiredException,
    codeDeployErrors.InvalidIamSessionArnException,
    codeDeployErrors.InvalidIamUserArnException,
    codeDeployErrors.InvalidInstanceNameException,
    codeDeployErrors.MultipleIamArnsProvidedException,
  ],
} as const;

const removeTagsFromOnPremisesInstancesOperation = {
  name: "RemoveTagsFromOnPremisesInstances",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RemoveTagsFromOnPremisesInstancesInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RemoveTagsFromOnPremisesInstancesInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.InstanceLimitExceededException,
    codeDeployErrors.InstanceNameRequiredException,
    codeDeployErrors.InstanceNotRegisteredException,
    codeDeployErrors.InvalidInstanceNameException,
    codeDeployErrors.InvalidTagException,
    codeDeployErrors.TagLimitExceededException,
    codeDeployErrors.TagRequiredException,
  ],
} as const;

const skipWaitTimeForInstanceTerminationOperation = {
  name: "SkipWaitTimeForInstanceTermination",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.SkipWaitTimeForInstanceTermination",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SkipWaitTimeForInstanceTerminationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SkipWaitTimeForInstanceTerminationInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.DeploymentAlreadyCompletedException,
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.DeploymentNotStartedException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.UnsupportedActionForDeploymentTypeException,
  ],
} as const;

const stopDeploymentOperation = {
  name: "StopDeployment",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.StopDeployment",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopDeploymentInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopDeploymentInput,
  output: StopDeploymentOutput,
  errors: [
    codeDeployErrors.DeploymentAlreadyCompletedException,
    codeDeployErrors.DeploymentDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentIdRequiredException,
    codeDeployErrors.InvalidDeploymentIdException,
    codeDeployErrors.UnsupportedActionForDeploymentTypeException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ArnNotSupportedException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.InvalidArnException,
    codeDeployErrors.InvalidTagsToAddException,
    codeDeployErrors.ResourceArnRequiredException,
    codeDeployErrors.TagRequiredException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ArnNotSupportedException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.InvalidArnException,
    codeDeployErrors.InvalidTagsToAddException,
    codeDeployErrors.ResourceArnRequiredException,
    codeDeployErrors.TagRequiredException,
  ],
} as const;

const updateApplicationOperation = {
  name: "UpdateApplication",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.UpdateApplication",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateApplicationInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateApplicationInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    codeDeployErrors.ApplicationAlreadyExistsException,
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.InvalidApplicationNameException,
  ],
} as const;

const updateDeploymentGroupOperation = {
  name: "UpdateDeploymentGroup",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "CodeDeploy_20141006.UpdateDeploymentGroup",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateDeploymentGroupInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateDeploymentGroupInput,
  output: UpdateDeploymentGroupOutput,
  errors: [
    codeDeployErrors.AlarmsLimitExceededException,
    codeDeployErrors.ApplicationDoesNotExistException,
    codeDeployErrors.ApplicationNameRequiredException,
    codeDeployErrors.DeploymentConfigDoesNotExistException,
    codeDeployErrors.DeploymentGroupAlreadyExistsException,
    codeDeployErrors.DeploymentGroupDoesNotExistException,
    codeDeployErrors.DeploymentGroupNameRequiredException,
    codeDeployErrors.ECSServiceMappingLimitExceededException,
    codeDeployErrors.InvalidAlarmConfigException,
    codeDeployErrors.InvalidApplicationNameException,
    codeDeployErrors.InvalidAutoRollbackConfigException,
    codeDeployErrors.InvalidAutoScalingGroupException,
    codeDeployErrors.InvalidAutoScalingGroupProcessToSuspendException,
    codeDeployErrors.InvalidBlueGreenDeploymentConfigurationException,
    codeDeployErrors.InvalidDeploymentConfigNameException,
    codeDeployErrors.InvalidDeploymentGroupNameException,
    codeDeployErrors.InvalidDeploymentStyleException,
    codeDeployErrors.InvalidEC2TagCombinationException,
    codeDeployErrors.InvalidEC2TagException,
    codeDeployErrors.InvalidECSServiceException,
    codeDeployErrors.InvalidInputException,
    codeDeployErrors.InvalidLoadBalancerInfoException,
    codeDeployErrors.InvalidOnPremisesTagCombinationException,
    codeDeployErrors.InvalidRoleException,
    codeDeployErrors.InvalidTagException,
    codeDeployErrors.InvalidTargetGroupPairException,
    codeDeployErrors.InvalidTrafficRoutingConfigurationException,
    codeDeployErrors.InvalidTriggerConfigException,
    codeDeployErrors.LifecycleHookLimitExceededException,
    codeDeployErrors.TagSetListLimitExceededException,
    codeDeployErrors.ThrottlingException,
    codeDeployErrors.TriggerTargetsLimitExceededException,
  ],
} as const;

/** The makeCodeDeployClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeDeployClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(codeDeployService);
  const bindOperationPages = aws.bindOperationPages(codeDeployService);
  return {
    /** Adds tags to on-premises instances. Success means AWS accepted the request. */
    addTagsToOnPremisesInstances: bindOperation(
      addTagsToOnPremisesInstancesOperation,
    ),
    /** Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25. */
    batchGetApplicationRevisions: bindOperation(
      batchGetApplicationRevisionsOperation,
    ),
    /** Gets information about one or more applications. The maximum number of applications that can be returned is 100. */
    batchGetApplications: bindOperation(batchGetApplicationsOperation),
    /** Gets information about one or more deployment groups. */
    batchGetDeploymentGroups: bindOperation(batchGetDeploymentGroupsOperation),
    /** This method works, but is deprecated. Use BatchGetDeploymentTargets instead. */
    batchGetDeploymentInstances: bindOperation(
      batchGetDeploymentInstancesOperation,
    ),
    /** Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated BatchGetDeploymentInstances. The maximum number of targets that can be returned is 25. */
    batchGetDeploymentTargets: bindOperation(
      batchGetDeploymentTargetsOperation,
    ),
    /** Gets information about one or more deployments. The maximum number of deployments that can be returned is 25. */
    batchGetDeployments: bindOperation(batchGetDeploymentsOperation),
    /** Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25. */
    batchGetOnPremisesInstances: bindOperation(
      batchGetOnPremisesInstancesOperation,
    ),
    /** For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) Success means AWS accepted the request. */
    continueDeployment: bindOperation(continueDeploymentOperation),
    /** Creates an application. */
    createApplication: bindOperation(createApplicationOperation),
    /** Deploys an application revision through the specified deployment group. */
    createDeployment: bindOperation(createDeploymentOperation),
    /** Creates a deployment configuration. */
    createDeploymentConfig: bindOperation(createDeploymentConfigOperation),
    /** Creates a deployment group to which application revisions are deployed. */
    createDeploymentGroup: bindOperation(createDeploymentGroupOperation),
    /** Deletes an application. Success means AWS accepted the request. */
    deleteApplication: bindOperation(deleteApplicationOperation),
    /** Deletes a deployment configuration. Success means AWS accepted the request. */
    deleteDeploymentConfig: bindOperation(deleteDeploymentConfigOperation),
    /** Deletes a deployment group. */
    deleteDeploymentGroup: bindOperation(deleteDeploymentGroupOperation),
    /** Deletes a GitHub account connection. */
    deleteGitHubAccountToken: bindOperation(deleteGitHubAccountTokenOperation),
    /** Deletes resources linked to an external ID. This action only applies if you have configured blue/green deployments through CloudFormation. Success means AWS accepted the request. */
    deleteResourcesByExternalId: bindOperation(
      deleteResourcesByExternalIdOperation,
    ),
    /** Deregisters an on-premises instance. Success means AWS accepted the request. */
    deregisterOnPremisesInstance: bindOperation(
      deregisterOnPremisesInstanceOperation,
    ),
    /** Gets information about an application. */
    getApplication: bindOperation(getApplicationOperation),
    /** Gets information about an application revision. */
    getApplicationRevision: bindOperation(getApplicationRevisionOperation),
    /** Gets information about a deployment. */
    getDeployment: bindOperation(getDeploymentOperation),
    /** Gets information about a deployment configuration. */
    getDeploymentConfig: bindOperation(getDeploymentConfigOperation),
    /** Gets information about a deployment group. */
    getDeploymentGroup: bindOperation(getDeploymentGroupOperation),
    /** Gets information about an instance as part of a deployment. */
    getDeploymentInstance: bindOperation(getDeploymentInstanceOperation),
    /** Returns information about a deployment target. */
    getDeploymentTarget: bindOperation(getDeploymentTargetOperation),
    /** Gets information about an on-premises instance. */
    getOnPremisesInstance: bindOperation(getOnPremisesInstanceOperation),
    /** Lists information about revisions for an application. This call returns one page. Use listApplicationRevisionsPages to read subsequent pages. */
    listApplicationRevisions: bindOperation(listApplicationRevisionsOperation),
    /** Lists the applications registered with the user or Amazon Web Services account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
    listApplications: bindOperation(listApplicationsOperation),
    /** Lists the deployment configurations with the user or Amazon Web Services account. This call returns one page. Use listDeploymentConfigsPages to read subsequent pages. */
    listDeploymentConfigs: bindOperation(listDeploymentConfigsOperation),
    /** Lists the deployment groups for an application registered with the Amazon Web Services user or Amazon Web Services account. This call returns one page. Use listDeploymentGroupsPages to read subsequent pages. */
    listDeploymentGroups: bindOperation(listDeploymentGroupsOperation),
    /** The newer BatchGetDeploymentTargets should be used instead because it works with all compute types. ListDeploymentInstances throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. This call returns one page. Use listDeploymentInstancesPages to read subsequent pages. */
    listDeploymentInstances: bindOperation(listDeploymentInstancesOperation),
    /** Returns an array of target IDs that are associated a deployment. */
    listDeploymentTargets: bindOperation(listDeploymentTargetsOperation),
    /** Lists the deployments in a deployment group for an application registered with the user or Amazon Web Services account. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
    listDeployments: bindOperation(listDeploymentsOperation),
    /** Lists the names of stored connections to GitHub accounts. */
    listGitHubAccountTokenNames: bindOperation(
      listGitHubAccountTokenNamesOperation,
    ),
    /** Gets a list of names for one or more on-premises instances. */
    listOnPremisesInstances: bindOperation(listOnPremisesInstancesOperation),
    /** Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are BeforeAllowTraffic and AfterAllowTraffic. For Amazon ECS deployments, the available lifecycle hooks are BeforeInstall, AfterInstall, AfterAllowTestTraffic, BeforeAllowTraffic, and AfterAllowTraffic. Lambda validation functions return Succeeded or Failed. For more information, see AppSpec 'hooks' Section for an Lambda Deployment and AppSpec 'hooks' Section for an Amazon ECS Deployment. */
    putLifecycleEventHookExecutionStatus: bindOperation(
      putLifecycleEventHookExecutionStatusOperation,
    ),
    /** Registers with CodeDeploy a revision for the specified application. Success means AWS accepted the request. */
    registerApplicationRevision: bindOperation(
      registerApplicationRevisionOperation,
    ),
    /** Registers an on-premises instance. Success means AWS accepted the request. */
    registerOnPremisesInstance: bindOperation(
      registerOnPremisesInstanceOperation,
    ),
    /** Removes one or more tags from one or more on-premises instances. Success means AWS accepted the request. */
    removeTagsFromOnPremisesInstances: bindOperation(
      removeTagsFromOnPremisesInstancesOperation,
    ),
    /** In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete. Success means AWS accepted the request. */
    skipWaitTimeForInstanceTermination: bindOperation(
      skipWaitTimeForInstanceTerminationOperation,
    ),
    /** Attempts to stop an ongoing deployment. */
    stopDeployment: bindOperation(stopDeploymentOperation),
    /** Associates the list of tags in the input Tags parameter with the resource identified by the ResourceArn input parameter. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Disassociates a resource from a list of tags. The resource is identified by the ResourceArn input parameter. The tags are identified by the list of keys in the TagKeys input parameter. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Changes the name of an application. Success means AWS accepted the request. */
    updateApplication: bindOperation(updateApplicationOperation),
    /** Changes information about a deployment group. */
    updateDeploymentGroup: bindOperation(updateDeploymentGroupOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationRevisionsPages: bindOperationPages(
      listApplicationRevisionsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApplicationsPages: bindOperationPages(listApplicationsOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentConfigsPages: bindOperationPages(
      listDeploymentConfigsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentGroupsPages: bindOperationPages(
      listDeploymentGroupsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentInstancesPages: bindOperationPages(
      listDeploymentInstancesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDeploymentsPages: bindOperationPages(listDeploymentsOperation),
  };
});
