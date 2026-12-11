// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9+=,.@_-]*$", "u")),
);

export const InstanceLimitExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
    }),
);

export type InstanceLimitExceededException =
  typeof InstanceLimitExceededException.Type;

export const InstanceNameRequiredException = InstanceLimitExceededException;

export type InstanceNameRequiredException =
  typeof InstanceNameRequiredException.Type;

export const InstanceNotRegisteredException = InstanceLimitExceededException;

export type InstanceNotRegisteredException =
  typeof InstanceNotRegisteredException.Type;

export const InvalidInstanceNameException = InstanceLimitExceededException;

export type InvalidInstanceNameException =
  typeof InvalidInstanceNameException.Type;

export const InvalidTagException = InstanceLimitExceededException;

export type InvalidTagException = typeof InvalidTagException.Type;

export const TagLimitExceededException = InstanceLimitExceededException;

export type TagLimitExceededException = typeof TagLimitExceededException.Type;

export const TagRequiredException = InstanceLimitExceededException;

export type TagRequiredException = typeof TagRequiredException.Type;

export const ApplicationDoesNotExistException = InstanceLimitExceededException;

export type ApplicationDoesNotExistException =
  typeof ApplicationDoesNotExistException.Type;

export const ApplicationNameRequiredException = InstanceLimitExceededException;

export type ApplicationNameRequiredException =
  typeof ApplicationNameRequiredException.Type;

export const BatchLimitExceededException = InstanceLimitExceededException;

export type BatchLimitExceededException =
  typeof BatchLimitExceededException.Type;

export const InvalidApplicationNameException = InstanceLimitExceededException;

export type InvalidApplicationNameException =
  typeof InvalidApplicationNameException.Type;

export const InvalidRevisionException = InstanceLimitExceededException;

export type InvalidRevisionException = typeof InvalidRevisionException.Type;

export const RevisionRequiredException = InstanceLimitExceededException;

export type RevisionRequiredException = typeof RevisionRequiredException.Type;

export const DeploymentConfigDoesNotExistException =
  InstanceLimitExceededException;

export type DeploymentConfigDoesNotExistException =
  typeof DeploymentConfigDoesNotExistException.Type;

export const DeploymentGroupNameRequiredException =
  InstanceLimitExceededException;

export type DeploymentGroupNameRequiredException =
  typeof DeploymentGroupNameRequiredException.Type;

export const InvalidDeploymentGroupNameException =
  InstanceLimitExceededException;

export type InvalidDeploymentGroupNameException =
  typeof InvalidDeploymentGroupNameException.Type;

export const BatchGetDeploymentInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deploymentId: Schema.String,
      instanceIds: Schema.Array(Schema.String),
    }),
  );

export type BatchGetDeploymentInstancesInput =
  typeof BatchGetDeploymentInstancesInput.Type;

export const DeploymentDoesNotExistException = InstanceLimitExceededException;

export type DeploymentDoesNotExistException =
  typeof DeploymentDoesNotExistException.Type;

export const DeploymentIdRequiredException = InstanceLimitExceededException;

export type DeploymentIdRequiredException =
  typeof DeploymentIdRequiredException.Type;

export const InstanceIdRequiredException = InstanceLimitExceededException;

export type InstanceIdRequiredException =
  typeof InstanceIdRequiredException.Type;

export const InvalidComputePlatformException = InstanceLimitExceededException;

export type InvalidComputePlatformException =
  typeof InvalidComputePlatformException.Type;

export const InvalidDeploymentIdException = InstanceLimitExceededException;

export type InvalidDeploymentIdException =
  typeof InvalidDeploymentIdException.Type;

export const BatchGetDeploymentTargetsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentId: Schema.String,
      targetIds: Schema.Array(Schema.String),
    }),
);

export type BatchGetDeploymentTargetsInput =
  typeof BatchGetDeploymentTargetsInput.Type;

export const DeploymentNotStartedException = InstanceLimitExceededException;

export type DeploymentNotStartedException =
  typeof DeploymentNotStartedException.Type;

export const DeploymentTargetDoesNotExistException =
  InstanceLimitExceededException;

export type DeploymentTargetDoesNotExistException =
  typeof DeploymentTargetDoesNotExistException.Type;

export const DeploymentTargetIdRequiredException =
  InstanceLimitExceededException;

export type DeploymentTargetIdRequiredException =
  typeof DeploymentTargetIdRequiredException.Type;

export const DeploymentTargetListSizeExceededException =
  InstanceLimitExceededException;

export type DeploymentTargetListSizeExceededException =
  typeof DeploymentTargetListSizeExceededException.Type;

export const InstanceDoesNotExistException = InstanceLimitExceededException;

export type InstanceDoesNotExistException =
  typeof InstanceDoesNotExistException.Type;

export const InvalidDeploymentTargetIdException =
  InstanceLimitExceededException;

export type InvalidDeploymentTargetIdException =
  typeof InvalidDeploymentTargetIdException.Type;

export const BatchGetDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentIds: Schema.Array(Schema.String),
  }),
);

export type BatchGetDeploymentsInput = typeof BatchGetDeploymentsInput.Type;

export const BatchGetOnPremisesInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      instanceNames: Schema.Array(Schema.String),
    }),
  );

export type BatchGetOnPremisesInstancesInput =
  typeof BatchGetOnPremisesInstancesInput.Type;

export const DeploymentAlreadyCompletedException =
  InstanceLimitExceededException;

export type DeploymentAlreadyCompletedException =
  typeof DeploymentAlreadyCompletedException.Type;

export const DeploymentIsNotInReadyStateException =
  InstanceLimitExceededException;

export type DeploymentIsNotInReadyStateException =
  typeof DeploymentIsNotInReadyStateException.Type;

export const InvalidDeploymentStatusException = InstanceLimitExceededException;

export type InvalidDeploymentStatusException =
  typeof InvalidDeploymentStatusException.Type;

export const InvalidDeploymentWaitTypeException =
  InstanceLimitExceededException;

export type InvalidDeploymentWaitTypeException =
  typeof InvalidDeploymentWaitTypeException.Type;

export const UnsupportedActionForDeploymentTypeException =
  InstanceLimitExceededException;

export type UnsupportedActionForDeploymentTypeException =
  typeof UnsupportedActionForDeploymentTypeException.Type;

export const CreateApplicationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationId: Schema.optionalKey(Schema.String),
  }),
);

export type CreateApplicationOutput = typeof CreateApplicationOutput.Type;

export const ApplicationAlreadyExistsException = InstanceLimitExceededException;

export type ApplicationAlreadyExistsException =
  typeof ApplicationAlreadyExistsException.Type;

export const ApplicationLimitExceededException = InstanceLimitExceededException;

export type ApplicationLimitExceededException =
  typeof ApplicationLimitExceededException.Type;

export const InvalidTagsToAddException = InstanceLimitExceededException;

export type InvalidTagsToAddException = typeof InvalidTagsToAddException.Type;

export const ThrottlingException = InstanceLimitExceededException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateDeploymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
  }),
);

export type CreateDeploymentOutput = typeof CreateDeploymentOutput.Type;

export const AlarmsLimitExceededException = InstanceLimitExceededException;

export type AlarmsLimitExceededException =
  typeof AlarmsLimitExceededException.Type;

export const DeploymentGroupDoesNotExistException =
  InstanceLimitExceededException;

export type DeploymentGroupDoesNotExistException =
  typeof DeploymentGroupDoesNotExistException.Type;

export const DeploymentLimitExceededException = InstanceLimitExceededException;

export type DeploymentLimitExceededException =
  typeof DeploymentLimitExceededException.Type;

export const DescriptionTooLongException = InstanceLimitExceededException;

export type DescriptionTooLongException =
  typeof DescriptionTooLongException.Type;

export const InvalidAlarmConfigException = InstanceLimitExceededException;

export type InvalidAlarmConfigException =
  typeof InvalidAlarmConfigException.Type;

export const InvalidAutoRollbackConfigException =
  InstanceLimitExceededException;

export type InvalidAutoRollbackConfigException =
  typeof InvalidAutoRollbackConfigException.Type;

export const InvalidAutoScalingGroupException = InstanceLimitExceededException;

export type InvalidAutoScalingGroupException =
  typeof InvalidAutoScalingGroupException.Type;

export const InvalidAutoScalingGroupProcessToSuspendException =
  InstanceLimitExceededException;

export type InvalidAutoScalingGroupProcessToSuspendException =
  typeof InvalidAutoScalingGroupProcessToSuspendException.Type;

export const InvalidDeploymentConfigNameException =
  InstanceLimitExceededException;

export type InvalidDeploymentConfigNameException =
  typeof InvalidDeploymentConfigNameException.Type;

export const InvalidECSServiceException = InstanceLimitExceededException;

export type InvalidECSServiceException = typeof InvalidECSServiceException.Type;

export const InvalidFileExistsBehaviorException =
  InstanceLimitExceededException;

