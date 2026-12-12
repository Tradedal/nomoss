import { awsHttpApiClient as AwsClient } from "@nomoss/aws-sdk-core";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import * as FxEffect from "effect/Effect";
import * as HttpApiSchema from "effect/http-api/HttpApiSchema";
import * as Schemas from "./schemas.js";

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
  schema: Schemas.InstanceLimitExceededException,
};

const codeDeployErrorInstanceNameRequiredException = {
  name: "InstanceNameRequiredException",
  retryable: null,
  schema: Schemas.InstanceNameRequiredException,
};

const codeDeployErrorInstanceNotRegisteredException = {
  name: "InstanceNotRegisteredException",
  retryable: null,
  schema: Schemas.InstanceNotRegisteredException,
};

const codeDeployErrorInvalidInstanceNameException = {
  name: "InvalidInstanceNameException",
  retryable: null,
  schema: Schemas.InvalidInstanceNameException,
};

const codeDeployErrorInvalidTagException = {
  name: "InvalidTagException",
  retryable: null,
  schema: Schemas.InvalidTagException,
};

const codeDeployErrorTagLimitExceededException = {
  name: "TagLimitExceededException",
  retryable: null,
  schema: Schemas.TagLimitExceededException,
};

const codeDeployErrorTagRequiredException = {
  name: "TagRequiredException",
  retryable: null,
  schema: Schemas.TagRequiredException,
};

const codeDeployErrorApplicationDoesNotExistException = {
  name: "ApplicationDoesNotExistException",
  retryable: null,
  schema: Schemas.ApplicationDoesNotExistException,
};

const codeDeployErrorApplicationNameRequiredException = {
  name: "ApplicationNameRequiredException",
  retryable: null,
  schema: Schemas.ApplicationNameRequiredException,
};

const codeDeployErrorBatchLimitExceededException = {
  name: "BatchLimitExceededException",
  retryable: null,
  schema: Schemas.BatchLimitExceededException,
};

const codeDeployErrorInvalidApplicationNameException = {
  name: "InvalidApplicationNameException",
  retryable: null,
  schema: Schemas.InvalidApplicationNameException,
};

const codeDeployErrorInvalidRevisionException = {
  name: "InvalidRevisionException",
  retryable: null,
  schema: Schemas.InvalidRevisionException,
};

const codeDeployErrorRevisionRequiredException = {
  name: "RevisionRequiredException",
  retryable: null,
  schema: Schemas.RevisionRequiredException,
};

const codeDeployErrorDeploymentConfigDoesNotExistException = {
  name: "DeploymentConfigDoesNotExistException",
  retryable: null,
  schema: Schemas.DeploymentConfigDoesNotExistException,
};

const codeDeployErrorDeploymentGroupNameRequiredException = {
  name: "DeploymentGroupNameRequiredException",
  retryable: null,
  schema: Schemas.DeploymentGroupNameRequiredException,
};

const codeDeployErrorInvalidDeploymentGroupNameException = {
  name: "InvalidDeploymentGroupNameException",
  retryable: null,
  schema: Schemas.InvalidDeploymentGroupNameException,
};

const codeDeployErrorDeploymentDoesNotExistException = {
  name: "DeploymentDoesNotExistException",
  retryable: null,
  schema: Schemas.DeploymentDoesNotExistException,
};

const codeDeployErrorDeploymentIdRequiredException = {
  name: "DeploymentIdRequiredException",
  retryable: null,
  schema: Schemas.DeploymentIdRequiredException,
};

const codeDeployErrorInstanceIdRequiredException = {
  name: "InstanceIdRequiredException",
  retryable: null,
  schema: Schemas.InstanceIdRequiredException,
};

const codeDeployErrorInvalidComputePlatformException = {
  name: "InvalidComputePlatformException",
  retryable: null,
  schema: Schemas.InvalidComputePlatformException,
};

const codeDeployErrorInvalidDeploymentIdException = {
  name: "InvalidDeploymentIdException",
  retryable: null,
  schema: Schemas.InvalidDeploymentIdException,
};

const codeDeployErrorDeploymentNotStartedException = {
  name: "DeploymentNotStartedException",
  retryable: null,
  schema: Schemas.DeploymentNotStartedException,
};

const codeDeployErrorDeploymentTargetDoesNotExistException = {
  name: "DeploymentTargetDoesNotExistException",
  retryable: null,
  schema: Schemas.DeploymentTargetDoesNotExistException,
};

const codeDeployErrorDeploymentTargetIdRequiredException = {
  name: "DeploymentTargetIdRequiredException",
  retryable: null,
  schema: Schemas.DeploymentTargetIdRequiredException,
};