export type InvalidFileExistsBehaviorException =
  typeof InvalidFileExistsBehaviorException.Type;

export const InvalidGitHubAccountTokenException =
  InstanceLimitExceededException;

export type InvalidGitHubAccountTokenException =
  typeof InvalidGitHubAccountTokenException.Type;

export const InvalidIgnoreApplicationStopFailuresValueException =
  InstanceLimitExceededException;

export type InvalidIgnoreApplicationStopFailuresValueException =
  typeof InvalidIgnoreApplicationStopFailuresValueException.Type;

export const InvalidInputException = InstanceLimitExceededException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const InvalidLoadBalancerInfoException = InstanceLimitExceededException;

export type InvalidLoadBalancerInfoException =
  typeof InvalidLoadBalancerInfoException.Type;

export const InvalidRoleException = InstanceLimitExceededException;

export type InvalidRoleException = typeof InvalidRoleException.Type;

export const InvalidTargetInstancesException = InstanceLimitExceededException;

export type InvalidTargetInstancesException =
  typeof InvalidTargetInstancesException.Type;

export const InvalidTrafficRoutingConfigurationException =
  InstanceLimitExceededException;

export type InvalidTrafficRoutingConfigurationException =
  typeof InvalidTrafficRoutingConfigurationException.Type;

export const InvalidUpdateOutdatedInstancesOnlyValueException =
  InstanceLimitExceededException;

export type InvalidUpdateOutdatedInstancesOnlyValueException =
  typeof InvalidUpdateOutdatedInstancesOnlyValueException.Type;

export const RevisionDoesNotExistException = InstanceLimitExceededException;

export type RevisionDoesNotExistException =
  typeof RevisionDoesNotExistException.Type;

export const CreateDeploymentConfigOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentConfigId: Schema.optionalKey(Schema.String),
    }),
);

export type CreateDeploymentConfigOutput =
  typeof CreateDeploymentConfigOutput.Type;

export const DeploymentConfigAlreadyExistsException =
  InstanceLimitExceededException;

export type DeploymentConfigAlreadyExistsException =
  typeof DeploymentConfigAlreadyExistsException.Type;

export const DeploymentConfigLimitExceededException =
  InstanceLimitExceededException;

export type DeploymentConfigLimitExceededException =
  typeof DeploymentConfigLimitExceededException.Type;

export const DeploymentConfigNameRequiredException =
  InstanceLimitExceededException;

export type DeploymentConfigNameRequiredException =
  typeof DeploymentConfigNameRequiredException.Type;

export const InvalidMinimumHealthyHostValueException =
  InstanceLimitExceededException;

export type InvalidMinimumHealthyHostValueException =
  typeof InvalidMinimumHealthyHostValueException.Type;

export const InvalidZonalDeploymentConfigurationException =
  InstanceLimitExceededException;

export type InvalidZonalDeploymentConfigurationException =
  typeof InvalidZonalDeploymentConfigurationException.Type;

export const CreateDeploymentGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentGroupId: Schema.optionalKey(Schema.String),
    }),
);

export type CreateDeploymentGroupOutput =
  typeof CreateDeploymentGroupOutput.Type;

export const DeploymentGroupAlreadyExistsException =
  InstanceLimitExceededException;

export type DeploymentGroupAlreadyExistsException =
  typeof DeploymentGroupAlreadyExistsException.Type;

export const DeploymentGroupLimitExceededException =
  InstanceLimitExceededException;

export type DeploymentGroupLimitExceededException =
  typeof DeploymentGroupLimitExceededException.Type;

export const ECSServiceMappingLimitExceededException =
  InstanceLimitExceededException;

export type ECSServiceMappingLimitExceededException =
  typeof ECSServiceMappingLimitExceededException.Type;

export const InvalidBlueGreenDeploymentConfigurationException =
  InstanceLimitExceededException;

export type InvalidBlueGreenDeploymentConfigurationException =
  typeof InvalidBlueGreenDeploymentConfigurationException.Type;

export const InvalidDeploymentStyleException = InstanceLimitExceededException;

export type InvalidDeploymentStyleException =
  typeof InvalidDeploymentStyleException.Type;

export const InvalidEC2TagCombinationException = InstanceLimitExceededException;

export type InvalidEC2TagCombinationException =
  typeof InvalidEC2TagCombinationException.Type;

export const InvalidEC2TagException = InstanceLimitExceededException;

export type InvalidEC2TagException = typeof InvalidEC2TagException.Type;

export const InvalidOnPremisesTagCombinationException =
  InstanceLimitExceededException;

export type InvalidOnPremisesTagCombinationException =
  typeof InvalidOnPremisesTagCombinationException.Type;

export const InvalidTargetGroupPairException = InstanceLimitExceededException;

export type InvalidTargetGroupPairException =
  typeof InvalidTargetGroupPairException.Type;

export const InvalidTriggerConfigException = InstanceLimitExceededException;

export type InvalidTriggerConfigException =
  typeof InvalidTriggerConfigException.Type;

export const LifecycleHookLimitExceededException =
  InstanceLimitExceededException;

export type LifecycleHookLimitExceededException =
  typeof LifecycleHookLimitExceededException.Type;

export const RoleRequiredException = InstanceLimitExceededException;

export type RoleRequiredException = typeof RoleRequiredException.Type;

export const TagSetListLimitExceededException = InstanceLimitExceededException;

export type TagSetListLimitExceededException =
  typeof TagSetListLimitExceededException.Type;

export const TriggerTargetsLimitExceededException =
  InstanceLimitExceededException;

export type TriggerTargetsLimitExceededException =
  typeof TriggerTargetsLimitExceededException.Type;

export const DeploymentConfigInUseException = InstanceLimitExceededException;

export type DeploymentConfigInUseException =
  typeof DeploymentConfigInUseException.Type;

export const InvalidOperationException = InstanceLimitExceededException;

export type InvalidOperationException = typeof InvalidOperationException.Type;

export const DeleteGitHubAccountTokenInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      tokenName: Schema.optionalKey(Schema.String),
    }),
);

export type DeleteGitHubAccountTokenInput =
  typeof DeleteGitHubAccountTokenInput.Type;

export const DeleteGitHubAccountTokenOutput = DeleteGitHubAccountTokenInput;

export type DeleteGitHubAccountTokenOutput =
  typeof DeleteGitHubAccountTokenOutput.Type;

export const GitHubAccountTokenDoesNotExistException =
  InstanceLimitExceededException;

export type GitHubAccountTokenDoesNotExistException =
  typeof GitHubAccountTokenDoesNotExistException.Type;

export const GitHubAccountTokenNameRequiredException =
  InstanceLimitExceededException;

export type GitHubAccountTokenNameRequiredException =
  typeof GitHubAccountTokenNameRequiredException.Type;

export const InvalidGitHubAccountTokenNameException =
  InstanceLimitExceededException;

export type InvalidGitHubAccountTokenNameException =
  typeof InvalidGitHubAccountTokenNameException.Type;

export const OperationNotSupportedException = InstanceLimitExceededException;

export type OperationNotSupportedException =
  typeof OperationNotSupportedException.Type;

export const ResourceValidationException = InstanceLimitExceededException;

export type ResourceValidationException =
  typeof ResourceValidationException.Type;

export const DeleteResourcesByExternalIdInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      externalId: Schema.optionalKey(Schema.String),
    }),
  );

export type DeleteResourcesByExternalIdInput =
  typeof DeleteResourcesByExternalIdInput.Type;

export const DeregisterOnPremisesInstanceInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      instanceName: Schema.String,
    }),
  );

export type DeregisterOnPremisesInstanceInput =
  typeof DeregisterOnPremisesInstanceInput.Type;

export const GetDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.String,
  }),
);

export type GetDeploymentInput = typeof GetDeploymentInput.Type;

export const GetDeploymentInstanceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.String,
    instanceId: Schema.String,
  }),
);

export type GetDeploymentInstanceInput = typeof GetDeploymentInstanceInput.Type;

export const GetDeploymentTargetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.String,
    targetId: Schema.String,
  }),
);

export type GetDeploymentTargetInput = typeof GetDeploymentTargetInput.Type;

export const GetOnPremisesInstanceInput = DeregisterOnPremisesInstanceInput;

export type GetOnPremisesInstanceInput = typeof GetOnPremisesInstanceInput.Type;

export const BucketNameFilterRequiredException = InstanceLimitExceededException;

export type BucketNameFilterRequiredException =
  typeof BucketNameFilterRequiredException.Type;

export const InvalidBucketNameFilterException = InstanceLimitExceededException;

export type InvalidBucketNameFilterException =
  typeof InvalidBucketNameFilterException.Type;

export const InvalidDeployedStateFilterException =
  InstanceLimitExceededException;

export type InvalidDeployedStateFilterException =
  typeof InvalidDeployedStateFilterException.Type;

export const InvalidKeyPrefixFilterException = InstanceLimitExceededException;

export type InvalidKeyPrefixFilterException =
  typeof InvalidKeyPrefixFilterException.Type;