const codeDeployErrorDeploymentTargetListSizeExceededException = {
  name: "DeploymentTargetListSizeExceededException",
  retryable: null,
  schema: Schemas.DeploymentTargetListSizeExceededException,
};

const codeDeployErrorInstanceDoesNotExistException = {
  name: "InstanceDoesNotExistException",
  retryable: null,
  schema: Schemas.InstanceDoesNotExistException,
};

const codeDeployErrorInvalidDeploymentTargetIdException = {
  name: "InvalidDeploymentTargetIdException",
  retryable: null,
  schema: Schemas.InvalidDeploymentTargetIdException,
};

const codeDeployErrorDeploymentAlreadyCompletedException = {
  name: "DeploymentAlreadyCompletedException",
  retryable: null,
  schema: Schemas.DeploymentAlreadyCompletedException,
};

const codeDeployErrorDeploymentIsNotInReadyStateException = {
  name: "DeploymentIsNotInReadyStateException",
  retryable: null,
  schema: Schemas.DeploymentIsNotInReadyStateException,
};

const codeDeployErrorInvalidDeploymentStatusException = {
  name: "InvalidDeploymentStatusException",
  retryable: null,
  schema: Schemas.InvalidDeploymentStatusException,
};

const codeDeployErrorInvalidDeploymentWaitTypeException = {
  name: "InvalidDeploymentWaitTypeException",
  retryable: null,
  schema: Schemas.InvalidDeploymentWaitTypeException,
};

const codeDeployErrorUnsupportedActionForDeploymentTypeException = {
  name: "UnsupportedActionForDeploymentTypeException",
  retryable: null,
  schema: Schemas.UnsupportedActionForDeploymentTypeException,
};

const codeDeployErrorApplicationAlreadyExistsException = {
  name: "ApplicationAlreadyExistsException",
  retryable: null,
  schema: Schemas.ApplicationAlreadyExistsException,
};

const codeDeployErrorApplicationLimitExceededException = {
  name: "ApplicationLimitExceededException",
  retryable: null,
  schema: Schemas.ApplicationLimitExceededException,
};

const codeDeployErrorInvalidTagsToAddException = {
  name: "InvalidTagsToAddException",
  retryable: null,
  schema: Schemas.InvalidTagsToAddException,
};

const codeDeployErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas.ThrottlingException,
};

const codeDeployErrorAlarmsLimitExceededException = {
  name: "AlarmsLimitExceededException",
  retryable: null,
  schema: Schemas.AlarmsLimitExceededException,
};

const codeDeployErrorDeploymentGroupDoesNotExistException = {
  name: "DeploymentGroupDoesNotExistException",
  retryable: null,
  schema: Schemas.DeploymentGroupDoesNotExistException,
};

const codeDeployErrorDeploymentLimitExceededException = {
  name: "DeploymentLimitExceededException",
  retryable: null,
  schema: Schemas.DeploymentLimitExceededException,
};

const codeDeployErrorDescriptionTooLongException = {
  name: "DescriptionTooLongException",
  retryable: null,
  schema: Schemas.DescriptionTooLongException,
};

const codeDeployErrorInvalidAlarmConfigException = {
  name: "InvalidAlarmConfigException",
  retryable: null,
  schema: Schemas.InvalidAlarmConfigException,
};

const codeDeployErrorInvalidAutoRollbackConfigException = {
  name: "InvalidAutoRollbackConfigException",
  retryable: null,
  schema: Schemas.InvalidAutoRollbackConfigException,
};

const codeDeployErrorInvalidAutoScalingGroupException = {
  name: "InvalidAutoScalingGroupException",
  retryable: null,
  schema: Schemas.InvalidAutoScalingGroupException,
};

const codeDeployErrorInvalidAutoScalingGroupProcessToSuspendException = {
  name: "InvalidAutoScalingGroupProcessToSuspendException",
  retryable: null,
  schema: Schemas.InvalidAutoScalingGroupProcessToSuspendException,
};

const codeDeployErrorInvalidDeploymentConfigNameException = {
  name: "InvalidDeploymentConfigNameException",
  retryable: null,
  schema: Schemas.InvalidDeploymentConfigNameException,
};

const codeDeployErrorInvalidECSServiceException = {
  name: "InvalidECSServiceException",
  retryable: null,
  schema: Schemas.InvalidECSServiceException,
};

const codeDeployErrorInvalidFileExistsBehaviorException = {
  name: "InvalidFileExistsBehaviorException",
  retryable: null,
  schema: Schemas.InvalidFileExistsBehaviorException,
};