export const InvalidNextTokenException = InstanceLimitExceededException;

export type InvalidNextTokenException = typeof InvalidNextTokenException.Type;

export const InvalidSortByException = InstanceLimitExceededException;

export type InvalidSortByException = typeof InvalidSortByException.Type;

export const InvalidSortOrderException = InstanceLimitExceededException;

export type InvalidSortOrderException = typeof InvalidSortOrderException.Type;

export const ListApplicationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListApplicationsInput = typeof ListApplicationsInput.Type;

export const ListDeploymentConfigsInput = ListApplicationsInput;

export type ListDeploymentConfigsInput = typeof ListDeploymentConfigsInput.Type;

export const ListDeploymentInstancesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      instancesList: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDeploymentInstancesOutput =
  typeof ListDeploymentInstancesOutput.Type;

export const InvalidDeploymentInstanceTypeException =
  InstanceLimitExceededException;

export type InvalidDeploymentInstanceTypeException =
  typeof InvalidDeploymentInstanceTypeException.Type;

export const InvalidInstanceStatusException = InstanceLimitExceededException;

export type InvalidInstanceStatusException =
  typeof InvalidInstanceStatusException.Type;

export const InvalidInstanceTypeException = InstanceLimitExceededException;

export type InvalidInstanceTypeException =
  typeof InvalidInstanceTypeException.Type;

export const InvalidTargetFilterNameException = InstanceLimitExceededException;

export type InvalidTargetFilterNameException =
  typeof InvalidTargetFilterNameException.Type;

export const ListDeploymentTargetsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      targetIds: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDeploymentTargetsOutput =
  typeof ListDeploymentTargetsOutput.Type;

export const ListDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deployments: Schema.optionalKey(Schema.Array(Schema.String)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDeploymentsOutput = typeof ListDeploymentsOutput.Type;

export const InvalidExternalIdException = InstanceLimitExceededException;

export type InvalidExternalIdException = typeof InvalidExternalIdException.Type;

export const InvalidTimeRangeException = InstanceLimitExceededException;

export type InvalidTimeRangeException = typeof InvalidTimeRangeException.Type;

export const ListGitHubAccountTokenNamesInput = ListApplicationsInput;

export type ListGitHubAccountTokenNamesInput =
  typeof ListGitHubAccountTokenNamesInput.Type;

export const ListGitHubAccountTokenNamesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tokenNameList: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
  );

export type ListGitHubAccountTokenNamesOutput =
  typeof ListGitHubAccountTokenNamesOutput.Type;

export const ListOnPremisesInstancesOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      instanceNames: Schema.optionalKey(Schema.Array(Schema.String)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListOnPremisesInstancesOutput =
  typeof ListOnPremisesInstancesOutput.Type;

export const InvalidRegistrationStatusException =
  InstanceLimitExceededException;

export type InvalidRegistrationStatusException =
  typeof InvalidRegistrationStatusException.Type;

export const InvalidTagFilterException = InstanceLimitExceededException;

export type InvalidTagFilterException = typeof InvalidTagFilterException.Type;

export const ArnNotSupportedException = InstanceLimitExceededException;

export type ArnNotSupportedException = typeof ArnNotSupportedException.Type;

export const InvalidArnException = InstanceLimitExceededException;

export type InvalidArnException = typeof InvalidArnException.Type;

export const ResourceArnRequiredException = InstanceLimitExceededException;

export type ResourceArnRequiredException =
  typeof ResourceArnRequiredException.Type;

export const PutLifecycleEventHookExecutionStatusOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      lifecycleEventHookExecutionId: Schema.optionalKey(Schema.String),
    }),
  );

export type PutLifecycleEventHookExecutionStatusOutput =
  typeof PutLifecycleEventHookExecutionStatusOutput.Type;

export const InvalidLifecycleEventHookExecutionIdException =
  InstanceLimitExceededException;

export type InvalidLifecycleEventHookExecutionIdException =
  typeof InvalidLifecycleEventHookExecutionIdException.Type;

export const InvalidLifecycleEventHookExecutionStatusException =
  InstanceLimitExceededException;

export type InvalidLifecycleEventHookExecutionStatusException =
  typeof InvalidLifecycleEventHookExecutionStatusException.Type;

export const LifecycleEventAlreadyCompletedException =
  InstanceLimitExceededException;

export type LifecycleEventAlreadyCompletedException =
  typeof LifecycleEventAlreadyCompletedException.Type;

export const RegisterOnPremisesInstanceInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      instanceName: Schema.String,
      iamSessionArn: Schema.optionalKey(Schema.String),
      iamUserArn: Schema.optionalKey(Schema.String),
    }),
);

export type RegisterOnPremisesInstanceInput =
  typeof RegisterOnPremisesInstanceInput.Type;

export const IamArnRequiredException = InstanceLimitExceededException;

export type IamArnRequiredException = typeof IamArnRequiredException.Type;

export const IamSessionArnAlreadyRegisteredException =
  InstanceLimitExceededException;

export type IamSessionArnAlreadyRegisteredException =
  typeof IamSessionArnAlreadyRegisteredException.Type;

export const IamUserArnAlreadyRegisteredException =
  InstanceLimitExceededException;

export type IamUserArnAlreadyRegisteredException =
  typeof IamUserArnAlreadyRegisteredException.Type;

export const IamUserArnRequiredException = InstanceLimitExceededException;

export type IamUserArnRequiredException =
  typeof IamUserArnRequiredException.Type;

export const InstanceNameAlreadyRegisteredException =
  InstanceLimitExceededException;

export type InstanceNameAlreadyRegisteredException =
  typeof InstanceNameAlreadyRegisteredException.Type;

export const InvalidIamSessionArnException = InstanceLimitExceededException;

export type InvalidIamSessionArnException =
  typeof InvalidIamSessionArnException.Type;

export const InvalidIamUserArnException = InstanceLimitExceededException;

export type InvalidIamUserArnException = typeof InvalidIamUserArnException.Type;

export const MultipleIamArnsProvidedException = InstanceLimitExceededException;

export type MultipleIamArnsProvidedException =
  typeof MultipleIamArnsProvidedException.Type;

export const SkipWaitTimeForInstanceTerminationInput = CreateDeploymentOutput;

export type SkipWaitTimeForInstanceTerminationInput =
  typeof SkipWaitTimeForInstanceTerminationInput.Type;

export const StopDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.String,
    autoRollbackEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type StopDeploymentInput = typeof StopDeploymentInput.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ApplicationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "ApplicationName" }),
  ),
);

export type ApplicationName = typeof ApplicationName.Type;

export const DeploymentGroupName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "DeploymentGroupName" }),
  ),
);

export type DeploymentGroupName = typeof DeploymentGroupName.Type;

export const DeploymentWaitType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("READY_WAIT"),
    Schema.Literal("TERMINATION_WAIT"),
  ]).annotate({ identifier: "DeploymentWaitType" }),
);

export type DeploymentWaitType = typeof DeploymentWaitType.Type;

export const ComputePlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Server"),
    Schema.Literal("Lambda"),
    Schema.Literal("ECS"),
  ]).annotate({ identifier: "ComputePlatform" }),
);

export type ComputePlatform = typeof ComputePlatform.Type;

export const DeploymentConfigName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
    schemaPattern.annotate({ identifier: "DeploymentConfigName" }),
  ),
);

export type DeploymentConfigName = typeof DeploymentConfigName.Type;

export const FileExistsBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DISALLOW"),
    Schema.Literal("OVERWRITE"),
    Schema.Literal("RETAIN"),
  ]).annotate({ identifier: "FileExistsBehavior" }),
);

export type FileExistsBehavior = typeof FileExistsBehavior.Type;

export const DeploymentMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STANDARD"),
    Schema.Literal("RESTART"),
  ]).annotate({ identifier: "DeploymentMode" }),
);

export type DeploymentMode = typeof DeploymentMode.Type;

export const OutdatedInstancesStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("UPDATE"), Schema.Literal("IGNORE")]).annotate({
    identifier: "OutdatedInstancesStrategy",
  }),
);

export type OutdatedInstancesStrategy = typeof OutdatedInstancesStrategy.Type;

export const ECSService = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    serviceName: Schema.optionalKey(Schema.String),
    clusterName: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ECSService" }),
);

export type ECSService = typeof ECSService.Type;

export const AutoScalingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
    hook: Schema.optionalKey(Schema.String),
    terminationHook: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AutoScalingGroup" }),
);

export type AutoScalingGroup = typeof AutoScalingGroup.Type;

export const ApplicationRevisionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("registerTime"),
    Schema.Literal("firstUsedTime"),
    Schema.Literal("lastUsedTime"),
  ]).annotate({ identifier: "ApplicationRevisionSortBy" }),
);

export type ApplicationRevisionSortBy = typeof ApplicationRevisionSortBy.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ascending"),
    Schema.Literal("descending"),
  ]).annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const ListStateFilterAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("include"),
    Schema.Literal("exclude"),
    Schema.Literal("ignore"),
  ]).annotate({ identifier: "ListStateFilterAction" }),
);

export type ListStateFilterAction = typeof ListStateFilterAction.Type;

export const InstanceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
    Schema.Literal("Skipped"),
    Schema.Literal("Unknown"),
    Schema.Literal("Ready"),
  ]).annotate({ identifier: "InstanceStatus" }),
);

export type InstanceStatus = typeof InstanceStatus.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Blue"), Schema.Literal("Green")]).annotate({
    identifier: "InstanceType",
  }),
);

export type InstanceType = typeof InstanceType.Type;

export const TargetFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.Array(Schema.String)).check(
    Schema.isPropertyNames(
      Schema.Union([
        Schema.Literal("TargetStatus"),
        Schema.Literal("ServerInstanceLabel"),
      ]),
    ).annotate({
      identifier: "TargetFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TargetFilters = typeof TargetFilters.Type;

export const DeploymentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Created"),
    Schema.Literal("Queued"),
    Schema.Literal("InProgress"),
    Schema.Literal("Baking"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
    Schema.Literal("Stopped"),
    Schema.Literal("Ready"),
  ]).annotate({ identifier: "DeploymentStatus" }),
);

export type DeploymentStatus = typeof DeploymentStatus.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    start: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    end: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const RegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Registered"),
    Schema.Literal("Deregistered"),
  ]).annotate({ identifier: "RegistrationStatus" }),
);

export type RegistrationStatus = typeof RegistrationStatus.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1011).annotate({
      identifier: "Arn",
      expected: "a string with at most 1011 code points",
    }),
  ),
);

export type Arn = typeof Arn.Type;

export const LifecycleEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
    Schema.Literal("Skipped"),
    Schema.Literal("Unknown"),
  ]).annotate({ identifier: "LifecycleEventStatus" }),
);

export type LifecycleEventStatus = typeof LifecycleEventStatus.Type;

export const StopStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("Succeeded"),
  ]).annotate({ identifier: "StopStatus" }),
);

export type StopStatus = typeof StopStatus.Type;

export const RevisionLocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("S3"),
    Schema.Literal("GitHub"),
    Schema.Literal("String"),
    Schema.Literal("AppSpecContent"),
  ]).annotate({ identifier: "RevisionLocationType" }),
);

export type RevisionLocationType = typeof RevisionLocationType.Type;

export const GitHubLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    repository: Schema.optionalKey(Schema.String),
    commitId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "GitHubLocation" }),
);

export type GitHubLocation = typeof GitHubLocation.Type;

export const RawString = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    content: Schema.optionalKey(Schema.String),
    sha256: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RawString" }),
);

export type RawString = typeof RawString.Type;

export const AppSpecContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    content: Schema.optionalKey(Schema.String),
    sha256: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AppSpecContent" }),
);

export type AppSpecContent = typeof AppSpecContent.Type;

export const DeploymentTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("InstanceTarget"),
    Schema.Literal("LambdaTarget"),
    Schema.Literal("ECSTarget"),
    Schema.Literal("CloudFormationTarget"),
  ]).annotate({ identifier: "DeploymentTargetType" }),
);

export type DeploymentTargetType = typeof DeploymentTargetType.Type;

export const DeploymentOverview = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Pending: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    InProgress: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Succeeded: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Failed: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Skipped: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Ready: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DeploymentOverview" }),
);

export type DeploymentOverview = typeof DeploymentOverview.Type;

export const DeploymentCreator = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("user"),
    Schema.Literal("autoscaling"),
    Schema.Literal("codeDeployRollback"),
    Schema.Literal("CodeDeploy"),
    Schema.Literal("CodeDeployAutoUpdate"),
    Schema.Literal("CloudFormation"),
    Schema.Literal("CloudFormationRollback"),
    Schema.Literal("autoscalingTermination"),
  ]).annotate({ identifier: "DeploymentCreator" }),
);

export type DeploymentCreator = typeof DeploymentCreator.Type;

export const RollbackInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    rollbackDeploymentId: Schema.optionalKey(Schema.String),
    rollbackTriggeringDeploymentId: Schema.optionalKey(Schema.String),
    rollbackMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RollbackInfo" }),
);

export type RollbackInfo = typeof RollbackInfo.Type;

export const RelatedDeployments = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    autoUpdateOutdatedInstancesRootDeploymentId: Schema.optionalKey(
      Schema.String,
    ),
    autoUpdateOutdatedInstancesDeploymentIds: Schema.optionalKey(
      Schema.Array(Schema.String),
    ),
  }).annotate({ identifier: "RelatedDeployments" }),
);

export type RelatedDeployments = typeof RelatedDeployments.Type;

export const AutoRollbackEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DEPLOYMENT_FAILURE"),
    Schema.Literal("DEPLOYMENT_STOP_ON_ALARM"),
    Schema.Literal("DEPLOYMENT_STOP_ON_REQUEST"),
  ]).annotate({ identifier: "AutoRollbackEvent" }),
);

export type AutoRollbackEvent = typeof AutoRollbackEvent.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = typeof Alarm.Type;

export const AutoScalingGroupProcess = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Terminate"),
    Schema.Literal("AZRebalance"),
    Schema.Literal("InstanceRefresh"),
    Schema.Literal("ScheduledActions"),
  ]).annotate({ identifier: "AutoScalingGroupProcess" }),
);

export type AutoScalingGroupProcess = typeof AutoScalingGroupProcess.Type;

export const MinimumHealthyHostsType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("HOST_COUNT"),
    Schema.Literal("FLEET_PERCENT"),
  ]).annotate({ identifier: "MinimumHealthyHostsType" }),
);

export type MinimumHealthyHostsType = typeof MinimumHealthyHostsType.Type;

export const TrafficRoutingType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TimeBasedCanary"),
    Schema.Literal("TimeBasedLinear"),
    Schema.Literal("AllAtOnce"),
  ]).annotate({ identifier: "TrafficRoutingType" }),
);

export type TrafficRoutingType = typeof TrafficRoutingType.Type;

export const TimeBasedCanary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    canaryPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    canaryInterval: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "TimeBasedCanary" }),
);

export type TimeBasedCanary = typeof TimeBasedCanary.Type;

export const TimeBasedLinear = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    linearPercentage: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    linearInterval: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "TimeBasedLinear" }),
);

export type TimeBasedLinear = typeof TimeBasedLinear.Type;

export const EC2TagFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("KEY_ONLY"),
    Schema.Literal("VALUE_ONLY"),
    Schema.Literal("KEY_AND_VALUE"),
  ]).annotate({ identifier: "EC2TagFilterType" }),
);

export type EC2TagFilterType = typeof EC2TagFilterType.Type;

export const TagFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("KEY_ONLY"),
    Schema.Literal("VALUE_ONLY"),
    Schema.Literal("KEY_AND_VALUE"),
  ]).annotate({ identifier: "TagFilterType" }),
);

export type TagFilterType = typeof TagFilterType.Type;

export const TriggerEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("DeploymentStart"),
    Schema.Literal("DeploymentSuccess"),
    Schema.Literal("DeploymentFailure"),
    Schema.Literal("DeploymentStop"),
    Schema.Literal("DeploymentRollback"),
    Schema.Literal("DeploymentReady"),
    Schema.Literal("InstanceStart"),
    Schema.Literal("InstanceSuccess"),
    Schema.Literal("InstanceFailure"),
    Schema.Literal("InstanceReady"),
  ]).annotate({ identifier: "TriggerEventType" }),
);

export type TriggerEventType = typeof TriggerEventType.Type;

export const DeploymentType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("IN_PLACE"),
    Schema.Literal("BLUE_GREEN"),
  ]).annotate({ identifier: "DeploymentType" }),
);

export type DeploymentType = typeof DeploymentType.Type;

export const DeploymentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("WITH_TRAFFIC_CONTROL"),
    Schema.Literal("WITHOUT_TRAFFIC_CONTROL"),
  ]).annotate({ identifier: "DeploymentOption" }),
);

export type DeploymentOption = typeof DeploymentOption.Type;

export const ELBInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ELBInfo" }),
);

export type ELBInfo = typeof ELBInfo.Type;

export const TargetGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TargetGroupInfo" }),
);

export type TargetGroupInfo = typeof TargetGroupInfo.Type;

export const BundleType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("tar"),
    Schema.Literal("tgz"),
    Schema.Literal("zip"),
    Schema.Literal("YAML"),
    Schema.Literal("JSON"),
  ]).annotate({ identifier: "BundleType" }),
);

export type BundleType = typeof BundleType.Type;

export const TargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Pending"),
    Schema.Literal("InProgress"),
    Schema.Literal("Succeeded"),
    Schema.Literal("Failed"),
    Schema.Literal("Skipped"),
    Schema.Literal("Unknown"),
    Schema.Literal("Ready"),
  ]).annotate({ identifier: "TargetStatus" }),
);

export type TargetStatus = typeof TargetStatus.Type;