const codeDeployErrorInvalidGitHubAccountTokenException = {
  name: "InvalidGitHubAccountTokenException",
  retryable: null,
  schema: Schemas.InvalidGitHubAccountTokenException,
};

const codeDeployErrorInvalidIgnoreApplicationStopFailuresValueException = {
  name: "InvalidIgnoreApplicationStopFailuresValueException",
  retryable: null,
  schema: Schemas.InvalidIgnoreApplicationStopFailuresValueException,
};

const codeDeployErrorInvalidInputException = {
  name: "InvalidInputException",
  retryable: null,
  schema: Schemas.InvalidInputException,
};

const codeDeployErrorInvalidLoadBalancerInfoException = {
  name: "InvalidLoadBalancerInfoException",
  retryable: null,
  schema: Schemas.InvalidLoadBalancerInfoException,
};

const codeDeployErrorInvalidRoleException = {
  name: "InvalidRoleException",
  retryable: null,
  schema: Schemas.InvalidRoleException,
};

const codeDeployErrorInvalidTargetInstancesException = {
  name: "InvalidTargetInstancesException",
  retryable: null,
  schema: Schemas.InvalidTargetInstancesException,
};

const codeDeployErrorInvalidTrafficRoutingConfigurationException = {
  name: "InvalidTrafficRoutingConfigurationException",
  retryable: null,
  schema: Schemas.InvalidTrafficRoutingConfigurationException,
};

const codeDeployErrorInvalidUpdateOutdatedInstancesOnlyValueException = {
  name: "InvalidUpdateOutdatedInstancesOnlyValueException",
  retryable: null,
  schema: Schemas.InvalidUpdateOutdatedInstancesOnlyValueException,
};

const codeDeployErrorRevisionDoesNotExistException = {
  name: "RevisionDoesNotExistException",
  retryable: null,
  schema: Schemas.RevisionDoesNotExistException,
};

const codeDeployErrorDeploymentConfigAlreadyExistsException = {
  name: "DeploymentConfigAlreadyExistsException",
  retryable: null,
  schema: Schemas.DeploymentConfigAlreadyExistsException,
};

const codeDeployErrorDeploymentConfigLimitExceededException = {
  name: "DeploymentConfigLimitExceededException",
  retryable: null,
  schema: Schemas.DeploymentConfigLimitExceededException,
};

const codeDeployErrorDeploymentConfigNameRequiredException = {
  name: "DeploymentConfigNameRequiredException",
  retryable: null,
  schema: Schemas.DeploymentConfigNameRequiredException,
};

const codeDeployErrorInvalidMinimumHealthyHostValueException = {
  name: "InvalidMinimumHealthyHostValueException",
  retryable: null,
  schema: Schemas.InvalidMinimumHealthyHostValueException,
};

const codeDeployErrorInvalidZonalDeploymentConfigurationException = {
  name: "InvalidZonalDeploymentConfigurationException",
  retryable: null,
  schema: Schemas.InvalidZonalDeploymentConfigurationException,
};

const codeDeployErrorDeploymentGroupAlreadyExistsException = {
  name: "DeploymentGroupAlreadyExistsException",
  retryable: null,
  schema: Schemas.DeploymentGroupAlreadyExistsException,
};

const codeDeployErrorDeploymentGroupLimitExceededException = {
  name: "DeploymentGroupLimitExceededException",
  retryable: null,
  schema: Schemas.DeploymentGroupLimitExceededException,
};

const codeDeployErrorECSServiceMappingLimitExceededException = {
  name: "ECSServiceMappingLimitExceededException",
  retryable: null,
  schema: Schemas.ECSServiceMappingLimitExceededException,
};

const codeDeployErrorInvalidBlueGreenDeploymentConfigurationException = {
  name: "InvalidBlueGreenDeploymentConfigurationException",
  retryable: null,
  schema: Schemas.InvalidBlueGreenDeploymentConfigurationException,
};

const codeDeployErrorInvalidDeploymentStyleException = {
  name: "InvalidDeploymentStyleException",
  retryable: null,
  schema: Schemas.InvalidDeploymentStyleException,
};

const codeDeployErrorInvalidEC2TagCombinationException = {
  name: "InvalidEC2TagCombinationException",
  retryable: null,
  schema: Schemas.InvalidEC2TagCombinationException,
};

const codeDeployErrorInvalidEC2TagException = {
  name: "InvalidEC2TagException",
  retryable: null,
  schema: Schemas.InvalidEC2TagException,
};