export const TargetLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("Blue"), Schema.Literal("Green")]).annotate({
    identifier: "TargetLabel",
  }),
);

export type TargetLabel = typeof TargetLabel.Type;

export const LambdaFunctionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    functionName: Schema.optionalKey(Schema.String),
    functionAlias: Schema.optionalKey(Schema.String),
    currentVersion: Schema.optionalKey(Schema.String),
    targetVersion: Schema.optionalKey(Schema.String),
    targetVersionWeight: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "LambdaFunctionInfo" }),
);

export type LambdaFunctionInfo = typeof LambdaFunctionInfo.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("AGENT_ISSUE"),
    Schema.Literal("ALARM_ACTIVE"),
    Schema.Literal("APPLICATION_MISSING"),
    Schema.Literal("AUTOSCALING_VALIDATION_ERROR"),
    Schema.Literal("AUTO_SCALING_CONFIGURATION"),
    Schema.Literal("AUTO_SCALING_IAM_ROLE_PERMISSIONS"),
    Schema.Literal("CODEDEPLOY_RESOURCE_CANNOT_BE_FOUND"),
    Schema.Literal("CUSTOMER_APPLICATION_UNHEALTHY"),
    Schema.Literal("DEPLOYMENT_GROUP_MISSING"),
    Schema.Literal("ECS_UPDATE_ERROR"),
    Schema.Literal("ELASTIC_LOAD_BALANCING_INVALID"),
    Schema.Literal("ELB_INVALID_INSTANCE"),
    Schema.Literal("HEALTH_CONSTRAINTS"),
    Schema.Literal("HEALTH_CONSTRAINTS_INVALID"),
    Schema.Literal("HOOK_EXECUTION_FAILURE"),
    Schema.Literal("IAM_ROLE_MISSING"),
    Schema.Literal("IAM_ROLE_PERMISSIONS"),
    Schema.Literal("INTERNAL_ERROR"),
    Schema.Literal("INVALID_ECS_SERVICE"),
    Schema.Literal("INVALID_LAMBDA_CONFIGURATION"),
    Schema.Literal("INVALID_LAMBDA_FUNCTION"),
    Schema.Literal("INVALID_REVISION"),
    Schema.Literal("MANUAL_STOP"),
    Schema.Literal("MISSING_BLUE_GREEN_DEPLOYMENT_CONFIGURATION"),
    Schema.Literal("MISSING_ELB_INFORMATION"),
    Schema.Literal("MISSING_GITHUB_TOKEN"),
    Schema.Literal("NO_EC2_SUBSCRIPTION"),
    Schema.Literal("NO_INSTANCES"),
    Schema.Literal("OVER_MAX_INSTANCES"),
    Schema.Literal("RESOURCE_LIMIT_EXCEEDED"),
    Schema.Literal("REVISION_MISSING"),
    Schema.Literal("THROTTLED"),
    Schema.Literal("TIMEOUT"),
    Schema.Literal("CLOUDFORMATION_STACK_FAILURE"),
  ]).annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const MinimumHealthyHostsPerZoneType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("HOST_COUNT"),
      Schema.Literal("FLEET_PERCENT"),
    ]).annotate({ identifier: "MinimumHealthyHostsPerZoneType" }),
);

export type MinimumHealthyHostsPerZoneType =
  typeof MinimumHealthyHostsPerZoneType.Type;

export const InstanceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("TERMINATE"),
    Schema.Literal("KEEP_ALIVE"),
  ]).annotate({ identifier: "InstanceAction" }),
);

export type InstanceAction = typeof InstanceAction.Type;

export const DeploymentReadyAction = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CONTINUE_DEPLOYMENT"),
    Schema.Literal("STOP_DEPLOYMENT"),
  ]).annotate({ identifier: "DeploymentReadyAction" }),
);

export type DeploymentReadyAction = typeof DeploymentReadyAction.Type;

export const GreenFleetProvisioningAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("DISCOVER_EXISTING"),
      Schema.Literal("COPY_AUTO_SCALING_GROUP"),
    ]).annotate({ identifier: "GreenFleetProvisioningAction" }),
);

export type GreenFleetProvisioningAction =
  typeof GreenFleetProvisioningAction.Type;

export const TrafficRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    listenerArns: Schema.optionalKey(Schema.Array(Schema.String)),
  }).annotate({ identifier: "TrafficRoute" }),
);

export type TrafficRoute = typeof TrafficRoute.Type;

export const LifecycleErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("Success"),
    Schema.Literal("ScriptMissing"),
    Schema.Literal("ScriptNotExecutable"),
    Schema.Literal("ScriptTimedOut"),
    Schema.Literal("ScriptFailed"),
    Schema.Literal("UnknownError"),
  ]).annotate({ identifier: "LifecycleErrorCode" }),
);

export type LifecycleErrorCode = typeof LifecycleErrorCode.Type;

export const AddTagsToOnPremisesInstancesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tags: Schema.Array(Tag),
      instanceNames: Schema.Array(Schema.String),
    }),
  );

export type AddTagsToOnPremisesInstancesInput =
  typeof AddTagsToOnPremisesInstancesInput.Type;

export const ListTagsForResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsForResourceOutput = typeof ListTagsForResourceOutput.Type;

export const RemoveTagsFromOnPremisesInstancesInput =
  AddTagsToOnPremisesInstancesInput;

export type RemoveTagsFromOnPremisesInstancesInput =
  typeof RemoveTagsFromOnPremisesInstancesInput.Type;

export const InstanceInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    instanceName: Schema.optionalKey(Schema.String),
    iamSessionArn: Schema.optionalKey(Schema.String),
    iamUserArn: Schema.optionalKey(Schema.String),
    instanceArn: Schema.optionalKey(Schema.String),
    registerTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deregisterTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }).annotate({ identifier: "InstanceInfo" }),
);

export type InstanceInfo = typeof InstanceInfo.Type;

export const BatchGetApplicationsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationNames: Schema.Array(ApplicationName),
  }),
);

export type BatchGetApplicationsInput = typeof BatchGetApplicationsInput.Type;

export const DeleteApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
  }),
);

export type DeleteApplicationInput = typeof DeleteApplicationInput.Type;

export const GetApplicationInput = DeleteApplicationInput;

export type GetApplicationInput = typeof GetApplicationInput.Type;

export const ListApplicationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applications: Schema.optionalKey(Schema.Array(ApplicationName)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListApplicationsOutput = typeof ListApplicationsOutput.Type;

export const ListDeploymentGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDeploymentGroupsInput = typeof ListDeploymentGroupsInput.Type;

export const UpdateApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: Schema.optionalKey(ApplicationName),
    newApplicationName: Schema.optionalKey(ApplicationName),
  }),
);

export type UpdateApplicationInput = typeof UpdateApplicationInput.Type;

export const BatchGetDeploymentGroupsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      applicationName: ApplicationName,
      deploymentGroupNames: Schema.Array(DeploymentGroupName),
    }),
);

export type BatchGetDeploymentGroupsInput =
  typeof BatchGetDeploymentGroupsInput.Type;

export const DeleteDeploymentGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
    deploymentGroupName: DeploymentGroupName,
  }),
);

export type DeleteDeploymentGroupInput = typeof DeleteDeploymentGroupInput.Type;

export const GetDeploymentGroupInput = DeleteDeploymentGroupInput;

export type GetDeploymentGroupInput = typeof GetDeploymentGroupInput.Type;

export const ListDeploymentGroupsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: Schema.optionalKey(ApplicationName),
    deploymentGroups: Schema.optionalKey(Schema.Array(DeploymentGroupName)),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDeploymentGroupsOutput = typeof ListDeploymentGroupsOutput.Type;

export const GenericRevisionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    deploymentGroups: Schema.optionalKey(Schema.Array(DeploymentGroupName)),
    firstUsedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lastUsedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    registerTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "GenericRevisionInfo" }),
);

export type GenericRevisionInfo = typeof GenericRevisionInfo.Type;

export const ContinueDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    deploymentWaitType: Schema.optionalKey(DeploymentWaitType),
  }),
);

export type ContinueDeploymentInput = typeof ContinueDeploymentInput.Type;

export const CreateApplicationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
    computePlatform: Schema.optionalKey(ComputePlatform),
    tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreateApplicationInput = typeof CreateApplicationInput.Type;

export const ApplicationInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationId: Schema.optionalKey(Schema.String),
    applicationName: Schema.optionalKey(ApplicationName),
    createTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    linkedToGitHub: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    gitHubAccountName: Schema.optionalKey(Schema.String),
    computePlatform: Schema.optionalKey(ComputePlatform),
  }).annotate({ identifier: "ApplicationInfo" }),
);

export type ApplicationInfo = typeof ApplicationInfo.Type;

export const DeleteDeploymentConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentConfigName: DeploymentConfigName,
    }),
);

export type DeleteDeploymentConfigInput =
  typeof DeleteDeploymentConfigInput.Type;

export const GetDeploymentConfigInput = DeleteDeploymentConfigInput;