const codeDeployErrorInvalidOnPremisesTagCombinationException = {
  name: "InvalidOnPremisesTagCombinationException",
  retryable: null,
  schema: Schemas.InvalidOnPremisesTagCombinationException,
};

const codeDeployErrorInvalidTargetGroupPairException = {
  name: "InvalidTargetGroupPairException",
  retryable: null,
  schema: Schemas.InvalidTargetGroupPairException,
};

const codeDeployErrorInvalidTriggerConfigException = {
  name: "InvalidTriggerConfigException",
  retryable: null,
  schema: Schemas.InvalidTriggerConfigException,
};

const codeDeployErrorLifecycleHookLimitExceededException = {
  name: "LifecycleHookLimitExceededException",
  retryable: null,
  schema: Schemas.LifecycleHookLimitExceededException,
};

const codeDeployErrorRoleRequiredException = {
  name: "RoleRequiredException",
  retryable: null,
  schema: Schemas.RoleRequiredException,
};

const codeDeployErrorTagSetListLimitExceededException = {
  name: "TagSetListLimitExceededException",
  retryable: null,
  schema: Schemas.TagSetListLimitExceededException,
};

const codeDeployErrorTriggerTargetsLimitExceededException = {
  name: "TriggerTargetsLimitExceededException",
  retryable: null,
  schema: Schemas.TriggerTargetsLimitExceededException,
};

const codeDeployErrorDeploymentConfigInUseException = {
  name: "DeploymentConfigInUseException",
  retryable: null,
  schema: Schemas.DeploymentConfigInUseException,
};

const codeDeployErrorInvalidOperationException = {
  name: "InvalidOperationException",
  retryable: null,
  schema: Schemas.InvalidOperationException,
};

const codeDeployErrorGitHubAccountTokenDoesNotExistException = {
  name: "GitHubAccountTokenDoesNotExistException",
  retryable: null,
  schema: Schemas.GitHubAccountTokenDoesNotExistException,
};

const codeDeployErrorGitHubAccountTokenNameRequiredException = {
  name: "GitHubAccountTokenNameRequiredException",
  retryable: null,
  schema: Schemas.GitHubAccountTokenNameRequiredException,
};

const codeDeployErrorInvalidGitHubAccountTokenNameException = {
  name: "InvalidGitHubAccountTokenNameException",
  retryable: null,
  schema: Schemas.InvalidGitHubAccountTokenNameException,
};

const codeDeployErrorOperationNotSupportedException = {
  name: "OperationNotSupportedException",
  retryable: null,
  schema: Schemas.OperationNotSupportedException,
};

const codeDeployErrorResourceValidationException = {
  name: "ResourceValidationException",
  retryable: null,
  schema: Schemas.ResourceValidationException,
};

const codeDeployErrorBucketNameFilterRequiredException = {
  name: "BucketNameFilterRequiredException",
  retryable: null,
  schema: Schemas.BucketNameFilterRequiredException,
};

const codeDeployErrorInvalidBucketNameFilterException = {
  name: "InvalidBucketNameFilterException",
  retryable: null,
  schema: Schemas.InvalidBucketNameFilterException,
};

const codeDeployErrorInvalidDeployedStateFilterException = {
  name: "InvalidDeployedStateFilterException",
  retryable: null,
  schema: Schemas.InvalidDeployedStateFilterException,
};

const codeDeployErrorInvalidKeyPrefixFilterException = {
  name: "InvalidKeyPrefixFilterException",
  retryable: null,
  schema: Schemas.InvalidKeyPrefixFilterException,
};

const codeDeployErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas.InvalidNextTokenException,
};

const codeDeployErrorInvalidSortByException = {
  name: "InvalidSortByException",
  retryable: null,
  schema: Schemas.InvalidSortByException,
};

const codeDeployErrorInvalidSortOrderException = {
  name: "InvalidSortOrderException",
  retryable: null,
  schema: Schemas.InvalidSortOrderException,
};

const codeDeployErrorInvalidDeploymentInstanceTypeException = {
  name: "InvalidDeploymentInstanceTypeException",
  retryable: null,
  schema: Schemas.InvalidDeploymentInstanceTypeException,
};

const codeDeployErrorInvalidInstanceStatusException = {
  name: "InvalidInstanceStatusException",
  retryable: null,
  schema: Schemas.InvalidInstanceStatusException,
};

const codeDeployErrorInvalidInstanceTypeException = {
  name: "InvalidInstanceTypeException",
  retryable: null,
  schema: Schemas.InvalidInstanceTypeException,
};

const codeDeployErrorInvalidTargetFilterNameException = {
  name: "InvalidTargetFilterNameException",
  retryable: null,
  schema: Schemas.InvalidTargetFilterNameException,
};

const codeDeployErrorInvalidExternalIdException = {
  name: "InvalidExternalIdException",
  retryable: null,
  schema: Schemas.InvalidExternalIdException,
};

const codeDeployErrorInvalidTimeRangeException = {
  name: "InvalidTimeRangeException",
  retryable: null,
  schema: Schemas.InvalidTimeRangeException,
};

const codeDeployErrorInvalidRegistrationStatusException = {
  name: "InvalidRegistrationStatusException",
  retryable: null,
  schema: Schemas.InvalidRegistrationStatusException,
};

const codeDeployErrorInvalidTagFilterException = {
  name: "InvalidTagFilterException",
  retryable: null,
  schema: Schemas.InvalidTagFilterException,
};

const codeDeployErrorArnNotSupportedException = {
  name: "ArnNotSupportedException",
  retryable: null,
  schema: Schemas.ArnNotSupportedException,
};

const codeDeployErrorInvalidArnException = {
  name: "InvalidArnException",
  retryable: null,
  schema: Schemas.InvalidArnException,
};

const codeDeployErrorResourceArnRequiredException = {
  name: "ResourceArnRequiredException",
  retryable: null,
  schema: Schemas.ResourceArnRequiredException,
};

const codeDeployErrorInvalidLifecycleEventHookExecutionIdException = {
  name: "InvalidLifecycleEventHookExecutionIdException",
  retryable: null,
  schema: Schemas.InvalidLifecycleEventHookExecutionIdException,
};

const codeDeployErrorInvalidLifecycleEventHookExecutionStatusException = {
  name: "InvalidLifecycleEventHookExecutionStatusException",
  retryable: null,
  schema: Schemas.InvalidLifecycleEventHookExecutionStatusException,
};

const codeDeployErrorLifecycleEventAlreadyCompletedException = {
  name: "LifecycleEventAlreadyCompletedException",
  retryable: null,
  schema: Schemas.LifecycleEventAlreadyCompletedException,
};

const codeDeployErrorIamArnRequiredException = {
  name: "IamArnRequiredException",
  retryable: null,
  schema: Schemas.IamArnRequiredException,
};

const codeDeployErrorIamSessionArnAlreadyRegisteredException = {
  name: "IamSessionArnAlreadyRegisteredException",
  retryable: null,
  schema: Schemas.IamSessionArnAlreadyRegisteredException,
};

const codeDeployErrorIamUserArnAlreadyRegisteredException = {
  name: "IamUserArnAlreadyRegisteredException",
  retryable: null,
  schema: Schemas.IamUserArnAlreadyRegisteredException,
};

const codeDeployErrorIamUserArnRequiredException = {
  name: "IamUserArnRequiredException",
  retryable: null,
  schema: Schemas.IamUserArnRequiredException,
};

const codeDeployErrorInstanceNameAlreadyRegisteredException = {
  name: "InstanceNameAlreadyRegisteredException",
  retryable: null,
  schema: Schemas.InstanceNameAlreadyRegisteredException,
};

const codeDeployErrorInvalidIamSessionArnException = {
  name: "InvalidIamSessionArnException",
  retryable: null,
  schema: Schemas.InvalidIamSessionArnException,
};

const codeDeployErrorInvalidIamUserArnException = {
  name: "InvalidIamUserArnException",
  retryable: null,
  schema: Schemas.InvalidIamUserArnException,
};