export type GetDeploymentConfigInput = typeof GetDeploymentConfigInput.Type;

export const ListDeploymentConfigsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentConfigsList: Schema.optionalKey(
        Schema.Array(DeploymentConfigName),
      ),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListDeploymentConfigsOutput =
  typeof ListDeploymentConfigsOutput.Type;

export const DeleteDeploymentGroupOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      hooksNotCleanedUp: Schema.optionalKey(Schema.Array(AutoScalingGroup)),
    }),
);

export type DeleteDeploymentGroupOutput =
  typeof DeleteDeploymentGroupOutput.Type;

export const UpdateDeploymentGroupOutput = DeleteDeploymentGroupOutput;

export type UpdateDeploymentGroupOutput =
  typeof UpdateDeploymentGroupOutput.Type;

export const ListApplicationRevisionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      applicationName: ApplicationName,
      sortBy: Schema.optionalKey(ApplicationRevisionSortBy),
      sortOrder: Schema.optionalKey(SortOrder),
      s3Bucket: Schema.optionalKey(Schema.String),
      s3KeyPrefix: Schema.optionalKey(Schema.String),
      deployed: Schema.optionalKey(ListStateFilterAction),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListApplicationRevisionsInput =
  typeof ListApplicationRevisionsInput.Type;

export const ListDeploymentInstancesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentId: Schema.String,
      nextToken: Schema.optionalKey(Schema.String),
      instanceStatusFilter: Schema.optionalKey(Schema.Array(InstanceStatus)),
      instanceTypeFilter: Schema.optionalKey(Schema.Array(InstanceType)),
    }),
);

export type ListDeploymentInstancesInput =
  typeof ListDeploymentInstancesInput.Type;

export const ListDeploymentTargetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.String,
    nextToken: Schema.optionalKey(Schema.String),
    targetFilters: Schema.optionalKey(TargetFilters),
  }),
);

export type ListDeploymentTargetsInput = typeof ListDeploymentTargetsInput.Type;

export const LastDeploymentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(DeploymentStatus),
    endTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    createTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "LastDeploymentInfo" }),
);

export type LastDeploymentInfo = typeof LastDeploymentInfo.Type;

export const ListDeploymentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: Schema.optionalKey(ApplicationName),
    deploymentGroupName: Schema.optionalKey(DeploymentGroupName),
    externalId: Schema.optionalKey(Schema.String),
    includeOnlyStatuses: Schema.optionalKey(Schema.Array(DeploymentStatus)),
    createTimeRange: Schema.optionalKey(TimeRange),
    nextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListDeploymentsInput = typeof ListDeploymentsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
    NextToken: Schema.optionalKey(Schema.String),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Arn,
    TagKeys: Schema.Array(Schema.String),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const PutLifecycleEventHookExecutionStatusInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      deploymentId: Schema.optionalKey(Schema.String),
      lifecycleEventHookExecutionId: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(LifecycleEventStatus),
    }),
  );

export type PutLifecycleEventHookExecutionStatusInput =
  typeof PutLifecycleEventHookExecutionStatusInput.Type;

export const StopDeploymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    status: Schema.optionalKey(StopStatus),
    statusMessage: Schema.optionalKey(Schema.String),
  }),
);

export type StopDeploymentOutput = typeof StopDeploymentOutput.Type;

export const AutoRollbackConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    events: Schema.optionalKey(Schema.Array(AutoRollbackEvent)),
  }).annotate({ identifier: "AutoRollbackConfiguration" }),
);

export type AutoRollbackConfiguration = typeof AutoRollbackConfiguration.Type;

export const AlarmConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    ignorePollAlarmFailure: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    alarms: Schema.optionalKey(Schema.Array(Alarm)),
  }).annotate({ identifier: "AlarmConfiguration" }),
);

export type AlarmConfiguration = typeof AlarmConfiguration.Type;

export const EC2DeploymentOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    autoScalingGroupProcessesToSuspend: Schema.optionalKey(
      Schema.Array(AutoScalingGroupProcess).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
    ),
  }).annotate({ identifier: "EC2DeploymentOptions" }),
);

export type EC2DeploymentOptions = typeof EC2DeploymentOptions.Type;

export const MinimumHealthyHosts = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(MinimumHealthyHostsType),
    value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "MinimumHealthyHosts" }),
);

export type MinimumHealthyHosts = typeof MinimumHealthyHosts.Type;

export const TrafficRoutingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(TrafficRoutingType),
    timeBasedCanary: Schema.optionalKey(TimeBasedCanary),
    timeBasedLinear: Schema.optionalKey(TimeBasedLinear),
  }).annotate({ identifier: "TrafficRoutingConfig" }),
);

export type TrafficRoutingConfig = typeof TrafficRoutingConfig.Type;

export const EC2TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
    Type: Schema.optionalKey(EC2TagFilterType),
  }).annotate({ identifier: "EC2TagFilter" }),
);

export type EC2TagFilter = typeof EC2TagFilter.Type;

export const TagFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
    Type: Schema.optionalKey(TagFilterType),
  }).annotate({ identifier: "TagFilter" }),
);

export type TagFilter = typeof TagFilter.Type;

export const TriggerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    triggerName: Schema.optionalKey(Schema.String),
    triggerTargetArn: Schema.optionalKey(Schema.String),
    triggerEvents: Schema.optionalKey(Schema.Array(TriggerEventType)),
  }).annotate({ identifier: "TriggerConfig" }),
);

export type TriggerConfig = typeof TriggerConfig.Type;

export const DeploymentStyle = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentType: Schema.optionalKey(DeploymentType),
    deploymentOption: Schema.optionalKey(DeploymentOption),
  }).annotate({ identifier: "DeploymentStyle" }),
);

export type DeploymentStyle = typeof DeploymentStyle.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    bucket: Schema.optionalKey(Schema.String),
    key: Schema.optionalKey(Schema.String),
    bundleType: Schema.optionalKey(BundleType),
    version: Schema.optionalKey(Schema.String),
    eTag: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const ECSTaskSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    identifer: Schema.optionalKey(Schema.String),
    desiredCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    pendingCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    runningCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    status: Schema.optionalKey(Schema.String),
    trafficWeight: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    targetGroup: Schema.optionalKey(TargetGroupInfo),
    taskSetLabel: Schema.optionalKey(TargetLabel),
  }).annotate({ identifier: "ECSTaskSet" }),
);

export type ECSTaskSet = typeof ECSTaskSet.Type;

export const ErrorInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    code: Schema.optionalKey(ErrorCode),
    message: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ErrorInformation" }),
);

export type ErrorInformation = typeof ErrorInformation.Type;

export const MinimumHealthyHostsPerZone = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(MinimumHealthyHostsPerZoneType),
    value: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "MinimumHealthyHostsPerZone" }),
);

export type MinimumHealthyHostsPerZone = typeof MinimumHealthyHostsPerZone.Type;

export const BlueInstanceTerminationOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      action: Schema.optionalKey(InstanceAction),
      terminationWaitTimeInMinutes: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
        ),
      ),
    }).annotate({ identifier: "BlueInstanceTerminationOption" }),
);

export type BlueInstanceTerminationOption =
  typeof BlueInstanceTerminationOption.Type;

export const DeploymentReadyOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    actionOnTimeout: Schema.optionalKey(DeploymentReadyAction),
    waitTimeInMinutes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "DeploymentReadyOption" }),
);

export type DeploymentReadyOption = typeof DeploymentReadyOption.Type;

export const GreenFleetProvisioningOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      action: Schema.optionalKey(GreenFleetProvisioningAction),
    }).annotate({ identifier: "GreenFleetProvisioningOption" }),
);

export type GreenFleetProvisioningOption =
  typeof GreenFleetProvisioningOption.Type;

export const TargetGroupPairInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    targetGroups: Schema.optionalKey(Schema.Array(TargetGroupInfo)),
    prodTrafficRoute: Schema.optionalKey(TrafficRoute),
    testTrafficRoute: Schema.optionalKey(TrafficRoute),
  }).annotate({ identifier: "TargetGroupPairInfo" }),
);

export type TargetGroupPairInfo = typeof TargetGroupPairInfo.Type;

export const Diagnostics = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    errorCode: Schema.optionalKey(LifecycleErrorCode),
    scriptName: Schema.optionalKey(Schema.String),
    message: Schema.optionalKey(Schema.String),
    logTail: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Diagnostics" }),
);

export type Diagnostics = typeof Diagnostics.Type;

export const BatchGetOnPremisesInstancesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      instanceInfos: Schema.optionalKey(Schema.Array(InstanceInfo)),
    }),
  );

export type BatchGetOnPremisesInstancesOutput =
  typeof BatchGetOnPremisesInstancesOutput.Type;

export const GetOnPremisesInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      instanceInfo: Schema.optionalKey(InstanceInfo),
    }),
);

export type GetOnPremisesInstanceOutput =
  typeof GetOnPremisesInstanceOutput.Type;

export const BatchGetApplicationsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationsInfo: Schema.optionalKey(Schema.Array(ApplicationInfo)),
  }),
);

export type BatchGetApplicationsOutput = typeof BatchGetApplicationsOutput.Type;

export const GetApplicationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    application: Schema.optionalKey(ApplicationInfo),
  }),
);

export type GetApplicationOutput = typeof GetApplicationOutput.Type;

export const EC2TagSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ec2TagSetList: Schema.optionalKey(Schema.Array(Schema.Array(EC2TagFilter))),
  }).annotate({ identifier: "EC2TagSet" }),
);

export type EC2TagSet = typeof EC2TagSet.Type;

export const ListOnPremisesInstancesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      registrationStatus: Schema.optionalKey(RegistrationStatus),
      tagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListOnPremisesInstancesInput =
  typeof ListOnPremisesInstancesInput.Type;

export const OnPremisesTagSet = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    onPremisesTagSetList: Schema.optionalKey(
      Schema.Array(Schema.Array(TagFilter)),
    ),
  }).annotate({ identifier: "OnPremisesTagSet" }),
);

export type OnPremisesTagSet = typeof OnPremisesTagSet.Type;

export const RevisionLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    revisionType: Schema.optionalKey(RevisionLocationType),
    s3Location: Schema.optionalKey(S3Location),
    gitHubLocation: Schema.optionalKey(GitHubLocation),
    string: Schema.optionalKey(RawString),
    appSpecContent: Schema.optionalKey(AppSpecContent),
  }).annotate({ identifier: "RevisionLocation" }),
);

export type RevisionLocation = typeof RevisionLocation.Type;

export const ZonalConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    firstZoneMonitorDurationInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    monitorDurationInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    minimumHealthyHostsPerZone: Schema.optionalKey(MinimumHealthyHostsPerZone),
  }).annotate({ identifier: "ZonalConfig" }),
);

export type ZonalConfig = typeof ZonalConfig.Type;

export const BlueGreenDeploymentConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      terminateBlueInstancesOnDeploymentSuccess: Schema.optionalKey(
        BlueInstanceTerminationOption,
      ),
      deploymentReadyOption: Schema.optionalKey(DeploymentReadyOption),
      greenFleetProvisioningOption: Schema.optionalKey(
        GreenFleetProvisioningOption,
      ),
    }).annotate({ identifier: "BlueGreenDeploymentConfiguration" }),
  );

export type BlueGreenDeploymentConfiguration =
  typeof BlueGreenDeploymentConfiguration.Type;

export const LoadBalancerInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    elbInfoList: Schema.optionalKey(Schema.Array(ELBInfo)),
    targetGroupInfoList: Schema.optionalKey(Schema.Array(TargetGroupInfo)),
    targetGroupPairInfoList: Schema.optionalKey(
      Schema.Array(TargetGroupPairInfo),
    ),
  }).annotate({ identifier: "LoadBalancerInfo" }),
);

export type LoadBalancerInfo = typeof LoadBalancerInfo.Type;

export const LifecycleEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    lifecycleEventName: Schema.optionalKey(Schema.String),
    diagnostics: Schema.optionalKey(Diagnostics),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    endTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    status: Schema.optionalKey(LifecycleEventStatus),
  }).annotate({ identifier: "LifecycleEvent" }),
);

export type LifecycleEvent = typeof LifecycleEvent.Type;

export const TargetInstances = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    tagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
    autoScalingGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    ec2TagSet: Schema.optionalKey(EC2TagSet),
  }).annotate({ identifier: "TargetInstances" }),
);

export type TargetInstances = typeof TargetInstances.Type;

export const BatchGetApplicationRevisionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      applicationName: ApplicationName,
      revisions: Schema.Array(RevisionLocation),
    }),
  );

export type BatchGetApplicationRevisionsInput =
  typeof BatchGetApplicationRevisionsInput.Type;

export const GetApplicationRevisionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      applicationName: ApplicationName,
      revision: RevisionLocation,
    }),
);

export type GetApplicationRevisionInput =
  typeof GetApplicationRevisionInput.Type;

export const GetApplicationRevisionOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      applicationName: Schema.optionalKey(ApplicationName),
      revision: Schema.optionalKey(RevisionLocation),
      revisionInfo: Schema.optionalKey(GenericRevisionInfo),
    }),
);

export type GetApplicationRevisionOutput =
  typeof GetApplicationRevisionOutput.Type;

export const ListApplicationRevisionsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      revisions: Schema.optionalKey(Schema.Array(RevisionLocation)),
      nextToken: Schema.optionalKey(Schema.String),
    }),
);

export type ListApplicationRevisionsOutput =
  typeof ListApplicationRevisionsOutput.Type;

export const RegisterApplicationRevisionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      applicationName: ApplicationName,
      description: Schema.optionalKey(Schema.String),
      revision: RevisionLocation,
    }),
  );

export type RegisterApplicationRevisionInput =
  typeof RegisterApplicationRevisionInput.Type;

export const RevisionInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    revisionLocation: Schema.optionalKey(RevisionLocation),
    genericRevisionInfo: Schema.optionalKey(GenericRevisionInfo),
  }).annotate({ identifier: "RevisionInfo" }),
);

export type RevisionInfo = typeof RevisionInfo.Type;

export const CreateDeploymentConfigInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentConfigName: DeploymentConfigName,
      minimumHealthyHosts: Schema.optionalKey(MinimumHealthyHosts),
      trafficRoutingConfig: Schema.optionalKey(TrafficRoutingConfig),
      computePlatform: Schema.optionalKey(ComputePlatform),
      zonalConfig: Schema.optionalKey(ZonalConfig),
    }),
);

export type CreateDeploymentConfigInput =
  typeof CreateDeploymentConfigInput.Type;

export const DeploymentConfigInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentConfigId: Schema.optionalKey(Schema.String),
    deploymentConfigName: Schema.optionalKey(DeploymentConfigName),
    minimumHealthyHosts: Schema.optionalKey(MinimumHealthyHosts),
    createTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    computePlatform: Schema.optionalKey(ComputePlatform),
    trafficRoutingConfig: Schema.optionalKey(TrafficRoutingConfig),
    zonalConfig: Schema.optionalKey(ZonalConfig),
  }).annotate({ identifier: "DeploymentConfigInfo" }),
);

export type DeploymentConfigInfo = typeof DeploymentConfigInfo.Type;

export const CreateDeploymentGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
    deploymentGroupName: DeploymentGroupName,
    deploymentConfigName: Schema.optionalKey(DeploymentConfigName),
    ec2TagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
    onPremisesInstanceTagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
    autoScalingGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    serviceRoleArn: Schema.String,
    triggerConfigurations: Schema.optionalKey(Schema.Array(TriggerConfig)),
    alarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
    outdatedInstancesStrategy: Schema.optionalKey(OutdatedInstancesStrategy),
    deploymentStyle: Schema.optionalKey(DeploymentStyle),
    blueGreenDeploymentConfiguration: Schema.optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
    ec2TagSet: Schema.optionalKey(EC2TagSet),
    ecsServices: Schema.optionalKey(Schema.Array(ECSService)),
    onPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
    tags: Schema.optionalKey(Schema.Array(Tag)),
    ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
    terminationHookEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateDeploymentGroupInput = typeof CreateDeploymentGroupInput.Type;

export const UpdateDeploymentGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
    currentDeploymentGroupName: DeploymentGroupName,
    newDeploymentGroupName: Schema.optionalKey(DeploymentGroupName),
    deploymentConfigName: Schema.optionalKey(DeploymentConfigName),
    ec2TagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
    onPremisesInstanceTagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
    autoScalingGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    serviceRoleArn: Schema.optionalKey(Schema.String),
    triggerConfigurations: Schema.optionalKey(Schema.Array(TriggerConfig)),
    alarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
    outdatedInstancesStrategy: Schema.optionalKey(OutdatedInstancesStrategy),
    deploymentStyle: Schema.optionalKey(DeploymentStyle),
    blueGreenDeploymentConfiguration: Schema.optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
    ec2TagSet: Schema.optionalKey(EC2TagSet),
    ecsServices: Schema.optionalKey(Schema.Array(ECSService)),
    onPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
    ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
    terminationHookEnabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateDeploymentGroupInput = typeof UpdateDeploymentGroupInput.Type;