const codeDeployErrorMultipleIamArnsProvidedException = {
  name: "MultipleIamArnsProvidedException",
  retryable: null,
  schema: Schemas.MultipleIamArnsProvidedException,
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
      payload: Schemas.AddTagsToOnPremisesInstancesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.AddTagsToOnPremisesInstancesInput,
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
      payload: Schemas.BatchGetApplicationRevisionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetApplicationRevisionsInput,
    output: Schemas.BatchGetApplicationRevisionsOutput,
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
      payload: Schemas.BatchGetApplicationsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetApplicationsInput,
    output: Schemas.BatchGetApplicationsOutput,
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
      payload: Schemas.BatchGetDeploymentGroupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetDeploymentGroupsInput,
    output: Schemas.BatchGetDeploymentGroupsOutput,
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
      payload: Schemas.BatchGetDeploymentInstancesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetDeploymentInstancesInput,
    output: Schemas.BatchGetDeploymentInstancesOutput,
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
      payload: Schemas.BatchGetDeploymentTargetsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetDeploymentTargetsInput,
    output: Schemas.BatchGetDeploymentTargetsOutput,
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
      payload: Schemas.BatchGetDeploymentsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetDeploymentsInput,
    output: Schemas.BatchGetDeploymentsOutput,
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
      payload: Schemas.BatchGetOnPremisesInstancesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.BatchGetOnPremisesInstancesInput,
    output: Schemas.BatchGetOnPremisesInstancesOutput,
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
      payload: Schemas.ContinueDeploymentInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ContinueDeploymentInput,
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
      payload: Schemas.CreateApplicationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateApplicationInput,
    output: Schemas.CreateApplicationOutput,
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
      payload: Schemas.CreateDeploymentInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDeploymentInput,
    output: Schemas.CreateDeploymentOutput,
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
      payload: Schemas.CreateDeploymentConfigInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDeploymentConfigInput,
    output: Schemas.CreateDeploymentConfigOutput,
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
      payload: Schemas.CreateDeploymentGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.CreateDeploymentGroupInput,
    output: Schemas.CreateDeploymentGroupOutput,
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
      payload: Schemas.DeleteApplicationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteApplicationInput,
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
      payload: Schemas.DeleteDeploymentConfigInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDeploymentConfigInput,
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
      payload: Schemas.DeleteDeploymentGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteDeploymentGroupInput,
    output: Schemas.DeleteDeploymentGroupOutput,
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
      payload: Schemas.DeleteGitHubAccountTokenInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteGitHubAccountTokenInput,
    output: Schemas.DeleteGitHubAccountTokenOutput,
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
      payload: Schemas.DeleteResourcesByExternalIdInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeleteResourcesByExternalIdInput,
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
      payload: Schemas.DeregisterOnPremisesInstanceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.DeregisterOnPremisesInstanceInput,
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
      payload: Schemas.GetApplicationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationInput,
    output: Schemas.GetApplicationOutput,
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
      payload: Schemas.GetApplicationRevisionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetApplicationRevisionInput,
    output: Schemas.GetApplicationRevisionOutput,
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
      payload: Schemas.GetDeploymentInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeploymentInput,
    output: Schemas.GetDeploymentOutput,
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
      payload: Schemas.GetDeploymentConfigInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeploymentConfigInput,
    output: Schemas.GetDeploymentConfigOutput,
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
      payload: Schemas.GetDeploymentGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeploymentGroupInput,
    output: Schemas.GetDeploymentGroupOutput,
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
      payload: Schemas.GetDeploymentInstanceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeploymentInstanceInput,
    output: Schemas.GetDeploymentInstanceOutput,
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
      payload: Schemas.GetDeploymentTargetInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetDeploymentTargetInput,
    output: Schemas.GetDeploymentTargetOutput,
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
      payload: Schemas.GetOnPremisesInstanceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.GetOnPremisesInstanceInput,
    output: Schemas.GetOnPremisesInstanceOutput,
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
      payload: Schemas.ListApplicationRevisionsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationRevisionsInput,
    output: Schemas.ListApplicationRevisionsOutput,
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
      payload: Schemas.ListApplicationsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListApplicationsInput,
    output: Schemas.ListApplicationsOutput,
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
      payload: Schemas.ListDeploymentConfigsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDeploymentConfigsInput,
    output: Schemas.ListDeploymentConfigsOutput,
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
      payload: Schemas.ListDeploymentGroupsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDeploymentGroupsInput,
    output: Schemas.ListDeploymentGroupsOutput,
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
      payload: Schemas.ListDeploymentInstancesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDeploymentInstancesInput,
    output: Schemas.ListDeploymentInstancesOutput,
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
      payload: Schemas.ListDeploymentTargetsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDeploymentTargetsInput,
    output: Schemas.ListDeploymentTargetsOutput,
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
      payload: Schemas.ListDeploymentsInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListDeploymentsInput,
    output: Schemas.ListDeploymentsOutput,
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
      payload: Schemas.ListGitHubAccountTokenNamesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListGitHubAccountTokenNamesInput,
    output: Schemas.ListGitHubAccountTokenNamesOutput,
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
      payload: Schemas.ListOnPremisesInstancesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListOnPremisesInstancesInput,
    output: Schemas.ListOnPremisesInstancesOutput,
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
      payload: Schemas.ListTagsForResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.ListTagsForResourceInput,
    output: Schemas.ListTagsForResourceOutput,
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
      payload: Schemas.PutLifecycleEventHookExecutionStatusInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.PutLifecycleEventHookExecutionStatusInput,
    output: Schemas.PutLifecycleEventHookExecutionStatusOutput,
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
      payload: Schemas.RegisterApplicationRevisionInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterApplicationRevisionInput,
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
      payload: Schemas.RegisterOnPremisesInstanceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RegisterOnPremisesInstanceInput,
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
      payload: Schemas.RemoveTagsFromOnPremisesInstancesInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.RemoveTagsFromOnPremisesInstancesInput,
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
      payload: Schemas.SkipWaitTimeForInstanceTerminationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.SkipWaitTimeForInstanceTerminationInput,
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
      payload: Schemas.StopDeploymentInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.StopDeploymentInput,
    output: Schemas.StopDeploymentOutput,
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
      payload: Schemas.TagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.TagResourceInput,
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
      payload: Schemas.UntagResourceInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UntagResourceInput,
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
      payload: Schemas.UpdateApplicationInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateApplicationInput,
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
      payload: Schemas.UpdateDeploymentGroupInput.pipe(
        HttpApiSchema.asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas.UpdateDeploymentGroupInput,
    output: Schemas.UpdateDeploymentGroupOutput,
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
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      addTagsToOnPremisesInstancesOperation(),
    ),
  );

/** Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25. */
export const makeBatchGetApplicationRevisions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      batchGetApplicationRevisionsOperation(),
    ),
  );

/** Gets information about one or more applications. The maximum number of applications that can be returned is 100. */
export const makeBatchGetApplications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetApplicationsOperation()),
  );

/** Gets information about one or more deployment groups. */
export const makeBatchGetDeploymentGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetDeploymentGroupsOperation()),
  );

/** This method works, but is deprecated. Use BatchGetDeploymentTargets instead. */
export const makeBatchGetDeploymentInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      batchGetDeploymentInstancesOperation(),
    ),
  );

/** Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated BatchGetDeploymentInstances. The maximum number of targets that can be returned is 25. */
export const makeBatchGetDeploymentTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetDeploymentTargetsOperation()),
  );

/** Gets information about one or more deployments. The maximum number of deployments that can be returned is 25. */
export const makeBatchGetDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(batchGetDeploymentsOperation()),
  );

/** Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25. */
export const makeBatchGetOnPremisesInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      batchGetOnPremisesInstancesOperation(),
    ),
  );

/** For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) Success means AWS accepted the request. */
export const makeContinueDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(continueDeploymentOperation()),
  );

/** Creates an application. */
export const makeCreateApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(createApplicationOperation()),
  );

/** Deploys an application revision through the specified deployment group. */
export const makeCreateDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(createDeploymentOperation()),
  );

/** Creates a deployment configuration. */
export const makeCreateDeploymentConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(createDeploymentConfigOperation()),
  );

/** Creates a deployment group to which application revisions are deployed. */
export const makeCreateDeploymentGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(createDeploymentGroupOperation()),
  );

/** Deletes an application. Success means AWS accepted the request. */
export const makeDeleteApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteApplicationOperation()),
  );

/** Deletes a deployment configuration. Success means AWS accepted the request. */
export const makeDeleteDeploymentConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteDeploymentConfigOperation()),
  );

/** Deletes a deployment group. */
export const makeDeleteDeploymentGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteDeploymentGroupOperation()),
  );

/** Deletes a GitHub account connection. */
export const makeDeleteGitHubAccountToken = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(deleteGitHubAccountTokenOperation()),
  );

/** Deletes resources linked to an external ID. This action only applies if you have configured blue/green deployments through CloudFormation. Success means AWS accepted the request. */
export const makeDeleteResourcesByExternalId = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      deleteResourcesByExternalIdOperation(),
    ),
  );

/** Deregisters an on-premises instance. Success means AWS accepted the request. */
export const makeDeregisterOnPremisesInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      deregisterOnPremisesInstanceOperation(),
    ),
  );

/** Gets information about an application. */
export const makeGetApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getApplicationOperation()),
  );

/** Gets information about an application revision. */
export const makeGetApplicationRevision = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getApplicationRevisionOperation()),
  );

/** Gets information about a deployment. */
export const makeGetDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentOperation()),
  );

/** Gets information about a deployment configuration. */
export const makeGetDeploymentConfig = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentConfigOperation()),
  );

/** Gets information about a deployment group. */
export const makeGetDeploymentGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentGroupOperation()),
  );

/** Gets information about an instance as part of a deployment. */
export const makeGetDeploymentInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentInstanceOperation()),
  );