export const DeploymentGroupInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: Schema.optionalKey(ApplicationName),
    deploymentGroupId: Schema.optionalKey(Schema.String),
    deploymentGroupName: Schema.optionalKey(DeploymentGroupName),
    deploymentConfigName: Schema.optionalKey(DeploymentConfigName),
    ec2TagFilters: Schema.optionalKey(Schema.Array(EC2TagFilter)),
    onPremisesInstanceTagFilters: Schema.optionalKey(Schema.Array(TagFilter)),
    autoScalingGroups: Schema.optionalKey(Schema.Array(AutoScalingGroup)),
    serviceRoleArn: Schema.optionalKey(Schema.String),
    targetRevision: Schema.optionalKey(RevisionLocation),
    triggerConfigurations: Schema.optionalKey(Schema.Array(TriggerConfig)),
    alarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
    deploymentStyle: Schema.optionalKey(DeploymentStyle),
    outdatedInstancesStrategy: Schema.optionalKey(OutdatedInstancesStrategy),
    blueGreenDeploymentConfiguration: Schema.optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
    lastSuccessfulDeployment: Schema.optionalKey(LastDeploymentInfo),
    lastAttemptedDeployment: Schema.optionalKey(LastDeploymentInfo),
    ec2TagSet: Schema.optionalKey(EC2TagSet),
    onPremisesTagSet: Schema.optionalKey(OnPremisesTagSet),
    computePlatform: Schema.optionalKey(ComputePlatform),
    ecsServices: Schema.optionalKey(Schema.Array(ECSService)),
    ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
    terminationHookEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "DeploymentGroupInfo" }),
);

export type DeploymentGroupInfo = typeof DeploymentGroupInfo.Type;

export const InstanceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    instanceId: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(InstanceStatus),
    lastUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
    instanceType: Schema.optionalKey(InstanceType),
  }).annotate({ identifier: "InstanceSummary" }),
);

export type InstanceSummary = typeof InstanceSummary.Type;

export const InstanceTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    targetId: Schema.optionalKey(Schema.String),
    targetArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(TargetStatus),
    lastUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
    instanceLabel: Schema.optionalKey(TargetLabel),
  }).annotate({ identifier: "InstanceTarget" }),
);

export type InstanceTarget = typeof InstanceTarget.Type;

export const LambdaTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    targetId: Schema.optionalKey(Schema.String),
    targetArn: Schema.optionalKey(Schema.String),
    status: Schema.optionalKey(TargetStatus),
    lastUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
    lambdaFunctionInfo: Schema.optionalKey(LambdaFunctionInfo),
  }).annotate({ identifier: "LambdaTarget" }),
);

export type LambdaTarget = typeof LambdaTarget.Type;

export const ECSTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    targetId: Schema.optionalKey(Schema.String),
    targetArn: Schema.optionalKey(Schema.String),
    lastUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
    status: Schema.optionalKey(TargetStatus),
    taskSetsInfo: Schema.optionalKey(Schema.Array(ECSTaskSet)),
  }).annotate({ identifier: "ECSTarget" }),
);

export type ECSTarget = typeof ECSTarget.Type;

export const CloudFormationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentId: Schema.optionalKey(Schema.String),
    targetId: Schema.optionalKey(Schema.String),
    lastUpdatedAt: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    lifecycleEvents: Schema.optionalKey(Schema.Array(LifecycleEvent)),
    status: Schema.optionalKey(TargetStatus),
    resourceType: Schema.optionalKey(Schema.String),
    targetVersionWeight: Schema.optionalKey(
      Schema.Number.annotate({ format: "double", default: 0 }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "CloudFormationTarget" }),
);

export type CloudFormationTarget = typeof CloudFormationTarget.Type;

export const CreateDeploymentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: ApplicationName,
    deploymentGroupName: Schema.optionalKey(DeploymentGroupName),
    revision: Schema.optionalKey(RevisionLocation),
    deploymentConfigName: Schema.optionalKey(DeploymentConfigName),
    description: Schema.optionalKey(Schema.String),
    ignoreApplicationStopFailures: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    targetInstances: Schema.optionalKey(TargetInstances),
    autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
    updateOutdatedInstancesOnly: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    fileExistsBehavior: Schema.optionalKey(FileExistsBehavior),
    deploymentMode: Schema.optionalKey(DeploymentMode),
    overrideAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
  }),
);

export type CreateDeploymentInput = typeof CreateDeploymentInput.Type;

export const DeploymentInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    applicationName: Schema.optionalKey(ApplicationName),
    deploymentGroupName: Schema.optionalKey(DeploymentGroupName),
    deploymentConfigName: Schema.optionalKey(DeploymentConfigName),
    deploymentId: Schema.optionalKey(Schema.String),
    previousRevision: Schema.optionalKey(RevisionLocation),
    revision: Schema.optionalKey(RevisionLocation),
    status: Schema.optionalKey(DeploymentStatus),
    errorInformation: Schema.optionalKey(ErrorInformation),
    createTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    startTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    completeTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    deploymentOverview: Schema.optionalKey(DeploymentOverview),
    description: Schema.optionalKey(Schema.String),
    creator: Schema.optionalKey(DeploymentCreator),
    ignoreApplicationStopFailures: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    autoRollbackConfiguration: Schema.optionalKey(AutoRollbackConfiguration),
    updateOutdatedInstancesOnly: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    rollbackInfo: Schema.optionalKey(RollbackInfo),
    deploymentStyle: Schema.optionalKey(DeploymentStyle),
    targetInstances: Schema.optionalKey(TargetInstances),
    instanceTerminationWaitTimeStarted: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    blueGreenDeploymentConfiguration: Schema.optionalKey(
      BlueGreenDeploymentConfiguration,
    ),
    loadBalancerInfo: Schema.optionalKey(LoadBalancerInfo),
    additionalDeploymentStatusInfo: Schema.optionalKey(Schema.String),
    fileExistsBehavior: Schema.optionalKey(FileExistsBehavior),
    deploymentMode: Schema.optionalKey(DeploymentMode),
    deploymentStatusMessages: Schema.optionalKey(Schema.Array(Schema.String)),
    computePlatform: Schema.optionalKey(ComputePlatform),
    externalId: Schema.optionalKey(Schema.String),
    relatedDeployments: Schema.optionalKey(RelatedDeployments),
    overrideAlarmConfiguration: Schema.optionalKey(AlarmConfiguration),
    ec2DeploymentOptions: Schema.optionalKey(EC2DeploymentOptions),
  }).annotate({ identifier: "DeploymentInfo" }),
);

export type DeploymentInfo = typeof DeploymentInfo.Type;

export const BatchGetApplicationRevisionsOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      applicationName: Schema.optionalKey(ApplicationName),
      errorMessage: Schema.optionalKey(Schema.String),
      revisions: Schema.optionalKey(Schema.Array(RevisionInfo)),
    }),
  );

export type BatchGetApplicationRevisionsOutput =
  typeof BatchGetApplicationRevisionsOutput.Type;

export const GetDeploymentConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentConfigInfo: Schema.optionalKey(DeploymentConfigInfo),
  }),
);

export type GetDeploymentConfigOutput = typeof GetDeploymentConfigOutput.Type;

export const BatchGetDeploymentGroupsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentGroupsInfo: Schema.optionalKey(
        Schema.Array(DeploymentGroupInfo),
      ),
      errorMessage: Schema.optionalKey(Schema.String),
    }),
);

export type BatchGetDeploymentGroupsOutput =
  typeof BatchGetDeploymentGroupsOutput.Type;

export const GetDeploymentGroupOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentGroupInfo: Schema.optionalKey(DeploymentGroupInfo),
  }),
);

export type GetDeploymentGroupOutput = typeof GetDeploymentGroupOutput.Type;

export const BatchGetDeploymentInstancesOutput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      instancesSummary: Schema.optionalKey(Schema.Array(InstanceSummary)),
      errorMessage: Schema.optionalKey(Schema.String),
    }),
  );

export type BatchGetDeploymentInstancesOutput =
  typeof BatchGetDeploymentInstancesOutput.Type;

export const GetDeploymentInstanceOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      instanceSummary: Schema.optionalKey(InstanceSummary),
    }),
);

export type GetDeploymentInstanceOutput =
  typeof GetDeploymentInstanceOutput.Type;

export const DeploymentTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentTargetType: Schema.optionalKey(DeploymentTargetType),
    instanceTarget: Schema.optionalKey(InstanceTarget),
    lambdaTarget: Schema.optionalKey(LambdaTarget),
    ecsTarget: Schema.optionalKey(ECSTarget),
    cloudFormationTarget: Schema.optionalKey(CloudFormationTarget),
  }).annotate({ identifier: "DeploymentTarget" }),
);

export type DeploymentTarget = typeof DeploymentTarget.Type;

export const BatchGetDeploymentsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentsInfo: Schema.optionalKey(Schema.Array(DeploymentInfo)),
  }),
);

export type BatchGetDeploymentsOutput = typeof BatchGetDeploymentsOutput.Type;

export const GetDeploymentOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentInfo: Schema.optionalKey(DeploymentInfo),
  }),
);

export type GetDeploymentOutput = typeof GetDeploymentOutput.Type;

export const BatchGetDeploymentTargetsOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deploymentTargets: Schema.optionalKey(Schema.Array(DeploymentTarget)),
    }),
);

export type BatchGetDeploymentTargetsOutput =
  typeof BatchGetDeploymentTargetsOutput.Type;

export const GetDeploymentTargetOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    deploymentTarget: Schema.optionalKey(DeploymentTarget),
  }),
);

export type GetDeploymentTargetOutput = typeof GetDeploymentTargetOutput.Type;