/** Returns information about a deployment target. */
export const makeGetDeploymentTarget = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getDeploymentTargetOperation()),
  );

/** Gets information about an on-premises instance. */
export const makeGetOnPremisesInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(getOnPremisesInstanceOperation()),
  );

/** Lists information about revisions for an application. This call returns one page. Use listApplicationRevisionsPages to read subsequent pages. */
export const makeListApplicationRevisions = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listApplicationRevisionsOperation()),
  );

/** Lists the applications registered with the user or Amazon Web Services account. This call returns one page. Use listApplicationsPages to read subsequent pages. */
export const makeListApplications = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listApplicationsOperation()),
  );

/** Lists the deployment configurations with the user or Amazon Web Services account. This call returns one page. Use listDeploymentConfigsPages to read subsequent pages. */
export const makeListDeploymentConfigs = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentConfigsOperation()),
  );

/** Lists the deployment groups for an application registered with the Amazon Web Services user or Amazon Web Services account. This call returns one page. Use listDeploymentGroupsPages to read subsequent pages. */
export const makeListDeploymentGroups = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentGroupsOperation()),
  );

/** The newer BatchGetDeploymentTargets should be used instead because it works with all compute types. ListDeploymentInstances throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. This call returns one page. Use listDeploymentInstancesPages to read subsequent pages. */
export const makeListDeploymentInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentInstancesOperation()),
  );

/** Returns an array of target IDs that are associated a deployment. */
export const makeListDeploymentTargets = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentTargetsOperation()),
  );

/** Lists the deployments in a deployment group for an application registered with the user or Amazon Web Services account. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listDeploymentsOperation()),
  );

/** Lists the names of stored connections to GitHub accounts. */
export const makeListGitHubAccountTokenNames = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      listGitHubAccountTokenNamesOperation(),
    ),
  );

/** Gets a list of names for one or more on-premises instances. */
export const makeListOnPremisesInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listOnPremisesInstancesOperation()),
  );

/** Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. */
export const makeListTagsForResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(listTagsForResourceOperation()),
  );

/** Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are BeforeAllowTraffic and AfterAllowTraffic. For Amazon ECS deployments, the available lifecycle hooks are BeforeInstall, AfterInstall, AfterAllowTestTraffic, BeforeAllowTraffic, and AfterAllowTraffic. Lambda validation functions return Succeeded or Failed. For more information, see AppSpec 'hooks' Section for an Lambda Deployment and AppSpec 'hooks' Section for an Amazon ECS Deployment. */
export const makePutLifecycleEventHookExecutionStatus = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      putLifecycleEventHookExecutionStatusOperation(),
    ),
  );

/** Registers with CodeDeploy a revision for the specified application. Success means AWS accepted the request. */
export const makeRegisterApplicationRevision = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      registerApplicationRevisionOperation(),
    ),
  );

/** Registers an on-premises instance. Success means AWS accepted the request. */
export const makeRegisterOnPremisesInstance = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(registerOnPremisesInstanceOperation()),
  );

/** Removes one or more tags from one or more on-premises instances. Success means AWS accepted the request. */
export const makeRemoveTagsFromOnPremisesInstances = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      removeTagsFromOnPremisesInstancesOperation(),
    ),
  );

/** In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete. Success means AWS accepted the request. */
export const makeSkipWaitTimeForInstanceTermination = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(
      skipWaitTimeForInstanceTerminationOperation(),
    ),
  );

/** Attempts to stop an ongoing deployment. */
export const makeStopDeployment = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(stopDeploymentOperation()),
  );

/** Associates the list of tags in the input Tags parameter with the resource identified by the ResourceArn input parameter. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(tagResourceOperation()),
  );

/** Disassociates a resource from a list of tags. The resource is identified by the ResourceArn input parameter. The tags are identified by the list of keys in the TagKeys input parameter. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(untagResourceOperation()),
  );

/** Changes the name of an application. Success means AWS accepted the request. */
export const makeUpdateApplication = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(updateApplicationOperation()),
  );

/** Changes information about a deployment group. */
export const makeUpdateDeploymentGroup = () =>
  FxEffect.map(AwsClient, (aws) =>
    aws.bindOperation(codeDeployService)(updateDeploymentGroupOperation()),
  );

/** The makeCodeDeployClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCodeDeployClient = /* @__PURE__ */ FxEffect.map(
  AwsClient,
  (aws) => {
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
      listOnPremisesInstances: bindOperation(
        listOnPremisesInstancesOperation(),
      ),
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
      /** Attempts to stop an ongoing deployment. */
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
  },
);
